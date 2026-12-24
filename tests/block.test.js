import test from 'node:test'
import assert from 'node:assert/strict'
import {createHmac,randomUUID} from 'node:crypto'
import api from '../api/campus.js'
import {bucket} from '../lib/storage.js'

const origin='https://folio-campus.vercel.app',files=new Map()
Object.assign(process.env,{FOLIO_SESSION_KEY:randomUUID(),FOLIO_TOTP_KEY:Buffer.alloc(32,1).toString('base64'),BLOB_READ_WRITE_TOKEN:'mock',FOLIO_ADMIN_ID:'boss'})
bucket.get=async k=>files.get(k)??null
bucket.put=async(k,body,{onlyIf={}}={})=>{
 if(onlyIf.etagMatches?files.get(k)?.etag!==onlyIf.etagMatches:files.has(k))return null
 const file={etag:randomUUID(),body,json:async()=>JSON.parse(body)}
 files.set(k,file);return file
}
bucket.delete=async keys=>{for(const k of [keys].flat())files.delete(k)}
const session=uid=>{
 const raw=Buffer.from(JSON.stringify({uid,exp:Date.now()+3600000})).toString('base64url')
 return '__Host-folio='+raw+'.'+createHmac('sha256',process.env.FOLIO_SESSION_KEY).update('folio'+raw).digest('base64url')
}
const call=(uid,body,path='/feed')=>api.fetch(new Request(origin+'/api/campus?op=app&path='+path,{method:body?'POST':'GET',headers:{cookie:session(uid),origin,'x-folio':'1','content-type':'application/json'},body:body?JSON.stringify(body):undefined}))
const run=async(uid,body,path)=>{const r=await call(uid,body,path);assert.equal(r.status,200,body?.op);return r.json()}
const db=()=>JSON.parse(files.get('pilot-v1.json').body)
const ref=(state,name)=>state.authors.find(a=>a.name===name)?.ref

async function setup(){
 files.clear()
 for(const uid of ['alice','bob','carol','boss'])await run(uid,{op:'profile',name:uid,home:'FF',follow:[]})
 const post=async(uid,text,hidden)=>(await run(uid,{op:'post',name:uid,cat:'life',text,hidden})).posts[0].id
 const ids={alice:await post('alice','from alice'),bob:await post('bob','from bob'),secret:await post('bob','bob in secret',true),carol:await post('carol','from carol')}
 await run('bob',{op:'comment',id:ids.carol,name:'bob',text:'bob comments'})
 await run('bob',{op:'comment',id:ids.secret,name:'bob',text:'bob on his secret post'})
 await run('bob',{op:'story',text:'bob story'})
 const start=Date.now()+1e8
 ids.event=(await run('bob',{op:'organize',kind:'study',title:'bob event',place:'P',limit:5,start})).activities[0].id
 ids.party=(await run('alice',{op:'organize',kind:'study',title:'alice event',place:'P',limit:5,start})).activities[0].id
 await run('alice',{op:'attend',id:ids.event});await run('bob',{op:'attend',id:ids.party})
 return ids
}

test('blocking hides both people from each other and nobody else',async()=>{
 const ids=await setup(),before=await run('alice')
 const after=await run('alice',{op:'block',ref:ref(before,'bob')})
 assert.deepEqual(after.blocked.map(x=>x.name),['bob'])
 assert.deepEqual(after.posts.map(p=>p.id).sort(),[ids.alice,ids.carol,ids.secret].sort())
 assert.equal(after.posts.find(p=>p.id===ids.carol).comments.length,0)
 assert.equal(after.stories.length,0)
 assert.deepEqual(after.activities.map(x=>[x.id,x.count]),[[ids.party,1]])
 assert.equal(ref(after,'bob'),undefined)
 const bob=await run('bob')
 assert(!bob.posts.some(p=>p.id===ids.alice));assert.deepEqual(bob.blocked,[]);assert.equal(ref(bob,'alice'),undefined)
 assert.equal((await run('carol')).posts.length,4)
 for(const [uid,body] of [['bob',{op:'comment',id:ids.alice,name:'bob',text:'x'}],['bob',{op:'likes',id:ids.alice}],['bob',{op:'attend',id:ids.party}],['alice',{op:'comment',id:ids.bob,name:'alice',text:'x'}]])assert.equal((await call(uid,body)).status,404,body.op)
})

test('blocking does not reveal who wrote an anonymous post',async()=>{
 const ids=await setup(),before=await run('alice'),secret=s=>JSON.stringify(s.posts.find(p=>p.id===ids.secret))
 const after=await run('alice',{op:'block',ref:ref(before,'bob')})
 assert.equal(secret(after),secret(before))
 assert.equal((await call('alice',{op:'flags',id:ids.secret})).status,200)
})

test('unblocking restores the feed and bad targets are refused',async()=>{
 await setup();const before=await run('alice'),bob=ref(before,'bob')
 await run('alice',{op:'block',ref:bob});await run('alice',{op:'block',ref:bob})
 assert.deepEqual(db().blocks,{alice:['bob']})
 const after=await run('alice',{op:'unblock',ref:bob})
 assert.deepEqual(after.blocked,[]);assert.equal(after.posts.length,4);assert.deepEqual(db().blocks,{})
 for(const target of [ref(before,'alice'),'nobody',undefined])assert.equal((await call('alice',{op:'block',ref:target})).status,404)
 assert.equal((await call('alice',{op:'unblock',ref:bob})).status,404)
})

test('the admin still sees people who blocked them, and deletion clears block lists',async()=>{
 await setup();const bob=await run('bob')
 await run('bob',{op:'block',ref:ref(await run('bob',{op:'comment',id:bob.posts[0].id,name:'bob',text:'x'}),'carol')})
 await run('boss',{op:'post',name:'boss',cat:'life',text:'hello'})
 await run('bob',{op:'block',ref:ref(await run('bob'),'boss')})
 assert.equal((await run('boss')).posts.length,5)
 assert.equal((await run('bob')).posts.length,3)
 assert.equal(db().blocks.bob.length,2)
 assert.equal((await call('carol',{confirm:true},'/account')).status,200)
 assert.deepEqual(db().blocks.bob,['boss'])
 assert.equal((await call('bob',{confirm:true},'/account')).status,200)
 assert.deepEqual(db().blocks,{})
})
