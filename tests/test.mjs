process.env.FOLIO_ADMIN_ID='a'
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
if(process.argv[2]==='preview'){
 http.createServer(async(req,res)=>{
 const body=[];for await(const b of req)body.push(b)
 const r=await w.fetch(new Request('http://'+req.headers.host+req.url,{headers:{...req.headers,'oai-authenticated-user-id':'test'},method:req.method,body:body.length?Buffer.concat(body):undefined}),env)
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
 }).listen(4272,'127.0.0.1',()=>console.log("http://127.0.0.1:4272"))
}else{
 await call('',null,401)
 assert((await call('a')).admin)
 await call("a",{op:"profile",name:"Alex",home:"PedF",follow:["FF","PedF","bogus"]}); await call("b",{op:"profile",name:"B",home:"FF",follow:[]});assert.deepEqual((await call("a")).profile.follow,["FF"])
 await call('a',{op:'banner',title:'Test'})
 await call('b',{op:'banner',title:'oops'},403)
 assert.equal((await call('b')).banner.title,'Test')
 let p=(await call('a',{op:'post',name:'Alex',cat:'study',text:'Hi'})).posts[0],id=p.id
 assert.equal(p.fac,'PedF')
 await call('a',{op:'post',name:'Alex',cat:'study',text:'   '},400)
 await call('a',{op:'banner',title:'   '},400)
 await call('a',{op:'comment',id,text:'   ',name:'A'},400)
 await call('a',{op:'comment',id,text:'ok',name:'Other name'})
 assert.equal((await call('a')).name,'Alex')
 const c=(await call('a')).posts[0].comments[0]
 await call('a',{op:'uncomment',id,cid:c.id})
 await call('b',{op:'remove',id},403)
 await call('b',{op:'comment',id,name:'B',text:'ahoj'})
 await call('b',{op:'likes',id});await call('b',{op:'saves',id});await call('b',{op:'flags',id})
 let row=(await call('a')).posts[0];assert.equal(row.comments[0].by,'B');assert.equal(row.likes,1);assert(!row.saved);assert.equal(row.reports,1)
 for(let i=1;i<80;i++)await call('b',{op:'comment',id,name:'B',text:'ok'})
 await call('b',{op:'comment',id,name:'B',text:'over limit'},429)
 assert.equal((await call('a',{op:'remove',id})).posts.length,0)
 let html=await (await w.fetch(new Request('https://pilot.local/'),env)).text()
 new Function(html.split('<script>')[1].split('</script>')[0])
 const prof={op:'profile',name:'B',home:'FF',follow:['PedF'],bio:'Literature',social:{instagram:'@student',tiktok:'writer',facebook:'test.user',snapchat:'student1'}}
 await call('b',prof)
 await call('b',{...prof,social:{instagram:'http://wrong.test'}},400)
 const story=(await call('b',{op:'story',text:'Hi today'})).stories[0]
 const shared=await call('a')
 assert.equal(shared.authors[shared.stories[0].who].social.instagram,'student')
 assert.equal(shared.authors[shared.stories[0].who].bio,'Literature')
 assert(!('follow' in shared.authors[shared.stories[0].who]))
 assert.equal(story.until-story.at,86400000)
 const before=Date.now;Date.now=()=>story.until+1
 assert.equal((await call('a')).stories.length,0);Date.now=before
 const factor=async(payload,status=200,token='')=>{
 const r=await w.fetch(new Request('https://pilot.local/factor',{method:'POST',headers:{'oai-authenticated-user-id':'b','x-folio':'1','x-folio-ticket':token},body:JSON.stringify(payload)}),env)
 assert.equal(r.status,status);return r.json()}
 const setup=await factor({op:'begin'})
 assert(setup.qr.includes('<svg'))
 const code=await makeCode(setup.secret)
 const {ticket}=await factor({op:'confirm',proof:setup.proof,code})
 assert(ticket);await call('b',null,428)
 const allowed=await w.fetch(new Request('https://pilot.local/feed',{headers:{'oai-authenticated-user-id':'b','x-folio-ticket':ticket}}),env)
 assert.equal(allowed.status,200)
 await factor({op:'lock'},200,ticket)
 await factor({op:'unlock',code},403)
 const recovered=await factor({op:'unlock',code:setup.recovery})
 assert(recovered.recovered)
 await factor({op:'unlock',code:setup.recovery},403)
 assert(!(await call('a')).enabled)
 console.log('profile, social, story expiry, TOTP enrollment, lock, single-use recovery OK')
 console.log('2 users, moderation, feed, private bookmarks, banner and UI syntax OK')
}

async function makeCode(secret){
 const bits=Array.from(secret,c=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'.indexOf(c).toString(2).padStart(5,'0')).join('')
 const key=Buffer.from(bits.match(/.{8}/g).map(x=>parseInt(x,2)))
 const counter=Buffer.alloc(8);counter.writeBigUInt64BE(BigInt(Math.floor(Date.now()/30000)))
 const {createHmac}=await import('node:crypto')
 const data=createHmac('sha1',key).update(counter).digest()
 return String((data.readUInt32BE(data.at(-1)&15)&0x7fffffff)%1000000).padStart(6,'0')
}
