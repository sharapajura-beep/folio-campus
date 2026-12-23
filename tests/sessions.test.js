import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createHmac,randomUUID} from 'node:crypto'
import api from '../api/campus.js'
import {bucket} from '../lib/storage.js'
import {versionFor,rotate} from '../lib/sessions.js'
const origin='https://folio-campus.vercel.app'
Object.assign(process.env,{FOLIO_SESSION_KEY:randomUUID(),FOLIO_TOTP_KEY:randomUUID(),BLOB_READ_WRITE_TOKEN:'mock'})
const files=new Map()
bucket.get=async k=>files.get(k)
bucket.put=async(k,body,{onlyIf})=>{
 if(files.get(k)?.etag!==onlyIf.etagMatches)return null
 const file={etag:randomUUID(),json:async()=>JSON.parse(body)}
 files.set(k,file)
 return file
}
function legacy(uid,ms=3600000){
 const raw=Buffer.from(JSON.stringify({uid,exp:Date.now()+ms})).toString('base64url')
 return '__Host-folio='+raw+'.'+createHmac('sha256',process.env.FOLIO_SESSION_KEY).update('folio'+raw).digest('base64url')
}
const call=(cookie,query='',method='GET',headers={})=>api.fetch(new Request(origin+'/api/campus'+query,{method,headers:{cookie,origin,'x-folio':'1',...headers}}))
const revoke=(c,h)=>call(c,'?op=app&path=/sessions','POST',h)
const valid=async c=>(await (await call(c,'?op=status')).json()).signedIn
test('legacy sessions, other user, repeated rotation and protected routes',async()=>{
 const a=legacy('alice'),b=legacy('alice',7200000),c=legacy('bob')
 assert(await valid(a)&&await valid(b))
 const html=await (await call(a)).text()
 assert.match(html,/Завершить все другие сеансы/)
 for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(m[1])
 const r=await revoke(a)
 assert.equal(r.status,200)
 const next=r.headers.get('set-cookie').split(';')[0]
 assert(await valid(next)&&await valid(c))
 assert.equal(await valid(b),false)
 assert.equal((await revoke(a)).status,401)
 assert.equal((await call(b,'?op=app&path=/feed')).status,401)
 const again=await revoke(next)
 assert.equal(again.status,200)
 assert.equal(await valid(next),false)
 assert(await valid(again.headers.get('set-cookie').split(';')[0]))
})
test('reject invalid, unauthenticated, expired and cross-origin requests',async()=>{
 const c=legacy('carol')
 for(const [req,status] of [[revoke(''),401],[revoke(legacy('carol',-1)),401],[revoke(c,{origin:'https://example.org'}),403],[revoke(c,{'x-folio':'0'}),403],[call(c,'?op=app&path=/sessions'),403]])assert.equal((await req).status,status)
 assert(await valid(c))
})
test('2FA is enforced',async()=>{
 const get=bucket.get
 try{bucket.get=async k=>k.startsWith('factor/')?{json:async()=>({enabled:true})}:get(k)
 assert.equal((await revoke(legacy('locked'))).status,428)}finally{bucket.get=get}
})
test('only one concurrent rotation succeeds',async()=>{
 for(let i=0;i<2;i++){
 const record=await versionFor(bucket,'race')
 const both=await Promise.all([rotate(bucket,record),rotate(bucket,record)])
 assert.equal(both.filter(Boolean).length,1)
 }
})

test('two sessions of one account and a different faculty share posts, not private bookmarks',async()=>{
 const device=(uid,ttl)=>{
  const cookie=legacy(uid,ttl)
  return async (action,status=200)=>{
   const response=await api.fetch(new Request(origin+'/api/campus?op=app&path=%2Ffeed',{
    method:action?'POST':'GET',headers:{cookie,origin,'x-folio':'1','content-type':'application/json'},
    body:action?JSON.stringify(action):undefined
   }))
   assert.equal(response.status,status,action?.op||'read')
   return response.json()
  }
 }
 const phone=device('anna',3600000), laptop=device('anna',7200000), peer=device('jan',5400000)
 await phone({op:'profile',name:'Anna',home:'PedF',follow:[]})
 await peer({op:'profile',name:'Jan',home:'MFF',follow:[]})
 assert.equal((await laptop()).name,'Anna')
 const create=(name,text)=>({op:'post',name,cat:'study',text})
 const {id}=(await phone(create('Anna','Seminar'))).posts[0]
 const read=async client=>(await client()).posts.find(p=>p.id===id)
 assert.equal((await read(laptop)).mine,true)
 const other=await read(peer)
 assert.equal(other.mine,false)
 assert.equal(other.by,'Anna')
 assert.equal(other.fac,'PedF')
 assert.equal(other.text,'Seminar')
 await Promise.all([peer({op:'comment',id,name:'Jan',text:'When?'}),laptop({op:'saves',id})])
 await peer({op:'likes',id})
 const synced=await read(phone)
 assert.equal(synced.saved,true)
 assert.equal(synced.comments[0].by,'Jan')
 assert.equal(synced.comments[0].text,'When?')
 assert.equal(synced.likes,1)
 assert.equal(synced.liked,false)
 assert.equal((await read(peer)).saved,false)
 assert.equal((await read(peer)).liked,true)
 await peer({op:'remove',id},403)
 const reply=(await peer(create('Jan','Workshop'))).posts[0]
 for(const client of [phone,laptop]){
  const post=(await client()).posts.find(p=>p.id===reply.id)
  assert.equal(post.by,'Jan')
  assert.equal(post.fac,'MFF')
  assert.equal(post.text,'Workshop')
 }
 await laptop({op:'remove',id})
 assert.equal(await read(phone),undefined)
 assert.equal(await read(peer),undefined)
 await peer({op:'remove',id:reply.id})
 assert.equal((await laptop()).posts.length,0)
})

test('authenticated readers receive changes for posts, likes, comments and removal',async()=>{
 bucket.feedVersion=async()=>files.get('pilot-v1.json').etag
 const writer=legacy('jan'),reader=legacy('anna')
 const request=async action=>api.fetch(new Request(origin+'/api/campus?op=app&path=/feed',{
  method:action?'POST':'GET',headers:{cookie:action?writer:reader,origin,'x-folio':'1','content-type':'application/json'},
  body:action?JSON.stringify(action):undefined
 }))
 let id
 for(const op of ['post','likes','comment','remove']){
  const before=await request()
  const tag=before.headers.get('x-feed-version')
  assert.ok(tag)
  const path='?op=app&path='+encodeURIComponent('/changes?since='+encodeURIComponent(tag))
  assert.equal((await call('',path)).status,401)
  const pending=call(reader,path)
  await new Promise(resolve=>setTimeout(resolve,20))
  const written=await request({op,id,cat:'life',name:'Jan',text:'live'})
  assert.equal(written.status,200)
  const change=await pending
  assert.equal(change.status,200)
  assert.equal(await change.text(),'')
  const after=await request()
  assert.notEqual(after.headers.get('x-feed-version'),tag)
  const data=await after.json()
  if(op==='post')id=data.posts[0].id
  if(op==='likes')assert.equal(data.posts[0].likes,1)
  if(op==='comment')assert.equal(data.posts[0].comments.length,1)
  if(op==='remove')assert.equal(data.posts.length,0)
 }
})
