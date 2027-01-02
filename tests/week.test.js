import test from 'node:test'
import assert from 'node:assert/strict'
import {createHmac,createHash,randomUUID} from 'node:crypto'
import {JSDOM} from 'jsdom'
import './redis-mock.mjs'
import api from '../api/campus.js'
import papersApi from '../api/papers.js'
import app from '../lib/app.js'
import {campusStrings} from '../lib/campus-strings.js'
import {bucket} from '../lib/storage.js'
import {cached} from '../lib/cache.js'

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
const call=(uid,body,path='/tasks',more={})=>api.fetch(new Request(origin+'/api/campus?op=app&path='+encodeURIComponent(path),{method:body?'POST':'GET',headers:{cookie:uid?session(uid):'',origin,'x-folio':'1','content-type':'application/json',...more},body:body?JSON.stringify(body):undefined}))
const good=async(...a)=>{const r=await call(...a);assert.equal(r.status,200,await r.clone().text());return r.json()}
const join=name=>good(name,{op:'profile',name,home:'FSV',follow:[]},'/feed')
// Deadlines are checked against the clock, so the server stays on the same day as the page.
const NOW=Date.parse('2027-01-02T10:00Z');Date.now=()=>NOW
const task=more=>({op:'save',title:'Essay',day:'2027-01-05',time:'',course:'JPB031',minutes:90,source:'moodle',...more}),none={tasks:[]}

test('a task keeps its deadline and the time of work apart, and is never overwritten unseen',async()=>{
 for(const name of ['ann','ben'])await join(name)
 assert.deepEqual(await good('ann'),none)
 const [x]=(await good('ann',task({course:' jpb031 ',extra:1}))).tasks;assert.deepEqual([x.course,x.until,x.workAt,x.done,x.extra],['JPB031',Date.parse('2027-01-05T22:59Z'),null,false,undefined])
 const [moved]=(await good('ann',{...x,op:'save',work:'2027-01-04T17:00'})).tasks;assert.deepEqual([moved.id,moved.workAt,moved.until],[x.id,Date.parse('2027-01-04T16:00Z'),x.until])
 const [later]=(await good('ann',{...moved,op:'save',day:'2027-01-07',done:true})).tasks;assert.deepEqual([later.work,later.done,later.source],['2027-01-04T17:00',true,'moodle'],'a moved deadline keeps the notes of the student')
 assert.equal((await call('ann',{...x,op:'save'})).status,409);assert.equal((await call('ann',{op:'remove',id:x.id,rev:x.rev})).status,409)
 const two=await Promise.all([1,2].map(i=>call('ann',task({title:'T'+i}))));assert.deepEqual(two.map(r=>r.status),[200,200]);assert.equal((await good('ann')).tasks.length,3)
 assert.deepEqual(await good('ben'),none);assert(!JSON.stringify(await good('ben',null,'/feed')).includes('Essay'));assert(!JSON.stringify([...files]).includes('Essay'),'encrypted')
 assert.equal((await good('ann',{op:'remove',id:later.id,rev:later.rev})).tasks.length,2)
})

test('wrong data, strangers, limits and deletion',async()=>{
 const status=async(...a)=>(await call(...a)).status
 assert.equal(await status(''),401);assert.equal(await status('nobody',task()),403);assert.equal(await status('ben',task(),'/tasks',{origin:'https://example.com'}),403);assert.equal(await status('ben',{op:'forget'},'/tasks',{'x-folio':''}),403)
 for(const more of [{op:'x'},{op:'remove'},{title:' '},{day:'2027-02-30'},{day:5},{time:'25:00'},{work:'x'},{work:'2027-01-06T10:00'},{work:'2027-03-28T02:30',day:'2027-04-01'},{minutes:4},{minutes:'60'},{minutes:721},{source:'x'},{done:1},{course:'<b>'},{course:'own-1'},{day:'2031-01-01'}])assert.equal(await status('ben',task(more)),400,JSON.stringify(more))
 assert.equal(await status('ben',task({title:'x'.repeat(5000)})),413);assert.equal(await status('ben',task({id:'x'})),409);assert.deepEqual(await good('ben'),none)
 for(let i=0;i<200;i++)await good('ben',task({title:'T'+i}));const full=await call('ben',task());assert.equal(full.status,409);assert.equal((await full.json()).error,'full')
 const key='libraries/tasks-'+createHash('sha256').update('ben').digest('base64').replaceAll('/','_')+'.json';assert.ok(await cached(bucket).get(key))
 assert.equal((await call('ben',{confirm:true},'/account')).status,200);assert.equal(await cached(bucket).get(key),null);assert.deepEqual(await good('ann',{op:'forget'}),none)
})

test('every text exists in ten languages',()=>{
 const rows=Object.entries(campusStrings).filter(([k])=>/^(week|tasks?)/.test(k));assert(rows.length>35)
 for(const [key,row] of rows)for(const lang of 'en cs ru uk sk de es fr pl zh'.split(' ')){assert.ok(row[lang]?.trim(),key+' '+lang);assert.equal(row[lang].includes('{x}'),row.en.includes('{x}'),key+' '+lang)}
})

// The page runs on 2 January 2027, before the winter exams.
async function open(t,lang='en'){
 const now=Date.parse('2027-01-02T10:00Z'),store=new Map(),observers=[],failures=[],sent=[]
 const memory={get:async k=>store.get(k),put:async(k,data)=>{const f={etag:randomUUID(),json:async()=>JSON.parse(data)};store.set(k,f);return f},delete:async k=>{for(const x of [k].flat())store.delete(x)}}
 const page=await (await app.fetch(new Request(origin))).text()
 const ask=(path,opts={})=>app.fetch(new Request(origin+path,{...opts,headers:{...opts.headers,'oai-authenticated-user-id':'test'}}),{BUCKET:memory})
 const post=async(path,body)=>{const r=await ask(path,{method:'POST',headers:{'x-folio':'1','content-type':'application/json'},body:JSON.stringify(body)});assert.equal(r.status,200,await r.clone().text());return r.json()}
 const dom=new JSDOM(page,{url:origin+'/api/campus',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
  const Real=w.Date;w.Date=class extends Real{constructor(...a){a.length?super(...a):super(now)}static now(){return now}}
  w.localStorage.folioLang=lang
  w.MutationObserver=class extends w.MutationObserver{constructor(f){super(f);observers.push(this)}}
  w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});w.Element.prototype.getAnimations=()=>[]
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
  w.HTMLDialogElement.prototype.close=function(v){this.open=false;if(v!==undefined)this.returnValue=v;this.dispatchEvent(new w.Event('close'))}
  w.crypto.randomUUID??=randomUUID;w.CSS??={escape:s=>s.replace(/["\\]/g,'\\$&')}
  w.addEventListener('error',e=>failures.push(e.message))
  w.fetch=async(url,opts)=>{
   const u=new URL(url,origin)
   if(u.pathname==='/api/papers')return papersApi.fetch(new Request(u,{headers:{'x-real-ip':'10.1.2.'+Math.ceil(Math.random()*250)}}))
   const path=u.searchParams.get('path');if(opts?.body)sent.push([path,JSON.parse(opts.body)])
   return ask(path,opts)
  }
 }})
 t.after(()=>{observers.forEach(o=>o.disconnect());dom.window.close()})
 const doc=dom.window.document,get=s=>doc.querySelector(s),all=s=>[...doc.querySelectorAll(s)],tick=(ms=45)=>new Promise(r=>setTimeout(r,ms))
 const click=async a=>{const b=get(`[data-a="${a}"]`);assert.ok(b,a+' / '+get('main').textContent.slice(0,300));b.click();await tick()}
 await tick();const form=get('#settings');form.elements.namedItem('name').value='Test';form.elements.namedItem('home').value='FSV'
 await form.onsubmit({preventDefault(){}});await tick()
 return {dom,doc,get,all,tick,click,post,ask,sent,failures,stored:async()=>(await ask('/tasks')).json()}
}
const stamp=at=>new Date(at).toISOString().replace(/[-:]|\.\d+/g,'')
const lesson=(code,name,first,n=3)=>Array.from({length:n},(_,w)=>{const at=Date.parse(first)+w*604800000;return ['BEGIN:VEVENT','DTSTART:'+stamp(at),'DTEND:'+stamp(at+4800000),code?`UID:26a${code}x01_${w+10}@is.cuni.cz`:`UID:${w}-${name.length}@is.cuni.cz`,`DESCRIPTION:${name}\\nTeacher\\nRoom`,'SUMMARY:'+name,'LOCATION:J1031 (Jinonice)','END:VEVENT']}).flat()
const ics=['BEGIN:VCALENDAR','PRODID:-//Erudio//SIS//EN',...lesson('JPB031','Theory','2027-01-04T10:00Z'),...lesson('JPB032','Evening seminar','2027-01-03T16:00Z'),'END:VCALENDAR',''].join('\r\n')
async function load({click,get,tick}){await click('lessons');const file=get('#dialogform [type=file]');Object.defineProperty(file,'files',{value:[{size:10,text:async()=>ics}]});await file.onchange({target:file});await tick()}

const exam={op:'save',title:'Microeconomics',course:'JPB155',day:'2027-01-06',time:'10:00',duration:80,verified:false,place:'J1031',prep:'2027-01-05T18:00',topics:[{text:'Demand',done:true}]}

test('an essay on Tuesday and an exam on Wednesday: preparation moves to the free Monday evening',async t=>{
 const p=await open(t),{dom,get,all,tick,click,post,ask,failures,stored}=p,submit=async()=>{get('#dialogform').requestSubmit();await tick();await tick()}
 const exams=async()=>(await (await ask('/exams')).json()).exams
 await post('/exams',exam);await click('campus');await load(p);const before=JSON.stringify(await (await ask('/lessons')).json())
 await click('exams');await tick();await click('campus');await click('week');await tick();assert.equal(dom.window.location.hash,'#week');assert.equal(all('.weekBox').length,7)
 const day=n=>all('.weekBox')[n].textContent
 assert.match(day(0),/Today/);assert.match(day(1),/17:00.*Evening seminar/s);assert.match(day(2),/11:00.*Theory/s);assert.match(day(3),/18:00.*Microeconomics.*Exam preparation/s);assert.match(day(4),/10:00.*Microeconomics.*Exam · J1031/s);assert.match(day(5),/Nothing planned/)
 // The strip: a dot for every kind of thing, and a tap leads to the day.
 const dots=n=>[...all('.weekCells button')[n].querySelectorAll('.dots7 span')].map(x=>x.className)
 assert.equal(all('.weekCells button').length,7);assert.equal(all('.weekCells [aria-current=date]').length,1);assert.deepEqual(dots(2),['class']);assert(dots(4).includes('exam'));assert.deepEqual(dots(5),[])
 let seen='';dom.window.Element.prototype.scrollIntoView=function(){seen=this.textContent};all('.weekCells button')[4].click();assert.match(seen,/10:00.*Microeconomics/s)
 assert.equal(get('.weekBox.free.box'),null);assert(all('.weekBox')[5].matches('.free'),'an empty day is one quiet line')
 await click('taskAdd');let f=get('#dialogform').elements;f.title.value='Essay <i>';f.day.value='2027-01-05';f.time.value='20:00';f.course.value='theory';f.minutes.value='90';f.source.value='teams';await submit()
 let [x]=await stored().then(v=>v.tasks);assert.deepEqual([x.course,x.source,x.work],['JPB031','teams',''],'a name of a known course becomes its code')
 // Sunday evening is taken until 18:20, so the offer starts after it.
 const offers=all('.weekSlots button').map(b=>b.textContent);assert.match(offers[0],/Today · 17:00–18:30/);assert.match(offers[1],/Tomorrow · 18:30–20:00/);assert.match(offers[2],/Mon.*17:00–18:30/)
 assert.match(offers[3],/Tue.*09:00–10:30/,'the evening before the deadline belongs to the exam');assert.equal(offers.length,4)
 await click('weekSlot:2');[x]=(await stored()).tasks;assert.equal(x.work,'2027-01-04T17:00');assert.equal(get('dialog').open,false);assert.match(day(2),/17:00.*Essay <i>.*Time to work on it/s);assert.equal(get('main i'),null)
 const [sitting]=await exams();await click('weekWhen:exam:'+sitting.id);const monday=all('.weekSlots button').find(b=>/Mon/.test(b.textContent));assert.match(monday.textContent,/18:30–19:30/)
 monday.click();await tick();await tick();const [after]=await exams();assert.deepEqual([after.prep,after.time,after.topics],['2027-01-04T18:30','10:00',[{text:'Demand',done:true}]]);assert.match(day(2),/18:30.*Exam preparation/s)
 // Done, moved and removed.
 await click('taskEdit:'+x.id);f=get('#dialogform').elements;f.day.value='2027-01-08';await submit();[x]=(await stored()).tasks;assert.deepEqual([x.day,x.work],['2027-01-08','2027-01-04T17:00'])
 await click('taskDone:'+x.id);await tick();assert.equal((await stored()).tasks[0].done,true);assert(!/Time to work/.test(day(2)));assert.equal(get('.weekRow.done [aria-pressed]').getAttribute('aria-pressed'),'true')
 await click('weekGo:1');assert.match(get('.weekLine').textContent,/Jan 9 – Jan 15/);await click('weekGo:0')
 assert.equal(JSON.stringify(await (await ask('/lessons')).json()),before,'the timetable is only read');assert.deepEqual(failures,[])
})

test('late tasks, overlaps, another device and the page of a course',async t=>{
 const {get,all,tick,click,post,failures,stored}=await open(t),submit=async()=>{get('#dialogform').requestSubmit();await tick();await tick()}
 await post('/tasks',task({title:'Old',day:'2027-01-01'}));await post('/tasks',task({title:'One',work:'2027-01-03T10:00'}));await post('/tasks',task({title:'Two',course:'',work:'2027-01-03T11:00'}))
 await click('campus');await click('week');await tick()
 if(!get('.weekRow'))assert.fail(get('main').textContent)
 assert.match(all('.weekBox')[0].textContent,/Past the deadline.*Old/s);assert.match(get('main').textContent,/Overlaps with Two/)
 const one=(await stored()).tasks.find(x=>x.title==='One');await post('/tasks',{...one,op:'save',title:'Elsewhere'})
 await click('taskEdit:'+one.id);await submit();assert.match(get('#error').textContent,/another device/);get('dialog').close();assert.match(get('main').textContent,/Elsewhere/)
 await click('campus');await post('/credits',{op:'save',courses:[['JPB031','Theory',6,1]]});await click('courses');await tick()
 const card=get('.courseCard');if(card){card.click();await tick();assert.match(get('main').textContent,/Tasks.*Elsewhere/s);await click('taskAdd:JPB031');assert.equal(get('#dialogform').elements.course.value,'JPB031');get('dialog').close()}
 assert.ok(card);await click('campus');await click('week');get('[data-a=taskForget]').click();await tick();all('dialog button').find(b=>b.textContent==='Delete all tasks').click();await tick();await tick();assert.deepEqual(await stored(),none);assert.deepEqual(failures,[])
})

test('what was taken away by mistake comes back, and a page keeps its place',async t=>{
 const {doc,get,all,tick,click,post,ask,failures,stored}=await open(t),note=()=>get('#note').textContent
 await post('/tasks',task({title:'Essay',work:'2027-01-03T10:00'}));await click('campus');await click('week');await tick()
 assert.equal(doc.activeElement,get('main h2'),'a new page starts at its title')
 const [x]=(await stored()).tasks;await click('taskEdit:'+x.id);await click('taskRemove:'+x.id);await tick()
 assert.deepEqual(await stored(),none);assert.equal(get('dialog').open,false);assert.match(note(),/Task removed.*Undo/)
 await click('undo');await tick();const [y]=(await stored()).tasks;assert.equal(note(),'')
 assert.deepEqual({...y,id:0,rev:0},{...x,id:0,rev:0});assert.notEqual(y.id,x.id);assert.match(get('main').textContent,/Essay/)
 // A saved post and a paper of the library
 const paper={op:'save',paper:{title:'Memory',id:'p1',doi:'',year:'2001',author:'A'},folders:[],name:'Exam'};await post('/shelf',paper)
 const shelf=async()=>(await ask('/shelf')).json(),[old]=(await shelf()).papers
 await click('lib');await tick();await click('forgetPaper:'+old.key);await tick();assert.equal((await shelf()).papers.length,0);assert.match(note(),/Removed from the library/)
 await click('undo');await tick();const [back]=(await shelf()).papers;assert.deepEqual({...back,key:0},{...old,key:0})
 const posts=(await post('/feed',{op:'post',name:'Test',text:'Hello',cat:'study'})).posts;await post('/feed',{op:'saves',id:posts[0].id});get('main').insertAdjacentHTML('beforeend','<button data-a=reload>');await click('reload');await tick();await click('saved');await tick()
 await click('saves:'+posts[0].id);await tick();assert.equal(all('main article').length,0);await click('undo');await tick();await tick();assert.equal(all('main article').length,1);assert.deepEqual(failures,[])
})
test('the week in every language',async t=>{
 for(const lang of 'cs ru uk sk de es fr pl zh'.split(' ')){
  const {get,tick,click,failures}=await open(t,lang);await click('campus');await click('week');await tick();const text=get('main').textContent
  for(const key of ['week','taskAdd','weekFree'])assert(text.includes(campusStrings[key][lang]),lang+' '+key);assert(!/undefined|\{x\}|NaN/.test(text),lang);assert.deepEqual(failures,[])
 }
})
