import test from 'node:test'
import assert from 'node:assert/strict'
import {MockAgent,getGlobalDispatcher,setGlobalDispatcher} from 'undici'
import {bucket,strongTag} from '../lib/storage.js'

// Exercise the installed Blob SDK without a storage account or any network access.
function storage(t){
 const original=getGlobalDispatcher(),agent=new MockAgent()
 agent.disableNetConnect()
 setGlobalDispatcher(agent)
 t.after(async()=>{setGlobalDispatcher(original);await agent.close()})
 process.env.BLOB_READ_WRITE_TOKEN='vercel_blob_rw_fixture_local'
 process.env.VERCEL_BLOB_API_URL='https://blob.invalid'
 process.env.VERCEL_BLOB_RETRIES='0'
 delete process.env.BLOB_STORE_ID
 return {agent,read:agent.get('https://fixture.private.blob.vercel-storage.com'),write:agent.get('https://blob.invalid')}
}

test('weak storage tags become usable for conditional writes',()=>{
 assert.equal(strongTag('W/"abc"'),'"abc"')
 assert.equal(strongTag('"abc"'),'"abc"')
 assert.equal(strongTag(''),'')
})

test('private reads preserve the upload date and conditional feed checks reuse the tag',async t=>{
 const {agent,read}=storage(t)
 const headers={'accept-encoding':'identity'},date='Mon, 03 Aug 2026 10:00:00 GMT'
 read.intercept({path:'/redis-v1.json?cache=0',headers}).reply(200,'{"ok":true}',{headers:{etag:'W/"a"','last-modified':date}})
 read.intercept({path:'/missing?cache=0'}).reply(404)
 read.intercept({path:'/pilot-v1.json?cache=0',headers}).reply(200,'{}',{headers:{etag:'W/"b"'}})
 read.intercept({path:'/pilot-v1.json?cache=0',headers:{'if-none-match':'"b"'}}).reply(304)
 const copy=await bucket.get('redis-v1.json')
 assert.equal(copy.uploadedAt.getTime(),Date.parse(date))
 assert.equal(copy.etag,'"a"')
 assert.deepEqual(await copy.json(),{ok:true})
 assert.equal(await bucket.get('missing'),null)
 assert.equal(await bucket.feedVersion(),'"b"')
 assert.equal(await bucket.feedVersion(),'"b"')
 agent.assertNoPendingInterceptors()
})

test('conditional writes distinguish a stale tag from success and deletion uses the selected keys',async t=>{
 const {agent,write}=storage(t)
 const pathname='pilot-v1.json',path='/?pathname='+pathname,method='PUT'
 write.intercept({path,method,headers:{'x-if-match':'"old"'}}).reply(412,{error:{code:'precondition_failed'}})
 write.intercept({path,method,headers:{'x-if-match':'"current"'}}).reply(200,{pathname,etag:'"next"'})
 const save=etagMatches=>bucket.put(pathname,'{}',{onlyIf:{etagMatches}})
 assert.equal(await save('"old"'),null)
 assert.equal((await save('"current"')).etag,'"next"')
 const urls=['photos/a','photos/b']
 let deleted
 write.intercept({method:'POST',path:'/delete'}).reply(200,async({body})=>{
  deleted=await new Response(body).json()
  return {}
 })
 await bucket.delete(urls)
 assert.deepEqual(deleted,{urls})
 agent.assertNoPendingInterceptors()
})
