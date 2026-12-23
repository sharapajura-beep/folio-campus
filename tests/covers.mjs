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
 const req=new Request("https://pilot.local/feed",{method:a?'POST':'GET',headers:{"oai-authenticated-user-id":u,"content-type":"application/json","x-folio":"1"},body:a?JSON.stringify(a):undefined})
 const r=await w.fetch(req,env);assert.equal(r.status,status);return r.json()
}
import fs from 'node:fs'
const jpeg=fs.readFileSync(process.argv[2])
const file='data:image/jpeg;base64,'+jpeg.toString('base64')
const profile={op:'profile',name:'Test',home:'FF',follow:[]}
await call('a',{op:'cover',file},403)
for(const name of ['a','b'])await call(name,{...profile,name})
await call('a',{op:'post',name:'a',text:'Book',cat:'study'})
await call('a',{op:'cover',theme:'invalid'},400)
await call('a',{op:'cover',file:'not jpeg'},400)
const first=(await call('a',{op:'cover',file})).profile.cover
assert(first)
const media=await w.fetch(new Request('https://pilot.local/photo/'+first,{headers:{'oai-authenticated-user-id':'b'}}),env)
assert.deepEqual(Buffer.from(await media.arrayBuffer()),jpeg)
assert.equal((await call('a',profile)).profile.cover,first)
assert.equal((await call('b')).authors[1].cover,first)
await call('b',{op:'cover',uid:'a',theme:'waves'})
assert.equal((await call('a')).profile.cover,first)
const second=(await call('a',{op:'cover',file})).profile.cover
assert(!files.has('photos/'+first));assert(files.has('photos/'+second))
await call('a',{op:'cover',theme:'sunset'})
assert(!files.has('photos/'+second))
assert.equal((await call('a')).profile.theme,'sunset')
await call('a',{op:'cover',theme:''})
assert.equal((await call('a')).profile.theme,'')
console.log('Cover storage, privacy, replacement, reset OK')
