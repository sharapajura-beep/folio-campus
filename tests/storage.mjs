import {bucket} from '../lib/storage.js'
import {randomUUID} from 'node:crypto'
import assert from 'node:assert/strict'
const k='checks/'+randomUUID()
if(!process.env.BLOB_READ_WRITE_TOKEN)throw Error('Missing storage config')
let created=false
try{
 assert.equal(await bucket.get(k),null)
 created=!!await bucket.put(k,'{"check":1}')
 assert(created)
 const v=await bucket.get(k)
 assert.equal((await v.json()).check,1)
 assert(v.etag)
 assert(await bucket.put(k,'{"check":2}',{onlyIf:{etagMatches:v.etag}}))
 assert.equal((await (await bucket.get(k)).json()).check,2)
 // Files over 1 KB used to come back compressed, with a tag that writes reject.
 for(const size of [900,1100,5000,200000]){
  const before=await bucket.get(k)
  assert(await bucket.put(k,JSON.stringify({text:'a'.repeat(size)}),{onlyIf:{etagMatches:before.etag}}),'write '+size)
  const after=await bucket.get(k)
  assert(!after.etag.startsWith('W/'))
  assert.equal((await after.json()).text.length,size)
  assert.equal(await bucket.put(k,'{}',{onlyIf:{etagMatches:before.etag}}),null,'stale write '+size)
 }
 assert(await bucket.put(k,'{}',{onlyIf:{etagMatches:(await bucket.get(k)).etag}}))
 console.log('Private read, create, conditional update OK')
} catch(e){console.error(e.name,e.code, String(e.message).split('https:')[0].slice(0,100));process.exitCode=1}
finally{if(created){await bucket.delete(k);console.log('Cleaned up')}}
