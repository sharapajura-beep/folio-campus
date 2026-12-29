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
import {bells,clock,device,look,messages,nextBell,ring,seal} from '../lib/bells.js'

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

test('times and words of the reminders',()=>{
 const at=Date.UTC(2027,1,15,9,30),list=[{title:'Statistika',room:'227',place:'U Kříže 8',times:[[at,80],[at+7*1440*MIN,80]]},{title:'Etika $&',room:'1',place:'',times:[[at,80]]}]
 assert.equal(nextBell(list,at-40*MIN),at-30*MIN);assert.equal(nextBell(list,at-30*MIN),at-15*MIN);assert.equal(nextBell(list,at-15*MIN),at+(7*1440-30)*MIN);assert.equal(nextBell(list,at*2),0)
 assert.deepEqual(messages(list,at-30*MIN,'ru'),[{start:at,title:'Не забудь: Statistika, Etika $&',soon:'Через {n} мин',body:'10:30 · 227 · U Kříže 8 · 1'}])
 assert.deepEqual(messages(list,at-20*MIN,'ru'),[])
})

test('two reminders come before a class, each of them once',async()=>{
 await join('ann');const p=phone(),pc=phone('fcm.googleapis.com')
 const start=round(Date.now()+30*MIN+15000)
 assert.equal((await call('ann',{op:'bell',on:true,lang:'ru',sub:p.sub})).status,404,'first there has to be a timetable')
 await good('ann',{op:'file',text:calendar([['Statistika',start,'227'],['Etika',start+3*1440*MIN,'5']])})
 assert.equal(await score('ann'),0,'nobody is reminded without asking')
 assert.equal((await call('ann',{op:'bell',on:true,lang:'ru',sub:{...p.sub,endpoint:'https://example.com/a'}})).status,400)
 log.length=0
 let v=await good('ann',{op:'bell',on:true,lang:'ru',sub:p.sub})
 assert.deepEqual(v.bells,['ru'+p.endpoint.slice(-24)]);assert.equal(v.bellKey,bells.key())
 assert(!JSON.stringify([v,log]).includes(p.endpoint),'the address of the phone stays secret')
 v=await good('ann',{op:'bell',on:true,lang:'xx',sub:pc.sub});assert.deepEqual(v.bells,['ru'+p.endpoint.slice(-24),'en'+pc.endpoint.slice(-24)])
 assert.deepEqual(woken,[start-30*MIN,start-30*MIN]);woken=[]
 await Promise.all([ring(store),ring(store),ring(store)])
 assert.equal(p.got.length,1);assert.equal(pc.got.length,1)
 const {headers,...m}=p.got[0]
 assert.deepEqual(m,{start,title:'Не забудь: Statistika',soon:'Через {n} мин',body:messages([{title:'',room:'227',times:[[start,1]]}],start-30*MIN,'ru')[0].body})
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
 assert.equal((await good('ann')).bells.length,2,'a new timetable keeps the reminders')
 p.status=410;p.got.length=pc.got.length=0
 await ring(store);assert.equal(pc.got.length,1)
 assert.deepEqual((await good('ann')).bells,['en'+pc.endpoint.slice(-24)])
 assert.equal(await score('ann'),start+(3*1440-30)*MIN)
 pc.status=500;await run('ZADD','bells',start-15*MIN,nameOf('ann'));await ring(store)
 assert.equal((await good('ann')).bells.length,1,'trouble on their side changes nothing');pc.status=201
 // A late wake-up says nothing about a class that has begun.
 pc.got.length=0;await good('ann',{op:'file',text:calendar([['Statistika',round(Date.now()-MIN),'227'],['Etika',start+3*1440*MIN,'5']])})
 await run('ZADD','bells',round(Date.now()-MIN)-15*MIN,nameOf('ann'));await ring(store);assert.equal(pc.got.length,0)
})

test('switching off, signing out elsewhere and deleting end the reminders',async()=>{
 const pc=phones.at(-1)
 let v=await good('ann',{op:'bell',on:false,sub:pc.sub});assert.deepEqual(v.bells,[]);assert.equal(await score('ann'),0);assert(v.lessons.length)
 await good('ann',{op:'bell',on:true,lang:'cs',sub:pc.sub});assert(await score('ann'))
 const r=await call('ann',{},'/sessions');assert.equal(r.status,200);cookies.set('ann',r.headers.get('set-cookie').split(';')[0])
 v=await good('ann');assert.deepEqual(v.bells,[]);assert(v.lessons.length);assert.equal(await score('ann'),0)
 await good('ann',{op:'bell',on:true,lang:'cs',sub:pc.sub});await good('ann',{op:'forget'});assert.equal(await score('ann'),0)
 await good('ann',{op:'file',text:calendar([['Etika',Date.now()+1440*MIN,'5']])});await good('ann',{op:'bell',on:true,lang:'cs',sub:pc.sub});assert(await score('ann'))
 await good('ann',{confirm:true},'/account');assert.equal(await score('ann'),0)
 for(let i=0;i<7;i++){if(!i){await join('ben');await good('ben',{op:'file',text:calendar([['Etika',Date.now()+1440*MIN,'5']])})}v=await good('ben',{op:'bell',on:true,lang:'cs',sub:phone().sub})}
 assert.equal(v.bells.length,5,'five devices are enough')
})

test('the worker shows the reminder with the minutes that are really left',async()=>{
 const on={},shown=[],opened=[],self={addEventListener:(n,f)=>on[n]=f,registration:{showNotification:async(...a)=>shown.push(a)},clients:{matchAll:async()=>[],openWindow:async u=>opened.push(u)}}
 vm.runInNewContext(readFileSync(new URL('../public/sw.js',import.meta.url),'utf8'),{self,URL,Date,Math})
 const push=async m=>{let job;on.push({data:{json:()=>m},waitUntil:p=>job=p});await job}
 await push({title:'Nezapomeň: Etika',soon:'Za {n} min',body:'10:30 · 5',start:Date.now()+12*MIN})
 await push({title:'x',soon:'Za {n} min',body:'10:30',start:Date.now()-MIN})
 assert.equal(shown[0][0],'Nezapomeň: Etika');assert.equal(shown[0][1].body,'Za 12 min · 10:30 · 5');assert.equal(shown[1][1].body,'10:30');assert.equal(shown[0][1].tag,shown[1][1].tag)
 let job;on.notificationclick({notification:{close(){},data:shown[0][1].data},waitUntil:p=>job=p});await job
 assert.deepEqual(opened,['/api/campus#lessons'])
 const posts=[];self.clients.matchAll=async()=>[{url:origin+'/api/campus',postMessage:m=>posts.push(m),focus(){}}]
 on.notificationclick({notification:{close(){},data:shown[0][1].data},waitUntil:p=>job=p});await job
 assert.equal(JSON.stringify(posts),'[{"lessons":true}]')
})

test('the switch on the page',async t=>{
 const memory=new Map(),observers=[],asked=[],p=phone('fcm.googleapis.com')
 const box={get:async k=>memory.get(k),put:async(k,data)=>{const f={etag:randomUUID(),json:async()=>JSON.parse(data)};memory.set(k,f);return f},delete:async k=>{for(const x of [k].flat())memory.delete(x)}}
 const helper={enabled:()=>true,key:bells.key,device,note:async(u,r)=>{asked.push(r)},forget:async()=>{}}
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
 answer='granted';assert.equal(await flip(true),true);assert.deepEqual(asked.at(-1).push,[{endpoint:p.endpoint,...p.sub.keys,lang:'ru'}])
 // Another language and a new timetable keep it on.
 get('.lessonFoot [data-a=dropLessons]')
 assert.equal(await flip(false),false);assert.deepEqual(asked.at(-1).push,[]);assert.equal(sub,null,'the browser gives the address up')
})
