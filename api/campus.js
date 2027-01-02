import {versionFor,rotate} from '../lib/sessions.js'
const bucket=cached(blob)
import {android,grantAppCode} from '../lib/android.js'
import {OAuth2Client} from 'google-auth-library'
const googleClient=new OAuth2Client()
import {createHmac,timingSafeEqual,createHash,randomUUID} from 'node:crypto'
import {generateRegistrationOptions,generateAuthenticationOptions,verifyRegistrationResponse,verifyAuthenticationResponse} from '@simplewebauthn/server'
import {bucket as blob,strongTag} from '../lib/storage.js'
import {cached} from '../lib/cache.js'
import {redis} from '../lib/redis.js'
import {chatStore} from '../lib/chat-store.js'
import {available,connect} from '../lib/providers.js'
import {cuniEnabled,cuniLogin,cuniIdentity} from '../lib/cuni.js'
import app,{inviteCode} from '../lib/app.js'
import {keyCopy} from '../lib/key-copy.js'
import {policy} from '../lib/csp.js'
import {often,caller} from '../lib/limit.js'
import {bells} from '../lib/bells.js'
const origin='https://folio-campus.vercel.app',rpID=new URL(origin).hostname
const hash=x=>createHash('sha256').update(x).digest('hex')
const mac=x=>createHmac('sha256',process.env.FOLIO_SESSION_KEY).update(x).digest()
const cookie=(key,data,ttl)=>{
 const text=Buffer.from(JSON.stringify({...data,exp:Date.now()+ttl*1000})).toString('base64url')
 return '__Host-'+key+'='+text+'.'+mac(key+text).toString('base64url')+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age='+ttl
}
function read(req,key){
 try{
 const raw=req.headers.get('cookie').split(/; */).find(x=>x.startsWith('__Host-'+key+'='))
 const [text,sig]=raw.split('=')[1].split('.')
 if(!timingSafeEqual(mac(key+text),Buffer.from(sig,'base64url')))return
 const data=JSON.parse(Buffer.from(text,'base64url'))
 if(data.exp>Date.now())return data
 }catch{}
}
// Lets account deletion find the passkeys, which are stored under their credential IDs.
// "born" marks an account that began with a passkey. Before 6.3.1 there was only {key}.
const linkPasskey=(uid,key,id)=>bucket.put('passkey-index/'+uid,JSON.stringify({born:true,keys:[{key,id,at:Date.now()}]}),{onlyIf:{etagDoesNotMatch:'*'}}).catch(()=>{})
async function linkedKeys(uid){
 const file=await bucket.get('passkey-index/'+uid),data=file?await file.json():{}
 return {etag:file?.etag,born:!!data.born||!!data.key,keys:data.keys||(data.key?[{key:data.key}]:[])}
}
// Nobody may remove a passkey that opens somebody else's account, whatever their own list says.
async function opens(key,uid){
 const file=await bucket.get(key)
 if(!file)return false
 const c=await file.json()
 return (c.uid||hash('passkey:'+c.id))===uid
}
const newKey=extra=>generateRegistrationOptions({rpID,rpName:'Folio Campus',userName:'Folio '+randomUUID().slice(0,8),attestationType:'none',authenticatorSelection:{residentKey:'required',userVerification:'required'},...extra})
const checked=(response,challenge)=>({response,expectedChallenge:challenge,expectedOrigin:origin,expectedRPID:rpID,requireUserVerification:true})
async function provenKey(response,challenge){
 const v=await verifyRegistrationResponse(checked(response,challenge))
 if(!v.verified)return null
 const {id,publicKey,counter}=v.registrationInfo.credential
 return id===response.id?{id,publicKey:Buffer.from(publicKey).toString('base64url'),counter}:null
}
// Limits live in Redis. While it is away, people can still sign in. A whole dormitory may share one address.
async function tooMany(...rules){
 if(redis.enabled())for(const [k,most,seconds] of rules)if(await chatStore.hit(k,seconds).catch(()=>0)>most)return true
 return false
}
const HOUR=3600,DAY=86400
const signIns=ip=>[['key:'+ip,120,HOUR],['key-day:'+ip,500,DAY]]
const codes=ip=>[['app:'+ip,120,HOUR],['app-day:'+ip,500,DAY]]
const newcomers=ip=>[['new:'+ip,30,HOUR],['new-day:'+ip,75,DAY]]
// These limits for everybody together protect the storage. Only what nobody has proved counts here:
// strangers with many addresses must not close the door for people who already have an account.
const UNKNOWN=['key',1500,DAY],NEWCOMERS=['new',150,DAY]
// A passkey that has opened an account is remembered longer than a sign-in lasts.
const recall=async key=>redis.enabled()&&!!await redis.run('GET','known:'+key).catch(()=>null)
const remember=async key=>{if(redis.enabled())await redis.run('SET','known:'+key,'1','EX',100*DAY).catch(e=>console.error('known',e.name))}
const forget=async keys=>{if(keys.length&&redis.enabled())await redis.run('DEL',...keys.map(k=>'known:'+k)).catch(e=>console.error('known',e.name))}
// These limits cost nothing and come first. They are far above what open pages ask for, also in a dormitory
// with one address, and too low for a script that wants to use up the free plans.
const strangers=often(300,60),arrivals=[often(400,HOUR),often(3000,DAY)]
const members=[often(900,60),often(6000,HOUR),often(40000,DAY)]
const doors=['register','verify','google','google-app','android-redeem']
let health={until:0}
// The moderator's account is named by its code in FOLIO_ADMIN_ID. Until then the owner's secret link shows the code;
// here is only the SHA-256 of that secret, and the code by itself gives no rights.
const SEAT='0576686ce0e50540846f9642ac93568fa1f790fbf5ec8aaf8c32e85cbea4b8e2'
// Optional: a short note to the moderator's phone, without names or texts, at most every 10 minutes.
async function tell(){
 const to=process.env.FOLIO_ALERT_URL
 if(!to||await tooMany(['alert',1,600]))return
 await fetch(to,{method:'POST',body:'Folio Campus: nové nahlášení nebo zpráva',signal:AbortSignal.timeout(3000)}).catch(e=>console.error('alert',e.name))
}
// How long a sign-in lasts, in seconds. NIST SP 800-63B-4 advises 30 days at most for ordinary services.
const SIGNED_IN=30*86400
const reply=(data,status=200,extra={})=>Response.json(data,{status,headers:{'cache-control':'private,no-store',...extra}})
async function login(uid,redirect=false,expected){
 const {version}=await versionFor(bucket,uid)
 if(expected!==undefined&&expected!==version)return reply({},403)
 const r=reply({ok:true},redirect?303:200,redirect?{location:'/api/campus'}:{})
 r.headers.append('set-cookie',cookie('folio',{uid,version},SIGNED_IN))
 r.headers.append('set-cookie',cookie('challenge',{},0))
 return r
}
export default {async fetch(req){
 const url=new URL(req.url),q=url.searchParams,op=q.get('op'),post=req.method==='POST'
 if(url.origin!==origin)return reply({},403)
 if(!process.env.FOLIO_SESSION_KEY||!process.env.FOLIO_TOTP_KEY||!process.env.BLOB_READ_WRITE_TOKEN)return reply({error:'config'},503)
 if(post&&req.headers.get('origin')!==origin)return reply({},403)
 if(!post&&req.method!=='GET')return reply({},405)
 const presented=read(req,'folio'),flow=read(req,'challenge')
 // The network address is kept only as a keyed hash, and only while a limit counts.
 const ip=mac('ip'+caller(req.headers)).toString('base64url')
 if(presented?.uid?members.some(full=>full(presented.uid)):strangers(ip))return reply({error:'wait'},429)
 if(post&&doors.includes(op)&&arrivals.some(full=>full(ip)))return reply({error:'wait'},429)
 try{
 // GitHub asks every few hours and writes a letter if something is wrong. The answer is kept so that nobody can wear Redis out,
 // here too, because an address with something added to it does not come from Vercel's cache.
 if(op==='health'&&!post){
  if(health.until<Date.now())health={until:Date.now()+20000,ok:!redis.enabled()||await bucket.healthy().catch(()=>false)}
  const {ok}=health
  return Response.json({ok},{status:ok?200:503,headers:{'cache-control':ok?'public,max-age=0,s-maxage=300':'no-store'}})
 }
 // If Redis fails, these frequent questions must not use up the few reads Blob allows. Pages ask again later.
 const seen=presented?.uid&&redis.enabled()&&!post&&op==='app'&&/^\/(changes|chats)\?/.test(q.get('path')||'')?await bucket.glance(presented.uid).catch(()=>false):null
 if(seen===false)return reply({},503)
 const store=seen?.bucket||bucket
 const record=presented?.uid?await versionFor(store,presented.uid):null
 const session=record&&(presented.version??'')===record.version?presented:null
 const pending=read(req,'android')
 if(post&&op==='android-redeem'&&await tooMany(...codes(ip)))return reply({error:'wait'},429)
 if(post&&op?.startsWith('android-'))return await android(req,op,{session,pending,cookie,reply,login,bucket,mac,tooMany})
 if(!op&&!post&&session&&pending?.state&&!pending.nonce&&!q.has('path')&&!q.has('code')&&!q.has('provider')&&!q.has('error'))
  return reply({},303,{location:'/android.html#confirm'})
 if(op==='status'){
 const data={signedIn:!!session,providers:available(),chats:redis.enabled()}
 if(cuniEnabled()&&!session)data.providers.unshift('cuni')
 if(!session&&process.env.GOOGLE_CLIENT_ID){
 const nonce=randomUUID(),now=Date.now(),ttl=900
 const previous=read(req,'google')?.pending||[]
 const pending=previous.filter(x=>x.until>now).slice(-4)
 pending.push({nonce,until:now+ttl*1000})
 return reply({...data,googleId:process.env.GOOGLE_CLIENT_ID,nonce,refreshAfter:600},200,{'set-cookie':cookie('google',{pending},ttl)})
 }
 return reply(data)
 }
 if(op==='google-app'&&post){
 const audience=process.env.GOOGLE_CLIENT_ID
 if(!pending?.nonce||!audience||!req.headers.get('content-type')?.startsWith('application/json'))return reply({},403)
 const {state,credential}=await req.json()
 if(state!==pending.state||typeof credential!=='string'||credential.length>10000)return reply({},400)
 const ticket=await googleClient.verifyIdToken({idToken:credential,audience})
 const payload=ticket.getPayload()
 if(!payload?.sub||payload.nonce!==pending.nonce)return reply({},401)
 const uid=hash('https://accounts.google.com\n'+payload.sub)
 return await grantAppCode({session:{uid,exp:pending.exp,version:(await versionFor(bucket,uid)).version},pending,cookie,reply,bucket,mac,tooMany})
 }
 if(op==='google'&&post){
 const attempt=read(req,'google'),audience=process.env.GOOGLE_CLIENT_ID
 if(!audience||req.headers.get('content-type')?.split(';')[0]!=='application/json')return reply({},403)
 const pending=attempt?.pending?.filter(x=>x.until>Date.now())
 if(!pending?.length)return reply({error:'restart_google'},403)
 const {credential}=await req.json()
 if(typeof credential!=='string'||credential.length>10000)return reply({},400)
 const ticket=await googleClient.verifyIdToken({idToken:credential,audience})
 const payload=ticket.getPayload()
 if(!payload?.sub||!pending.some(x=>x.nonce===payload.nonce))return reply({error:'restart_google'},401)
 const r=await login(hash('https://accounts.google.com\n'+payload.sub))
 r.headers.append('set-cookie',cookie('google',{},0))
 return r
 }
 if(op==='logout'&&post){
  const clear=cookie('folio',{},0),wipe={'clear-site-data':'"cache"'}
  if((req.headers.get('accept')||'').includes('text/html')){
   const page=`<!doctype html><html lang="cs"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=/"><title>Folio Campus</title><style>*{box-sizing:border-box}body{margin:0;min-height:100dvh;display:grid;place-items:center;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;background:radial-gradient(ellipse at 50% 40%,#fff 24%,#eef3f7 85%);color:#1b222a}.brand{text-align:center}img{display:block;width:78px;height:78px;border-radius:23px;margin:0 auto 17px;box-shadow:0 10px 24px #00365724}b{font-size:32px;letter-spacing:-1.7px;color:#003657}b span{color:#bd1030}p{margin:12px 0 0;color:#003657;font-weight:600}.t{display:block;width:112px;height:4px;overflow:hidden;border-radius:9px;background:#d7e1e8;margin:24px auto 0}.t:after{content:'';display:block;width:44%;height:100%;border-radius:inherit;background:#003657;animation:w 1s ease-in-out infinite alternate}@keyframes w{to{transform:translateX(128%)}}@media(prefers-color-scheme:dark){body{background:#12171c;color:#edf1f5}b,p{color:#9ccbee}b span{color:#ff8b9f}.t{background:#343d47}.t:after{background:#9ccbee}}</style><div class="brand" role="status"><img src="/192.png?v=dialog1" alt=""><b>Folio <span>Campus</span></b><p id="m">Odhlašování z účtu…</p><i class="t" role="progressbar"></i></div><script>const l=localStorage.folioLang||(navigator.language||'').split('-')[0];const t={cs:'Odhlašování z účtu…',ru:'Выход из аккаунта…',uk:'Вихід з акаунта…',sk:'Odhlasovanie z účtu…',de:'Du wirst abgemeldet…',es:'Cerrando sesión…',fr:'Déconnexion…',pl:'Wylogowywanie…',zh:'正在退出登录…',en:'Signing out…'};document.getElementById('m').textContent=t[l]||t.en;location.replace('/');</script></html>`
   return new Response(page,{status:200,headers:{'content-type':'text/html;charset=utf-8','cache-control':'private,no-store','referrer-policy':'no-referrer','content-security-policy':policy(page),'set-cookie':clear,...wipe}})
  }
  return reply({},303,{location:'/','set-cookie':clear,...wipe})
 }
 if(!post&&(op==='cuni-return'||q.get('provider')==='cuni')){
  if(!cuniEnabled())return reply({},404)
  if(session)return reply({},303,{location:'/api/campus'})
  if(op!=='cuni-return'){
   const state=randomUUID()
   return reply({},302,{location:cuniLogin(origin,state),'set-cookie':cookie('cuni',{kind:'cuni',state},300)})
  }
  let user
  try{user=await cuniIdentity(origin,q,read(req,'cuni'))}catch{ /* Never log CAS tickets. */ }
  const r=user?await login(hash('https://cas.cuni.cz/cas/\n'+user),true):reply({},303,{location:'/?failed=cuni'})
  r.headers.set('referrer-policy','no-referrer')
  r.headers.append('set-cookie',cookie('cuni',{},0))
  return r
 }
 if(q.has('provider')&&!post){
 const {url:location,context}=await connect(q.get('provider'),origin)
 return reply({},302,{location:String(location),'set-cookie':cookie('challenge',context,600)})
 }
 if(!post&&(q.has('code')||q.has('error'))){
 if(!flow?.p||q.has('error'))return reply({},303,{location:'/?failed=1'})
 return login(await connect(flow.p,origin,url,flow),true)
 }
 if(post&&(op==='register'||op==='login')){
 if(op==='register'){
  // Every new key is a record in the storage, so with a closed pilot strangers cannot make them.
  const {invite}=await bucket.get('pilot-v1.json').then(f=>f?.json())||{},{code}=await req.json().catch(()=>({}))
  if(invite&&inviteCode(code)!==invite){
   if(code&&await tooMany(['code:'+ip,30,HOUR]))return reply({error:'wait'},429)
   return reply({error:'code'},403)
  }
 }
 const opts=op==='register'?await newKey():await generateAuthenticationOptions({rpID,userVerification:'required'})
 return reply(opts,200,{'set-cookie':cookie('challenge',{op,challenge:opts.challenge},180)})
 }
 if(op==='verify'&&post&&flow?.challenge){
 if(Number(req.headers.get('content-length'))>65536)return reply({},413)
 if(flow.op==='register'?await tooMany(...newcomers(ip)):flow.op!=='login'||await tooMany(...signIns(ip)))return reply({error:'wait'},429)
 const response=await req.json()
 const key='credentials/'+hash(response.id)
 if(flow.op==='register'){
 const fresh=await provenKey(response,flow.challenge)
 if(!fresh)return reply({},403)
 if(await tooMany(NEWCOMERS))return reply({error:'wait'},429)
 if(!await bucket.put(key,JSON.stringify(fresh)))return reply({},409)
 const uid=hash('passkey:'+fresh.id)
 await linkPasskey(uid,key,fresh.id)
 await remember(key)
 return login(uid)
 }
 if(await tooMany(await recall(key)?['known:'+key,100,DAY]:UNKNOWN))return reply({error:'wait'},429)
 const obj=await bucket.get(key)
 if(!obj)return reply({},401)
 const c=await obj.json()
 if(c.last===flow.challenge)return reply({},401)
 const v=await verifyAuthenticationResponse({...checked(response,flow.challenge),credential:{...c,publicKey:Buffer.from(c.publicKey,'base64url')}})
 if(!v.verified)return reply({},403)
 if(!await bucket.put(key,JSON.stringify({...c,counter:v.authenticationInfo.newCounter,last:flow.challenge}),{onlyIf:{etagMatches:obj.etag}}))return reply({},409)
 // A key added later opens the account it was added to.
 const uid=c.uid||hash('passkey:'+c.id)
 if(!c.uid)await linkPasskey(uid,key,c.id)
 await remember(key)
 return login(uid)
 }
 if(!session)return reply({},!op&&!post?303:401,!op&&!post?{location:'/'}:{})
 const target=new URL(q.get('path')||'/',origin)
 if(target.origin!==origin||!/^\/(?:feed|changes|factor|sessions|account|papers|shelf|lessons|credits|exams|semester|courses|tasks|alerts|chats|keys|me|photo\/[a-f0-9-]{36})?$/.test(target.pathname))return reply({},404)
 const headers=new Headers({'oai-authenticated-user-id':session.uid})
 for(const k of ['content-type','x-folio-ticket','x-folio','origin'])if(req.headers.has(k))headers.set(k,req.headers.get(k))
 return await app.fetch(new Request(target,{method:req.method,headers,body:post?await req.arrayBuffer():undefined}),{
  tell,BUCKET:store,BELLS:bells,seat:secret=>!process.env.FOLIO_ADMIN_ID&&hash(secret)===(process.env.FOLIO_SEAT||SEAT)?session.uid:'',FOLIO_TOTP_KEY:process.env.FOLIO_TOTP_KEY,
  CHATS:redis.enabled()?seen?.box?{...chatStore,inbox:async()=>seen.box}:chatStore:null,
  async deleteAccount(erase){
   if(!post||op!=='app')return reply({},403)
   const {uid}=session,ttl=Math.floor((session.exp-Date.now())/1000)
   if(ttl<1)return reply({},401)
   // Every change below is a write to Blob, and the free plan has few of them.
   if(await tooMany(['erase:'+uid,5,DAY]))return reply({error:'wait'},429)
   // Rotate first so no other device can write while data is being erased.
   const version=await rotate(bucket,record)
   if(!version)return reply({},409)
   try{
    await erase()
    await bells.forget(uid)
    const {keys}=await linkedKeys(uid)
    const own=[]
    for(const k of keys)if(await opens(k.key,uid))own.push(k.key)
    if(keys.length)await bucket.delete([...own,'passkey-index/'+uid])
    await forget(own)
    await bucket.forgetCopies()
   }catch(e){
    console.error('delete',e.name)
    return reply({error:'failed'},500,{'set-cookie':cookie('folio',{uid,version},ttl)})
   }
   return reply({ok:true},200,{'set-cookie':cookie('folio',{},0)})
  },
  // More passkeys for one account, so that a lost phone does not mean a lost account.
  async keys(a){
   if(!post||op!=='app')return reply({},403)
   if(a.op==='copy')return process.env.FOLIO_ADMIN_ID===session.uid?reply({copy:keyCopy()}):reply({},403)
   const {uid}=session,index='passkey-index/'+uid
   if(await tooMany(['keys:'+uid,60,DAY]))return reply({error:'wait'},429)
   const mine=await linkedKeys(uid)
   let etag=mine.etag
   const write=async keys=>{
    const stored=await bucket.put(index,JSON.stringify({born:mine.born,keys}),{onlyIf:etag?{etagMatches:etag}:{etagDoesNotMatch:'*'}})
    if(stored)etag=strongTag(stored.etag)
    return !!stored
   }
   // A key on its way out no longer counts as a way in.
   const works=keys=>keys.filter(k=>!k.gone)
   const list=keys=>({keys:keys.map(k=>({key:k.key.slice(12),at:k.at||0})),last:mine.born&&works(keys).length<2})
   if(a.op==='list')return reply(list(mine.keys))
   if(a.op==='drop'){
    const gone=mine.keys.find(k=>k.key==='credentials/'+a.key)
    if(!gone)return reply({},404)
    // Whoever began with a passkey has no other way in.
    if(mine.born&&!works(mine.keys).some(k=>k!==gone))return reply({error:'last'},409)
    const rest=mine.keys.filter(k=>k!==gone)
    // The list learns first that the key is leaving: if two keys go at once, one of the requests stops here.
    // The key itself goes second, because a key that still works must never be missing from the list.
    if(!await write(mine.keys.map(k=>k===gone?{...k,gone:true}:k)))return reply({},409)
    if(await opens(gone.key,uid)){await bucket.delete(gone.key);await forget([gone.key])}
    await write(rest)
    return reply(list(rest))
   }
   if(mine.keys.length>=5)return reply({error:'full'},409)
   if(a.op==='start'){
    const opts=await newKey({excludeCredentials:mine.keys.filter(k=>k.id).map(k=>({id:k.id}))})
    return reply(opts,200,{'set-cookie':cookie('challenge',{op:'add',uid,challenge:opts.challenge},180)})
   }
   if(a.op!=='finish'||flow?.op!=='add'||flow.uid!==uid||typeof a.response?.id!=='string')return reply({},400)
   if(await tooMany(['add:'+uid,10,DAY]))return reply({error:'wait'},429)
   const fresh=await provenKey(a.response,flow.challenge)
   if(!fresh)return reply({},403)
   const key='credentials/'+hash(fresh.id),keys=[...mine.keys,{key,id:fresh.id,at:Date.now()}]
   if(await bucket.get(key))return reply({},409)
   // The list comes first, so account deletion always finds the key.
   if(!await write(keys))return reply({},409)
   if(!await bucket.put(key,JSON.stringify({...fresh,uid}))){await write(mine.keys);return reply({},409)}
   await remember(key)
   return reply(list(keys),200,{'set-cookie':cookie('challenge',{},0)})
  },
  async revokeOthers(){
   if(!post||op!=='app'||req.headers.get('x-folio')!=='1')return reply({},403)
   const ttl=Math.floor((session.exp-Date.now())/1000)
   if(ttl<1)return reply({},401)
   if(await tooMany(['rotate:'+session.uid,10,DAY]))return reply({error:'wait'},429)
   const version=await rotate(bucket,record)
   if(!version)return reply({},409)
   await bells.quiet(bucket,session.uid)
   return reply({ok:true},200,{'set-cookie':cookie('folio',{uid:session.uid,version},ttl)})
  }
 })
 }catch(e){console.error('campus',e.name,e.code||'failed');return q.has('code')?reply({},303,{location:'/?failed=1'}):reply({error:'failed'},400)}
}}
