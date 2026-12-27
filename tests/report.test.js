import test from 'node:test'
import assert from 'node:assert/strict'
import {createHmac,randomUUID} from 'node:crypto'
import {JSDOM} from 'jsdom'
import api from '../api/campus.js'
import app from '../lib/app.js'
import {bucket} from '../lib/storage.js'

const origin='https://folio-campus.vercel.app',files=new Map()
Object.assign(process.env,{FOLIO_SESSION_KEY:randomUUID(),FOLIO_TOTP_KEY:Buffer.alloc(32,1).toString('base64'),BLOB_READ_WRITE_TOKEN:'mock',FOLIO_ADMIN_ID:'boss'})
bucket.get=async k=>files.get(k)??null
bucket.put=async(k,body)=>{const file={etag:randomUUID(),body,json:async()=>JSON.parse(body)};files.set(k,file);return file}
bucket.delete=async()=>{}
const session=uid=>{const raw=Buffer.from(JSON.stringify({uid,exp:Date.now()+3600000})).toString('base64url');return '__Host-folio='+raw+'.'+createHmac('sha256',process.env.FOLIO_SESSION_KEY).update('folio'+raw).digest('base64url')}
const call=(uid,body,path='/feed')=>api.fetch(new Request(origin+'/api/campus?op=app&path='+path,{method:body?'POST':'GET',headers:{cookie:session(uid),origin,'x-folio':'1','content-type':'application/json'},body:body?JSON.stringify(body):undefined}))
const run=async(uid,body)=>{const r=await call(uid,body);assert.equal(r.status,200,JSON.stringify(body));return r.json()}
const db=()=>JSON.parse(files.get('pilot-v1.json').body)
async function setup(hidden=false){
 files.clear()
 for(const uid of ['alice','bob','boss'])await run(uid,{op:'profile',name:uid,home:'FF',follow:[]})
 const id=(await run('bob',{op:'post',name:'bob',cat:'life',text:'post text',hidden})).posts[0].id
 const cid=(await run('bob',{op:'comment',id,name:'bob',text:'comment text'})).posts[0].comments[0].id
 const story=(await run('bob',{op:'story',text:'story text'})).stories[0].id
 const event=(await run('bob',{op:'organize',kind:'study',title:'event text',place:'P',limit:5,start:Date.now()+1e8})).activities[0].id
 return [{kind:'post',id},{kind:'comment',id,cid},{kind:'story',id:story},{kind:'event',id:event}]
}
const find=(s,t)=>t.kind==='story'?s.stories.find(x=>x.id===t.id):t.kind==='event'?s.activities.find(x=>x.id===t.id):t.kind==='post'?s.posts.find(x=>x.id===t.id):s.posts.find(x=>x.id===t.id).comments.find(c=>c.id===t.cid)

test('everything can be reported once, and only the admin sees the count',async()=>{
 for(const target of await setup()){
  const mine=find(await run('alice',{op:'report',...target}),target)
  assert.equal(mine.flagged,true);assert.equal(mine.reports,0)
  assert.equal(find(await run('boss'),target).reports,1)
  const author=find(await run('bob'),target);assert.equal(author.flagged,false);assert.equal(author.reports,0)
  assert.equal((await call('bob',{op:'report',...target})).status,403)
  assert.equal((await call('alice',{op:'dismiss',...target})).status,403)
  assert.equal(find(await run('alice',{op:'report',...target}),target).flagged,false)
  await run('alice',{op:'report',...target})
  assert.equal(find(await run('boss',{op:'dismiss',...target}),target).reports,0)
 }
 for(const bad of [{kind:'post',id:'x'},{kind:'comment',id:'x',cid:'y'},{kind:'constructor',id:'x'},{}])assert.equal((await call('alice',{op:'report',...bad})).status,404)
})

test('blocking hides reports targets without revealing an anonymous author',async()=>{
 const targets=await setup(true),state=await run('alice')
 await run('alice',{op:'block',ref:state.authors.find(a=>a.name==='bob').ref})
 const codes=[];for(const target of targets)codes.push((await call('alice',{op:'report',...target})).status)
 assert.deepEqual(codes,[200,200,404,404])
})

test('deleting an account removes its reports',async()=>{
 for(const target of await setup())await run('alice',{op:'report',...target})
 assert(files.get('pilot-v1.json').body.includes('alice'))
 assert.equal((await call('alice',{confirm:true},'/account')).status,200)
 assert(!files.get('pilot-v1.json').body.includes('alice'));assert.equal(db().posts.length,1)
})

async function page(uid,t){
 const html=await (await app.fetch(new Request(origin+'/'))).text()
 const dom=new JSDOM(html,{runScripts:'dangerously',url:origin+'/api/campus',pretendToBeVisual:true,beforeParse(w){
  w.scrollTo=()=>{};w.localStorage.folioLang='en';w.confirm=()=>true;w.matchMedia=()=>({matches:false});w.Element.prototype.getAnimations=()=>[]
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true;if(this.className==='asking')this.querySelector('.yes').click()};w.HTMLDialogElement.prototype.close=function(v){this.open=false;if(v)this.returnValue=v;this.dispatchEvent(new w.Event('close'))}
  w.fetch=async(url,o={})=>{const path=new URL(url,origin).searchParams.get('path');return path==='/feed'?call(uid,o.body&&JSON.parse(o.body)):new Response('{}',{status:404})}
 }})
 t.after(()=>dom.window.close())
 const doc=dom.window.document,wait=()=>new Promise(r=>setTimeout(r,120))
 await wait()
 return {doc,click:async a=>{const b=doc.querySelector(`[data-a="${a}"]`);assert(b,a);b.click();await wait()}}
}

test('the buttons work for a reader and for the admin',async t=>{
 const [post,comment,story,event]=await setup()
 const reader=await page('alice',t)
 await reader.click('chat:'+post.id)
 const key=`report:comment:${comment.id}:${comment.cid}`
 await reader.click(key);assert(reader.doc.querySelector(`[data-a="${key}"]`).classList.contains('danger'))
 assert.equal(reader.doc.querySelector('#note').textContent,'Reported')
 await reader.click('watch:'+story.id);await reader.click('report:story:'+story.id)
 assert.match(reader.doc.querySelector(`#modal [data-a="report:story:${story.id}"]`).textContent,/Reported/)
 await reader.click('close');await reader.click('campus');await reader.click('event:'+event.id);await reader.click('report:event:'+event.id)
 assert(reader.doc.querySelector(`[data-a="report:event:${event.id}"]`).classList.contains('danger'))

 const admin=await page('boss',t)
 await admin.click('account');await admin.click('more');await admin.click('reports')
 const text=()=>admin.doc.querySelector('#modal').textContent
 for(const s of ['comment text','story text','event text'])assert(text().includes(s),s)
 await admin.click('dismiss:event:'+event.id);assert(!text().includes('event text'));assert.equal(db().activities.length,1)
 await admin.click(`punish:comment:${comment.id}/${comment.cid}`);await admin.click('punish:story:'+story.id)
 assert.match(text(),/No reports/);assert.equal(db().stories.length,0);assert.equal(db().posts[0].comments.length,0)
})
