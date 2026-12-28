import test from 'node:test'
import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {log} from './redis-mock.mjs'
import {redis} from '../lib/redis.js'
import {cached} from '../lib/cache.js'
import {chatStore} from '../lib/chat-store.js'
process.env.FOLIO_TOTP_KEY=Buffer.alloc(32,1).toString('base64')
const FEED='pilot-v1.json',files=new Map();let writes=0,broken=false
const blob={
 get:async k=>files.get(k)??null,
 async put(k,body,{onlyIf}){
  if(files.get(k)?.etag!==onlyIf.etagMatches)return null
  writes++
  if(broken)throw Error('Blob is full')
  const f={etag:randomUUID(),body,json:async()=>JSON.parse(body)}
  files.set(k,f);return f
 },
 delete:async()=>{}
}
const saved=()=>JSON.parse(files.get(FEED).body).n
const read=async s=>{const o=await s.get(FEED);return {etag:o.etag,n:(await o.json()).n,stale:!!o.stale}}
const put=(s,n,etag,more={})=>s.put(FEED,JSON.stringify({n}),{onlyIf:{etagMatches:etag},...more})
files.set(FEED,{etag:'"blob"',body:'{"n":0}',json:async()=>({n:0})})

test('the feed moves to Redis, and Blob gets one copy an hour',async()=>{
 const a=cached(blob),b=cached(blob)
 const [x,y]=await Promise.all([read(a),read(b)])
 assert.deepEqual(x,y);assert.equal(writes,0)
 let {etag}=x
 for(let n=1;n<=20;n++)({etag}=await put(n%2?a:b,n,etag))
 assert.equal((await read(a)).n,20);assert.equal(writes,1);assert.equal(saved(),1)
 assert.equal(await put(a,99,x.etag),null,'an old version cannot win')
 const race=await Promise.all([1,2,3].map(n=>put(cached(blob),100+n,etag)))
 assert.equal(race.filter(Boolean).length,1)
 // An hour later even a reader brings the copy up to date.
 await redis.run('DEL','feed:pause')
 const now=(await read(b)).n
 assert.equal(writes,2);assert.equal(saved(),now)
 await redis.run('DEL','feed:pause');await read(a);assert.equal(writes,2,'nothing new, nothing to copy')
})
test('account deletion is copied at once, and a failed copy is repeated',async()=>{
 const s=cached(blob);await redis.run('SET','feed:pause','1','EX',3600)
 let {etag}=await put(s,200,(await read(s)).etag);assert.notEqual(saved(),200)
 ;({etag}=await put(s,201,etag,{backup:true}));assert.equal(saved(),201)
 const real=console.error;console.error=()=>{};broken=true
 try{await redis.run('DEL','feed:pause');({etag}=await put(s,202,etag))}finally{broken=false;console.error=real}
 assert.equal((await read(s)).n,202,'people notice nothing');assert.equal(saved(),201)
 await redis.run('DEL','feed:pause');await read(s);assert.equal(saved(),202)
})
test('without Redis the last copy can be read but not changed, and a lost feed comes back',async()=>{
 const s=cached(blob),{etag}=await read(s),real=redis.run,err=console.error
 redis.run=async()=>{throw Error('down')};console.error=()=>{}
 try{const old=await read(s);assert.equal(old.stale,true);assert.equal(old.n,saved());await assert.rejects(put(s,300,etag));await assert.rejects(s.glance('someone'))}
 finally{redis.run=real;console.error=err}
 await redis.run('DEL','feed:tag','feed:body','feed:kept')
 const back=await read(cached(blob));assert.equal(back.n,saved());assert(await put(s,301,back.etag))
})
test('a check for news costs one command, a message to a big group a few',async()=>{
 const s=cached(blob),people=Array.from({length:30},(_,i)=>'p'+i)
 await s.get('session-version/p1');await s.get('factor/none');await chatStore.mark(people.map(u=>[u,'chat','set',0]))
 log.length=0
 const seen=await s.glance('p1');assert(await seen.bucket.feedVersion())
 assert.equal(seen.box.chat,0);assert.deepEqual(log.map(c=>c[0]),['MGET'])
 log.length=0;await chatStore.mark(people.map(u=>[u,'chat','add',1]));assert.equal(log.length,1)
 await chatStore.mark([['p1','chat','add',1],['p1','other','set',4],['p2','chat','del']])
 assert.deepEqual(await chatStore.inbox('p1'),{v:4,chat:2,other:4});assert.deepEqual(await chatStore.inbox('p2'),{v:3})
 await chatStore.mark([['p3','chat','set',-1]]);await chatStore.mark([['p3','chat','add',1],['p3','new','add',1]])
 assert.deepEqual(await chatStore.inbox('p3'),{v:5,chat:-1},'hidden chats stay hidden')
})
test('an inbox from before 6.3.0 keeps its unread counts',async()=>{
 const {createHash}=await import('node:crypto'),old='inbox:'+createHash('sha256').update('veteran').digest('base64url')
 await redis.run('HSET',old,'v','7','one','3','two','0')
 await chatStore.mark([['veteran','one','add',1]])
 const {v,...counts}=await chatStore.inbox('veteran');assert.deepEqual(counts,{one:4,two:0});assert(v>7)
})

test('a late hourly copy cannot bring back an erased account',async()=>{
 const s=cached(blob),started=Promise.withResolvers(),resume=Promise.withResolvers()
 const slow=cached({...blob,async put(...args){
  started.resolve()
  await resume.promise
  return blob.put(...args)
 }})
 const {etag}=await read(s)
 await redis.run('DEL','feed:pause')
 const writing=put(slow,401,etag)
 await started.promise
 try{
  await put(s,402,(await read(s)).etag,{backup:true})
  assert.equal(saved(),402)
 }finally{resume.resolve()}
 await writing
 assert.equal(saved(),402)
})
test('deletion reports a failed backup and a later check retries it',async t=>{
 t.mock.method(console,'error',()=>{})
 const s=cached(blob),{etag}=await read(s)
 broken=true
 try{await assert.rejects(put(s,403,etag,{backup:true}),/Blob is full/)}finally{broken=false}
 assert.notEqual(saved(),403)
 await redis.run('DEL','feed:pause')
 await s.glance('p1')
 assert.equal(saved(),403)
})

test('losing just the version key preserves changes since the last snapshot',async()=>{
 const s=cached(blob)
 await redis.run('SET','feed:pause','1','EX',3600)
 const {etag}=await put(s,501,(await read(s)).etag)
 assert.notEqual(saved(),501)
 await redis.run('DEL','feed:tag')
 const fresh=cached(blob)
 assert.deepEqual(await read(fresh),{etag,n:501,stale:false})
 assert(await put(fresh,502,etag))
})

test('a capped counter leaves room when an oversize increment is rejected',async()=>{
 assert.equal(await chatStore.hit('quota-test',60,11500,12000),11500)
 assert.equal(await chatStore.hit('quota-test',60,1000,12000),12001)
 assert.equal(await chatStore.hit('quota-test',60,500,12000),12000)
 assert.equal(await chatStore.hit('quota-test',60,1,12000),12001)
})
