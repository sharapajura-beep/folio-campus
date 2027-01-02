// Reminders of classes, exams, tasks and meetings, also when Folio is closed. They travel through the notification service
// of the browser (Apple, Google, Mozilla or Microsoft). The message is encrypted, so that service cannot read it.
// Redis keeps only the time of everybody's next reminder. Every quarter of an hour api/bells.js looks what comes soon
// and orders a wake-up for the exact minute, because the free plan starts nothing by itself more precisely than that.
import {createCipheriv,createECDH,createHash,createPrivateKey,hkdfSync,randomBytes,sign} from 'node:crypto'
import {redis} from './redis.js'
import {campusStrings as texts} from './campus-strings.js'
import {alertPlan,alertSet,alertsOf,editAlerts,movesFor} from './alerts.js'
const LIST='bells',MINUTE=60000,AHEAD=45*MINUTE,SITE='https://folio-campus.vercel.app'
export const scripts={
 // Of two equal wake-ups only the first one rings: it moves the time to the next reminder.
 move:"if tonumber(redis.call('ZSCORE',KEYS[1],ARGV[1]) or 0)~=tonumber(ARGV[2]) then return 0 end if ARGV[3]=='0' then redis.call('ZREM',KEYS[1],ARGV[1]) else redis.call('ZADD',KEYS[1],ARGV[3],ARGV[1]) end return 1"
}
const nameOf=uid=>createHash('sha256').update(uid).digest('base64').replaceAll('/','_')
const b64=x=>Buffer.from(x).toString('base64url')

// The key pair by which those services recognise our server. It comes from the secret we already have.
let pair
function keys(){
 if(pair)return pair
 const ec=createECDH('prime256v1')
 ec.setPrivateKey(createHash('sha256').update('folio-push:'+process.env.FOLIO_TOTP_KEY).digest())
 const open=ec.getPublicKey(),jwk={kty:'EC',crv:'P-256',d:b64(ec.getPrivateKey()),x:b64(open.subarray(1,33)),y:b64(open.subarray(33))}
 return pair={open:b64(open),secret:createPrivateKey({key:jwk,format:'jwk'})}
}
const passes=new Map()
function pass(origin){
 const now=Math.floor(Date.now()/1000),old=passes.get(origin)
 if(old?.until>now+3600)return old.text
 const until=now+12*3600,body=b64('{"typ":"JWT","alg":"ES256"}')+'.'+b64(JSON.stringify({aud:origin,exp:until,sub:SITE}))
 const text=`vapid t=${body}.${b64(sign('sha256',Buffer.from(body),{key:keys().secret,dsaEncoding:'ieee-p1363'}))}, k=${keys().open}`
 passes.set(origin,{until,text})
 return text
}
// RFC 8291: only the browser that made the subscription can open the message.
const fresh=()=>{const ec=createECDH('prime256v1');ec.generateKeys();return ec}
export function seal({p256dh,auth},text,salt=randomBytes(16),own=fresh()){
 const theirs=Buffer.from(p256dh,'base64url'),mine=own.getPublicKey()
 const derive=(key,salt,info,size)=>Buffer.from(hkdfSync('sha256',key,salt,info,size))
 const first=derive(own.computeSecret(theirs),Buffer.from(auth,'base64url'),Buffer.concat([Buffer.from('WebPush: info\0'),theirs,mine]),32)
 const c=createCipheriv('aes-128-gcm',derive(first,salt,'Content-Encoding: aes128gcm\0',16),derive(first,salt,'Content-Encoding: nonce\0',12))
 const size=Buffer.alloc(5);size.writeUInt32BE(4096);size[4]=mine.length
 return Buffer.concat([salt,size,mine,c.update(text+'\x02','utf8'),c.final(),c.getAuthTag()])
}

// The address comes from a browser, so our server writes only to the four known services.
const services=/^(?:fcm\.googleapis\.com|(?:[\w-]+\.)*push\.services\.mozilla\.com|(?:[\w-]+\.)*push\.apple\.com|(?:[\w-]+\.)*notify\.windows\.com)$/
export function device(sub){
 let url
 try{url=new URL(sub.endpoint)}catch{return null}
 if(typeof sub.endpoint!=='string'||sub.endpoint.length>1000||url.protocol!=='https:'||url.port||url.username||url.password||!services.test(url.hostname))return null
 const {p256dh,auth}=sub.keys||{}
 if(typeof p256dh!=='string'||typeof auth!=='string')return null
 const point=Buffer.from(p256dh,'base64url')
 if(point.length!==65||point[0]!==4||Buffer.from(auth,'base64url').length!==16)return null
 return {endpoint:url.href,p256dh,auth}
}
async function push(to,message,until){
 const body=seal(to,JSON.stringify(message)),url=new URL(to.endpoint)
 const res=await fetch(url,{method:'POST',redirect:'manual',signal:AbortSignal.timeout(8000),body,headers:{
  // After the class has started the reminder is of no use, and a newer one of the same thing replaces an older one.
  ttl:String(Math.max(60,Math.floor((until-Date.now())/1000))),urgency:'high',topic:message.tag.replace(/[^\w-]/g,'').slice(0,32),
  'content-encoding':'aes128gcm','content-type':'application/octet-stream',authorization:pass(url.origin)}})
 return res.status
}

// What one person has to be reminded of. Only what the phones ask for is read.
async function gather(bucket,name,kinds){
 const read=(kind,key)=>kinds.has(kind)?bucket.get('libraries/'+key+'-'+name+'.json').then(f=>f?.json()):null
 const [lessons,exams,tasks,db]=await Promise.all([read('lessons','lessons'),read('exams','exams'),read('tasks','tasks'),kinds.has('meetings')?bucket.get('pilot-v1.json').then(f=>f?.json()):null])
 const uid=db&&Object.keys(db.profiles||{}).find(id=>nameOf(id)===name),mine=uid&&!db.banned?.[uid]
 return {lessons:lessons?.lessons,exams:exams?.exams,tasks:tasks?.tasks,
  meetings:mine?(db.activities||[]).filter(x=>x.kind!=='exam'&&x.start&&x.members.includes(uid)):[],moves:mine?movesFor(db,uid,new Set(db.blocks?.[uid])):[]}
}
const kindsOf=phones=>new Set(phones.flatMap(p=>phoneSet(p).kinds))
// Phones from before 7.10.0 asked only for classes.
const phoneSet=p=>alertSet({kinds:['lessons'],...p.set})
const planFor=(data,p,after)=>alertPlan(data,phoneSet(p),key=>texts[key][p.lang],p.lang,after)
const firstBell=(data,phones,after)=>phones.reduce((first,p)=>{
 const at=planFor(data,p,after)[0]?.at
 return at&&(!first||at<first)?at:first
},0)

// Free of charge up to a million steps a month. The same time ordered twice counts once.
export const clock={async wake(at){
 const wait=Math.max(0,Math.ceil((at-Date.now())/1000)),{send}=await import('@vercel/queue')
 await send('bells',{at},{delaySeconds:wait,retentionSeconds:wait+900,idempotencyKey:'bell-'+at})
}}
const soon=async at=>{if(at&&at<Date.now()+AHEAD)await clock.wake(at)}
// Called whenever something changes that a reminder depends on: the timetable, an exam, a task, a meeting or a phone.
async function note(bucket,uid){
 if(!redis.enabled())return
 const name=nameOf(uid),{push}=(await alertsOf(bucket,name)).record
 if(!push.length)return void await redis.run('ZREM',LIST,name)
 const next=firstBell(await gather(bucket,name,kindsOf(push)),push,Date.now())
 if(!next)return void await redis.run('ZREM',LIST,name)
 await redis.run('ZADD',LIST,next,name)
 // Without this wake-up the next look at the list would come too late for what is near.
 await soon(next).catch(e=>console.error('wake',e.name))
}
async function due(from,to,most){
 const flat=await redis.run('ZRANGEBYSCORE',LIST,from,to,'WITHSCORES','LIMIT',0,most),rows=[]
 for(let i=0;i<flat.length;i+=2)rows.push([flat[i],Number(flat[i+1])])
 return rows
}
async function remind(bucket,name,at){
 const phones=(await alertsOf(bucket,name)).record.push,data=phones.length?await gather(bucket,name,kindsOf(phones)):{},now=Date.now()
 const next=phones.length?firstBell(data,phones,Math.max(at,now)):0
 if(await redis.run('EVAL',scripts.move,1,LIST,name,at,next)!==1)return
 await soon(next).catch(e=>console.error('wake',e.name))
 const gone=new Set()
 await Promise.all(phones.map(async p=>{
  // After a late wake-up everything that has come due meanwhile is said, of one thing only the newest.
  const ripe=new Map()
  for(const m of planFor(data,p,at-1))if(m.at<=Math.max(at,now)&&m.start>now)ripe.set(m.tag+m.start,m)
  for(const {at:_,...m} of ripe.values()){
   const status=await push(p,m,m.start).catch(e=>{console.error('push',e.name);return 0})
   // The person switched notifications off in the browser or removed it.
   if([404,410].includes(status))gone.add(p.endpoint)
   else if(status>=400)console.error('push',status)
  }
 }))
 if(gone.size)await editAlerts(bucket,name,r=>({...r,push:r.push.filter(p=>!gone.has(p.endpoint))}))
}
export async function ring(bucket){
 const rows=await due('-inf',Date.now()+20000,1000)
 for(let i=0;i<rows.length;i+=20)await Promise.all(rows.slice(i,i+20).map(([name,at])=>remind(bucket,name,at).catch(e=>console.error('remind',e.name))))
}
export async function look(bucket){
 if(!redis.enabled())return
 await ring(bucket)
 const times=new Set((await due(Date.now(),Date.now()+AHEAD,5000)).map(([,at])=>at))
 for(const at of times)await clock.wake(at)
}
export const bells={
 enabled:()=>redis.enabled(),
 key:()=>keys().open,
 device,note,
 // A meeting has changed. Most people on its list have no reminders, and then nothing more is read.
 async tell(bucket,uids){
  if(!redis.enabled())return
  const list=[...new Set(uids)]
  for(let i=0;i<list.length;i+=10)await Promise.all(list.slice(i,i+10).map(async uid=>{
   if((await alertsOf(bucket,nameOf(uid))).record.push.some(p=>phoneSet(p).kinds.includes('meetings')))await note(bucket,uid)
  }).map(job=>job.catch(e=>console.error('tell',e.name))))
 },
 async forget(uid){if(redis.enabled())await redis.run('ZREM',LIST,nameOf(uid))},
 // "Sign out everywhere else" also takes the reminders away from the other devices. This one adds itself again.
 async quiet(bucket,uid){
  if(!redis.enabled())return
  try{
   await editAlerts(bucket,nameOf(uid),r=>r.push.length?{...r,push:[]}:null)
   await bells.forget(uid)
  }catch(e){console.error('quiet',e.name)}
 }
}
