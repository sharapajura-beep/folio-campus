import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createFeedWatch} from '../lib/realtime.js'
const options={interval:15,timeout:250}
test('cross-worker updates use one shared check and detect missed writes',async()=>{
 let reads=0,version='first'
 const worker=createFeedWatch(async()=>{reads++;return version},options)
 const wait=()=>worker.watch('first',new AbortController().signal)
 const group=Array.from({length:20},wait)
 setTimeout(()=>version='next',6)
 for(const r of await Promise.all(group))assert.equal(r.status,200)
 assert.ok(reads<=2)
 assert.equal((await wait()).status,200)
})
test('disconnect, timeout, invalid version and storage errors settle requests',async()=>{
 const controller=new AbortController()
 const watcher=createFeedWatch(async()=>'one',{interval:10,timeout:45})
 const pending=watcher.watch('one',controller.signal)
 controller.abort()
 assert.equal((await pending).status,204)
 const {signal}=new AbortController()
 assert.equal((await watcher.watch('',signal)).status,400)
 assert.equal((await watcher.watch('one',signal)).status,204)
 const broken=createFeedWatch(async()=>{throw Error('offline')},options)
 assert.equal((await broken.watch('one',signal)).status,503)
})
