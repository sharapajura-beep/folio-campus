import test from 'node:test'
import assert from 'node:assert/strict'
import {JSDOM} from 'jsdom'
import app from '../lib/app.js'

function storage(){
 const files=new Map()
 return {
  get:async k=>files.get(k)??null,
  put:async(k,body)=>{const file={etag:crypto.randomUUID(),json:async()=>JSON.parse(body)};files.set(k,file);return file},
  delete:async()=>{}
 }
}
const call=(bucket,user,path,data)=>app.fetch(new Request('https://localhost'+path,{method:data?'POST':'GET',
 headers:{'oai-authenticated-user-id':user,'x-folio':'1','content-type':'application/json'},body:data?JSON.stringify(data):undefined}),{BUCKET:bucket})

const DAY=86400000
const seed=(bucket,posts,extra={})=>bucket.put('pilot-v1.json',JSON.stringify({names:{},profiles:{a:{home:'FF',follow:[]},b:{home:'FF',follow:[]}},banner:null,...extra,
 posts:posts.map((p,i)=>({id:'p'+i,uid:'x',fac:'FF',cat:'life',text:'x',likes:[],saves:[],comments:[],flags:[],...p}))}))
const stored=async bucket=>(await bucket.get('pilot-v1.json')).json()
const publish=(bucket,user)=>call(bucket,user,'/feed',{op:'post',name:user,cat:'life',text:'Ahoj'})

test('old posts expire, bookmarked posts stay longer',async()=>{
 const bucket=storage(),now=Date.now()
 await seed(bucket,[{at:now-59*DAY},{at:now-61*DAY},{at:now-61*DAY,saves:['b']},{at:now-181*DAY,saves:['b']}])
 const {posts}=await (await call(bucket,'a','/feed')).json()
 assert.deepEqual(posts.map(p=>p.id),['p0','p2'])
 assert.deepEqual((await stored(bucket)).posts.map(p=>p.id),['p0','p2'])
})

test('a read removes expired events, leaving groups and recent meetings in place',async t=>{
 const bucket=storage(),now=Date.now()
 t.mock.method(Date,'now',()=>now)
 const activity=(id,start)=>({id,start,kind:start?'event':'group',uid:'a',members:['a','b']})
 await seed(bucket,[],{activities:[activity('done',now-DAY),activity('recent',now-DAY+1),activity('group',null)]})
 const writes=t.mock.method(bucket,'put')
 const read=async()=>{
  const {activities}=await (await call(bucket,'a','/feed')).json()
  return activities.map(v=>v.id)
 }
 assert.deepEqual(await read(),['recent','group'])
 assert.deepEqual((await stored(bucket)).activities.map(v=>v.id),['recent','group'])
 assert.deepEqual(await read(),['recent','group'])
 assert.equal(writes.mock.callCount(),1)
})

test('a read removes feedback at exactly 90 days and never writes to the outage copy',async t=>{
 const bucket=storage(),now=Date.now()
 t.mock.method(Date,'now',()=>now)
 await seed(bucket,[],{notes:[{id:'expired',at:now-90*DAY},{id:'keep',at:now-90*DAY+1}]})
 const source=await bucket.get('pilot-v1.json')
 source.stale=true
 await call(bucket,'a','/feed')
 assert.equal((await stored(bucket)).notes.length,2)
 source.stale=false
 await call(bucket,'a','/feed')
 assert.deepEqual((await stored(bucket)).notes.map(v=>v.id),['keep'])
})

test('a full feed drops its oldest unsaved post, never a recent one',async()=>{
 const bucket=storage(),now=Date.now()
 await seed(bucket,Array.from({length:300},(_,i)=>({at:now-(i<298?2:40-i%2)*DAY-i,saves:i===299?['b']:[]})))
 assert.equal((await publish(bucket,'a')).status,200)
 const ids=(await stored(bucket)).posts.map(p=>p.id)
 assert.equal(ids.length,300)
 assert(!ids.includes('p298')&&ids.includes('p299'))
 await seed(bucket,Array.from({length:300},()=>({at:now-1000})))
 assert.equal((await publish(bucket,'a')).status,409)
 assert.equal((await stored(bucket)).posts.length,300)
})

test('oversized data makes room by age but keeps the post being changed',async()=>{
 const bucket=storage(),now=Date.now(),text='ž'.repeat(12000)
 await seed(bucket,Array.from({length:140},(_,i)=>({at:now-(2+i/10)*DAY,text})))
 const last='p139'
 assert.equal((await call(bucket,'a','/feed',{op:'likes',id:last})).status,200)
 const db=await stored(bucket)
 assert(new TextEncoder().encode(JSON.stringify(db)).length<=3000000)
 assert(db.posts.some(p=>p.id===last)&&!db.posts.some(p=>p.id==='p138')&&db.posts.some(p=>p.id==='p0'))
})

test('daily and total limits per author leave others unaffected',async()=>{
 const bucket=storage()
 await seed(bucket,[])
 for(let i=0;i<10;i++)assert.equal((await publish(bucket,'a')).status,200)
 assert.equal((await publish(bucket,'a')).status,429)
 assert.equal((await publish(bucket,'b')).status,200)
})

test('catalogue text decodes HTML entities once',async t=>{
 t.mock.method(globalThis,'fetch',async()=>Response.json({message:{'total-results':1,items:[
  {title:['<i>R&amp;D</i> &#8211; &#x17E;ivot &constructor; &#9999999; &amp;lt;'],author:[{family:'Smith &amp; Co'}],DOI:'10.1/x'}]}}))
 const {rows}=await (await call(storage(),'a','/papers?q=research&src=cross')).json()
 assert.equal(rows[0].title.trim(),'R&D  – život &constructor; &#9999999; &lt;')
 assert.equal(rows[0].author,'Smith & Co')
})

test('feed links, initials, control states and expired session text',async t=>{
 const bucket=storage()
 await call(bucket,'a','/feed',{op:'profile',name:'Eva Marie Dvořáková',home:'FF',follow:[]})
 await call(bucket,'a','/feed',{op:'post',name:'Eva',cat:'study',text:'Viz (https://a.cz/x), https://b.cz/y_(z) a https://c.cz/?q=1.'})
 const html=await (await call(bucket,'a','/')).text()
 assert(!html.includes('ChatGPT'))
 const observers=[]
 const dom=new JSDOM(html,{url:'https://localhost/',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(window){
  window.localStorage.folioLang='cs'
  window.matchMedia=()=>({matches:true})
  window.scrollTo=()=>{}
  const Observer=window.MutationObserver
  window.MutationObserver=class extends Observer{constructor(fn){super(fn);observers.push(this)}}
  window.HTMLDialogElement.prototype.showModal=function(){this.open=true}
  window.fetch=(url)=>call(bucket,'a',new URL(url,'https://localhost').searchParams.get('path'))
 }})
 t.after(()=>{observers.forEach(o=>o.disconnect());dom.window.close()})
 const {document}=dom.window
 for(let i=0;i<100&&!document.querySelector('article .post');i++)await new Promise(ok=>setTimeout(ok,20))
 const post=document.querySelector('article .post')
 assert.deepEqual([...post.querySelectorAll('a')].map(a=>a.href),['https://a.cz/x','https://b.cz/y_(z)','https://c.cz/?q=1'])
 assert.equal(post.textContent,'Viz (https://a.cz/x), https://b.cz/y_(z) a https://c.cz/?q=1.')
 assert.equal(document.querySelector('article .avatar').textContent,'ED')
 assert.equal(document.querySelector('[data-a="sort:hot"]').getAttribute('aria-pressed'),'true')
 assert.equal(document.querySelector('[data-a="cat:study"]').getAttribute('aria-pressed'),'false')
 document.querySelector('.writeHere').click()
 assert.equal(document.querySelector('#modal [data-a=close]').getAttribute('aria-label'),'Zavřít')
})
