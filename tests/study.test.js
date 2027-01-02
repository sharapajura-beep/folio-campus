import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHmac,randomUUID} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import {JSDOM} from 'jsdom'
import './redis-mock.mjs'
import api from '../api/campus.js'
import app from '../lib/app.js'
import {bucket} from '../lib/storage.js'

const origin='https://folio-campus.vercel.app',files=new Map(),nap=ms=>new Promise(r=>setTimeout(r,ms))
Object.assign(process.env,{FOLIO_SESSION_KEY:randomUUID(),FOLIO_TOTP_KEY:Buffer.alloc(32,1).toString('base64'),BLOB_READ_WRITE_TOKEN:'mock',FOLIO_ADMIN_ID:'boss'})
bucket.get=async k=>files.get(k)??null
bucket.put=async(k,body,{onlyIf}={})=>{
 const old=files.get(k)
 if(onlyIf?.etagMatches&&old?.etag!==onlyIf.etagMatches||onlyIf?.etagDoesNotMatch&&old)return null
 const file={etag:randomUUID(),body,json:async()=>JSON.parse(body)};files.set(k,file);return file
}
bucket.delete=async keys=>{for(const k of [keys].flat())files.delete(k)}
const session=uid=>{const raw=Buffer.from(JSON.stringify({uid,exp:Date.now()+3600000})).toString('base64url');return '__Host-folio='+raw+'.'+createHmac('sha256',process.env.FOLIO_SESSION_KEY).update('folio'+raw).digest('base64url')}
const call=(uid,body,path='/chats',signal)=>api.fetch(new Request(origin+'/api/campus?op=app&path='+encodeURIComponent(path),{method:body?'POST':'GET',signal,headers:{cookie:session(uid),origin,'x-folio':'1','content-type':'application/json'},body:body?JSON.stringify(body):undefined}))
const run=async(uid,body,path)=>{const r=await call(uid,body,path);assert.equal(r.status,200,uid+JSON.stringify(body).slice(0,200));return r.json()}
const feed=(uid,body)=>run(uid,body,'/feed')
let turn=0
async function cast(...names){
 const suffix='-s'+turn++
 for(const n of names)await feed(n+suffix,{op:'profile',name:n+suffix,home:'FF',follow:[]})
 return names.map(n=>n+suffix)
}
const plan=async(uid,more={})=>(await feed(uid,{op:'organize',kind:'study',title:'Revision',place:'Library',details:'',limit:20,start:Date.now()+86400000,...more})).activities[0]
async function page(uid,t,{hash='',lang='en',agent,before}={}){
 const html=await (await app.fetch(new Request(origin+'/'))).text(),stop=new AbortController(),saved=[],opened=[]
 const dom=new JSDOM(html,{runScripts:'dangerously',url:origin+'/api/campus'+hash,pretendToBeVisual:true,beforeParse(w){
  if(agent)Object.defineProperty(w.navigator,'userAgent',{value:agent})
  w.scrollTo=()=>{};w.localStorage.folioLang=lang;w.matchMedia=()=>({matches:false});w.Element.prototype.getAnimations=()=>[];w.Element.prototype.scrollIntoView=()=>{}
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))}
  w.URL.createObjectURL=b=>{opened.push(b);return 'blob:'+origin+'/'+opened.length};w.URL.revokeObjectURL=()=>{}
  w.HTMLAnchorElement.prototype.click=function(){saved.push(this.download)}
  w.fetch=(url,o={})=>call(uid,o.body&&JSON.parse(o.body),new URL(url,origin).searchParams.get('path'),stop.signal)
  before?.(w)
 }})
 t.after(()=>{dom.window.close();stop.abort()})
 const $=s=>dom.window.document.querySelector(s);await nap(150)
 return {w:dom.window,$,saved,opened,note:()=>$('#note').textContent,click:async a=>{const b=$(`[data-a^="${a}"]`);assert(b,a);b.click();await nap(130)}}
}
const pdf=size=>btoa('%PDF-1.4\n'+'x'.repeat(size-9)),png=btoa('\x89PNG\r\n\x1a\n'+'x'.repeat(50))

test('a moved meeting says what it was and what it is now, and the feed shows the nearest one',async t=>{
 const [host,guest]=await cast('host','guest'),start=new Date().setHours(24,0,0,0)+15*3600000
 const x=await plan(host,{start,duration:90})
 await feed(guest,{op:'attend',id:x.id});await run(guest,{op:'open',id:x.id})
 await feed(host,{...x,op:'editActivity',start:start+3600000,place:'Room 13',details:'Bring notes',duration:45})
 const p=await page(guest,t,{hash:'#chat/'+x.id})
 const said=p.$('.talkEvent').textContent
 assert.match(said,/03:00 PM → .*04:00 PM/);assert.match(said,/Library → Room 13/);assert.match(said,/90 min → 45 min/)
 assert.doesNotMatch(said,/Bring notes/,'a long text stays on the page of the event')
 await p.click('feed')
 assert.match(p.$('.dayLine').textContent,/Tomorrow, 04:00 PM · Revision/)
 // The field for a new post lies over the picture, so nothing may stand between them.
 assert(p.$('.feedHead+.publish+.dayLine'))
})

test('a file is saved by a browser, and the apps show a picture or say where to open the rest',async t=>{
 const [host]=await cast('sender'),{id}=await plan(host,{kind:'group'});await run(host,{op:'open',id})
 const ns=[]
 for(const [name,data] of [['scheme 2. part.png',png],['notes.pdf',pdf(60)]])ns.push((await run(host,{op:'send',id,upload:{name,data}})).chat.messages.at(-1))
 assert.equal(ns[0].file.name,'scheme 2. part.png')
 const browser=await page(host,t,{hash:'#chat/'+id,agent:'Mozilla/5.0 (Macintosh) Chrome/143.0 Safari/537.36'})
 await browser.click('im:file:'+ns[0].n);await browser.click('im:file:'+ns[1].n)
 assert.deepEqual(browser.saved,['scheme 2. part.png','notes.pdf'])
 const inside=await page(host,t,{hash:'#chat/'+id,agent:'Mozilla/5.0 (Linux; Android 16; Pixel; wv) Chrome/143.0 Mobile Safari/537.36'})
 await inside.click('im:file:'+ns[0].n)
 assert(inside.$('dialog').open);assert.match(inside.$('.filePicture').src,/^blob:/);assert.equal(inside.opened[0].type,'image/png')
 inside.$('dialog').close();await inside.click('im:file:'+ns[1].n)
 assert.deepEqual(inside.saved,[]);assert.match(inside.note(),/Open Folio in your browser/)
})

test('files stop before they fill the free database',async()=>{
 const people=await cast(...Array.from({length:4},(_,i)=>'uploader'+i)),{id}=await plan(people[0],{kind:'group'})
 for(const u of people){if(u!==people[0])await feed(u,{op:'attend',id});await run(u,{op:'open',id})}
 const answers=[]
 for(const u of people)for(let i=0;i<4;i++){
  const r=await call(u,{op:'send',id,upload:{name:'big.pdf',data:pdf(1000000)}});answers.push(r.status)
  if(r.status!==200)assert.equal((await r.json()).error,'files')
 }
 const passed=answers.filter(s=>s===200).length
 assert(passed>=11&&passed<=12,'about 12 MB a day for everybody together, got '+passed)
 assert.equal((await run(people[0],{op:'send',id,text:'Text still works'})).chat.messages.at(-1).text,'Text still works')
})

test('notifications need consent, hide the text and respect a muted chat',async t=>{
 const [host,guest]=await cast('teller','listener'),{id}=await plan(host,{kind:'group'})
 await feed(guest,{op:'attend',id});await run(guest,{op:'open',id})
 const shown=[]
 let allow='denied',asked=0,worker
 const p=await page(guest,t,{hash:'#settings',before(w){
  w.Notification=class{constructor(title,o){shown.push([title,o])}static get permission(){return allow}static async requestPermission(){asked++;return allow}}
  Object.defineProperty(w.navigator,'serviceWorker',{value:{addEventListener:(name,f)=>{if(name==='message')worker=f},register:async()=>{}}})
 }})
 const flip=async on=>{const box=p.$('#prefAlerts');box.checked=on;box.onchange({target:box});await nap(120)}
 assert.equal(asked,0,'nobody is asked before they turn it on')
 await flip(true);assert.equal(p.$('#prefAlerts').checked,false);assert.match(p.note(),/browser settings/)
 allow='granted';await flip(true);assert.equal(p.$('#prefAlerts').checked,true)
 const hear=async text=>{await run(host,{op:'send',id,text});await p.click('reload');await nap(150)}
 await p.click('feed');await hear('secret words')
 assert.equal(shown.length,1);assert.equal(shown[0][1].body,'New message');assert.doesNotMatch(JSON.stringify(shown),/secret|teller/)
 worker({data:{}});assert.equal(p.w.location.hash.includes(id),false)
 worker({data:{chat:id}});await nap(300);assert.equal(p.w.location.hash,'#chat/'+id,'a tap on it opens the chat in the same window')
 await p.click('im:mute');await p.click('feed')
 await hear('another one');assert.equal(shown.length,1,'a muted chat stays quiet')
})

test('a tap on a notification returns to the open window',async()=>{
 const source=readFileSync(new URL('../public/sw.js',import.meta.url),'utf8')
 assert.equal((await (await app.fetch(new Request(origin+'/sw.js'),{})).text()).trim(),source.trim(),'both copies of the worker are the same')
 const tap=async(chat,urls)=>{
  const on={},did=[],waits=[]
  const clients={matchAll:async()=>urls.map(url=>({url,postMessage:m=>did.push(['tell',m.chat]),focus:async()=>did.push(['focus'])})),openWindow:async u=>did.push(['open',u])}
  runInNewContext(source,{self:{clients,addEventListener:(k,f)=>on[k]=f},URL})
  on.notificationclick({notification:{close:()=>did.push(['close']),data:{chat}},waitUntil:p=>waits.push(p)})
  await Promise.all(waits);return did
 }
 assert.deepEqual(await tap('abc-1',[origin+'/download',origin+'/api/campus#feed']),[['close'],['tell','abc-1'],['focus']])
 assert.deepEqual(await tap('abc-1',[origin+'/download']),[['close'],['open','/api/campus#chat/abc-1']])
 assert.deepEqual(await tap('../evil',[origin+'/api/campus']),[['close']])
})

test('an article goes to the chosen chat without the folders of the sender',async t=>{
 const [host,guest]=await cast('reader','classmate'),{id}=await plan(host,{kind:'group',title:'Biology'})
 await feed(guest,{op:'attend',id})
 const shelf=body=>run(host,body,'/shelf')
 await shelf({op:'save',paper:{title:'Cells & <b>life</b>',doi:'10.1000/x1',author:'A. B.'},name:'My secret folder',folders:[]})
 const p=await page(host,t,{hash:'#library'})
 await nap(200)
 const share=p.$('[data-a^="shareSaved:"]')
 if(!share){await p.click('openFolder:')}
 await p.click('shareSaved:');await p.click('paperChat')
 const f=p.$('#dialogform')
 assert.equal(f.elements.recipient.value,'','the recipient is always chosen by hand')
 f.elements.recipient.value='0';f.elements.recipient.onchange();assert.equal(p.$('#chatAudience').hidden,false)
 f.requestSubmit();await nap(300)
 const {chat}=await run(guest,{op:'open',id}),sent=chat.messages.at(-1).text
 assert.match(sent,/Cells/);assert.match(sent,/https:\/\/doi\.org\/10\.1000\/x1/);assert.doesNotMatch(sent,/secret/)
})

const languages=['cs','ru','uk','en','de','sk','es','fr','pl','zh']
const open=(name,lang,fetch,hash='')=>new JSDOM(readFileSync(new URL('../public/'+name,import.meta.url),'utf8'),{url:origin+'/'+hash,runScripts:'dangerously',beforeParse(w){
 w.localStorage.folioLang=lang;w.matchMedia=()=>({matches:false,addEventListener(){}});w.fetch=fetch
}}).window
test('sign-in and downloads speak all ten languages of the app',async()=>{
 for(const [name,least] of [['index.html',300],['download.html',500]]){
  const seen=new Set()
  for(const lang of languages){
   const w=open(name,lang,async()=>Response.json({providers:['cuni'],googleId:'x',nonce:'n'}));await nap(20)
   const doc=w.document,root=doc.body.cloneNode(true)
   assert.equal(doc.documentElement.lang,lang);assert.deepEqual([...doc.querySelectorAll('#lang option')].map(o=>o.value).sort(),[...languages].sort())
   root.querySelectorAll('script,style,#lang,svg').forEach(e=>e.remove())
   const text=root.textContent.replace(/\s+/g,' ')
   assert.doesNotMatch(text,/undefined|null/,name+' '+lang);assert(text.length>(lang==='zh'?least/3:least),name+' '+lang+' '+text.length)
   if(!['ru','uk'].includes(lang))assert.doesNotMatch(text,/\p{Script=Cyrillic}/u,name+' '+lang)
   if(name==='download.html')assert.equal(doc.querySelectorAll('.how li').length,6)
   seen.add(text);w.close()
  }
  assert.equal(seen.size,languages.length,name)
 }
})
test('sign-in recovers after a lost connection and remembers the post from the link',async()=>{
 let online=false
 const id=randomUUID(),w=open('index.html','de',async()=>{if(!online)throw TypeError('offline');return Response.json({providers:[],googleId:'x',nonce:'n'})},'#post/'+id),$=s=>w.document.querySelector(s)
 await nap(30)
 assert.equal($('#retry').hidden,false);assert.match($('#msg').textContent,/nicht erreichbar/)
 online=true;w.dispatchEvent(new w.Event('online'));await nap(30)
 assert.equal($('#retry').hidden,true);assert.equal($('#msg').textContent,'');assert.equal($('#googleLogin').disabled,false)
 assert.equal(w.sessionStorage.getItem('folioPost'),id);w.close()
})
test('the privacy page tells the same in every language',()=>{
 const doc=new JSDOM(readFileSync(new URL('../public/privacy.html',import.meta.url),'utf8')).window.document,all=[...doc.querySelectorAll('article')]
 assert.deepEqual(all.map(a=>a.lang).sort(),[...languages].sort());assert.deepEqual([...doc.querySelectorAll('#lang option')].map(o=>o.value).sort(),[...languages].sort())
 const parts=a=>['h1','h2','p','li','b'].map(tag=>a.querySelectorAll(tag).length)
 // The same terms and limits everywhere. Chinese also writes the month as a number.
 const numbers=a=>(a.lang==='zh'?a.textContent.replace(/\d+ 月/g,''):a.textContent).match(/\d+/g).sort()
 for(const a of all){assert.deepEqual(parts(a),parts(all[0]),a.lang);assert.deepEqual(numbers(a),numbers(all[0]),a.lang);assert.ok(a.querySelector('[href="mailto:sharapajura@icloud.com"]')&&a.querySelector('[href="https://uoou.gov.cz/"]'),a.lang)}
 assert.equal(new Set(all.map(a=>a.textContent)).size,all.length)
 for(const lang of ['sk','de','es','fr','pl','zh'])assert.ok(all.find(a=>a.lang===lang).querySelector('.date a[href="/privacy.html?lang=cs"]'),lang+' says that the Czech text decides')
})
test('the privacy page opens in the language of the link',t=>{
 for(const lang of languages){
  const w=new JSDOM(readFileSync(new URL('../public/privacy.html',import.meta.url),'utf8'),{url:'https://folio-campus.vercel.app/privacy.html?lang='+lang,runScripts:'dangerously',beforeParse(w){w.matchMedia=()=>({matches:false})}}).window
  t.after(()=>w.close())
  assert.deepEqual([...w.document.querySelectorAll('article:not([hidden])')].map(a=>a.lang),[lang]);assert.equal(w.document.documentElement.lang,lang);assert.equal(w.document.querySelector('#lang').value,lang)
 }
})
