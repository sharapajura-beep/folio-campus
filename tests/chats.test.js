import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash,createHmac,randomUUID} from 'node:crypto'
import {log} from './redis-mock.mjs'
import {redis} from '../lib/redis.js'
import api from '../api/campus.js'
import {bucket} from '../lib/storage.js'

const origin='https://folio-campus.vercel.app',files=new Map()
Object.assign(process.env,{FOLIO_SESSION_KEY:randomUUID(),FOLIO_TOTP_KEY:Buffer.alloc(32,1).toString('base64'),BLOB_READ_WRITE_TOKEN:'mock',FOLIO_ADMIN_ID:'boss'})
let reads=0
bucket.get=async k=>{reads++;return files.get(k)??null}
bucket.put=async(k,body,{onlyIf}={})=>{
 const old=files.get(k)
 if(onlyIf?.etagMatches&&old?.etag!==onlyIf.etagMatches||onlyIf?.etagDoesNotMatch&&old)return null
 const file={etag:randomUUID(),body,json:async()=>JSON.parse(body)};files.set(k,file);return file
}
bucket.delete=async keys=>{for(const k of [keys].flat())files.delete(k)}
const session=uid=>{const raw=Buffer.from(JSON.stringify({uid,exp:Date.now()+3600000})).toString('base64url');return '__Host-folio='+raw+'.'+createHmac('sha256',process.env.FOLIO_SESSION_KEY).update('folio'+raw).digest('base64url')}
const call=(uid,body,path='/chats',cookie=session(uid),extra={})=>api.fetch(new Request(origin+'/api/campus?op=app&path='+encodeURIComponent(path),{method:body?'POST':'GET',headers:{cookie,origin,'x-folio':'1','content-type':'application/json',...extra},body:body?JSON.stringify(body):undefined}))
const run=async(uid,body,path)=>{const r=await call(uid,body,path);assert.equal(r.status,200,uid+JSON.stringify(body)+await r.clone().text());return r.json()}
const refused=async(uid,body,status,error)=>{const r=await call(uid,body);assert.equal(r.status,status,JSON.stringify(body));if(error)assert.equal((await r.json()).error,error)}
const badge=async uid=>+(await call(uid,null,'/feed')).headers.get('x-folio-chats').split(':')[1]
let turn=0
// Fresh people for each test, so limits and chats never mix.
async function cast(...names){
 const suffix=' '+'abcdefghijklmnop'[turn++],who={}
 for(const n of names){const uid=n==='boss'?'boss':n+suffix;await run(uid,{op:'profile',name:n+suffix,home:'FF',follow:[]},'/feed');who[n]=uid}
 const ref=async(from,to)=>{const r=await run(who[from],{op:'find',q:to+suffix});return r.people[r.found[0]]?.ref}
 return {who,ref}
}
const texts=chat=>chat.messages.map(m=>m.text||m.event)

test('a stranger sends one request, and the chat starts after it is accepted',async()=>{
 const {who:{alice,bob},ref}=await cast('alice','bob')
 const to=await ref('alice','bob')
 assert.equal((await run(alice,{op:'with',ref:to})).chat,null)
 const {chat}=await run(alice,{op:'write',ref:to,text:'Hello Bob'})
 assert.equal(chat.state,'asked')
 await refused(alice,{op:'send',id:chat.id,text:'again'},409,'wait')
 await refused(alice,{op:'write',ref:to,text:'again'},409,'wait')
 await refused(alice,{op:'accept',id:chat.id},403)
 assert.equal(await badge(bob),1);assert.equal(await badge(alice),0)
 const list=(await run(bob,{op:'list'})).chats
 assert.equal(list[0].state,'request');assert.equal(list[0].unread,1);assert.equal(list[0].last.text,'Hello Bob')
 assert.deepEqual(texts((await run(bob,{op:'open',id:chat.id})).chat),['Hello Bob']);assert.equal(await badge(bob),0)
 assert.equal((await run(bob,{op:'accept',id:chat.id})).chat.state,'open')
 await run(alice,{op:'send',id:chat.id,text:'Thanks'});await run(bob,{op:'write',ref:await ref('bob','alice'),text:'Hi'})
 assert.deepEqual(texts((await run(alice,{op:'open',id:chat.id})).chat),['Hello Bob','Thanks','Hi'])
 await refused(alice,{op:'send',id:chat.id,text:'you faggot'},422,'words')
 await refused(alice,{op:'send',id:chat.id,text:'  '},400,'empty')
})

test('a declined request cannot be repeated and the asker is not told',async()=>{
 const {who:{alice,bob},ref}=await cast('alice','bob')
 const to=await ref('alice','bob'),{chat}=await run(alice,{op:'write',ref:to,text:'Hello'})
 await run(bob,{op:'decline',id:chat.id})
 assert.equal((await run(bob,{op:'list'})).chats.length,0);assert.equal(await badge(bob),0)
 assert.equal((await run(alice,{op:'list'})).chats[0].state,'asked')
 await refused(alice,{op:'write',ref:to,text:'Hello again'},409,'wait')
 // Bob can still change their mind.
 assert.equal((await run(bob,{op:'write',ref:await ref('bob','alice'),text:'Sorry'})).chat.state,'open')
 assert.equal((await run(bob,{op:'list'})).chats.length,1);assert.equal(await badge(alice),1)
})

test('after a declined request two friends can write to each other again',async()=>{
 const {who:{alice,bob},ref}=await cast('alice','bob')
 const {chat}=await run(alice,{op:'write',ref:await ref('alice','bob'),text:'Hello'})
 await run(bob,{op:'decline',id:chat.id})
 await run(alice,{op:'befriend',ref:await ref('alice','bob')},'/feed');await run(bob,{op:'befriend',ref:await ref('bob','alice')},'/feed')
 await run(alice,{op:'send',id:chat.id,text:'We are friends now'})
 const [seen]=(await run(bob,{op:'list'})).chats;assert.equal(seen.unread,1);assert.equal(seen.last.text,'We are friends now');assert.equal(await badge(bob),1)
})

test('outsiders see nothing, and nothing readable reaches Redis',async()=>{
 const {who:{alice,bob,eve},ref}=await cast('alice','bob','eve')
 const start=log.length,{chat}=await run(alice,{op:'write',ref:await ref('alice','bob'),text:'secret plan'})
 for(const op of ['open','accept','decline','leave','drop'])await refused(eve,{op,id:chat.id},op==='leave'?403:404)
 for(const more of [{op:'send',text:'x'},{op:'unsend',n:1},{op:'report',n:1},{op:'older',page:0},{op:'kick',ref:'x'}])await refused(eve,{id:chat.id,...more},404)
 for(const more of [{op:'rename',name:'x'},{op:'invite',refs:[await ref('eve','bob')]}])await refused(eve,{id:chat.id,...more},403)
 await refused(eve,{op:'reports'},403);await refused(eve,{op:'judge',id:chat.id,n:1},403)
 for(const id of ['reports','../x',5,'__proto__'])await refused(eve,{op:'open',id},404)
 await refused(eve,{op:'nonsense'},400)
 assert.equal((await call(alice,{op:'list'},'/chats','')).status,401)
 assert.equal((await call(alice,{op:'list'},'/chats',session(alice),{'x-folio':'0'})).status,403)
 const sent=JSON.stringify(log.slice(start))
 for(const word of ['secret plan',alice,bob])assert(!sent.includes(word),word)
})

test('blocking closes a chat for both and hides group messages',async()=>{
 const {who:{alice,bob,carol},ref}=await cast('alice','bob','carol')
 const bobRef=await ref('alice','bob'),{chat}=await run(alice,{op:'write',ref:bobRef,text:'Hi'})
 await run(bob,{op:'accept',id:chat.id})
 const group=(await run(carol,{op:'group',name:'Trip',refs:[await ref('carol','alice'),await ref('carol','bob')]})).chat
 await run(alice,{op:'accept',id:group.id});await run(bob,{op:'accept',id:group.id})
 await run(bob,{op:'send',id:chat.id,text:'unread'})
 await run(alice,{op:'block',ref:bobRef},'/feed')
 for(const u of [alice,bob]){await refused(u,{op:'open',id:chat.id},404);await refused(u,{op:'send',id:chat.id,text:'x'},404);assert.equal((await run(u,{op:'list'})).chats.filter(c=>c.kind==='direct').length,0)}
 assert.equal(await ref('bob','alice'),undefined);await refused(alice,{op:'write',ref:bobRef,text:'x'},404)
 const before=await badge(alice)
 await run(bob,{op:'send',id:group.id,text:'from bob'})
 assert.equal(await badge(alice),before)
 assert(!texts((await run(alice,{op:'open',id:group.id})).chat).includes('from bob'));assert(texts((await run(carol,{op:'open',id:group.id})).chat).includes('from bob'))
 await run(alice,{op:'unblock',ref:bobRef},'/feed');assert.equal((await run(alice,{op:'open',id:chat.id})).chat.messages.length,2)
})

test('groups: invitations, rights, leaving and passing ownership',async()=>{
 const {who:{alice,bob,carol},ref}=await cast('alice','bob','carol')
 const b=await ref('alice','bob'),c=await ref('alice','carol')
 await refused(alice,{op:'group',name:'x',refs:[]},400,'people');await refused(alice,{op:'group',name:'faggot',refs:[b]},422,'words')
 const {chat}=await run(alice,{op:'group',name:'Study',refs:[b]}),id=chat.id
 const invite=(await run(bob,{op:'open',id})).chat
 assert.equal(invite.state,'invite');assert.equal(invite.messages.length,0);await refused(bob,{op:'send',id,text:'x'},404);await refused(bob,{op:'older',id,page:0},404)
 await run(bob,{op:'accept',id})
 for(const more of [{op:'rename',name:'Mine'},{op:'invite',refs:[c]},{op:'kick',ref:await ref('bob','alice')},{op:'drop'}])await refused(bob,{id,...more},403)
 await run(alice,{op:'invite',id,refs:[c,b]});assert.equal(await badge(carol),1)
 await run(carol,{op:'decline',id});assert.equal((await run(carol,{op:'list'})).chats.length,0)
 await run(alice,{op:'invite',id,refs:[c]});await run(carol,{op:'accept',id})
 assert.equal((await run(alice,{op:'rename',id,name:'Exam'})).chat.name,'Exam')
 const after=(await run(alice,{op:'kick',id,ref:c})).chat;assert.equal(after.members.length,2);await refused(carol,{op:'open',id},404)
 await run(alice,{op:'leave',id});await refused(alice,{op:'open',id},404)
 const mine=(await run(bob,{op:'open',id})).chat;assert.equal(mine.mine,true)
 assert.deepEqual(texts(mine),['made','join','join','Exam','left','left'])
 await run(bob,{op:'drop',id});assert.equal((await run(bob,{op:'list'})).chats.length,0)
 assert.equal((await run(alice,{op:'group',name:'Alone',refs:[b]})).chat.members.length,1)
})

test('long chats are split into pages, and messages can be deleted and reported on any page',async()=>{
 const {who:{alice,bob,carol,boss},ref}=await cast('alice','bob','carol','boss')
 const {chat}=await run(alice,{op:'group',name:'Long',refs:[await ref('alice','bob'),await ref('alice','carol')]}),id=chat.id
 await run(bob,{op:'accept',id});await run(carol,{op:'accept',id})
 const {chatStore}=await import('../lib/chat-store.js')
 const hit=chatStore.hit;chatStore.hit=async()=>1
 try{for(let i=0;i<70;i++)await run(i%2?alice:bob,{op:'send',id,text:'m'+i})}finally{chatStore.hit=hit}
 const last=(await run(carol,{op:'open',id})).chat;assert.equal(last.older,0)
 const page=await run(carol,{op:'older',id,page:0});assert.equal(page.older,-1)
 assert.deepEqual([...page.messages,...last.messages].filter(m=>m.text).map(m=>m.text),Array.from({length:70},(_,i)=>'m'+i))
 const byBob=page.messages.find(m=>m.text==='m2'),recent=last.messages.at(-1)
 await refused(carol,{op:'unsend',id,n:byBob.n},403);await refused(bob,{op:'report',id,n:byBob.n},403)
 await run(carol,{op:'report',id,n:byBob.n});await run(carol,{op:'report',id,n:byBob.n});await run(alice,{op:'report',id,n:byBob.n})
 const {reports,people}=await run(boss,{op:'reports'});assert.equal(reports.length,1);assert.equal(reports[0].count,2);assert.equal(reports[0].text,'m2');assert.equal(people[reports[0].who].name,bob)
 await refused(boss,{op:'open',id},404)
 assert.equal((await run(boss,{op:'judge',id,n:byBob.n,remove:true})).reports.length,0)
 await run(alice,{op:'unsend',id,n:recent.n})
 assert(!(await run(carol,{op:'older',id,page:0})).messages.some(m=>m.text==='m2'));assert(!texts((await run(carol,{op:'open',id})).chat).includes('m69'))
 // Account deletion: Bob's messages go from every page, direct chats go completely.
 const direct=(await run(bob,{op:'write',ref:await ref('bob','carol'),text:'bye'})).chat.id
 await run(carol,{op:'report',id:direct,n:1});assert.equal((await run(boss,{op:'reports'})).reports.length,1)
 await run(bob,{confirm:true},'/account')
 const left=[...(await run(carol,{op:'older',id,page:0})).messages,...(await run(carol,{op:'open',id})).chat.messages]
 assert(left.some(m=>m.text==='m1')&&!left.some(m=>+m.text.slice(1)%2===0&&m.text));await refused(carol,{op:'open',id:direct},404);assert.equal((await run(boss,{op:'reports'})).reports.length,0)
 assert.equal((await run(carol,{op:'list'})).chats.length,1)
})

test('messages sent at the same moment are all kept',async()=>{
 const {who:{alice,bob},ref}=await cast('alice','bob')
 const {chat}=await run(alice,{op:'write',ref:await ref('alice','bob'),text:'Hi'});await run(bob,{op:'accept',id:chat.id})
 await Promise.all([1,2,3,4].flatMap(i=>[run(alice,{op:'send',id:chat.id,text:'a'+i}),run(bob,{op:'send',id:chat.id,text:'b'+i})]))
 const all=(await run(bob,{op:'open',id:chat.id})).chat.messages;assert.equal(all.length,9);assert.equal(new Set(all.map(m=>m.n)).size,9)
})

test('sending is limited, and an open page learns about new messages',async()=>{
 const {who:{alice,bob},ref}=await cast('alice','bob')
 const {chat}=await run(alice,{op:'write',ref:await ref('alice','bob'),text:'Hi'});await run(bob,{op:'accept',id:chat.id})
 const since=(await call(bob,{op:'list'})).headers.get('x-folio-chats').split(':')[0]
 const news=()=>call(bob,null,'/chats?quick=1&since='+since).then(r=>r.status)
 assert.equal(await news(),204)
 await run(alice,{op:'send',id:chat.id,text:'now'})
 assert.equal(await news(),200)
 let status;for(let i=0;i<22;i++)status=(await call(alice,{op:'send',id:chat.id,text:'x'+i})).status
 assert.equal(status,429)
})

test('hot records are read from Redis, changes show at once and an outage leaves the site readable',async()=>{
 const {who:{alice}}=await cast('alice')
 await redis.run('DEL','feed:pause');await run(alice,null,'/feed');reads=0
 for(let i=0;i<5;i++)await run(alice,null,'/feed')
 assert.equal(reads,0)
 const old=session(alice),r=await call(alice,{},'/sessions');assert.equal(r.status,200)
 assert.equal((await call(alice,null,'/feed',old)).status,401)
 const next=r.headers.get('set-cookie').split(';')[0],real=redis.run
 redis.run=async()=>{throw Error('down')}
 try{
  const feed=await call(alice,null,'/feed',next);assert.equal(feed.status,200);assert.equal(feed.headers.get('x-folio-chats'),null)
  assert.equal((await call(alice,null,'/feed',old)).status,401);assert.equal((await call(alice,{op:'list'},'/chats',next)).status,503)
  assert.equal((await call(alice,{op:'begin'},'/factor',next)).status,503);assert.equal((await call(alice,{},'/sessions',next)).status,503)
  assert.equal((await call(alice,{op:'post',name:'alice',cat:'life',text:'while down'},'/feed',next)).status,503,'nothing is saved to an old copy')
  reads=0;for(const path of ['/changes?quick=1&since=x','/chats?quick=1&since=x'])assert.equal((await call(alice,null,path,next)).status,503)
  assert.equal(reads,0,'open pages do not use up Blob')
 }finally{redis.run=real}
})

test('a slower writer never leaves an old copy behind',async()=>{
 const {cached}=await import('../lib/cache.js'),store=cached(bucket),key='factor/race'
 await store.put(key,'{"n":0}',{onlyIf:{etagDoesNotMatch:'*'}})
 for(let i=0;i<30;i++){
  const {etag}=await store.get(key)
  const won=await Promise.all([1,2,3].map(n=>store.put(key,JSON.stringify({n:i*10+n}),{onlyIf:{etagMatches:etag}})).concat(store.get(key)))
  assert.equal(won.slice(0,3).filter(Boolean).length,1);assert.deepEqual(await (await store.get(key)).json(),await files.get(key).json())
 }
})

test('warm API checks use one Redis command and still enforce revocation and 2FA',async()=>{
 const {who:{alice}}=await cast('alice')
 const res=await call(alice,null,'/feed'),tag=res.headers.get('x-feed-version')
 const since=res.headers.get('x-folio-chats').split(':')[0]
 const paths=['/changes?quick=1&since='+tag,'/chats?quick=1&since='+since]
 const old=session(alice)
 for(const path of paths){
  reads=0;log.length=0
  const check=await call(alice,null,path,old)
  assert.equal(check.status,204)
  assert.deepEqual(log.map(c=>c[0]),['MGET'])
  assert.equal(reads,0)
 }
 const rotated=await call(alice,{},'/sessions',old)
 const current=rotated.headers.get('set-cookie').split(';')[0]
 const {cached}=await import('../lib/cache.js')
 const key='factor/'+createHash('sha256').update(alice).digest('base64').replaceAll('/','_')
 await cached(bucket).put(key,'{"enabled":true}',{onlyIf:{etagDoesNotMatch:'*'}})
 for(const path of paths){
  assert.equal((await call(alice,null,path,old)).status,401)
  assert.equal((await call(alice,null,path,current)).status,428)
 }
})
