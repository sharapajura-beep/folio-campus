import w from '../lib/app.js'
import assert from 'node:assert/strict'
import http from 'node:http'
const files=new Map()
let rev=0
const env={FOLIO_TOTP_KEY:Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString("base64"),BUCKET:{
 get:async k=>files.get(k)||null,
 put:async(k,d,{onlyIf:c={},customMetadata}={})=>{
 if((c.etagMatches&&files.get(k)?.etag!==c.etagMatches)||(c.etagDoesNotMatch&&files.has(k)))return null
 const v={etag:String(++rev),body:d,json:async()=>JSON.parse(d),customMetadata};files.set(k,v);return v},
 delete:async k=>[k].flat().forEach(x=>files.delete(x))
}}
async function call(u,a,status=200){
 const req=new Request("https://pilot.local/shelf",{method:a?'POST':'GET',headers:{"oai-authenticated-user-id":u,"content-type":"application/json","x-folio":"1"},body:a?JSON.stringify(a):undefined})
 const r=await w.fetch(req,env);assert.equal(r.status,status);return r.json()
}
const one=await call('a',{op:'create',name:'English'})
let id=one.folders[0].id
await call('a',{op:'create',name:'english'},409)
const a={op:'save',name:'Czech',folders:[id],paper:{title:'Study',doi:'10.1/ABC'}}
const two=await call('a',a)
assert.equal(two.papers[0].folders.length,2)
assert.deepEqual(await call('b'),{folders:[],papers:[]})
await call('b',a,400)
const again=await call('a',{...a,name:'',folders:two.papers[0].folders,paper:{...a.paper,doi:'10.1/abc',id:'uk123'}})
assert.equal(again.papers.length,1);assert.equal(again.papers[0].id,'uk123')
assert.equal((await call('a',{op:'rename',name:'German',id})).folders[1].name,'German')
const after=await call('a',{op:'drop',id})
assert.equal(after.papers[0].folders.length,1)
await call('a',{op:'drop',id:two.folders[0].id})
assert.deepEqual((await call('a')).papers[0].folders,[])
assert.equal((await call('a',{op:'forget',id:after.papers[0].key})).papers.length,0)
console.log('Shelf ownership, deduplication, deletion and renaming OK')
