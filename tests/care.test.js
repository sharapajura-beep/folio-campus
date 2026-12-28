// Nothing a person has written, scanned or chosen may vanish because of one careless tap.
import test from 'node:test'
import assert from 'node:assert/strict'
import {createHmac,randomUUID} from 'node:crypto'
import {readFileSync} from 'node:fs'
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
const call=(uid,body)=>api.fetch(new Request(origin+'/api/campus?op=app&path=/feed',{method:body?'POST':'GET',headers:{cookie:session(uid),origin,'x-folio':'1','content-type':'application/json'},body:body?JSON.stringify(body):undefined}))
const run=async(uid,body)=>{const r=await call(uid,body);assert.equal(r.status,200,JSON.stringify(body));return r.json()}
for(const [uid,home] of [['alice','FF'],['bob','MFF'],['boss','FF']])await run(uid,{op:'profile',name:uid,home,follow:[],nick:uid})
const post=(await run('bob',{op:'post',name:'bob',cat:'life',text:'from another faculty'})).posts[0].id
await run('bob',{op:'nick',nick:'bobby'})

async function page(uid,t,{hash='',lang='en',before}={}){
 const html=await (await app.fetch(new Request(origin+'/'))).text(),state={yes:true,asked:[],sent:[],offline:false}
 const dom=new JSDOM(html,{runScripts:'dangerously',url:origin+'/api/campus'+hash,pretendToBeVisual:true,beforeParse(w){
  w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=()=>{};w.localStorage.folioLang=lang;w.matchMedia=()=>({matches:true});w.Element.prototype.getAnimations=()=>[]
  w.CSS={escape:s=>s.replace(/[^\w-]/g,'\\$&')};w.confirm=text=>{state.asked.push(text);return state.yes}
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))}
  w.fetch=async(url,o={})=>{
   const q=new URL(url,origin).searchParams,body=o.body&&JSON.parse(o.body);state.sent.push(q.get('op')+':'+(body?.op||''))
   if(state.offline)throw TypeError('offline')
   return q.get('op')==='app'&&q.get('path')==='/feed'?call(uid,body):new Response('{}',{status:404})
  }
  before?.(w)
 }})
 t.after(()=>dom.window.close())
 const w=dom.window,doc=w.document,wait=(ms=120)=>new Promise(r=>setTimeout(r,ms)),$=s=>doc.querySelector(s);await wait()
 return {w,doc,$,wait,state,note:()=>$('#note').textContent,click:async a=>{const b=$(`[data-a="${a}"]`);assert(b,a);b.focus();b.click();await wait()},back:async()=>{w.history.back();await wait(200)}}
}

test('a newcomer sees posts of the whole university, and their choice is remembered',async t=>{
 const p=await page('alice',t);assert.match(p.$('#main').textContent,/from another faculty/)
 const scope=p.$('#scope');assert.equal(scope.value,'uk');scope.value='';scope.dispatchEvent(new p.w.Event('change',{bubbles:true}))
 assert.equal(p.w.localStorage.folioScope,'');assert.doesNotMatch(p.$('#main').textContent,/from another faculty/)
 await p.click('everywhere');assert.match(p.$('#main').textContent,/from another faculty/);assert.equal(p.w.localStorage.folioScope,'uk')
 const mine=await page('alice',t,{before:w=>{w.localStorage.folioScope=''}});assert.equal(mine.$('#scope').value,'')
 const old=await page('alice',t,{before:w=>{w.localStorage.folioScope='GONE'}});assert.equal(old.$('#scope').value,'uk')
})

test('a report from the menu closes it and says what happened',async t=>{
 const p=await page('alice',t)
 await p.click('postMenu:'+post);await p.click('report:post:'+post);assert.equal(p.note(),'Reported');assert(!p.$('#modal').open)
 await p.click('postMenu:'+post);await p.click('report:post:'+post);assert.equal(p.note(),'Report withdrawn')
})

test('going back does not throw a draft away without a question',async t=>{
 const p=await page('alice',t);await p.click('campus');await p.click('saved')
 await p.click('launchCreate');await p.click('create');const text=p.$('#dialogform textarea[name=text]');text.value='a long story'
 p.state.yes=false;await p.back()
 assert.equal(p.state.asked.length,1);assert.equal(p.w.location.hash,'#saved');assert(p.$('#modal').open);assert.equal(p.$('#dialogform textarea[name=text]').value,'a long story')
 const leave=new p.w.Event('beforeunload',{cancelable:true});p.w.dispatchEvent(leave);assert(leave.defaultPrevented)
 p.state.yes=true;await p.back();await p.wait(200)
 assert.equal(p.state.asked.length,2);assert(!p.$('#modal').open);assert.equal(p.w.location.hash,'#campus');assert(p.$('body.board'))
 await p.back();assert.equal(p.state.asked.length,2,'nothing to lose, nothing to ask');assert(p.$('body.feedView'))
})

test('changes of the profile are kept until the person decides',async t=>{
 const p=await page('alice',t);await p.click('account');await p.click('profile');await p.click('campus')
 assert.deepEqual(p.state.asked,[],'an untouched form is left without a question')
 await p.click('account');await p.click('profile');p.$('#settings').elements.bio.value='new words'
 p.state.yes=false;await p.click('campus');assert.equal(p.$('#settings').elements.bio.value,'new words')
 await p.back();assert.equal(p.state.asked.length,2);assert.equal(p.$('#settings').elements.bio.value,'new words')
 // Another language draws the form again, but the words are still not saved.
 p.$('#lang').value='cs';p.$('#lang').onchange();await p.click('campus');assert.equal(p.state.asked.length,3);assert.match(p.state.asked[2],/Změny v profilu/)
 p.state.yes=true;await p.click('campus');assert(!p.$('#settings'))
 await p.click('account');await p.click('profile');p.$('#settings').elements.bio.value='saved words'
 const asked=p.state.asked.length;await p.$('#settings').onsubmit({preventDefault(){}});await p.wait();assert.equal(p.state.asked.length,asked);assert(!p.$('#settings'))
})

test('signing out asks first',async t=>{
 const p=await page('alice',t);await p.click('account');await p.click('more')
 const send=async()=>{p.$('form.prefLogout').dispatchEvent(new p.w.Event('submit',{bubbles:true,cancelable:true}));await p.wait()}
 p.state.yes=false;await send();assert.equal(p.state.asked.length,1);assert(!p.state.sent.includes('logout:'));assert(p.$('form.prefLogout'))
 p.state.yes=true;await send();assert(p.state.sent.includes('logout:'));assert.match(p.doc.body.textContent,/Signing out/)
})

test('a scanned code waits for the connection',async t=>{
 const p=await page('alice',t)
 p.state.offline=true;p.w.location.hash='#u/bobby';await p.wait(300)
 assert.equal(p.w.location.hash,'#u/bobby');assert.match(p.$('#main').textContent,/Unable to connect/);assert(p.$('[data-a=meet]'))
 p.state.offline=false;p.w.dispatchEvent(new p.w.Event('online'));await p.wait(300)
 assert.match(p.w.location.hash,/^#student\//);assert.match(p.$('#main').textContent,/bob/)
 p.w.location.hash='#u/nobody_here';await p.wait(300);assert.equal(p.w.location.hash,'#student/unknown')
})

test('the keyboard stays on the button that was pressed',async t=>{
 const p=await page('alice',t),at=()=>p.doc.activeElement?.dataset?.a
 for(const a of ['likes:'+post,'saves:'+post,'cat:life','chat:'+post]){await p.click(a);assert.equal(at(),a)}
 const order=p.$('#order')
 order.focus();order.value='hot';order.dispatchEvent(new p.w.Event('change',{bubbles:true}))
 assert.equal(p.doc.activeElement,p.$('#order'));assert.equal(p.$('#order').value,'hot')
 const chat=p.$(`[data-a="chat:${post}"]`);assert(chat.isConnected)
})

test('the windows of a closed account can be closed',async t=>{
 await run('eve',{op:'profile',name:'eve',home:'FF',follow:[]});await run('eve',{op:'post',name:'eve',cat:'life',text:'rude'})
 const {authors}=await run('boss');await run('boss',{op:'ban',ref:authors.find(a=>a.name==='eve').ref})
 const p=await page('eve',t);p.$('#eraseClosed').click();assert(p.$('#modal').open);await p.click('close');assert(!p.$('#modal').open)
})

test('every table of texts has all ten languages and the same number of phrases',()=>{
 const code=readFileSync(new URL('../lib/app.js',import.meta.url),'utf8'),all=['cs','de','en','es','fr','pl','ru','sk','uk','zh']
 let tables=0
 for(const [,name,body] of code.matchAll(/^const (\w*(?:Words|Labels|Text|Hints|Sent|Back|Board|Refused))=\{([\s\S]*?)\}$/gm)){
  const rows=[...body.matchAll(/(?:^|[,\s])(cs|de|en|es|fr|pl|ru|sk|uk|zh):(['"])((?:(?!\2).)*)\2/g)]
  if(!rows.length)continue
  tables++
  assert.deepEqual(rows.map(r=>r[1]).sort(),all,name)
  assert.equal(new Set(rows.map(r=>r[3].split('|').length)).size,1,name)
 }
 assert(tables>25,String(tables))
})

test('the chat follows the part of the page that the keyboard leaves free',async t=>{
 let eye
 const p=await page('alice',t,{before:w=>{eye=new w.EventTarget();Object.assign(eye,{height:700,offsetTop:0,scale:1});Object.defineProperty(w,'visualViewport',{value:eye});w.innerHeight=700}})
 const root=p.doc.documentElement,at=()=>[root.style.getPropertyValue('--seen'),root.style.getPropertyValue('--away'),root.hasAttribute('data-keys')],tell=(name,o)=>{Object.assign(eye,o);eye.dispatchEvent(new p.w.Event(name))}
 tell('resize',{height:380});assert.deepEqual(at(),['380px','0px',true])
 tell('scroll',{offsetTop:240});assert.deepEqual(at(),['380px','240px',true])
 tell('resize',{height:190,scale:2});assert.deepEqual(at(),['380px','240px',true],'zooming is no keyboard')
 tell('resize',{height:700,offsetTop:0,scale:1});assert.deepEqual(at(),['700px','0px',false])
})

test('every topic has its own picture and stays chosen after a tap',async t=>{
 const p=await page('alice',t),pictures=s=>[...p.doc.querySelectorAll(s+' button')].map(b=>b.querySelector('svg.i path')?.getAttribute('d'))
 const own=(list,n)=>{assert.equal(list.length,n);assert(list.every(d=>d&&d!=='undefined'));assert.equal(new Set(list).size,n)}
 own(pictures('.chips'),5);await p.click('cat:market');assert.equal(p.$('.chips .active').dataset.a,'cat:market');assert(p.$('.firstPost .tone-market'));assert.equal(p.doc.activeElement.dataset.a,'cat:market')
 await p.click('campus');own(pictures('.boardTabs'),6);await p.click('filterBoard:group');assert.equal(p.$('.boardTabs [aria-pressed=true]').dataset.a,'filterBoard:group');assert(p.$('#resultsBoard .tone-group'))
})

test('a newcomer is greeted once and can write to the moderator',async t=>{
 const p=await page('alice',t);assert(p.$('.helloCard'));await p.click('feedback')
 p.$('#dialogform textarea').value='I cannot find my group';p.$('#dialogform').requestSubmit();await p.wait()
 assert(!p.$('#modal').open);assert.match(p.note(),/Thank you/)
 await p.click('hello');assert.equal(p.$('.helloCard'),null)
 const boss=await page('boss',t,{hash:'#settings'});assert(boss.$('#profile .badge'));await boss.click('notes');assert.match(boss.$('#modal').textContent,/I cannot find my group/)
 await boss.click(boss.$('[data-a^="noted:"]').dataset.a);assert.doesNotMatch(boss.$('#modal').textContent,/I cannot find/)
})

test('a new post is always seen by its author, whatever the feed was showing',async t=>{
 const p=await page('alice',t);p.w.scrollY=300
 p.$('#order').value='top';p.$('#order').dispatchEvent(new p.w.Event('change',{bubbles:true}))
 p.$('#feedSearch').value='another';p.$('#feedSearch').dispatchEvent(new p.w.Event('input',{bubbles:true}))
 await p.click('launchCreate');await p.click('create');p.$('#dialogform').elements.text.value='Just written'
 p.$('#dialogform').requestSubmit();await p.wait(250)
 assert.equal(p.$('article[data-post] .post').textContent,'Just written');assert.equal(p.$('#order').value,'new');assert.equal(p.$('#feedSearch').value,'')
})

test('a picture is asked for once, and a missing one is not asked for after every change',async t=>{
 let asked=[],answer=()=>new Response('',{status:503})
 const p=await page('alice',t,{before:w=>{const plain=w.fetch;w.URL.createObjectURL=()=>'blob:x';w.URL.revokeObjectURL=()=>{};w.fetch=(url,o)=>{const path=new URL(url,origin).searchParams.get('path')||'';if(!path.startsWith('/photo/'))return plain(url,o);asked.push(path.slice(7));return answer()}}})
 const show=async id=>{const img=p.doc.createElement('img');img.dataset.photo=id;p.doc.body.append(img);await p.wait(30);return img}
 const change=async()=>{for(let i=0;i<5;i++){p.$('#note').textContent='change '+i;await p.wait(10)}}
 await show('broken');await change();assert.deepEqual(asked,['broken'])
 let go;asked=[];answer=()=>new Promise(ok=>{go=()=>ok(new Response('jpeg'))})
 const first=await show('slow');await change();const second=await show('slow');assert.deepEqual(asked,['slow'])
 go();await p.wait(40);assert.equal(first.src,'blob:x');assert.equal(second.src,'blob:x')
 // Back online, the missing one gets another chance at once.
 asked=[];answer=()=>new Response('jpeg');p.w.dispatchEvent(new p.w.Event('online'));await p.wait(60);assert.deepEqual(asked,['broken'])
})

test('a link to an event survives the question for the code',async t=>{
 const event=(await run('bob',{op:'organize',kind:'study',title:'Behind the code',place:'Library',limit:5,start:Date.now()+864e5})).activities[0].id
 let locked=true
 const p=await page('alice',t,{hash:'#event/'+event,before:w=>{const plain=w.fetch;w.fetch=async(url,o)=>{
  const path=new URL(url,origin).searchParams.get('path')
  if(path==='/factor'){locked=false;return Response.json({ticket:'t'})}
  return locked&&path==='/feed'?Response.json({error:'locked'},{status:428}):plain(url,o)
 }}})
 p.$('#unlock').elements.code.value='123456';p.$('#unlock').requestSubmit();await p.wait(200)
 assert.equal(p.w.location.hash,'#event/'+event);assert.match(p.$('#main').textContent,/Behind the code/)
})

test('a faculty in the search of events is a word, not letters inside another one',async t=>{
 for(const title of ['Coffee with economists','Tour of the building'])await run('bob',{op:'organize',kind:'event',title,place:title[0]==='T'?'FF, Palach Square':'Karlín',limit:5,start:Date.now()+864e5})
 const p=await page('alice',t);await p.click('campus')
 const find=text=>{p.$('#findActivity').value=text;p.$('#findActivity').dispatchEvent(new p.w.Event('input',{bubbles:true}));return p.$('#resultsBoard').textContent}
 assert.match(find('FF'),/Tour of the building/);assert.doesNotMatch(find('FF'),/Coffee/)
 assert.match(find('coff'),/Coffee/);assert.match(find('MFF'),/Coffee/)
})

test('a tap on the number opens what waits: a report, then feedback, then a friend request',async t=>{
 const tap=async p=>{p.$('#profile').click();await p.wait(200)},badge=p=>p.$('#profile .badge')?.textContent
 const {posts}=await run('bob',{op:'post',name:'bob',cat:'life',text:'something to look at'}),id=posts[0].id
 await run('alice',{op:'report',kind:'post',id});await run('alice',{op:'feedback',text:'The search is slow',about:'test'})
 const boss=await page('boss',t);assert.equal(badge(boss),'2');assert.match(boss.$('#profile').title,/Reports · 2$/)
 await tap(boss);assert(boss.$('#modal').open);assert.match(boss.$('#modal').textContent,/something to look at/);assert.equal(boss.w.location.hash,'#profile')
 await boss.click('dismiss:post:'+id);assert.match(boss.$('#modal').textContent,/No reports/);assert.equal(badge(boss),'1');assert.match(boss.$('#profile').title,/Feedback · 1$/)
 // The profile stays reachable under the window, and its own button leads on to the settings.
 await boss.click('close');assert(boss.$('body.userPage'));await tap(boss);assert(boss.$('#modal').open);assert.match(boss.$('#modal').textContent,/The search is slow/);assert.equal(boss.w.location.hash,'#settings')
 await boss.click(boss.$('[data-a^="noted:"]').dataset.a);await boss.click('close');assert.equal(badge(boss),undefined);assert.doesNotMatch(boss.$('#profile').title,/·/)
 await run('alice',{op:'befriend',ref:(await run('boss')).authors[0].ref})
 const again=await page('boss',t);assert.equal(badge(again),'1');await tap(again)
 assert(!again.$('#modal').open);assert(again.$('[data-a="myPosts:friends"]').classList.contains('current'));assert.match(again.$('#main').textContent,/alice/)
 // Everybody else gets to their own profile as before.
 const bob=await page('bob',t);await tap(bob);assert(!bob.$('#modal').open);assert.equal(bob.w.location.hash,'#profile')
})
