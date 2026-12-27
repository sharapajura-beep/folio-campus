import test from 'node:test'
import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {log,run as raw} from './redis-mock.mjs'
import {lock,redis,unlock} from '../lib/redis.js'
import {cached} from '../lib/cache.js'
import {chatStore} from '../lib/chat-store.js'
process.env.FOLIO_TOTP_KEY=Buffer.alloc(32,1).toString('base64')
const FEED='pilot-v1.json',DUMP='redis-v1.json',files=new Map();let writes=0
const blob={
 get:async k=>files.get(k)??null,
 async put(k,body,o={}){
  if(!o.overwrite&&files.get(k)?.etag!==o.onlyIf?.etagMatches)return null
  writes++;const f={etag:randomUUID(),body,json:async()=>JSON.parse(body)};files.set(k,f);return f
 },
 delete:async keys=>{for(const k of [keys].flat())files.delete(k)}
}
const file=(etag,data)=>({etag,body:JSON.stringify(data),json:async()=>data})
files.set(FEED,file('"feed"',{n:1}));files.set('libraries/ann.json',file('"old"',{papers:['first']}))
// A real Redis answers SCAN in parts.
async function everything(){
 let at='0';const keys=new Set()
 do{const [next,found]=await raw('SCAN',at,'COUNT',1000);for(const k of found)keys.add(k);at=String(next)}while(at!=='0')
 return [...keys]
}
const lose=async()=>{const keys=await everything();if(keys.length)await raw('DEL',...keys)}
const library=async s=>(await (await s.get('libraries/ann.json')).json()).papers

test('chats and libraries come back after Redis loses everything',async()=>{
 const s=cached(blob);await s.get(FEED)
 assert.deepEqual(await library(s),['first'])
 writes=0
 for(let i=0;i<5;i++){const old=await s.get('libraries/ann.json');assert(await s.put('libraries/ann.json',JSON.stringify({papers:['first',i]}),{onlyIf:{etagMatches:old.etag}}))}
 assert.equal(writes,0,'saving a paper costs no write in Blob')
 assert.equal(await s.put('libraries/ann.json','{}',{onlyIf:{etagMatches:'"old"'}}),null,'an old version cannot win')
 assert.equal(await s.get('libraries/new.json'),null)
 assert(await s.put('libraries/new.json','{"papers":[]}',{onlyIf:{etagDoesNotMatch:'*'}}));assert.equal(await s.put('libraries/new.json','{}',{onlyIf:{etagDoesNotMatch:'*'}}),null)
 for(let i=0;i<45;i++)await chatStore.put('chat/'+i,{text:'message '+i},'',180)
 await chatStore.mark([['ann','one','set',2]])
 await redis.run('DEL','dump:pause');await s.glance('ann')
 assert(files.has(DUMP));assert(!files.get(DUMP).body.includes('message'))
 const before=files.get(DUMP).etag;await s.glance('ann');await s.get(FEED);assert.equal(files.get(DUMP).etag,before,'twice a day is enough')
 for(const first of ['glance','library','feed']){
  await lose()
  const fresh=cached(blob)
  if(first==='glance')assert.equal((await fresh.glance('ann')).box.one,2)
  if(first==='feed')await fresh.get(FEED)
  assert.deepEqual(await library(fresh),['first',4],first)
  assert.equal((await chatStore.get('chat/44')).data.text,'message 44');assert.equal((await chatStore.inbox('ann')).one,2)
 }
})
test('a copy made during account deletion does not survive it',async()=>{
 const s=cached(blob),started=Promise.withResolvers(),resume=Promise.withResolvers()
 const slow=cached({...blob,async put(...a){if(a[0]===DUMP){started.resolve();await resume.promise}return blob.put(...a)}})
 await redis.run('DEL','dump:pause');const making=slow.get(FEED);await started.promise
 await chatStore.delete(['chat/1']);await s.delete('libraries/ann.json');await s.forgetCopies()
 resume.resolve();await making
 assert(!files.has(DUMP));assert(!files.has('libraries/ann.json'))
 await s.get(FEED);assert(files.has(DUMP),'the next visit makes a new one')
 await lose();await cached(blob).get(FEED);assert.equal(await chatStore.get('chat/1'),null);assert(await chatStore.get('chat/2'));assert.equal(await s.get('libraries/ann.json'),null)
})
test('an unreadable copy is kept and reported, and the feed still works',async t=>{
 t.mock.method(console,'error',()=>{})
 files.set(DUMP,file('"x"',{sealed:Buffer.alloc(40).toString('base64')}));await lose()
 const s=cached(blob);assert.equal((await (await s.get(FEED)).json()).n,1)
 assert.equal(files.get(DUMP).etag,'"x"');assert.equal(await s.healthy(),false)
})
test('a check for news still costs one command',async()=>{
 const s=cached(blob);await redis.run('DEL','backup:trouble');await s.glance('ann');log.length=0
 await s.glance('ann');assert.deepEqual(log.map(c=>c[0]),['MGET'])
})

const day=86400000
async function freshStore(){
 await lose()
 files.clear()
 files.set(FEED,file('"feed"',{n:1}))
 const store=cached(blob)
 await store.get(FEED)
 return store
}
async function snapshot(store){
 await raw('DEL','dump:pause')
 await store.get(FEED)
 return files.get(DUMP)
}
const contents=copy=>JSON.parse(unlock(DUMP,JSON.parse(copy.body).sealed))
const archive=rows=>file(randomUUID(),{sealed:lock(DUMP,JSON.stringify(rows))})

test('two recoveries keep individual deadlines and leave permanent records permanent',async()=>{
 const store=await freshStore()
 await chatStore.put('chat/a',{at:Date.now()},'',1)
 await chatStore.put('page/a/0',{messages:[]},'',2)
 await chatStore.mark([['ann','a','set',1]])
 assert.equal(await store.get('libraries/ann.json'),null)
 await store.put('libraries/ann.json','{"papers":["saved"]}',{onlyIf:{etagDoesNotMatch:'*'}})
 const deadlines=new Map()
 for(const key of await everything()){
  if(/^(im|lib|box):/.test(key))deadlines.set(key,await raw('PEXPIRETIME',key))
 }
 assert.equal(deadlines.size,4)
 for(const [key,deadline] of deadlines)if(!key.startsWith('im:'))assert.equal(deadline,-1)
 assert(deadlines.get('im:chat/a')<deadlines.get('im:page/a/0'))
 const copy=await snapshot(store)
 assert.equal(contents(copy).find(([key])=>key==='im:chat/a')[2],deadlines.get('im:chat/a'))
 for(let i=0;i<2;i++){
  await lose()
  const restored=cached(blob)
  await restored.get(FEED)
  for(const [key,deadline] of deadlines)assert.equal(await raw('PEXPIRETIME',key),deadline,key)
  assert.deepEqual(await library(restored),['saved'])
  assert.equal((await chatStore.inbox('ann')).a,1)
 }
})

test('restore skips expired data and never replaces a newer record',async()=>{
 const store=await freshStore()
 await chatStore.put('chat/old',{text:'old'},'',1)
 await chatStore.put('chat/new',{text:'before'},'',1)
 const rows=contents(await snapshot(store))
 rows.find(([key])=>key==='im:chat/old')[2]=Date.now()-1
 files.set(DUMP,archive(rows))
 await lose()
 await chatStore.put('chat/new',{text:'after'},'',3)
 const deadline=await raw('PEXPIRETIME','im:chat/new')
 await cached(blob).get(FEED)
 assert.equal(await chatStore.get('chat/old'),null)
 assert.equal((await chatStore.get('chat/new')).data.text,'after')
 assert.equal(await raw('PEXPIRETIME','im:chat/new'),deadline)
})

test('legacy pairs use the last activity or the upload date, then migrate once',async()=>{
 const store=await freshStore(),now=Date.now()
 await chatStore.put('chat/a',{at:now-179*day},'',1)
 await chatStore.put('page/a/0',{messages:[{at:now-181*day}]},'',1)
 await chatStore.put('reports',[],'',1)
 await store.put('libraries/ann.json','{"papers":["legacy"]}',{})
 const legacy=contents(await snapshot(store)).map(([k,v])=>[k,v])
 files.set(DUMP,{...archive(legacy),uploadedAt:new Date(now-2*day)})
 await lose()
 const restored=cached(blob)
 await restored.get(FEED)
 assert.equal(await raw('PEXPIRETIME','im:chat/a'),now+day)
 assert.equal(await raw('PEXPIRETIME','im:reports'),now+178*day)
 assert.equal(await chatStore.get('page/a/0'),null)
 assert.deepEqual(await library(restored),['legacy'])
 assert.equal(contents(files.get(DUMP)).find(([k])=>k==='im:chat/a')[2],now+day)
})

test('an empty snapshot retires the last record, a failed scan keeps the previous copy',async t=>{
 const store=await freshStore()
 await chatStore.put('chat/only',{text:'last'},'',1)
 const previous=await snapshot(store)
 await chatStore.delete(['chat/only'])
 const run=t.mock.method(redis,'run',async(...c)=>{
  if(c[0]==='SCAN')throw Error('offline')
  return raw(...c)
 })
 t.mock.method(console,'error',()=>{})
 assert.equal(await snapshot(store),previous)
 assert.equal(await store.healthy(),false)
 run.mock.restore()
 assert.deepEqual(contents(await snapshot(store)),[])
 await lose()
 await cached(blob).get(FEED)
 assert.equal(await chatStore.get('chat/only'),null)
})

test('a Redis reset in the middle of a scan cannot erase the last good copy',async t=>{
 const store=await freshStore()
 await chatStore.put('chat/one',{at:Date.now()},'',1)
 const previous=await snapshot(store)
 t.mock.method(redis,'run',async(...c)=>{
  if(c[0]==='SCAN')await lose()
  return raw(...c)
 })
 assert.equal(await snapshot(store),previous)
})
