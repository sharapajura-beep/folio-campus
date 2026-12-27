import test from 'node:test'
import assert from 'node:assert/strict'
import {createHmac,createHash,randomUUID} from 'node:crypto'
import api from '../api/campus.js'
import {bucket} from '../lib/storage.js'

const origin='https://folio-campus.vercel.app',files=new Map()
Object.assign(process.env,{FOLIO_SESSION_KEY:randomUUID(),FOLIO_TOTP_KEY:Buffer.alloc(32,1).toString('base64'),BLOB_READ_WRITE_TOKEN:'mock'})
bucket.get=async k=>files.get(k)??null
bucket.put=async(k,body,{onlyIf={}}={})=>{
 if(onlyIf.etagMatches?files.get(k)?.etag!==onlyIf.etagMatches:files.has(k))return null
 const file={etag:randomUUID(),body,json:async()=>JSON.parse(body)}
 files.set(k,file);return file
}
bucket.delete=async keys=>{for(const k of [keys].flat())files.delete(k)}
const digest=s=>createHash('sha256').update(s).digest('base64').replaceAll('/','_')
const session=uid=>{
 const raw=Buffer.from(JSON.stringify({uid,exp:Date.now()+3600000})).toString('base64url')
 return '__Host-folio='+raw+'.'+createHmac('sha256',process.env.FOLIO_SESSION_KEY).update('folio'+raw).digest('base64url')
}
const call=(cookie,path,body,headers={})=>api.fetch(new Request(origin+'/api/campus?op=app&path='+path,{method:body?'POST':'GET',headers:{cookie,origin,'x-folio':'1','content-type':'application/json',...headers},body:body?JSON.stringify(body):undefined}))
const db=async()=>JSON.parse(files.get('pilot-v1.json').body)
const photo='data:image/jpeg;base64,'+Buffer.concat([Buffer.from([255,216,255]),Buffer.alloc(120),Buffer.from([255,217])]).toString('base64')

async function setup(){
 files.clear()
 const alice=session('alice'),bob=session('bob'),run=async(c,b,path='/feed')=>{const r=await call(c,path,b);assert.equal(r.status,200,b.op);return r.json()}
 for(const [c,name] of [[alice,'Alice'],[bob,'Bob']])await run(c,{op:'profile',name,home:'FF',follow:[],photo:c===alice?photo:undefined})
 await run(alice,{op:'cover',file:photo});await run(alice,{op:'story',text:'Hi',photo})
 const post=(await run(bob,{op:'post',name:'Bob',cat:'life',text:'Bob post',options:['x','y']})).posts[0].id
 for(const op of ['likes','saves','flags'])await run(alice,{op,id:post})
 await run(alice,{op:'ballot',id:post,option:0});await run(alice,{op:'comment',id:post,name:'Alice',text:'Alice comment'})
 await run(alice,{op:'post',name:'Alice',cat:'life',text:'Hidden',hidden:true})
 const start=Date.now()+1e8,event=(await run(bob,{op:'organize',kind:'study',title:'T',place:'P',limit:5,start})).activities[0].id
 await run(alice,{op:'attend',id:event});await run(alice,{op:'organize',kind:'group',title:'A',place:'P',limit:5})
 await run(alice,{op:'feedback',text:'Alice has an idea'})
 await run(alice,{op:'create',name:'Folder'},'/shelf')
 await bucket.put('factor/'+digest('alice'),JSON.stringify({enabled:false}))
 await bucket.put('credentials/key',JSON.stringify({id:'1',uid:'alice'}));await bucket.put('passkey-index/alice',JSON.stringify({key:'credentials/key'}))
 return {alice,bob}
}

test('deletion erases every trace, ends all sessions and leaves others alone',async()=>{
 const {alice,bob}=await setup(),otherDevice=session('alice')
 assert.equal([...files.keys()].filter(k=>k.startsWith('photos/')).length,3)
 const r=await call(alice,'/account',{confirm:true})
 assert.equal(r.status,200);assert.match(r.headers.get('set-cookie'),/Max-Age=0/)
 assert(!JSON.stringify(await db()).match(/alice/i))
 const left=await db()
 assert.equal(left.posts.length,1);assert.equal(left.activities.length,1);assert.deepEqual(left.activities[0].members,['bob'])
 assert.deepEqual([...files.keys()].sort(),['pilot-v1.json','session-version/alice'])
 for(const c of [alice,otherDevice])assert.equal((await call(c,'/feed')).status,401)
 assert.equal((await (await call(bob,'/feed')).json()).profile.home,'FF')
})

test('deletion needs confirmation, origin, header and an unlocked 2FA session',async()=>{
 const {alice}=await setup(),size=files.size
 for(const [r,status] of [[await call(alice,'/account'),405],[await call(alice,'/account',{}),400],[await call(alice,'/account',{confirm:true},{'x-folio':'0'}),403],
  [await call(alice,'/account',{confirm:true},{origin:'https://example.org'}),403],[await call('','/account',{confirm:true}),401]])assert.equal(r.status,status)
 const key='factor/'+digest('alice'),old=files.get(key)
 files.set(key,{...old,json:async()=>({enabled:true})})
 assert.equal((await call(alice,'/account',{confirm:true})).status,428)
 assert.equal(files.size,size);assert.match(JSON.stringify(await db()),/Alice comment/)
})

test('a failed deletion keeps this browser signed in for a retry',async t=>{
 const {alice}=await setup(),remove=bucket.delete
 t.after(()=>{bucket.delete=remove})
 t.mock.method(console,'error',()=>{})
 bucket.delete=async()=>{throw Error('storage')}
 const r=await call(alice,'/account',{confirm:true})
 assert.equal(r.status,500)
 bucket.delete=remove
 const again=await call(r.headers.get('set-cookie').split(';')[0],'/account',{confirm:true})
 assert.equal(again.status,200)
 assert(!files.has('libraries/'+digest('alice')+'.json'))
})
