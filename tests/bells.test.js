import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {createHmac,createECDH,createHash,createDecipheriv,createPublicKey,hkdfSync,randomBytes,randomUUID,verify} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {JSDOM} from 'jsdom'
import {log,run} from './redis-mock.mjs'
import api from '../api/campus.js'
import app from '../lib/app.js'
import {bucket} from '../lib/storage.js'
import {cached} from '../lib/cache.js'
import {bells,clock,device,look,ring,seal} from '../lib/bells.js'
import {alertPlan} from '../lib/alerts.js'
import {campusStrings} from '../lib/campus-strings.js'

const origin='https://folio-campus.vercel.app',files=new Map(),MIN=60000
Object.assign(process.env,{FOLIO_SESSION_KEY:randomUUID(),FOLIO_TOTP_KEY:Buffer.alloc(32,1).toString('base64'),BLOB_READ_WRITE_TOKEN:'mock',FOLIO_ADMIN_ID:'boss'})
bucket.get=async k=>files.get(k)??null
bucket.put=async(k,body,{onlyIf}={})=>{
 const old=files.get(k)
 if(onlyIf?.etagMatches&&old?.etag!==onlyIf.etagMatches||onlyIf?.etagDoesNotMatch&&old)return null
 const file={etag:randomUUID(),body,json:async()=>JSON.parse(body)};files.set(k,file);return file
}
bucket.delete=async keys=>{for(const k of [keys].flat())files.delete(k)}
const store=cached(bucket),nameOf=uid=>createHash('sha256').update(uid).digest('base64').replaceAll('/','_')
const cookies=new Map()
const session=uid=>{const raw=Buffer.from(JSON.stringify({uid,exp:Date.now()+3600000})).toString('base64url');return '__Host-folio='+raw+'.'+createHmac('sha256',process.env.FOLIO_SESSION_KEY).update('folio'+raw).digest('base64url')}
const call=(uid,body,path='/lessons')=>api.fetch(new Request(origin+'/api/campus?op=app&path='+encodeURIComponent(path),{method:body?'POST':'GET',headers:{cookie:cookies.get(uid)||session(uid),origin,'x-folio':'1','content-type':'application/json'},body:body?JSON.stringify(body):undefined}))
const good=async(...a)=>{const r=await call(...a);assert.equal(r.status,200,await r.clone().text());return r.json()}
const stamp=at=>new Date(at).toISOString().replace(/[-:]|\.\d+/g,'')
const calendar=list=>['BEGIN:VCALENDAR','PRODID:-//Erudio//SIS//EN',...list.flatMap(([title,at,room],i)=>['BEGIN:VEVENT','DTSTART:'+stamp(at),'DTEND:'+stamp(at+80*MIN),'UID:26aX'+i+'p1_1@1','SUMMARY:'+title,'LOCATION:'+room,'END:VEVENT']),'END:VCALENDAR'].join('\r\n')

// A browser on the other side: it has keys of its own and opens what it gets, as RFC 8291 says.
const phones=[]
function phone(host='web.push.apple.com'){
 const ec=createECDH('prime256v1');ec.generateKeys()
 const p={auth:randomBytes(16),ec,got:[],status:201,endpoint:'https://'+host+'/'+randomBytes(20).toString('hex')}
 p.sub={endpoint:p.endpoint,keys:{p256dh:ec.getPublicKey().toString('base64url'),auth:p.auth.toString('base64url')}}
 phones.push(p);return p
}
function open({ec,auth},body){
 const salt=body.subarray(0,16),theirs=body.subarray(21,21+body[20]),mine=ec.getPublicKey(),sealed=body.subarray(21+body[20])
 const h=(key,s,info,n)=>Buffer.from(hkdfSync('sha256',key,s,info,n)),first=h(ec.computeSecret(theirs),auth,Buffer.concat([Buffer.from('WebPush: info\0'),mine,theirs]),32)
 const d=createDecipheriv('aes-128-gcm',h(first,salt,'Content-Encoding: aes128gcm\0',16),h(first,salt,'Content-Encoding: nonce\0',12)).setAuthTag(sealed.subarray(-16))
 const text=Buffer.concat([d.update(sealed.subarray(0,-16)),d.final()]);assert.equal(text.at(-1),2)
 return text.subarray(0,-1).toString()
}
const realFetch=globalThis.fetch
globalThis.fetch=async(url,opts)=>{
 const p=phones.find(p=>p.endpoint===String(url));assert(p,'only known phones are asked: '+url)
 assert.equal(opts.redirect,'manual');p.got.push({...JSON.parse(open(p,opts.body)),headers:opts.headers})
 return new Response(null,{status:p.status})
}
test.after(()=>{globalThis.fetch=realFetch})
let woken=[]
clock.wake=async at=>{woken.push(at)}
const score=async uid=>{const flat=await run('ZRANGEBYSCORE','bells','-inf',9e15,'WITHSCORES');return +flat[flat.indexOf(nameOf(uid))+1]||0}
const round=at=>Math.floor(at/1000)*1000
const phoneOn=(uid,lang,sub,set={kinds:['lessons'],from:0,to:0})=>call(uid,{op:'phone',lang,sub,set},'/alerts'),setOn=async(...a)=>{const r=await phoneOn(...a);assert.equal(r.status,200,await r.clone().text());return r.json()}
const news=uid=>good(uid,null,'/alerts'),off={kinds:[]}
const join=uid=>good(uid,{op:'profile',name:uid,home:'FSV',follow:[]},'/feed')

test('the encryption gives exactly the example of RFC 8291',()=>{
 const own=createECDH('prime256v1');own.setPrivateKey(Buffer.from('yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw','base64url'))
 const to={p256dh:'BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4',auth:'BTBZMqHH6r4Tts7J_aSIgg'}
 assert.equal(seal(to,'When I grow up, I want to be a watermelon',Buffer.from('DGv6ra1nlYgDCS1FRnbzlw','base64url'),own).toString('base64url'),
  'DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN')
})

test('our server writes only to the notification services of the four browsers',()=>{
 const {sub}=phone()
 for(const host of ['web.push.apple.com','fcm.googleapis.com','updates.push.services.mozilla.com','wns2-par02p.notify.windows.com'])assert(device({...sub,endpoint:'https://'+host+'/abc'}),host)
 for(const endpoint of ['http://web.push.apple.com/a','https://web.push.apple.com:444/a','https://a@web.push.apple.com/a','https://push.apple.com.example.com/a','https://example.com/a','https://127.0.0.1/a','https://evilpush.apple.com.cz/','abc',5,null])assert.equal(device({...sub,endpoint}),null,String(endpoint))
 for(const keys of [{},{p256dh:'abc',auth:'abc'},{...sub.keys,auth:'abc'},null])assert.equal(device({...sub,keys}),null)
})

const plan=(data,after,set={},lang='ru')=>alertPlan(data,{kinds:['lessons','exams','tasks','meetings'],from:0,to:0,...set},k=>campusStrings[k][lang],lang,after)
test('times and words of the reminders',()=>{
 const at=Date.UTC(2027,1,15,9,30),lessons=[{title:'Statistika',room:'227',place:'U Kříže 8',times:[[at,80],[at+7*1440*MIN,80]]},{title:'Etika $&',room:'1',place:'',times:[[at,80]]}]
 assert.deepEqual(plan({lessons},at-40*MIN).map(x=>x.at),[at-30*MIN,at-15*MIN,at+(7*1440-30)*MIN,at+(7*1440-15)*MIN]);assert.deepEqual(plan({lessons},at*2),[])
 assert.deepEqual(plan({lessons},at-40*MIN)[0],{at:at-30*MIN,start:at,tag:'lesson',open:'#lessons',title:'Не забудь: Statistika, Etika $&',soon:'Через {n} мин',body:'10:30 · 227 · U Kříže 8 · 1'})
})

test('exams, tasks and meetings are reminded of in their own time',()=>{
 const now=Date.UTC(2027,1,15,8),at=now+3*1440*MIN
 const exam={id:'e',title:'Etika',at,until:at+600*MIN,place:'J1031',prepAt:at-300*MIN},bare={id:'f',title:'Logika',at:null,until:Date.UTC(2027,1,20,22,59,59,999),place:''}
 const e=plan({exams:[exam,bare]},now)
 assert.deepEqual(e.map(x=>[x.tag,x.at]),[['exam-e',at-1440*MIN],['prep-e',at-310*MIN],['exam-e',at-60*MIN],['exam-f',bare.until-1800*MIN]])
 assert.equal(e[0].title,'Экзамен: Etika');assert.match(e[0].soon,/18/);assert.equal(e[0].body,'09:00 · J1031');assert.equal(e[2].soon,'Через {n} мин');assert.equal(e[3].open,'#exams')
 const task={id:'t',title:'Эссе',done:false,until:at,time:'09:00',workAt:at-200*MIN}
 const t=plan({tasks:[task,{...task,id:'d',done:true}]},now)
 assert.deepEqual(t.map(x=>[x.tag,x.at]),[['task-t',at-1440*MIN],['work-t',at-210*MIN]])
 assert.equal(t[0].body,'09:00 · в Folio задача ещё открыта','nothing is claimed about Moodle')
 const meetings=[{id:'m',title:'Кофе',start:at,place:'Káva'}],moves=[{id:'m',at:now,title:'Кофе',start:[at-60*MIN,at],place:['Káva','Káva']}]
 const m=plan({meetings,moves},now)
 assert.deepEqual(m.map(x=>[x.tag,x.at,x.open]),[['move-m',now+MIN,'#event/m'],['meet-m',at-60*MIN,'#event/m']]);assert.match(m[0].soon,/08:00 → .*09:00/)
 assert.deepEqual(plan({meetings,moves,tasks:[task],exams:[exam]},now,{kinds:['tasks']}).map(x=>x.tag),['task-t','work-t'],'only what was chosen')
})

test('nothing rings in the quiet hours, also when the clock changes',()=>{
 const quiet={from:1320,to:420},prague=at=>new Date(at).toLocaleString('sv-SE',{timeZone:'Europe/Prague'}).slice(0,16)
 const lesson=at=>({lessons:[{title:'x',room:'',place:'',times:[[at,80]]}]})
 // A class at 7:20 is announced the evening before, once and with the day. One at 8:00 as usual.
 const early=Date.UTC(2027,1,15,6,20),a=plan(lesson(early),early-1440*MIN,quiet)
 assert.deepEqual(a.map(x=>prague(x.at)),['2027-02-14 22:00','2027-02-15 07:05']);assert(!a[0].soon.includes('{n}'));assert.match(a[1].soon,/\{n\}/)
 assert.deepEqual(plan(lesson(early),early-500*MIN,quiet).map(x=>prague(x.at)),['2027-02-15 07:05'])
 for(const [day,hour] of [['2027-03-28',4],['2027-10-31',5]]){
  const at=Date.parse(day+'T0'+hour+':30Z'),list=plan(lesson(at),at-1440*MIN,quiet)
  assert.equal(list.length,1,'two reminders at the same minute are one');assert.equal(prague(list[0].at).slice(11),'22:00',day)
 }
 // News of a change waits until the morning instead.
 const start=Date.UTC(2027,1,16,15),moved=at=>plan({moves:[{id:'m',at,title:'x',start:[start-60*MIN,start],place:['','']}]},at,quiet)
 assert.equal(prague(moved(Date.UTC(2027,1,15,23))[0].at),'2027-02-16 07:00')
 assert.equal(prague(moved(Date.parse('2027-03-27T23:00Z')).concat(plan({moves:[{id:'m',at:Date.parse('2027-03-27T23:00Z'),title:'x',start:[Date.parse('2027-03-29T10:00Z'),Date.parse('2027-03-29T11:00Z')],place:['','']}]},Date.parse('2027-03-27T23:00Z'),quiet))[0].at),'2027-03-28 07:00')
 assert.deepEqual(plan(lesson(early),early-35*MIN,{from:0,to:0}).length,2,'the same time twice means no quiet hours')
})

test('two reminders come before a class, each of them once',async()=>{
 await join('ann');const p=phone(),pc=phone('fcm.googleapis.com')
 const start=round(Date.now()+30*MIN+15000)
 await good('ann',{op:'file',text:calendar([['Statistika',start,'227'],['Etika',start+3*1440*MIN,'5']])})
 assert.equal(await score('ann'),0,'nobody is reminded without asking')
 assert.equal((await phoneOn('ann','ru',{...p.sub,endpoint:'https://example.com/a'})).status,400)
 log.length=0
 let v=await setOn('ann','ru',p.sub)
 assert.deepEqual(v.phones,[{end:p.endpoint.slice(-24),lang:'ru',kinds:['lessons'],from:0,to:0}]);assert.equal(v.key,bells.key())
 assert(!JSON.stringify([v,log]).includes(p.endpoint),'the address of the phone stays secret')
 v=await setOn('ann','xx',pc.sub);assert.deepEqual(v.phones.map(x=>x.lang+x.end),['ru'+p.endpoint.slice(-24),'en'+pc.endpoint.slice(-24)])
 assert.deepEqual(woken,[start-30*MIN,start-30*MIN]);woken=[]
 await Promise.all([ring(store),ring(store),ring(store)])
 assert.equal(p.got.length,1);assert.equal(pc.got.length,1)
 const {headers,...m}=p.got[0]
 assert.deepEqual(m,{start,tag:'lesson',open:'#lessons',title:'Не забудь: Statistika',soon:'Через {n} мин',body:new Date(start).toLocaleTimeString('cs',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Prague'}).padStart(5,'0')+' · 227'})
 assert.equal(pc.got[0].title,'Don’t forget: Statistika')
 assert.equal(headers.urgency,'high');assert(+headers.ttl<=30*MIN/1000+15&&+headers.ttl>1700)
 // The pass proves that the message comes from our server.
 const [,token,key]=/^vapid t=([^,]+), k=(.+)$/.exec(headers.authorization),[a,b,c]=token.split('.')
 const raw=Buffer.from(key,'base64url'),jwk={kty:'EC',crv:'P-256',x:raw.subarray(1,33).toString('base64url'),y:raw.subarray(33).toString('base64url')}
 assert(verify('sha256',Buffer.from(a+'.'+b),{key:createPublicKey({key:jwk,format:'jwk'}),dsaEncoding:'ieee-p1363'},Buffer.from(c,'base64url')))
 const claims=JSON.parse(Buffer.from(b,'base64url'));assert.equal(claims.aud,'https://web.push.apple.com');assert(claims.exp-Date.now()/1000<86400)
 // The second one has been ordered already, and comes at its own time.
 assert.deepEqual(woken,[start-15*MIN]);assert.equal(await score('ann'),start-15*MIN)
 await ring(store);assert.equal(p.got.length,1,'nothing before the time')
 woken=[];await look(store);assert.deepEqual(woken,[start-15*MIN],'the regular look orders it again to be sure')
 await run('ZADD','bells',start-15*MIN,nameOf('ann'))
})

test('a phone that went away is forgotten, the others go on',async()=>{
 const [p,pc]=phones.slice(-2),start=round(Date.now()+15*MIN+10000)
 await good('ann',{op:'file',text:calendar([['Statistika',start,'227'],['Etika',start+3*1440*MIN,'5']])})
 assert.equal((await news('ann')).phones.length,2,'a new timetable keeps the reminders')
 p.status=410;p.got.length=pc.got.length=0
 await ring(store);assert.equal(pc.got.length,1)
 assert.deepEqual((await news('ann')).phones.map(x=>x.end),[pc.endpoint.slice(-24)])
 assert.equal(await score('ann'),start+(3*1440-30)*MIN)
 pc.status=500;await run('ZADD','bells',start-15*MIN,nameOf('ann'));await ring(store)
 assert.equal((await news('ann')).phones.length,1,'trouble on their side changes nothing');pc.status=201
 // A late wake-up says nothing about a class that has begun.
 pc.got.length=0;await good('ann',{op:'file',text:calendar([['Statistika',round(Date.now()-MIN),'227'],['Etika',start+3*1440*MIN,'5']])})
 await run('ZADD','bells',round(Date.now()-MIN)-15*MIN,nameOf('ann'));await ring(store);assert.equal(pc.got.length,0)
})

test('switching off, signing out elsewhere and deleting end the reminders',async()=>{
 const pc=phones.at(-1)
 let v=await setOn('ann','en',pc.sub,off);assert.deepEqual(v.phones,[]);assert.equal(await score('ann'),0);assert((await good('ann')).lessons.length)
 await setOn('ann','cs',pc.sub);assert(await score('ann'))
 const r=await call('ann',{},'/sessions');assert.equal(r.status,200);cookies.set('ann',r.headers.get('set-cookie').split(';')[0])
 v=await news('ann');assert.deepEqual(v.phones,[]);assert((await good('ann')).lessons.length);assert.equal(await score('ann'),0)
 await setOn('ann','cs',pc.sub);await good('ann',{op:'forget'});assert.equal(await score('ann'),0);assert.equal((await news('ann')).phones.length,1,'the phone stays for the other reminders')
 await good('ann',{op:'file',text:calendar([['Etika',Date.now()+1440*MIN,'5']])});assert(await score('ann'))
 await good('ann',{confirm:true},'/account');assert.equal(await score('ann'),0);assert(![...files.keys()].some(k=>k.includes('alerts-'+nameOf('ann'))))
 await join('ben');for(let i=0;i<7;i++)v=await setOn('ben','cs',phone().sub)
 assert.equal(v.phones.length,5,'five devices are enough')
})

test('a phone from before 7.10.0 goes on with its classes and moves to its own record',async()=>{
 await join('old');const p=phone(),start=round(Date.now()+30*MIN+15000),key='libraries/lessons-'+nameOf('old')+'.json'
 await store.put(key,JSON.stringify({lessons:[{title:'Etika',course:'E1',kind:'p',teacher:'',room:'5',place:'',times:[[start,80],[start+7*1440*MIN,80]]}],at:1,push:[{...device(p.sub),lang:'ru'}]}),{onlyIf:{etagDoesNotMatch:'*'}})
 assert.deepEqual((await news('old')).phones,[{end:p.endpoint.slice(-24),lang:'ru',kinds:['lessons'],from:1320,to:420}])
 await run('ZADD','bells',start-30*MIN,nameOf('old'))
 const quiet=(()=>{const h=+new Date(start-30*MIN).toLocaleString('en',{hour:'numeric',hourCycle:'h23',timeZone:'Europe/Prague'});return h>=22||h<7})()
 if(!quiet){await ring(store);assert.equal(p.got.length,1)}
 await good('old',{op:'file',text:calendar([['Etika',start,'6']])})
 assert(!JSON.stringify(await (await store.get(key)).json()).includes(p.endpoint));assert.equal((await news('old')).phones.length,1)
})

test('a task, an exam and a meeting ring once, a change replaces the old time and closing ends it',async()=>{
 for(const name of ['eva','host'])await join(name)
 const p=phone(),all={kinds:['lessons','exams','tasks','meetings'],from:0,to:0}
 await setOn('eva','ru',p.sub,all);assert.equal(await score('eva'),0,'nothing to remind of yet, and no timetable is needed')
 const local=at=>new Date(at).toLocaleString('sv-SE',{timeZone:'Europe/Prague'}).slice(0,16).replace(' ','T'),whole=at=>Math.ceil(at/MIN)*MIN
 const due=whole(Date.now()+1500*MIN),task=at=>({op:'save',title:'Эссе',day:local(at).slice(0,10),time:local(at).slice(11),minutes:60,source:'moodle',done:false})
 let t=(await good('eva',task(due),'/tasks')).tasks[0]
 assert.equal(await score('eva'),due-1440*MIN)
 t=(await good('eva',{...t,...task(due+60*MIN)},'/tasks')).tasks[0];assert.equal(await score('eva'),due-1380*MIN,'the new deadline takes the place of the old one')
 await good('eva',{...t,op:'save',done:true},'/tasks');assert.equal(await score('eva'),0)
 const at=whole(Date.now()+2000*MIN),x=(await good('eva',{op:'save',title:'Etika',day:local(at).slice(0,10),time:local(at).slice(11),topics:[]},'/exams')).exams[0]
 assert.equal(await score('eva'),at-1440*MIN);await good('eva',{op:'remove',id:x.id,rev:x.rev},'/exams');assert.equal(await score('eva'),0)
 // The host moves a meeting. Everybody who goes there hears of it, the host does not.
 const first=whole(Date.now()+3000*MIN),second=first+120*MIN,event={op:'organize',kind:'event',title:'Кофе',place:'Káva',details:'',limit:5,duration:60}
 const id=(await good('host',{...event,start:first},'/feed')).activities.find(v=>v.title==='Кофе').id
 await good('eva',{op:'attend',id},'/feed');assert.equal(await score('eva'),first-60*MIN)
 let v=await good('host',{...event,op:'editActivity',id,start:second,updated:undefined},'/feed');assert.deepEqual(v.moves,[])
 v=await good('eva',null,'/feed');assert.equal(v.moves.length,1);assert.deepEqual(v.moves[0].start,[first,second]);assert(!JSON.stringify(v.moves).includes('host'),'ids of people stay on the server')
 const told=await score('eva');assert(told>Date.now()&&told<Date.now()+2*MIN)
 // Put back before anybody was told: nothing has changed.
 await good('host',{...event,op:'editActivity',id,start:first},'/feed');assert.deepEqual((await good('eva',null,'/feed')).moves,[]);assert.equal(await score('eva'),first-60*MIN)
 await good('host',{...event,op:'editActivity',id,start:second},'/feed')
 const real=Date.now;try{
  const later=await score('eva');Date.now=()=>later+1000
  await Promise.all([ring(store),ring(store)])
  assert.equal(p.got.length,1);assert.equal(p.got[0].title,'Встречу изменили: Кофе');assert.equal(p.got[0].open,'#event/'+id);assert(!('at' in p.got[0]));assert(p.got[0].headers.topic.length<=32)
  assert.equal(await score('eva'),second-60*MIN,'the reminder follows the new time')
 }finally{Date.now=real}
 await good('host',{op:'cancelActivity',id},'/feed')
 v=await good('eva',null,'/feed');assert.equal(v.moves[0].gone,true);assert.equal(v.moves[0].title,'Кофе')
 await good('eva',{op:'phone',lang:'ru',sub:p.sub,set:off},'/alerts');assert.equal(await score('eva'),0)
 // Whoever deletes the account takes the traces along.
 await good('host',{confirm:true},'/account');assert.deepEqual((await good('eva',null,'/feed')).moves,[])
})

test('the worker shows the reminder with the minutes that are really left',async()=>{
 const on={},shown=[],opened=[],self={addEventListener:(n,f)=>on[n]=f,registration:{showNotification:async(...a)=>shown.push(a)},clients:{matchAll:async()=>[],openWindow:async u=>opened.push(u)}}
 vm.runInNewContext(readFileSync(new URL('../public/sw.js',import.meta.url),'utf8'),{self,URL,Date,Math})
 const push=async m=>{let job;on.push({data:{json:()=>m},waitUntil:p=>job=p});await job}
 await push({title:'Nezapomeň: Etika',soon:'Za {n} min',body:'10:30 · 5',start:Date.now()+12*MIN})
 await push({title:'x',soon:'Za {n} min',body:'10:30',start:Date.now()-MIN})
 assert.equal(shown[0][0],'Nezapomeň: Etika');assert.equal(shown[0][1].body,'Za 12 min · 10:30 · 5');assert.equal(shown[1][1].body,'10:30');assert.equal(shown[0][1].tag,shown[1][1].tag)
 await push({title:'Срок',soon:'',body:'',start:Date.now()+MIN,tag:'task-1',open:'#week'});assert.equal(shown[2][1].body,'');assert.notEqual(shown[2][1].tag,shown[0][1].tag);assert.equal(shown[2][1].data.open,'#week')
 let job;on.notificationclick({notification:{close(){},data:shown[0][1].data},waitUntil:p=>job=p});await job
 assert.deepEqual(opened,['/api/campus#lessons'])
 const posts=[];self.clients.matchAll=async()=>[{url:origin+'/api/campus',postMessage:m=>posts.push(m),focus(){}}]
 on.notificationclick({notification:{close(){},data:shown[0][1].data},waitUntil:p=>job=p});await job
 assert.equal(JSON.stringify(posts),'[{"open":"#lessons"}]')
 on.notificationclick({notification:{close(){},data:{open:'#javascript'}},waitUntil:()=>assert.fail('only known pages')})
})

test('the switch on the page',async t=>{
 const memory=new Map(),observers=[],asked=[],p=phone('fcm.googleapis.com')
 const box={get:async k=>memory.get(k),put:async(k,data)=>{const f={etag:randomUUID(),json:async()=>JSON.parse(data)};memory.set(k,f);return f},delete:async k=>{for(const x of [k].flat())memory.delete(x)}}
 const helper={enabled:()=>true,key:bells.key,device,note:async(b,u)=>{const f=[...memory].find(([k])=>k.includes('alerts-'));asked.push(f&&await f[1].json())},tell:async()=>{},forget:async()=>{}}
 let sub=null,permission='default',answer='denied'
 const pushManager={getSubscription:async()=>sub,subscribe:async o=>{assert.equal(o.userVisibleOnly,true);assert.equal(o.applicationServerKey.length,65);return sub={endpoint:p.endpoint,toJSON:()=>p.sub,unsubscribe:async()=>{sub=null;return true}}}}
 const page=await (await app.fetch(new Request(origin))).text()
 const dom=new JSDOM(page,{url:origin+'/api/campus',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
  w.localStorage.folioLang='ru'
  w.MutationObserver=class extends w.MutationObserver{constructor(f){super(f);observers.push(this)}}
  w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});w.Element.prototype.getAnimations=()=>[]
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
  w.HTMLDialogElement.prototype.close=function(v){this.open=false;if(v!==undefined)this.returnValue=v;this.dispatchEvent(new w.Event('close'))}
  w.PushManager=class{};w.Notification={get permission(){return permission},requestPermission:async()=>permission=answer}
  Object.defineProperty(w.navigator,'serviceWorker',{value:{getRegistration:async()=>({pushManager}),register:async()=>({pushManager}),addEventListener(){}}})
  w.fetch=async(url,opts)=>app.fetch(new Request(origin+new URL(url,origin).searchParams.get('path'),{...opts,headers:{...opts?.headers,'oai-authenticated-user-id':'test'}}),{BUCKET:box,BELLS:helper})
 }})
 t.after(()=>{observers.forEach(o=>o.disconnect());dom.window.close()})
 const doc=dom.window.document,get=s=>doc.querySelector(s),tick=()=>new Promise(r=>setTimeout(r,60))
 await tick()
 const form=get('#settings');form.elements.namedItem('name').value='Test';form.elements.namedItem('home').value='FSV'
 await form.onsubmit({preventDefault(){}});await tick()
 get('[data-a=campus]').click();await tick();get('[data-a=lessons]').click();await tick()
 const file=get('#dialogform [type=file]')
 Object.defineProperty(file,'files',{value:[{size:9,text:async()=>calendar([['Etika',round(Date.now()+1440*MIN),'5']])}]})
 await file.onchange({target:file});await tick()
 const flip=async on=>{const box=get('#lessonBells');box.checked=on;await box.onchange({target:box});await tick();return get('#lessonBells').checked}
 assert.match(get('.lessonBell').textContent,/за 30 и 15 минут/);assert.equal(get('#lessonBells').checked,false)
 assert.equal(await flip(true),false,'without a permission it stays off');assert.equal(sub,null)
 answer='granted';assert.equal(await flip(true),true);assert.deepEqual(asked.at(-1).push,[{endpoint:p.endpoint,...p.sub.keys,lang:'ru',set:{kinds:['lessons'],from:1320,to:420}}])
 // Another language and a new timetable keep it on.
 get('.lessonFoot [data-a=dropLessons]')
 // The page of reminders: every kind on its own, and the quiet hours.
 get('[data-a=changes].remindMore').click();await tick()
 assert.equal(dom.window.location.hash,'#changes');assert.match(get('.quietHours').textContent,/Тихие часы/);assert.equal(get('#quietFrom').value,'22:00')
 const row=async(kind,on)=>{const x=get('[data-remind='+kind+']');x.focus();x.checked=on;await x.onchange();await tick();assert(get('[data-remind='+kind+']:focus'),'the keyboard stays on the switch')}
 assert.equal(get('[data-remind=lessons]').checked,true);assert.equal(get('[data-remind=tasks]').checked,false)
 await row('tasks',true);assert.deepEqual(asked.at(-1).push[0].set.kinds,['lessons','tasks'])
 get('#quietFrom').value='23:30';await get('#quietFrom').onchange();await tick();assert.deepEqual(asked.at(-1).push[0].set,{kinds:['lessons','tasks'],from:1410,to:420})
 await row('lessons',false);assert(sub,'the other kind keeps the address');await row('tasks',false)
 assert.deepEqual(asked.at(-1).push,[]);assert.equal(sub,null,'the browser gives the address up')
})
