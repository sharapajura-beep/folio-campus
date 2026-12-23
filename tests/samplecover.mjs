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
for(const [name,home] of [['test','FF'],['Marek','PedF']])await call(name,{op:'profile',home,name,follow:['PedF']})
const post={op:'post',name:'Marek',text:'Kde se nejlíp učí před zkouškou?',cat:'study',hidden:true,options:['Knihovna','Kavárna','Doma']}
await call('Marek',{...post,options:['a','A']},400)
let id=(await call('Marek',post)).posts[0].id
await call('Marek',{op:'comment',id,text:'Díky!',name:'Marek'})
let read=await call('test')
assert(!JSON.stringify(read).includes('Marek'));assert.equal(read.posts[0].comments[0].who,null)
await call('test',{op:'likes',id})
assert.equal((await call('test',{op:'down',id})).posts[0].score,-1)
await call('test',{op:'down',id})
await call('test',{op:'ballot',id,option:5},400)
await call('test',{op:'ballot',id,option:2})
await call('Marek',{op:'ballot',id,option:0})
assert.deepEqual((await call('test',{op:'ballot',id,option:1})).posts[0].poll.map(x=>x.count),[1,1,0])
await call('test',{op:'post',text:'Kdo má zítra čas na kafe u Karolina?',name:'test',cat:'life'})
console.log('Social OK')
if(process.argv[2]==='preview'){
 http.createServer(async(req,res)=>{
 const body=[];for await(const b of req)body.push(b)
 const r=await w.fetch(new Request('http://'+req.headers.host+(new URL(req.url,'http://localhost').searchParams.get('path')||req.url),{headers:{...req.headers,'oai-authenticated-user-id':'test'},method:req.method,body:body.length?Buffer.concat(body):undefined}),env)
 if(req.url==='/'){
  const html=await r.text()
  res.setHeader('content-type','text/html')
  res.end(html.replace('</body>', `<button style="position:fixed;left:2px;bottom:2px;z-index:99" id="sampleUpload">Test PNG</button><script>
  document.getElementById('sampleUpload').onclick=async()=>{
    document.querySelector('.coverChange').click()
    const files=new DataTransfer()
    files.items.add(new File([await (await fetch('/192.png')).blob()],'sample.png',{type:'image/png'}))
    const input=document.getElementById('coverFile')
    input.files=files.files;input.dispatchEvent(new Event('change'))
  }</script></body>`))
  return
 }
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
 }).listen(4272,'127.0.0.1',()=>console.log("http://127.0.0.1:4272"))
}
