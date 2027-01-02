import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash,createHmac,randomUUID} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {JSDOM} from 'jsdom'
import {run as redisRun} from './redis-mock.mjs'
import {authenticator} from './authenticator.mjs'
import api from '../api/campus.js'
import papers from '../api/papers.js'
import app from '../lib/app.js'
import {bucket} from '../lib/storage.js'
import {redis} from '../lib/redis.js'

const origin='https://folio-campus.vercel.app',files=new Map()
Object.assign(process.env,{FOLIO_SESSION_KEY:randomUUID(),FOLIO_TOTP_KEY:Buffer.alloc(32,1).toString('base64'),BLOB_READ_WRITE_TOKEN:'mock',FOLIO_ADMIN_ID:'boss'})
const seat=randomUUID().replaceAll('-','')
process.env.FOLIO_SEAT=(await import('node:crypto')).createHash('sha256').update(seat).digest('hex')
bucket.get=async k=>files.get(k)??null
bucket.put=async(k,body,o={})=>{
 if(o.onlyIf?.etagMatches?files.get(k)?.etag!==o.onlyIf.etagMatches:!o.overwrite&&files.has(k))return null
 const file={etag:randomUUID(),body,customMetadata:o.customMetadata||{},json:async()=>JSON.parse(body)};files.set(k,file);return file
}
bucket.delete=async keys=>{for(const k of [keys].flat())files.delete(k)}
const session=uid=>{const version=files.has('session-version/'+uid)?JSON.parse(files.get('session-version/'+uid).body).version:undefined,raw=Buffer.from(JSON.stringify({uid,version,exp:Date.now()+3600000})).toString('base64url');return '__Host-folio='+raw+'.'+createHmac('sha256',process.env.FOLIO_SESSION_KEY).update('folio'+raw).digest('base64url')}
const raw=(query,{cookie='',body,ip='10.0.0.1'}={})=>api.fetch(new Request(origin+'/api/campus?'+query,{method:body?'POST':'GET',headers:{cookie,origin,'x-folio':'1','content-type':'application/json','x-forwarded-for':ip},body:body?JSON.stringify(body):undefined}))
const call=(uid,body,path='/feed',cookie)=>raw('op=app&path='+encodeURIComponent(path),{cookie:cookie||session(uid),body})
const run=async(uid,body,path)=>{const r=await call(uid,body,path);assert.equal(r.status,200,uid+JSON.stringify(body)+await r.clone().text());return r.json()}
const join=(uid,more={})=>({op:'profile',name:uid,home:'FF',follow:[],...more})
const jar=r=>r.headers.getSetCookie().filter(c=>!/Max-Age=0\b/.test(c)).map(c=>c.split(';')[0]).join('; ')
const jpeg='data:image/jpeg;base64,'+Buffer.from([255,216,255,...Array(120).fill(7),255,217]).toString('base64')
for(const uid of ['boss','alice','bob'])await run(uid,join(uid))
const plain=uid=>run(uid)
const hash=x=>createHash('sha256').update(x).digest('hex')
const enter=async(key,op='login',ip)=>{
 const start=await raw('op='+op,{body:{},ip});assert.equal(start.status,200)
 return raw('op=verify',{cookie:jar(start),ip,body:key[op==='register'?'create':'get'](await start.json())})
}

test('with a code only invited people come in, and members notice nothing',async()=>{
 assert.equal((await call('alice',{op:'invite',on:true})).status,403)
 const code=(await run('boss',{op:'invite',on:true})).invite
 assert.match(code,/^[A-HJ-NP-Z2-9]{8}$/)
 const post=(await run('alice',{op:'post',name:'alice',cat:'life',text:'only for members'})).posts[0]
 assert.equal((await plain('alice')).invite,undefined);assert.equal((await plain('alice')).closed,false)
 const outside=await plain('eve');assert.equal(outside.closed,true);assert.deepEqual(outside.posts,[]);assert(!JSON.stringify(outside).includes(code))
 for(const invite of [undefined,'','WRONG123',{},code+'A']){const r=await call('eve',join('eve',{invite}));assert.equal(r.status,403);assert.equal((await r.json()).error,'code')}
 const inside=await run('eve',join('eve',{invite:` ${code.slice(0,4).toLowerCase()}-${code.slice(4)} `}))
 assert(inside.posts.some(p=>p.id===post.id))
 const next=(await run('boss',{op:'invite',on:true})).invite;assert.notEqual(next,code)
 assert.equal((await call('late',join('late',{invite:code}))).status,403)
 // A stranger cannot create passkeys either, because every one of them takes a place in the storage.
 const refused=await raw('op=register',{body:{}});assert.equal(refused.status,403);assert.equal((await refused.json()).error,'code')
 assert.equal((await raw('op=register',{body:{code:next}})).status,200)
 for(let i=0;i<12;i++)await call('guess',join('guess',{invite:'NO'+i}))
 assert.equal((await call('guess',join('guess',{invite:'NOPE'}))).status,429)
 assert.equal((await run('boss',{op:'invite',on:false})).invite,'')
 await run('late',join('late'))
})

test('a closed account disappears for everybody and comes back when it is opened',async()=>{
 const secret=(await run('bob',{op:'post',name:'bob',cat:'life',text:'secret words',hidden:true})).posts.find(p=>p.text==='secret words')
 const named=(await run('bob',{op:'post',name:'bob',cat:'life',text:'named words'})).posts.find(p=>p.text==='named words')
 const event=(await run('alice',{op:'organize',kind:'study',title:'Meeting',place:'P',limit:5,start:Date.now()+1e8})).activities[0]
 await run('bob',{op:'attend',id:event.id})
 const chat=(await run('alice',{op:'write',ref:(await plain('alice')).authors.find(a=>a.name==='bob').ref,text:'hi'},'/chats')).chat.id
 assert.equal((await call('alice',{op:'ban',kind:'post',id:secret.id})).status,403)
 assert.equal((await call('boss',{op:'ban',ref:(await plain('boss')).authors[0].ref})).status,404,'the moderator cannot close their own account')
 let boss=await run('boss',{op:'ban',kind:'post',id:secret.id})
 assert.deepEqual(boss.banned.map(b=>b.name),[''],'the author of an anonymous post stays unknown')
 const text=JSON.stringify(await plain('alice'));assert(!text.includes('secret words')&&!text.includes('named words'))
 assert.equal((await plain('alice')).activities[0].count,1);assert(!('banned' in await plain('alice')))
 assert.equal((await run('alice',{op:'list'},'/chats')).chats.some(c=>c.id===chat),false)
 for(const [body,path] of [[undefined,'/feed'],[join('bob'),'/feed'],[{op:'list'},'/chats']]){const r=await call('bob',body,path);assert.equal(r.status,403);assert.equal((await r.json()).error,'banned')}
 assert.equal((await call('bob',{op:'create',name:'x'},'/shelf')).status,403)
 boss=await run('boss',{op:'unban',key:boss.banned[0].key});assert.deepEqual(boss.banned,[])
 assert((await plain('alice')).posts.some(p=>p.id===named.id))
 // The ban outlives the account, but the name does not.
 await run('boss',{op:'ban',ref:boss.authors.find(a=>a.name==='bob').ref})
 assert.equal((await call('bob',{confirm:true},'/account')).status,200)
 const saved=files.get('pilot-v1.json').body;assert(!saved.includes('secret words'));assert(!/"name":"bob"/.test(saved))
 assert.equal((await call('bob')).status,403)
})

test('photos stay in the browser, and only members can load the ones in use',async()=>{
 const {authors:[me]}=await run('alice',join('alice',{photo:jpeg}))
 const r=await call('alice',undefined,'/photo/'+me.photo)
 assert.equal(r.status,200);assert.match(r.headers.get('cache-control'),/^private,max-age=604800,immutable$/)
 const story=(await run('alice',{op:'story',photo:jpeg})).stories[0]
 assert(+(await call('eve',undefined,'/photo/'+story.photo)).headers.get('cache-control').match(/max-age=(\d+)/)[1]<=86400)
 for(const [uid,id] of [['nobody',me.photo],['alice',randomUUID()],['bob',me.photo]])assert.equal((await call(uid,undefined,'/photo/'+id)).status,404)
 let refused=0;for(let i=0;i<22;i++)if((await call('eve',join('eve',{photo:jpeg}))).status===429)refused++
 assert.equal(refused,2)
})

test('a second passkey opens the same account, and deletion removes both',async()=>{
 const phone=authenticator(origin),laptop=authenticator(origin)
 files.set('factor/'+(await import('node:crypto')).createHash('sha256').update('careful').digest('base64').replaceAll('/','_'),{etag:'"f"',json:async()=>({enabled:true,sessions:[]})})
 assert.equal((await call('careful',{op:'start'},'/keys')).status,428,'the second factor protects new keys too')
 const first=await enter(phone,'register');assert.equal(first.status,200)
 const mine=jar(first),me=async c=>{delete process.env.FOLIO_ADMIN_ID;try{return (await (await raw('op=app&path='+encodeURIComponent('/me?seat='+seat),{cookie:c})).json()).code}finally{process.env.FOLIO_ADMIN_ID='boss'}},uid=await me(mine)
 assert.match(uid,/^[a-f0-9]{64}$/)
 assert.equal((await call('',join('zoe'),'/feed',mine)).status,200)
 const keys=(body,c=mine)=>call('',body,'/keys',c)
 let list=await (await keys({op:'list'})).json();assert.equal(list.keys.length,1);assert.equal(list.last,true)
 assert.equal((await keys({op:'drop',key:list.keys[0].key})).status,409,'the only way in cannot be removed')
 const start=await keys({op:'start'}),options=await start.json();assert.equal(options.excludeCredentials.length,1)
 const response=laptop.create(options)
 assert.equal((await call('',{op:'finish',response},'/keys',session('alice')+'; '+jar(start))).status,400,'not to somebody else')
 assert.equal((await keys({op:'finish',response})).status,400,'not without the question')
 const done=await keys({op:'finish',response},mine+'; '+jar(start));assert.equal(done.status,200)
 list=await done.json();assert.equal(list.keys.length,2);assert.equal(list.last,false)
 const second=await enter(laptop);assert.equal(second.status,200);assert.equal(await me(jar(second)),uid)
 assert.equal(await me(jar(await enter(phone))),uid)
 // The lost phone goes away, the other key still works.
 list=await (await keys({op:'drop',key:list.keys[0].key},jar(second))).json();assert.equal(list.keys.length,1)
 assert.equal((await enter(phone)).status,401);assert.equal((await enter(laptop)).status,200)
 assert.equal((await call('',{confirm:true},'/account',jar(await enter(laptop)))).status,200)
 assert(![...files.keys()].some(k=>k.startsWith('credentials/')||k.startsWith('passkey-index/')))
})

test('nobody can remove the passkey of somebody else through their own list',async()=>{
 const victim=authenticator(origin);assert.equal((await enter(victim,'register')).status,200)
 const theirs=victim.create({challenge:'x'}).id
 const forged=async()=>{
  const start=await call('alice',{op:'start'},'/keys'),r=authenticator(origin).create(await start.json())
  const own=Buffer.from(r.id,'base64url'),bytes=Buffer.from(r.response.attestationObject,'base64url')
  for(let i;(i=bytes.indexOf(own))>=0;)Buffer.from(theirs,'base64url').copy(bytes,i)
  r.id=r.rawId=theirs;r.response.attestationObject=bytes.toString('base64url')
  return call('alice',{op:'finish',response:r},'/keys',session('alice')+'; '+jar(start))
 }
 assert.equal((await forged()).status,409);assert.equal((await run('alice',{op:'list'},'/keys')).keys.length,0)
 // Even a list that already holds a foreign key must not reach it.
 const key='credentials/'+hash(theirs)
 await bucket.put('passkey-index/alice',JSON.stringify({born:false,keys:[{key,id:theirs,at:1}]}),{overwrite:true})
 assert.equal((await call('alice',{op:'drop',key:key.slice(12)},'/keys')).status,200);assert(files.has(key))
 assert.equal((await enter(victim)).status,200)
})

test('a conflict while removing a passkey never locks anybody out',async()=>{
 const one=authenticator(origin),two=authenticator(origin),mine=jar(await enter(one,'register')),keys=(body,cookie=mine)=>call('',body,'/keys',cookie)
 const start=await keys({op:'start'});assert.equal((await keys({op:'finish',response:two.create(await start.json())},mine+'; '+jar(start))).status,200)
 const {keys:[first,second]}=await (await keys({op:'list'})).json(),put=bucket.put
 let writes=0
 // The first write is refused: nothing may be lost.
 bucket.put=async(k,...a)=>k.startsWith('passkey-index/')?null:put(k,...a)
 assert.equal((await keys({op:'drop',key:first.key})).status,409);bucket.put=put
 assert.equal((await enter(one)).status,200)
 // The second one is refused: the key is gone, and the other one counts as the last.
 bucket.put=async(k,...a)=>k.startsWith('passkey-index/')&&writes++?null:put(k,...a)
 assert.equal((await keys({op:'drop',key:first.key})).status,200);bucket.put=put
 assert.equal((await enter(one)).status,401)
 assert.equal((await keys({op:'drop',key:second.key})).status,409);assert.equal((await enter(two)).status,200)
 const left=await (await keys({op:'drop',key:first.key})).json();assert.equal(left.keys.length,1);assert.equal(left.last,true)
})

test('closing an account twice does not reveal who wrote anonymously',async()=>{
 await run('zed',join('zed'))
 const id=(await run('zed',{op:'post',name:'zed',cat:'life',text:'nobody knows me',hidden:true})).posts.find(p=>p.text==='nobody knows me').id
 await run('boss',{op:'ban',kind:'post',id});const {banned}=await run('boss',{op:'ban',kind:'post',id})
 assert(banned.every(b=>b.name===''));await run('boss',{op:'unban',key:banned.at(-1).key})
})

test('only the secret link shows the code of an account, and only while there is no moderator',async()=>{
 const code=async(seat,cookie=session('alice'))=>(await (await raw('op=app&path='+encodeURIComponent('/me?seat='+seat),{cookie})).json()).code
 assert.equal(await code(seat),'','the seat is taken')
 delete process.env.FOLIO_ADMIN_ID
 try{
  assert.equal(await code(seat),'alice')
  for(const wrong of ['','a'.repeat(32),process.env.FOLIO_SEAT])assert.equal(await code(wrong),'')
  assert.equal(await code(seat,''),undefined)
  await call('alice',{op:'invite',on:true});assert.equal((await (await call('alice')).json()).invite,undefined,'knowing the code gives no rights')
 }finally{process.env.FOLIO_ADMIN_ID='boss'}
})

test('only the moderator gets a copy of the server keys, and only the owner can open it',async()=>{
 const {generateKeyPairSync,privateDecrypt,createDecipheriv}=await import('node:crypto'),{keyCopy}=await import('../lib/key-copy.js')
 assert.equal((await call('alice',{op:'copy'},'/keys')).status,403);assert.equal((await raw('op=app&path=%2Fkeys',{body:{op:'copy'}})).status,401)
 const {copy}=await run('boss',{op:'copy'},'/keys')
 assert.match(copy,/^FOLIO1(\.[\w-]+){4}$/);for(const k of ['FOLIO_TOTP_KEY','FOLIO_SESSION_KEY'])assert(!copy.includes(process.env[k]))
 const {publicKey,privateKey}=generateKeyPairSync('rsa',{modulusLength:2048})
 const [secret,iv,tag,text]=keyCopy(publicKey).split('.').slice(1).map(x=>Buffer.from(x,'base64url'))
 const box=createDecipheriv('aes-256-gcm',privateDecrypt({key:privateKey,oaepHash:'sha256'},secret),iv).setAuthTag(tag)
 assert.deepEqual(JSON.parse(box.update(text)+box.final('utf8')),{FOLIO_TOTP_KEY:process.env.FOLIO_TOTP_KEY,FOLIO_SESSION_KEY:process.env.FOLIO_SESSION_KEY})
})

test('one address cannot wear the storage out',async()=>{
 const reads=bucket.get;let asked=0
 bucket.get=async k=>{if(k.startsWith('android/')||k.startsWith('credentials/'))asked++;return reads(k)}
 const word=()=>Buffer.from(randomUUID()+randomUUID()).toString('base64url').slice(0,43),codes=[]
 try{for(let i=0;i<125;i++)codes.push((await raw('op=android-redeem',{ip:'10.9.9.9',body:{code:word(),verifier:word()}})).status)}finally{bucket.get=reads}
 assert.equal(asked,0,'an invented code never reaches the storage');assert.equal(codes.filter(x=>x===403).length,120);assert.deepEqual([...new Set(codes)],[403,429])
 assert.equal((await raw('op=android-redeem',{ip:'10.9.9.8',body:{code:word(),verifier:word()}})).status,403,'others are not affected')
 // A home gets a whole block of IPv6 addresses. New ones do not start the count again.
 const redeem=ip=>raw('op=android-redeem',{ip,body:{code:word(),verifier:word()}})
 let six;for(let i=0;i<121;i++)six=await redeem('2001:db8:1:2::'+i.toString(16))
 assert.equal(six.status,429);assert.equal((await redeem('2001:db8:1:2:a:b:c:d')).status,429);assert.equal((await redeem('2001:db8:1:3::1')).status,403)
 let last;for(let i=0;i<121;i++)last=await papers.fetch(new Request(origin+'/api/papers?q=',{headers:{'x-forwarded-for':'10.1.1.1'}}))
 assert.equal(last.status,429)
})

test('the health check sees a lost database and a failed copy',async t=>{
 t.mock.method(console,'error',()=>{})
 // The answer is kept for 20 seconds, so every question here comes half a minute after the last one.
 const clock=Date.now;let late=0;t.mock.method(Date,'now',()=>clock()+late)
 const ask=()=>{late+=30000;return raw('op=health')}
 let r=await ask();assert.equal(r.status,200);assert.deepEqual(await r.json(),{ok:true});assert.match(r.headers.get('cache-control'),/s-maxage=300/)
 await redisRun('SET','backup:trouble','1');r=await ask();assert.equal(r.status,503);assert.equal(r.headers.get('cache-control'),'no-store')
 await redisRun('DEL','backup:trouble')
 const real=redis.run;redis.run=async()=>{throw Error('down')}
 try{assert.equal((await ask()).status,503)}finally{redis.run=real}
})

test('the moderator gets one note without names',async()=>{
 const post=(await run('alice',{op:'post',name:'alice',cat:'life',text:'rude'})).posts[0],sent=[],real=globalThis.fetch
 process.env.FOLIO_ALERT_URL='https://alerts.invalid/x';globalThis.fetch=async(url,o)=>{sent.push([url,o.body]);return new Response()}
 try{await run('eve',{op:'flags',id:post.id});assert.equal(sent.length,1,'pages opened before 6.4.8 report this way');await run('late',{op:'report',kind:'post',id:post.id})}finally{globalThis.fetch=real;delete process.env.FOLIO_ALERT_URL}
 assert.equal(sent.length,1);assert.doesNotMatch(sent[0][1],/alice|eve|rude/)
})

async function page(uid,lang,t,{path='/api/campus',agent}={}){
 const html=path==='/'||path.startsWith('/#')||path.startsWith('/?')?readFileSync(new URL('../public/index.html',import.meta.url),'utf8'):await (await app.fetch(new Request(origin+'/'))).text()
 const dom=new JSDOM(html,{runScripts:'dangerously',url:origin+path,pretendToBeVisual:true,beforeParse(w){
  if(agent)Object.defineProperty(w.navigator,'userAgent',{value:agent})
  w.scrollTo=()=>{};w.localStorage.folioLang=lang;w.confirm=()=>true;w.matchMedia=()=>({matches:true});w.Element.prototype.getAnimations=()=>[]
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true;if(this.className==='asking')this.querySelector('.yes').click()};w.HTMLDialogElement.prototype.close=function(v){this.open=false;if(v)this.returnValue=v;this.dispatchEvent(new w.Event('close'))}
  w.PublicKeyCredential=function(){}
  w.fetch=(url,o={})=>{const q=new URL(url,origin).searchParams;return q.get('op')==='app'?call(uid,o.body&&JSON.parse(o.body),q.get('path')):raw(q.toString(),{body:o.body&&JSON.parse(o.body)})}
 }})
 t.after(()=>dom.window.close())
 const doc=dom.window.document,wait=()=>new Promise(r=>setTimeout(r,120));await wait()
 const clean=()=>{const root=doc.body.cloneNode(true);root.querySelectorAll('script,style,#lang,select').forEach(e=>e.remove());assert.doesNotMatch(root.textContent,/undefined|NaN/);if(lang!=='ru'&&lang!=='uk')assert.doesNotMatch(root.textContent,/\p{Script=Cyrillic}/u);return root.textContent}
 return {w:dom.window,doc,$:s=>doc.querySelector(s),wait,clean,click:async a=>{const b=doc.querySelector(`[data-a^="${a}"]`);assert(b,a);b.click();await wait();clean()}}
}

test('an invitation link fills in the code, and a closed account sees why',async t=>{
 const boss=await page('boss','cs',t);await boss.click('account');await boss.click('more');await boss.click('invites');await boss.click('invites:on')
 const code=boss.$('#modal input').value;assert.match(code,/^\w{8}$/);assert(boss.$('#modal').textContent.includes('Nový kód'))
 for(const lang of ['cs','ru','uk','en']){
  const guest=await page('guest-'+lang,lang,t,{path:'/api/campus#join/'+code}),f=guest.$('#settings')
  assert.equal(f.elements.invite.value,code);guest.clean();assert.equal(guest.w.location.hash,'')
  if(lang!=='en')continue
  f.elements.name.value='Guest';f.elements.home.value='FF';f.elements.invite.value='WRONG'
  await f.onsubmit({preventDefault(){}});assert.match(guest.$('#error').textContent,/code does not work/)
  f.elements.invite.value=code;await f.onsubmit({preventDefault(){}});await guest.wait();assert(guest.$('body.feedView'))
  await guest.click('create');guest.$('#dialogform textarea').value='from a guest';await guest.$('#dialogform').onsubmit({preventDefault(){},currentTarget:guest.$('#dialogform')});await guest.wait()
  const post=(await plain('boss')).posts.find(p=>p.text==='from a guest');await run('alice',{op:'report',kind:'post',id:post.id})
  const watch=await page('boss','en',t);assert(+watch.$('#profile .badge').textContent>=1,'the moderator sees reports on every page')
  await watch.click('account');await watch.click('more');await watch.click('reports');await watch.click('ban:post:'+post.id);await watch.click('close')
  await watch.click('closedList');assert.match(watch.$('#modal').textContent,/Guest/)
  await guest.w.eval('0');await guest.click('feed');await guest.wait()
  assert.match(guest.$('#closed').textContent,/Access closed/);guest.$('#eraseClosed').click();assert.match(guest.$('#modal').textContent,/Delete permanently/)
 }
 await run('boss',{op:'invite',on:false})
})

test('the settings offer a backup passkey and a newer app',async t=>{
 const web=await page('alice','cs',t);await web.click('account');await web.click('more');await web.click('keys');assert.match(web.$('#modal').textContent,/přihlašuješ se přes Google/)
 await web.click('close');await web.click('install');assert.deepEqual([...web.doc.querySelectorAll('.appLinks a')].map(a=>a.href.split('/').at(-1)),['Folio-Campus-Android.apk','Folio-Campus-Mac.dmg','Folio-Campus-Windows-Setup.exe'])
 for(const [version,old] of [['6.3.1',true],['7.6.0',true],['7.6.1',false],['8.0.0',false]]){
  const phone=await page('alice','en',t,{agent:'Mozilla/5.0 (Linux; Android 15; wv) FolioApp/'+version});await phone.click('account');await phone.click('more')
  assert.equal(!!phone.$('.updateCard'),old,version);assert(!phone.$('[data-a=keys]'))
 }
})

test('inside Instagram the sign-in page explains how to get out',async t=>{
 for(const [agent,intent] of [['Mozilla/5.0 (iPhone) AppleWebKit Mobile Instagram 300.0',false],['Mozilla/5.0 (Linux; Android 15; wv) Instagram 300.0 Android',true]])for(const lang of ['cs','ru','uk','en']){
  const p=await page('',lang,t,{path:'/?join=ABCD2345',agent});p.clean()
  assert.equal(p.$('#escape').hidden,false);assert.equal(p.$('#googleLogin').hidden,true);assert.equal(p.$('#escapeOpen').hidden,!intent)
  assert.equal(p.$('#escapeOpen').href,'intent://folio-campus.vercel.app/#join/ABCD2345#Intent;scheme=https;end')
 }
 const usual=await page('','en',t,{path:'/#join/ABCD2345'});assert.equal(usual.$('#escape').hidden,true);assert.equal(usual.$('#create').hidden,false);assert.match(usual.$('#invited').textContent,/invited/)
})

test('feedback reaches only the moderator, has a limit and goes when it is done',async()=>{
 const text='The menu is empty',r=await run('late',{op:'feedback',text,about:'iPhone · Safari'})
 assert.equal(r.notes,undefined);assert.doesNotMatch(JSON.stringify(await run('alice')),/The menu is empty/)
 const boss=await run('boss'),note=boss.notes[0];assert.equal(note.text,text);assert.equal(note.about,'iPhone · Safari');assert.equal(boss.authors[note.who].name,'late')
 assert.equal((await call('late',{op:'feedback',text:'  '})).status,400);assert.equal((await call('late',{op:'noted',id:note.id})).status,403)
 assert.equal((await call('stranger',{op:'feedback',text})).status,403)
 let last;for(let i=0;i<11;i++)last=await call('late',{op:'feedback',text:'again '+i});assert.equal(last.status,429)
 const left=await run('boss',{op:'noted',id:note.id});assert(!left.notes.some(n=>n.id===note.id));assert(left.notes.length)
})

test('a full feedback list drops the oldest note and still takes a new one',async()=>{
 for(let p=0;p<21;p++){
  assert.equal((await call('fb'+p,join('fb'+p))).status,200)
  for(let i=0;i<10;i++)await run('fb'+p,{op:'feedback',text:'note '+p+'.'+i})
 }
 const {notes}=await run('boss',{op:'noted',id:'none'})
 assert.equal(notes.length,200);assert.equal(notes[0].text,'note 20.9');assert(!notes.some(n=>n.text==='note 0.0'))
})

test('strangers with many addresses cannot close the door for people who have an account',async()=>{
 const old=authenticator(origin),fresh=authenticator(origin)
 assert.equal((await enter(old,'register','10.7.0.1')).status,200)
 assert.equal((await enter(fresh,'register','10.7.0.1')).status,200)
 const counter='hit:'+createHash('sha256').update('key').digest('base64url')
 await redisRun('SET',counter,'1500')
 try{
  const junk=await enter(authenticator(origin),'login','10.7.0.2');assert.equal(junk.status,429,'unknown keys share one limit')
  assert.equal((await enter(old,'login','10.7.0.3')).status,200,'a key that has opened an account does not')
  await redisRun('DEL','known:credentials/'+hash(old.get({challenge:'x'}).id))
  assert.equal((await enter(old,'login','10.7.0.3')).status,429)
 }finally{await redisRun('DEL',counter)}
 assert.equal((await enter(old,'login','10.7.0.3')).status,200)
})

test('one account cannot wear the storage out by itself',async()=>{
 await run('busy',join('busy'))
 const spend=async(name,n)=>redisRun('SET','hit:'+createHash('sha256').update(name+':busy').digest('base64url'),String(n))
 await spend('write',799);await run('busy',{op:'post',name:'busy',cat:'life',text:'the last one today'})
 const r=await call('busy',{op:'post',name:'busy',cat:'life',text:'one too many'});assert.equal(r.status,429);assert.equal((await r.json()).error,'wait')
 assert.equal((await call('busy')).status,200,'reading still works');await spend('write',0)
 await spend('rotate',10);assert.equal((await call('busy',{},'/sessions')).status,429);await spend('rotate',0)
 await spend('keys',60);assert.equal((await call('busy',{op:'list'},'/keys')).status,429);await spend('keys',0)
 await spend('erase',5);assert.equal((await call('busy',{confirm:true},'/account')).status,429);await spend('erase',0)
 assert((await plain('busy')).profile,'the account is still there')
})

test('a flood of requests stops before it reaches the storage',async()=>{
 const real=redis.run;let asked=0
 const statuses=[]
 const cookie=session('flood')
 redis.run=async(...c)=>{asked++;return real(...c)}
 try{
  for(let i=0;i<905;i++)statuses.push((await raw('op=status',{cookie,ip:'10.8.0.1'})).status)
  assert.equal(statuses.filter(x=>x===200).length,900);assert.equal(statuses.at(-1),429);assert(asked<=1000)
  asked=0;const strangers=[];for(let i=0;i<305;i++)strangers.push((await raw('op=status',{ip:'10.8.0.2'})).status)
  assert.equal(strangers.filter(x=>x===200).length,300);assert.equal(strangers.at(-1),429);assert.equal(asked,0)
 }finally{redis.run=real}
 assert.equal((await raw('op=status',{ip:'10.8.0.3'})).status,200);assert.equal((await raw('op=status',{cookie:session('alice'),ip:'10.8.0.1'})).status,200)
})

test('nobody can work out a profile from the number of an account',async()=>{
 const ref=(await plain('alice')).authors[0].ref,plainHash=createHash('sha256').update('public-profile:alice').digest('base64').replaceAll('/','_').slice(0,24)
 assert.match(ref,/^[\w+=]{24}$/);assert.notEqual(ref,plainHash)
})
