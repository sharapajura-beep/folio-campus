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
for(const name of ['a','b','c'])await call(name,{op:'profile',name,home:name==='a'?'PedF':'FF',follow:[]})
for(const kind of ['group','study','event']){
 const req={op:'organize',kind,title:'Study',place:'Library',limit:2,start:Date.now()+60000}
 await call('a',{...req,limit:0},400)
 if(kind!=='group')await call('a',{...req,start:1},400)
 const {id}=(await call('a',req)).activities[0]
 assert.equal((await call('b')).activities[0].people.length,0)
 const results=await Promise.all(['b','c'].map(async name=>{try{await call(name,{op:'attend',id});return name}catch(err){assert.equal(err.actual,409);return null}}))
 assert.equal(results.filter(Boolean).length,1)
 const member=results.find(Boolean)
 assert.equal((await call(member,{op:'attend',id})).activities[0].count,2)
 await call(member,{op:'cancelActivity',id},403)
 await call('a',{op:'withdraw',id},403)
 await call(member,{op:'withdraw',id})
 assert.equal((await call('a')).activities[0].count,1)
 assert.equal((await call('a',{op:'cancelActivity',id})).activities.length,0)
}
console.log('Board API OK')
