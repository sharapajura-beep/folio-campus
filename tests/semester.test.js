import test from 'node:test'
import assert from 'node:assert/strict'
import {createHmac,createHash,randomUUID} from 'node:crypto'
import {JSDOM} from 'jsdom'
import './redis-mock.mjs'
import api from '../api/campus.js'
import papersApi from '../api/papers.js'
import app from '../lib/app.js'
import {campusStrings} from '../lib/campus-strings.js'
import {readyPlans} from '../lib/plans.js'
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
const call=(uid,body,path='/semester',more={})=>api.fetch(new Request(origin+'/api/campus?op=app&path='+encodeURIComponent(path),{method:body?'POST':'GET',headers:{cookie:uid?session(uid):'',origin,'x-folio':'1','content-type':'application/json',...more},body:body?JSON.stringify(body):undefined}))
const good=async(...a)=>{const r=await call(...a);assert.equal(r.status,200,await r.clone().text());return r.json()}
const join=name=>good(name,{op:'profile',name,home:'FSV',follow:[]},'/feed')
const part={rev:'',list:[]},none={term:'',a:part,b:part,spare:part,busy:part},term='2026-2'
const course=(id,...slots)=>({id,title:'Course '+id,credits:6,slots}),save=(p,rev,list,more)=>({op:'save',term,part:p,rev,list,...more})

test('every part of the plan is saved on its own and the same part is never overwritten unseen',async()=>{
 await join('ann');await join('ben');assert.deepEqual(await good('ann'),none)
 const first=await good('ann',save('a','',[{...course('JPB031',[4,660,80]),extra:1}]))
 assert.deepEqual(first.a.list,[course('JPB031',[4,660,80])]);assert.equal(first.term,term)
 const second=await good('ann',save('b','',[course('JPB073')]));assert.deepEqual(second.a,first.a,'plan A stays as it was')
 const old=await call('ann',save('a','',[]));assert.equal(old.status,409);assert.equal((await old.json()).error,'changed')
 assert.equal((await call('ann',save('a',first.a.rev,[],{term:'2027-1'}))).status,409,'two semesters are never mixed')
 const both=await Promise.all([call('ann',save('spare','',[course('X1')])),call('ann',save('busy','',[{id:'own-1',title:'Work',credits:0,slots:[[1,900,120]]}])),call('ann',save('a',first.a.rev,[]))])
 assert.deepEqual(both.map(r=>r.status),[200,200,200],'different parts may change at the same time')
 const now=await good('ann');assert.deepEqual([now.a.list.length,now.b.list.length,now.spare.list.length,now.busy.list.length],[0,1,1,1])
 const race=await Promise.all([1,2].map(i=>call('ann',save('a',now.a.rev,[course('R'+i+'0')]))));assert.deepEqual(race.map(r=>r.status).sort(),[200,409])
 assert.deepEqual(await good('ben'),none);assert(!JSON.stringify([...files]).includes('Course JPB073'),'encrypted')
})

test('wrong data, strangers and foreign pages are refused',async()=>{
 const status=async(...a)=>(await call(...a)).status
 assert.equal(await status(''),401);assert.equal(await status('nobody',save('a','',[])),403)
 assert.equal(await status('ben',save('a','',[]),'/semester',{origin:'https://example.com'}),403);assert.equal(await status('ben',{op:'forget'},'/semester',{'x-folio':''}),403)
 const x=course('JPB1',[1,600,80])
 for(const body of [{},{op:'x'},save('c','',[]),save('constructor','',[]),save('a',null,[]),save('a','',[],{term:'2026-3'}),save('a','',{}),save('a','',[null]),save('a','',[x,x]),save('a','',Array.from({length:21},(_,i)=>course('JPB'+i))),
  ...[{id:'a:b'},{id:'<b>'},{title:' '},{credits:-1},{credits:'6'},{slots:null},{slots:[[0,600,80]]},{slots:[[8,600,80]]},{slots:[[1,1400,80]]},{slots:[[1,600.5,80]]},{slots:[[1,600,0]]},{slots:Array(9).fill([1,600,80])}].map(v=>save('a','',[{...x,...v}]))])assert.equal(await status('ben',body),400,JSON.stringify(body).slice(0,120))
 assert.equal(await status('ben',save('a','',[{...x,title:'x'.repeat(61000)}])),413);assert.deepEqual(await good('ben'),none)
})

test('deleting the plan or the account leaves nothing behind',async()=>{
 const key='libraries/semester-'+createHash('sha256').update('ben').digest('base64').replaceAll('/','_')+'.json',stored=()=>cached(bucket).get(key)
 await good('ben',save('a','',[course('JPB1')]));assert.ok(await stored());assert.deepEqual(await good('ben',{op:'forget'}),none);assert.equal(await stored(),null)
 await good('ben',save('a','',[course('JPB1')]));assert.equal((await call('ben',{confirm:true},'/account')).status,200);assert.equal(await stored(),null)
})

test('every text exists in ten languages',()=>{
 const rows=Object.entries(campusStrings).filter(([k])=>k.startsWith('semester')&&k!=='semester');assert(rows.length>60)
 for(const [key,row] of rows)for(const lang of 'en cs ru uk sk de es fr pl zh'.split(' ')){
  assert.ok(row[lang]?.trim(),key+' '+lang);assert.equal(row[lang].includes('{x}'),row.en.includes('{x}'),key+' '+lang)
 }
 for(const row of Object.values(campusStrings.semesterDraft))assert.match(row,/SIS/,'the word that becomes a link')
})

// The page runs on 2 January 2027, before the registration for the summer semester.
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
 return {dom,doc,get,all,tick,click,post,ask,sent,failures,stored:async()=>(await ask('/semester')).json()}
}
const plan=readyPlans.find(p=>p.id==='J26BPPPE1843'),PPE={fac:'FSV',kind:'B',id:plan.id,name:plan.name,from:2026}
const rows=new Map(plan.groups.flatMap(g=>g.rows).map(r=>[r[0],r])),real=(id,...slots)=>({id,title:rows.get(id)[1],credits:rows.get(id)[2],slots})

test('a full seminar: the spare that fits and closes the same module comes first, and plan A, credits and the timetable stay',async t=>{
 const {dom,get,all,tick,click,post,ask,sent,failures,stored}=await open(t)
 await post('/credits',{op:'plan',plan:PPE,goal:180});await post('/credits',{op:'track',track:'pp'});await post('/credits',{op:'save',courses:[[...rows.get('JPB080').slice(0,3),2]]})
 await post('/semester',save('a','',[real('JPB155',[1,570,80],[1,780,80]),real('JPB031',[4,660,80]),real('JPB053',[4,690,80]),real('JPB057')]))
 await post('/semester',save('spare','',[real('JPB073',[1,600,80]),real('JPB063',[5,750,80])]));await post('/semester',save('busy','',[{id:'own-w',title:'Work <b>',credits:0,slots:[[3,930,120]]}]))
 const credits=JSON.stringify(await (await ask('/credits')).json())
 await click('campus');assert.match(get('[data-a=semester]').textContent,/Semester plan/);await click('semester');await tick();assert.equal(dom.window.location.hash,'#semester')
 const facts=()=>all('.semesterFacts b').map(b=>b.textContent),goal=name=>all('.semesterGoals .creditReqItem').find(x=>x.textContent.includes(name)).textContent
 assert.match(get('.semesterTop').textContent,/Summer semester 2026\/27/);assert.deepEqual(facts(),['22','1','2h 10m','2'],'the gap on Monday is counted')
 assert.match(get('.semesterAlert').textContent,/Thursday 11:30–12:20/);assert.match(get('main').textContent,/No time entered.*Internship/s);assert.equal(get('main .semesterList b'),null)
 assert.equal(all('.weekDay button.bad').length,2);assert.equal(all('.weekDay').length,5);assert.match(get('.weekDay button.bad').getAttribute('aria-label'),/Thursday 11:00–12:20.*Overlaps/);assert.equal(all('.weekDay i').length,1)
 assert.match(goal('1b'),/6 \+ 12 \/ 18.*Enough once you pass/)
 // Spare courses answer for the open version.
 const spare=all('.semesterMore')[0].textContent;assert.match(spare,/Globalisation.*Overlaps with Introduction to Political Theory.*Progress Studies.*Fits/s)
 await click('semesterTab:b');await click('semesterCopy');const before=await stored();assert.deepEqual(before.b.list,before.a.list)
 sent.length=0
 await click('semesterSwap:b:JPB053');const picks=()=>all('.semesterPick button')
 assert.equal(picks()[0].dataset.a,'semesterPick:JPB063');assert.match(picks()[0].textContent,/Same module.*Your spare.*Fits · Fri 12:30–13:50/s)
 const order=picks().map(b=>b.dataset.a.split(':')[1]);assert(!order.includes('JPB053')&&!order.includes('JPB031'));assert(!order.includes('JPB080'),'passed courses are not offered');assert(order.indexOf('JPB073')>order.indexOf('JPB082'),'a clash goes behind an unknown time');assert(order.indexOf('JPB073')<order.indexOf('JPB071'),'another module goes last')
 const find=get('#semesterFind');find.value='appl';find.oninput({target:find});assert.deepEqual(picks().map(b=>b.dataset.a),['semesterPick:JPB370']);find.value='';find.oninput({target:find})
 await click('semesterPick:JPB063');assert.match(get('#semesterCheck').textContent,/Fits/)
 const at=get('#semesterSlots [name=at]'),day=get('#semesterSlots [name=day]');day.value='4';at.value='11:00';at.dispatchEvent(new dom.window.Event('input',{bubbles:true}));assert.match(get('#semesterCheck').textContent,/Overlaps with Advanced Seminar/)
 day.value='5';at.value='12:30';get('#dialogform').requestSubmit();await tick();await tick()
 const after=await stored();assert.deepEqual(after.b.list.map(x=>x.id),['JPB155','JPB031','JPB063','JPB057'],'the new course takes the place of the old one');assert.deepEqual(after.a,before.a,'plan A is not touched')
 assert.deepEqual(sent.map(([path,b])=>[path,b.part]),[['/semester','b']],'nothing else is written');assert.equal(JSON.stringify(await (await ask('/credits')).json()),credits);assert.equal(all('.semesterAlert').length,0);assert.equal(facts()[1],'0')
 await click('semesterTab:a');assert.equal(facts()[1],'1','plan A still has its overlap')
 await click('semesterTab:compare');const cells=name=>[...all('.semesterTable tr').find(r=>r.cells[0].textContent===name).cells].slice(1).map(c=>c.textContent)
 assert.deepEqual(cells('Overlaps'),['1','0']);assert.deepEqual(cells('Credits'),['22','22']);assert.deepEqual(cells('1b · Philosophy'),['✓','✓']);assert.match(get('main').textContent,/Only in plan A.*Religions.*Only in plan B.*Progress Studies/s)
 // Registration dates carry the faculty, the kind of student, the year and the source.
 const enrol=get('.semesterEnrol');assert.match(enrol.textContent,/FSV.*2026\/27 · Prague time.*Bc\..*February 2 at 11:00.*February 2 at 10:00.*Exchange students.*February 4 at 11:00.*Checked 1\/2\/2027/s);assert.match(enrol.querySelector('.mine').textContent,/^Bc\./);assert(all('.semesterEnrol a').every(a=>new URL(a.href).host==='fsv.cuni.cz'))
 assert.deepEqual(failures,[])
})

test('entering a course and busy hours by hand, a second device, and starting over',async t=>{
 const {dom,get,all,tick,click,post,failures,stored}=await open(t),submit=async()=>{get('#dialogform').requestSubmit();await tick();await tick()}
 await click('campus');await click('semester');await tick();assert.match(get('.semesterStart').textContent,/copy it to plan B/)
 await click('semesterAdd:a');assert.match(get('#semesterRows').textContent,/Choose your study plan in Credits/);await click('semesterOwn')
 let f=get('#dialogform').elements;f.title.value='Dance <i>';f.code.value='<b>';await submit();assert.match(get('#error').textContent,/Check the times/)
 f.code.value='psa 12';f.count.value='2';get('#semesterSlotAdd').click();get('#semesterSlots [name=at]').value='23:30';await submit();assert.match(get('#error').textContent,/midnight/)
 get('#semesterSlots [name=at]').value='18:00';await submit();assert.deepEqual((await stored()).a.list,[{id:'PSA12',title:'Dance <i>',credits:2,slots:[[1,1080,80]]}])
 assert.match(get('.semesterWeek').textContent,/PSA1218:00/);assert.equal(get('main i b, .semesterList i'),null)
 await click('semesterAdd:busy');f=get('#dialogform').elements;f.title.value='Work';get('#semesterSlots [name=at]').value='18:30';get('#semesterSlots [name=n]').value='60';await submit()
 assert.match(get('.semesterAlert').textContent,/Monday 18:30–19:20/,'busy hours count as an overlap')
 // The same plan is changed elsewhere in the meantime.
 await post('/semester',save('a',(await stored()).a.rev,[course('OTHER1')]))
 await click('semesterEdit:a:PSA12');await submit();assert.match(get('#error').textContent,/another device/);assert.deepEqual((await stored()).a.list.map(x=>x.id),['OTHER1'],'nothing is lost');get('dialog').close()
 assert.match(get('main').textContent,/Course OTHER1/);await click('semesterRemove:a:OTHER1');all('dialog button').find(b=>b.textContent==='Remove').click();await tick();await tick();assert.equal((await stored()).a.list.length,0)
 get('[data-a=semesterForget]').click();await tick();all('dialog button').find(b=>b.textContent==='Delete the plan').click();await tick();await tick();assert.deepEqual(await stored(),none);assert.ok(get('.semesterStart'));assert.deepEqual(failures,[])
})

test('after the registration the SIS timetable is compared with the chosen version and nothing is rewritten',async t=>{
 const {get,tick,click,post,sent,failures,stored}=await open(t),stamp=at=>new Date(at).toISOString().replace(/[-:]|\.\d+/g,'')
 // 10:00 UTC is 11:00 in Prague until the clocks change at the end of March, 9:00 UTC afterwards.
 const weekly=(code,name,first,hour)=>[0,1,2,7,8].map(w=>{const at=Date.parse(first)+w*604800000,h=hour-(at>Date.parse('2027-03-28')?2:1);return ['BEGIN:VEVENT','DTSTART:'+stamp(at+h*3600000),'DTEND:'+stamp(at+h*3600000+4800000),`UID:26b${code}p1_${w}@1`,'SUMMARY:'+name,'END:VEVENT'].join('\r\n')})
 const ics=['BEGIN:VCALENDAR','PRODID:-//Erudio//SIS//EN',...weekly('JPB031',rows.get('JPB031')[1],'2027-02-18',11),...weekly('JPB155',rows.get('JPB155')[1],'2027-02-16',14),...weekly('JPB049','Extra course','2027-02-17',9),'END:VCALENDAR',''].join('\r\n')
 await post('/semester',save('a','',[real('JPB031',[4,660,80]),real('JPB155',[1,570,80]),real('JPB053',[5,660,80])]))
 const before=JSON.stringify(await stored())
 await click('campus');await click('semester');await tick();assert.match(get('.semesterReal').textContent,/Once you have registered/)
 await click('lessons');const file=get('#dialogform [type=file]');Object.defineProperty(file,'files',{value:[{size:10,text:async()=>ics}]});await file.onchange({target:file});await tick();get('dialog').close();await tick();sent.length=0
 const text=get('.semesterReal').textContent
 assert.match(text,/Advanced Seminar in Contemporary Political PhilosophyAs planned/);assert.match(text,/Introduction to Political TheoryTime in SIS: Tue 14:00–15:20/);assert.match(text,/Religions in Global Affairs: IslamNot in your SIS timetable/);assert.match(text,/Extra courseOnly in SIS: Wed 09:00–10:20/)
 assert.equal(JSON.stringify(await stored()),before);assert.equal(sent.length,0);assert.deepEqual(failures,[])
})
