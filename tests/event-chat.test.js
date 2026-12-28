import test from 'node:test'
import assert from 'node:assert/strict'
import {createHmac,randomUUID} from 'node:crypto'
import {JSDOM} from 'jsdom'
import './redis-mock.mjs'
import {redis} from '../lib/redis.js'
import api from '../api/campus.js'
import app from '../lib/app.js'
import {bucket} from '../lib/storage.js'

const origin='https://folio-campus.vercel.app',files=new Map()
Object.assign(process.env,{FOLIO_SESSION_KEY:randomUUID(),FOLIO_TOTP_KEY:Buffer.alloc(32,1).toString('base64'),BLOB_READ_WRITE_TOKEN:'mock',FOLIO_ADMIN_ID:'boss'})
bucket.get=async k=>files.get(k)??null
bucket.put=async(k,body,{onlyIf}={})=>{
 const old=files.get(k)
 if(onlyIf?.etagMatches&&old?.etag!==onlyIf.etagMatches||onlyIf?.etagDoesNotMatch&&old)return null
 const file={etag:randomUUID(),body,json:async()=>JSON.parse(body)};files.set(k,file);return file
}
bucket.delete=async keys=>{for(const k of [keys].flat())files.delete(k)}
const session=uid=>{const raw=Buffer.from(JSON.stringify({uid,exp:Date.now()+3600000})).toString('base64url');return '__Host-folio='+raw+'.'+createHmac('sha256',process.env.FOLIO_SESSION_KEY).update('folio'+raw).digest('base64url')}
const call=(uid,body,path='/chats',o={})=>api.fetch(new Request(origin+'/api/campus?op=app&path='+encodeURIComponent(path),{method:body?'POST':'GET',signal:o.signal,headers:{cookie:session(uid),origin,'x-folio':'1','content-type':'application/json'},body:body?JSON.stringify(body):undefined}))
const run=async(uid,body,path)=>{const r=await call(uid,body,path);assert.equal(r.status,200,uid+JSON.stringify(body)+await r.clone().text());return r.json()}
const refused=async(uid,body,status,path)=>assert.equal((await call(uid,body,path)).status,status,uid+JSON.stringify(body))
const feed=(uid,body)=>run(uid,body,'/feed')
const badge=async uid=>+(await call(uid,null,'/feed')).headers.get('x-folio-chats').split(':')[1]
const texts=async(uid,id)=>(await run(uid,{op:'open',id})).chat.messages.map(m=>m.text&&m.event?m.event+' '+m.text:m.text||m.event)
let turn=0
async function cast(...names){
 const suffix='-'+turn++
 for(const n of names)await feed(n+suffix,{op:'profile',name:n+suffix,home:'FF',follow:[]})
 return names.map(n=>n+suffix)
}
const plan=async(uid,more={})=>(await feed(uid,{op:'organize',kind:'study',title:'Revision',place:'Library',details:'',limit:8,start:Date.now()+86400000,...more})).activities[0]
const ref=async(uid,name)=>(await feed(uid)).authors.find(a=>a.name===name).ref

test('the chat of an event follows its guest list',async()=>{
 const [ann,ben,cat]=await cast('ann','ben','cat'),{id}=await plan(ann)
 await refused(ben,{op:'open',id},404)
 await feed(ben,{op:'attend',id})
 assert.deepEqual((await run(ben,{op:'list'})).chats,[],'an unused chat bothers nobody')
 const {chat}=await run(ben,{op:'open',id})
 assert.equal(chat.event,true);assert.equal(chat.name,'Revision');assert.equal(chat.count,2);assert.equal(chat.mine,false)
 await run(ben,{op:'send',id,text:'Which room?'})
 assert.equal(await badge(ann),1)
 await refused(cat,{op:'open',id},404);await refused(cat,{op:'send',id,text:'x'},404)
 await feed(cat,{op:'attend',id})
 assert.deepEqual(await texts(cat,id),['Which room?','come'])
 assert.equal((await run(cat,{op:'list'})).chats.length,1)
 for(const more of [{op:'rename',name:'x'},{op:'drop'},{op:'leave'}])await refused(ann,{id,...more},403)
 await refused(ann,{op:'invite',id,refs:[await ref(ann,ben)]},403)
 await feed(cat,{op:'withdraw',id})
 await refused(cat,{op:'open',id},404);await refused(cat,{op:'send',id,text:'x'},404)
 assert.equal((await run(cat,{op:'list'})).chats.length,0)
 await run(ann,{op:'send',id,text:'Room 5'})
 assert.equal(await badge(cat),0);assert.equal(await badge(ben),1)
 await feed(cat,{op:'attend',id})
 assert.equal((await texts(cat,id)).at(-1),'come')
})

test('the host changes an event and everyone taking part learns about it',async()=>{
 const [ann,ben]=await cast('ann','ben'),event=await plan(ann),{id,start}=event
 const edit={op:'editActivity',id,title:'Revision',place:'Library',details:'',limit:8,start}
 await refused(ben,edit,403,'/feed');await refused(ann,{...edit,id:randomUUID()},404,'/feed')
 await refused(ann,{...edit,start:Date.now()-1},400,'/feed');await refused(ann,{...edit,title:' '},400,'/feed')
 await refused(ann,{...edit,title:'you faggot'},422,'/feed')
 await feed(ben,{op:'attend',id})
 await refused(ann,{...edit,limit:1},400,'/feed')
 await feed(ann,edit);assert.equal(await badge(ben),0,'nothing changed, nothing to say')
 const later=start+3600000,x=(await feed(ann,{...edit,title:'Big revision',place:'Room 5',start:later,kind:'group'})).activities[0]
 assert.deepEqual([x.title,x.place,x.start,x.kind,x.count],['Big revision','Room 5',later,'study',2])
 assert.equal(await badge(ben),1);assert.equal(await badge(ann),0)
 const {chat}=await run(ben,{op:'open',id})
 assert.equal(chat.name,'Big revision');assert.deepEqual([chat.messages[0].event,chat.messages[0].text],['edit','title,start,place'])
})

test('a cancelled event leaves its chat, a removed one does not',async()=>{
 const [ann,ben]=await cast('ann','ben'),{id}=await plan(ann)
 await feed(ben,{op:'attend',id});await feed(ann,{op:'cancelActivity',id})
 assert.equal(await badge(ben),1)
 const {chat}=await run(ben,{op:'open',id})
 assert.equal(chat.event,false);assert.deepEqual(chat.messages.map(m=>m.event),['cancel'])
 await run(ben,{op:'leave',id});await run(ann,{op:'drop',id})
 const alone=(await plan(ann)).id
 await run(ann,{op:'open',id:alone});await feed(ann,{op:'cancelActivity',id:alone})
 assert.equal((await run(ann,{op:'list'})).chats.length,0)
 const bad=(await plan(ann)).id
 await feed(ben,{op:'attend',id:bad});await run(ben,{op:'open',id:bad})
 await feed('boss',{op:'profile',name:'boss',home:'FF',follow:[]});await feed('boss',{op:'cancelActivity',id:bad})
 await refused(ben,{op:'open',id:bad},404)
})

test('blocking and deleting an account also clear event chats',async()=>{
 const [ann,ben,cat]=await cast('ann','ben','cat'),{id}=await plan(ann)
 for(const u of [ben,cat])await feed(u,{op:'attend',id})
 for(const u of [ben,cat])await run(u,{op:'send',id,text:'from '+u}).catch(async()=>{await run(u,{op:'open',id});await run(u,{op:'send',id,text:'from '+u})})
 await feed(ann,{op:'block',ref:await ref(ann,ben)})
 await refused(ben,{op:'open',id},404)
 assert.equal((await run(ann,{op:'open',id})).chat.count,2)
 assert.equal((await call(cat,{confirm:true},'/account')).status,200)
 assert(!(await texts(ann,id)).includes('from '+cat))
 assert.equal((await call(ann,{confirm:true},'/account')).status,200)
 assert.equal(await redis.run('GET','im:chat/'+id),null)
})

test('after the event its chat stays as an ordinary group',async t=>{
 const [ann,ben]=await cast('ann','ben'),{id}=await plan(ann),now=Date.now
 await feed(ben,{op:'attend',id});await run(ben,{op:'open',id});await run(ben,{op:'send',id,text:'see you'})
 t.after(()=>{Date.now=now})
 const {chatApi}=await import('../lib/chats.js'),{chatStore}=await import('../lib/chat-store.js'),{cached}=await import('../lib/cache.js')
 const db=await (await cached(bucket).get('pilot-v1.json')).json();db.activities=db.activities.filter(x=>x.id!==id)
 const ask=(u,body)=>chatApi(new Request(origin+'/chats',{method:'POST',headers:{'x-folio':'1','content-type':'application/json'},body:JSON.stringify(body)}),chatStore,{get:async()=>({json:async()=>db})},u)
 assert.equal((await ask(ben,{op:'open',id})).status,404,'gone before it began means cancelled')
 Date.now=()=>now()+3*86400000/2
 const res=await ask(ben,{op:'open',id}),{chat}=await res.json()
 assert.equal(res.status,200);assert.equal(chat.event,false);assert.equal(chat.members.length,2)
 assert.equal((await ask(ben,{op:'leave',id})).status,200)
})

test('cleaning up the feed keeps the group and its messages',async t=>{
 const [ann,ben]=await cast('ann','ben'),{id,start}=await plan(ann)
 await feed(ben,{op:'attend',id})
 await run(ben,{op:'open',id})
 await run(ben,{op:'send',id,text:'meeting notes'})
 t.mock.method(Date,'now',()=>start+86400000)
 assert(!(await feed(ann)).activities.some(item=>item.id===id))
 const {chat}=await run(ann,{op:'open',id})
 assert.equal(chat.event,false)
 assert.equal(chat.members.length,2)
 assert(chat.messages.some(m=>m.text==='meeting notes'))
})

test('a problem with chats does not break signing up',async t=>{
 const [ann,ben]=await cast('ann','ben'),{id}=await plan(ann),real=redis.run,log=console.error
 t.after(()=>{redis.run=real;console.error=log})
 console.error=()=>{}
 redis.run=async(...a)=>{if(a[0]==='GET'&&String(a[1]).startsWith('im:chat/'))throw Error('down');return real(...a)}
 assert.equal((await feed(ben,{op:'attend',id})).activities.find(x=>x.id===id).joined,true)
 redis.run=real
 assert.equal((await run(ben,{op:'open',id})).chat.count,2)
})

const nap=ms=>new Promise(r=>setTimeout(r,ms))
async function page(uid,lang,t,{hash='',saved}={}){
 const html=(await (await app.fetch(new Request(origin+'/'))).text()).replace('chats:15000,talk:4000','chats:1000,talk:1000'),stops=[],copied=[]
 const dom=new JSDOM(html,{runScripts:'dangerously',url:origin+'/api/campus'+hash,pretendToBeVisual:true,beforeParse(w){
  if(saved)w.sessionStorage.setItem('folioEvent',saved)
  w.scrollTo=()=>{};w.localStorage.folioLang=lang;w.confirm=()=>true;w.matchMedia=()=>({matches:false});w.Element.prototype.getAnimations=()=>[]
  w.navigator.clipboard={writeText:async v=>{copied.push(v)}}
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true;if(this.className==='asking')this.querySelector('.yes').click()};w.HTMLDialogElement.prototype.close=function(v){this.open=false;if(v)this.returnValue=v;this.dispatchEvent(new w.Event('close'))}
  w.fetch=(url,o={})=>{
   const stop=new AbortController();stops.push(stop)
   return new Promise((ok,no)=>{
    o.signal?.addEventListener('abort',()=>{stop.abort();no(Error('aborted'))})
    call(uid,o.body&&JSON.parse(o.body),new URL(url,origin).searchParams.get('path'),{signal:stop.signal}).then(ok,no)
   })
  }
 }})
 t.after(()=>{dom.window.close();for(const s of stops)s.abort()})
 const doc=dom.window.document,$=s=>doc.querySelector(s)
 await nap(120)
 const check=()=>{const root=doc.body.cloneNode(true);root.querySelectorAll('script,style,#lang').forEach(e=>e.remove());const all=root.textContent+[...root.querySelectorAll('*')].map(e=>['title','aria-label','placeholder'].map(k=>e.getAttribute(k)).join(' ')).join(' ');assert.doesNotMatch(all,/undefined|NaN|Invalid/);if(lang!=='ru')assert.doesNotMatch(all,/\p{Script=Cyrillic}/u)}
 return {w:dom.window,doc,$,copied,check,text:()=>$('#main').textContent,click:async a=>{const b=$(`[data-a^="${a}"]`);assert(b,a);b.click();await nap(120);check()}}
}
test('an invitation link leads a new person to the event, its chat and back',async t=>{
 const [ann]=await cast('ann'),{id}=await plan(ann,{title:'Trip <b>',start:new Date().setHours(24,30,0,0)})
 const guest=await page('newcomer','cs',t,{saved:id}),form=guest.$('#settings')
 assert(form,'a new person fills in the profile first')
 assert.equal(guest.w.sessionStorage.getItem('folioEvent'),null)
 form.elements.namedItem('name').value='New';form.elements.namedItem('home').value='FF'
 await form.onsubmit({preventDefault(){}});await nap(60)
 assert.equal(guest.$('.activity.whole h3').textContent,'Trip <b>')
 assert(!guest.$('[data-a^="im:go"]'),'no chat before signing up')
 await guest.click('shareEvent:');assert.deepEqual(guest.copied,[origin+'/#event/'+id]);assert.match(guest.$('#note').textContent,/Odkaz zkopírován/)
 await guest.click('attend:');await guest.click('im:go:'+id)
 assert.equal(guest.$('.talkName b').textContent,'Trip <b>');assert(guest.$('#say'))
 await guest.click('event:'+id);assert.equal(guest.w.location.hash,'#event/'+id)
 await guest.click('campus');assert.match(guest.$('.dayTitle').textContent,/Zítra/)
 const host=await page(ann,'en',t,{hash:'#event/'+id})
 await host.click('editEvent:')
 const f=host.$('#dialogform');assert.equal(f.elements.limit.min,'2');assert.equal(f.elements.title.value,'Trip <b>')
 f.elements.place.value='Kampa';f.requestSubmit();await nap(150)
 assert(!host.$('dialog').open);assert.match(host.text(),/Kampa/)
 await host.click('im:go:'+id);assert.match(host.$('#talkLog').textContent,/changed: Location or meeting link/)
 await host.click('event:'+id);await host.click('cancelActivity:');assert.match(host.text(),/Event unavailable/)
 const lost=await page(ann,'de',t,{hash:'#event/'+randomUUID()});assert.match(lost.text(),/Event nicht verfügbar/);lost.check()
})

test('30 students can join one event and exchange messages concurrently',async()=>{
 const names=Array.from({length:30},(_,i)=>'student'+i)
 const [host,...guests]=await cast(...names)
 const {id}=await plan(host,{limit:30})
 await run(host,{op:'open',id})
 const join=await Promise.all(guests.map(u=>call(u,{op:'attend',id},'/feed')))
 assert.deepEqual(join.map(r=>r.status),guests.map(()=>200))
 const attendees=(await feed(host)).activities.find(x=>x.id===id)
 assert.equal(attendees.count,30)
 const [late]=await cast('late')
 await refused(late,{op:'attend',id},409,'/feed')
 await refused(late,{op:'open',id},404)
 const everyone=[host,...guests]
 const sent=await Promise.all(everyone.map((u,i)=>call(u,{op:'send',id,text:'Test '+i})))
 assert.deepEqual(sent.map(r=>r.status),everyone.map(()=>200))
 const received=await Promise.all(everyone.map(u=>run(u,{op:'open',id})))
 for(const {chat} of received){
  assert.equal(chat.count,30)
  assert.deepEqual(chat.messages.filter(m=>m.text).map(m=>m.text).sort(),names.map((_,i)=>'Test '+i).sort())
 }
})

test('a linked announcement follows the meeting from registration through a change and cancellation',async t=>{
 const [host,guest]=await cast('host','guest')
 const x=await plan(host,{title:'Příprava',course:'ABC123',duration:90,language:'cs',semester:'LS'})
 const announce={op:'post',name:host,cat:'events',text:'Come along',eventId:x.id}
 await refused(guest,announce,403,'/feed')
 await refused(host,{...announce,hidden:true},403,'/feed')
 const owner=await page(host,'en',t,{hash:'#event/'+x.id})
 await owner.click('announce:'+x.id)
 assert.equal(owner.$('#dialogform [name=cat]').value,'events')
 owner.$('#dialogform').elements.text.value='Come along'
 owner.$('#dialogform').requestSubmit();await nap(160)
 const post=(await feed(host)).posts.find(p=>p.eventId===x.id)
 assert(post);await refused(host,announce,409,'/feed')
 const visitor=await page(guest,'en',t,{hash:'#post/'+post.id})
 assert.match(visitor.$('.linkedMeeting').textContent,/Příprava/)
 await visitor.click('attend:'+x.id)
 assert(visitor.$('.linkedMeeting [data-a^="im:go:"]'))
 await feed(guest,{op:'report',kind:'event',id:x.id})
 const start=x.start+7200000
 await feed(host,{...x,op:'editActivity',start,place:'Kampa'})
 await visitor.click('feed')
 assert.match(visitor.$('[data-post="'+post.id+'"] .linkedMeeting').textContent,/Kampa/)
 const chat=(await run(guest,{op:'open',id:x.id})).chat
 assert.deepEqual(chat.messages.at(-1).update.changes.start,[x.start,start])
 assert.deepEqual(chat.messages.at(-1).update.changes.place,['Library','Kampa'])
 await feed(host,{op:'cancelActivity',id:x.id})
 await visitor.click('reload')
 assert.match(visitor.$('[data-post="'+post.id+'"] .linkedMeeting').textContent,/Cancelled/)
 assert(!visitor.$('[data-a="attend:'+x.id+'"]'))
 assert.equal((await run(guest,{op:'open',id:x.id})).chat.messages.at(-1).event,'cancel')
 const report=(await feed('boss')).history.find(r=>r.id===x.id)
 assert.match(report.text,/Library/);assert.doesNotMatch(report.text,/Kampa/)
 assert.equal((await feed(guest)).history,undefined)
 await feed('boss',{op:'resolveCase',key:report.key})
 assert(!(await feed('boss')).history.some(r=>r.key===report.key))
})

test('anonymous edits preserve audience, ballots and reported revisions, and a reply opens in context',async t=>{
 const [host,guest]=await cast('writer','reader')
 const post=(await feed(host,{op:'post',name:host,cat:'study',text:'Study?',hidden:true,options:['Mon','Tue'],multiple:true})).posts[0]
 const {id}=post
 for(const option of [0,1,1])await feed(guest,{op:'ballot',id,option})
 await feed(guest,{op:'report',kind:'post',id})
 const edit={op:'editPost',id,revision:post.at,text:'Study tomorrow?',hidden:false,cat:'market'}
 await refused(guest,edit,403,'/feed');await feed(host,edit);await refused(host,edit,409,'/feed')
 const view=(await feed(guest)).posts.find(p=>p.id===id)
 assert.equal(view.who,null);assert.equal(view.cat,'study');assert.deepEqual(view.poll.map(o=>o.count),[1,0])
 const prior=(await feed('boss')).history.find(r=>r.id===id)
 assert.equal(prior.who,null);assert.match(prior.text,/Study\?/)
 const answer=await feed(guest,{op:'comment',id,name:guest,text:'Čtvrtek https://example.org/a'})
 const comment=answer.posts.find(p=>p.id===id).comments[0]
 assert(comment.at);assert(!comment.unread)
 await refused(guest,{op:'seenReplies',id,ids:[comment.id]},403,'/feed')
 const owner=await page(host,'en',t)
 const search=owner.$('#feedSearch')
 search.value='ctvrtek';search.dispatchEvent(new owner.w.Event('input',{bubbles:true}))
 assert.equal(owner.$('.foundReply a').href,'https://example.org/a')
 assert.match(owner.$('[data-a=replies]').textContent,/1/)
 await owner.click('replies')
 await owner.click('readReply:'+id+':'+comment.id)
 assert.equal(owner.w.location.hash,'#post/'+id+'/'+comment.id)
 assert.equal(owner.$('.foundReply').dataset.reply,comment.id)
 assert.equal((await feed(host)).posts.find(p=>p.id===id).comments[0].unread,false)
 await owner.click('copyPost:'+id+':'+comment.id)
 owner.$('#dialogform').requestSubmit();await nap(30)
 assert.deepEqual(owner.copied,[origin+'/#post/'+id+'/'+comment.id])
 await feed(host,{op:'remove',id})
 const gone=await page(guest,'en',t,{hash:'#post/'+id})
 assert(!gone.$('[data-post]'));assert.match(gone.text(),/no longer available/)
})

test('group sessions have their own attendance and share one private chat',async()=>{
 const [host,guest,other]=await cast('groupHost','member','other')
 const group=await plan(host,{kind:'group',title:'Biology',course:'BIO101',semester:'ZS',language:'en'})
 const session=await plan(host,{groupId:group.id,duration:75})
 assert.equal(session.course,'BIO101')
 assert(!(await feed(guest)).activities.some(a=>a.id===session.id))
 await refused(other,{op:'attend',id:session.id},404,'/feed')
 await feed(guest,{op:'attend',id:group.id})
 assert(!(await feed(guest)).activities.find(a=>a.id===session.id).joined)
 await feed(guest,{op:'attend',id:session.id})
 await refused(guest,{op:'open',id:session.id},404)
 await run(guest,{op:'open',id:group.id})
 const another=await plan(host,{groupId:group.id})
 assert.equal((await run(guest,{op:'open',id:group.id})).chat.messages.at(-1).update.session,another.id)
 await feed(guest,{op:'withdraw',id:group.id})
 assert.equal((await feed(host)).activities.find(a=>a.id===session.id).count,1)
 await refused(guest,{op:'open',id:group.id},404)
 await feed(host,{op:'cancelActivity',id:group.id})
 assert(!(await feed(host)).activities.some(a=>a.groupId===group.id))
})

test('files and pins follow membership, message removal and expiry',async t=>{
 const [host,guest,other]=await cast('organizer','classmate','outside')
 const {id}=await plan(host,{kind:'group'})
 await feed(guest,{op:'attend',id});await run(guest,{op:'open',id})
 const upload={name:'../notes.exe',data:btoa('%PDF-1.4\nnotes\n%%EOF')}
 await refused(guest,{op:'send',id,upload:{name:'notes.pdf',data:btoa('<html>')}},400)
 const {chat}=await run(guest,{op:'send',id,upload}),m=chat.messages.at(-1)
 assert.match(m.file.name,/notes\.pdf$/);assert(!m.file.key);assert(!m.file.data)
 assert(!JSON.stringify(chat).includes(upload.data))
 const pin={op:'pin',id,n:m.n},read={op:'file',id,n:m.n}
 await refused(guest,pin,403)
 await run(host,pin)
 assert.equal((await run(guest,{op:'open',id})).chat.pinned.n,m.n)
 await refused(other,read,404)
 assert.equal((await run(host,read)).data,upload.data)
 await feed(guest,{op:'withdraw',id});await refused(guest,read,404)
 await feed(guest,{op:'attend',id})
 await run(guest,{op:'unsend',id,n:m.n});await refused(host,read,404)
 assert(!(await run(host,{op:'open',id})).chat.pinned)
 const again=(await run(guest,{op:'send',id,upload})).chat.messages.at(-1)
 t.mock.method(Date,'now',()=>again.file.until+1)
 await refused(host,{op:'file',id,n:again.n},404)
})
