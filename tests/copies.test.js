import test from 'node:test'
import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {log,run as raw} from './redis-mock.mjs'
import {redis} from '../lib/redis.js'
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
