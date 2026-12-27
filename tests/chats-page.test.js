import test from 'node:test'
import assert from 'node:assert/strict'
import {createHmac,randomUUID} from 'node:crypto'
import {JSDOM} from 'jsdom'
import './redis-mock.mjs'
import api from '../api/campus.js'
import app from '../lib/app.js'
import {bucket} from '../lib/storage.js'
const origin='https://folio-campus.vercel.app',files=new Map()
Object.assign(process.env,{FOLIO_SESSION_KEY:randomUUID(),FOLIO_TOTP_KEY:Buffer.alloc(32,1).toString('base64'),BLOB_READ_WRITE_TOKEN:'mock',FOLIO_ADMIN_ID:'boss'})
bucket.get=async k=>files.get(k)??null
bucket.put=async(k,body)=>{const file={etag:randomUUID(),body,json:async()=>JSON.parse(body)};files.set(k,file);return file}
bucket.delete=async()=>{}
const session=uid=>{const raw=Buffer.from(JSON.stringify({uid,exp:Date.now()+3600000})).toString('base64url');return '__Host-folio='+raw+'.'+createHmac('sha256',process.env.FOLIO_SESSION_KEY).update('folio'+raw).digest('base64url')}
const call=(uid,path,o={})=>api.fetch(new Request(origin+'/api/campus?op=app&path='+encodeURIComponent(path),{method:o.method||'GET',signal:o.signal,headers:{cookie:session(uid),origin,'x-folio':'1','content-type':'application/json'},body:o.body}))
const nap=ms=>new Promise(r=>setTimeout(r,ms))
async function page(uid,lang,t){
 const html=(await (await app.fetch(new Request(origin+'/'))).text()).replace('chats:15000,talk:4000','chats:1000,talk:1000')
 const stops=[],dom=new JSDOM(html,{runScripts:'dangerously',url:origin+'/api/campus',pretendToBeVisual:true,beforeParse(w){
  w.scrollTo=()=>{};w.localStorage.folioLang=lang;w.confirm=()=>true;w.matchMedia=()=>({matches:true});w.Element.prototype.getAnimations=()=>[]
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true;if(this.className==='asking')this.querySelector('.yes').click()};w.HTMLDialogElement.prototype.close=function(v){this.open=false;if(v)this.returnValue=v;this.dispatchEvent(new w.Event('close'))}
  w.fetch=(url,o={})=>{
   const stop=new AbortController();stops.push(stop)
   return new Promise((ok,no)=>{
    o.signal?.addEventListener('abort',()=>{stop.abort();no(Error('aborted'))})
    call(uid,new URL(url,origin).searchParams.get('path'),{method:o.method,body:o.body,signal:stop.signal}).then(ok,no)
   })
  }
 }})
 t.after(()=>{dom.window.close();for(const s of stops)s.abort()})
 const doc=dom.window.document,$=s=>doc.querySelector(s)
 await nap(120)
 const check=()=>{const root=doc.body.cloneNode(true);root.querySelectorAll('script,style,#lang').forEach(e=>e.remove());const all=root.textContent+[...root.querySelectorAll('*')].map(e=>['title','aria-label','placeholder'].map(k=>e.getAttribute(k)).join(' ')).join(' ');assert.doesNotMatch(all,/undefined|NaN/);if(lang!=='ru')assert.doesNotMatch(all,/\p{Script=Cyrillic}/u)}
 return {doc,$,text:()=>$('#main').textContent,check,
  click:async a=>{const b=$(`[data-a^="${a}"]`);assert(b,a);b.click();await nap(120);check()},
  type:(s,v)=>{const f=$(s);f.value=v;f.dispatchEvent(new dom.window.Event('input',{bubbles:true}))}}
}
for(const uid of ['alice','bob','boss'])await call(uid,'/feed',{method:'POST',body:JSON.stringify({op:'profile',name:uid==='alice'?'Alice <b>':uid,home:'FF',follow:[]})})

test('two people chat through the page, make a group and report a message',async t=>{
 const a=await page('alice','en',t),b=await page('bob','cs',t)
 assert.equal(a.$('#inbox').hidden,false)
 await a.click('chats');assert.match(a.text(),/No messages yet/)
 await a.click('im:find');a.type('#findPeople','bob');await nap(480);a.$('#found [data-pick]').click();await nap(120)
 a.type('#say textarea','<img src=x> hello');await a.click('im:send');assert.match(a.text(),/Request sent/);assert(!a.$('#talkLog img'))
 await b.click('feed');await nap(60);assert.equal(b.$('#inbox .badge').textContent,'1')
 await b.click('chats');assert.match(b.text(),/Žádosti/);await b.click('im:go');assert.match(b.text(),/Alice <b>/);await b.click('im:accept')
 b.type('#say textarea','draft stays')
 await nap(1500);assert(a.$('#say'),'the other page notices the acceptance by itself')
 a.type('#say textarea','second');a.$('#say').requestSubmit?.();if(!a.$('#talkLog').textContent.includes('second'))await a.click('im:send')
 await nap(1500);assert.match(b.$('#talkLog').textContent,/second/);assert.equal(b.$('#say textarea').value,'draft stays')
 a.type('#say textarea','third');a.$('#say [data-a="im:send"]').click();a.type('#say textarea','typed meanwhile');await nap(150)
 assert.match(a.$('#talkLog').textContent,/third/);assert.equal(a.$('#say textarea').value,'typed meanwhile')
 await b.click('im:report');assert(b.$('.tool.danger'))
 await b.click('im:person');assert.match(b.text(),/Alice <b>/);await b.click('im:to');assert.match(b.text(),/second/)
 await a.click('im:unsend');await a.click('im:list')
 await a.click('im:group');a.$('#dialogform [name=name]').value='Trip';a.type('#findPeople','bob');await nap(480);a.$('#found [data-pick]').click()
 await a.$('#dialogform').onsubmit({preventDefault(){},target:a.$('#dialogform')});await nap(120);a.check();assert.match(a.text(),/Trip/)
 await a.click('im:about');assert.match(a.$('#modal').textContent,/Invited · 1/);await a.click('im:kick');assert.doesNotMatch(a.$('#modal').textContent,/Invited/);await a.click('im:drop');assert.doesNotMatch(a.text(),/Trip/)
 const boss=await page('boss','en',t);await boss.click('account');await boss.click('more');assert.equal(boss.$('[data-a=reports] small').textContent,'1')
 await boss.click('reports');assert.match(boss.$('#modal').textContent,/Chat · 1/);await boss.click('punish:im');assert.match(boss.$('#modal').textContent,/No reports/)
})

test('a page that slept through many messages shows no gap',async t=>{
 const ask=(uid,body)=>call(uid,'/chats',{method:'POST',body:JSON.stringify(body)}).then(r=>r.json())
 const {chatStore}=await import('../lib/chat-store.js');chatStore.hit=async()=>1
 const find=await ask('alice',{op:'find',q:'boss'}),{chat}=await ask('alice',{op:'write',ref:find.people[find.found[0]].ref,text:'m0'});await ask('boss',{op:'accept',id:chat.id})
 for(let i=1;i<70;i++)await ask('alice',{op:'send',id:chat.id,text:'m'+i})
 const p=await page('boss','en',t),seen=()=>[...p.doc.querySelectorAll('.bubble p')].map(e=>e.firstChild.textContent)
 await p.click('chats');await p.click('im:go');await p.click('im:older');assert.deepEqual(seen(),Array.from({length:70},(_,i)=>'m'+i))
 Object.defineProperty(p.doc,'hidden',{value:true,configurable:true});p.doc.dispatchEvent(new p.doc.defaultView.Event('visibilitychange'))
 for(let i=70;i<170;i++)await ask('alice',{op:'send',id:chat.id,text:'m'+i})
 Object.defineProperty(p.doc,'hidden',{value:false,configurable:true});p.doc.dispatchEvent(new p.doc.defaultView.Event('visibilitychange'));await nap(200)
 for(let i=0;i<9&&p.$('[data-a="im:older"]');i++)await p.click('im:older')
 assert.deepEqual(seen(),Array.from({length:170},(_,i)=>'m'+i))
})

test('feed checks slow down when idle, stop when offline or hidden, and resume with fresh data',async t=>{
 const html=await (await app.fetch(new Request(origin+'/'))).text()
 const timers=new Map(),calls=[]
 let now=Date.now()
 const dom=new JSDOM(html,{runScripts:'dangerously',url:origin+'/api/campus',pretendToBeVisual:true,beforeParse(w){
  w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});w.Element.prototype.getAnimations=()=>[]
  w.Date.now=()=>now
  const schedule=w.setTimeout.bind(w),cancel=w.clearTimeout.bind(w)
  w.setTimeout=(fn,ms,...args)=>{
   if(fn.name!=='watchChanges')return schedule(fn,ms,...args)
   const id=Symbol();timers.set(id,{fn,ms});return id
  }
  w.clearTimeout=id=>{if(typeof id==='symbol')timers.delete(id);else cancel(id)}
  w.fetch=(url,o={})=>{
   const path=new URL(url,origin).searchParams.get('path')
   calls.push(path)
   return call('alice',path,{method:o.method,body:o.body})
  }
 }})
 t.after(()=>dom.window.close())
 const w=dom.window,doc=w.document
 const visible=on=>{
  Object.defineProperty(doc,'hidden',{value:!on,configurable:true})
  doc.dispatchEvent(new w.Event('visibilitychange'))
 }
 const network=on=>{
  Object.defineProperty(w.navigator,'onLine',{value:on,configurable:true})
  w.dispatchEvent(new w.Event(on?'online':'offline'))
 }
 const next=()=>{assert.equal(timers.size,1);return [...timers.values()][0]}
 const tick=async()=>{const {fn,ms}=next();timers.clear();now+=ms;await fn()}
 for(let i=0;!timers.size&&i<50;i++)await nap(15)
 assert.equal(next().ms,15000)
 await tick()
 assert.match(calls.at(-1),/^\/changes\?quick=1&since=/)
 assert.equal(next().ms,15000)
 now+=300001;await tick()
 assert.equal(next().ms,60000)
 w.dispatchEvent(new w.Event('pointerdown'))
 assert.equal(next().ms,15000)
 network(false);assert.equal(timers.size,0)
 network(true);await tick();assert.equal(calls.at(-1),'/feed')
 visible(false);assert.equal(timers.size,0)
 await call('bob','/feed',{method:'POST',body:JSON.stringify({op:'post',name:'bob',cat:'study',text:'After a hidden tab'})})
 visible(true);await tick()
 assert.match(doc.querySelector('main').textContent,/After a hidden tab/)
 assert.equal(next().ms,15000)
})
