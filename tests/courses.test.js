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
const call=(uid,body,path='/courses',more={})=>api.fetch(new Request(origin+'/api/campus?op=app&path='+encodeURIComponent(path),{method:body?'POST':'GET',headers:{cookie:uid?session(uid):'',origin,'x-folio':'1','content-type':'application/json',...more},body:body?JSON.stringify(body):undefined}))
const good=async(...a)=>{const r=await call(...a);assert.equal(r.status,200,await r.clone().text());return r.json()}
const join=name=>good(name,{op:'profile',name,home:'FSV',follow:[]},'/feed')
const none={links:[],names:[]},term='2026-1',feed=(uid,body)=>good(uid,body,'/feed'),seek=more=>({op:'seek',code:'JPB031',term,topic:'Seminar readings',language:'en',format:'any',days:7,...more})
const links=(code,rev,list,more)=>({op:'links',term,code,rev,list,...more}),moodle={name:'Moodle',url:'https://dl1.cuni.cz/course/view.php?id=1'}
const board=()=>cached(bucket).get('pilot-v1.json').then(f=>f.json()),ref=(state,name)=>state.authors.find(a=>a.name===name)?.ref

test('links stay private, belong to one code and one semester, and are never overwritten unseen',async()=>{
 for(const name of ['ann','ben','eve','boss'])await join(name)
 assert.deepEqual(await good('ann'),none)
 const first=await good('ann',links(' jpb 031 ','',[moodle,{name:'',url:'https://example.com/a'}]))
 assert.deepEqual(first.links[0].list,[moodle,{name:'example.com',url:'https://example.com/a'}]);assert.equal(first.links[0].code,'JPB031')
 const second=await good('ann',links('JPB032','',[moodle]));assert.equal(second.links.length,2)
 assert.equal((await good('ann',links('JPB031','',[moodle],{term:'2026-2'}))).links.length,3,'another semester is another page')
 assert.equal((await call('ann',links('JPB031','',[]))).status,409)
 const both=await Promise.all([1,2].map(()=>call('ann',links('JPB031',first.links[0].rev,[moodle]))));assert.deepEqual(both.map(r=>r.status).sort(),[200,409])
 assert.deepEqual(await good('ben'),none);const shared=JSON.stringify(await feed('ben'));assert(!shared.includes('dl1.cuni.cz')&&!shared.includes('JPB03'),'nothing is published')
 assert(!JSON.stringify([...files]).includes('dl1.cuni.cz'),'encrypted')
})

test('a name is joined to a code only by the student and can be separated again',async()=>{
 assert.deepEqual((await good('ben',{op:'name',title:'Úvod do politiky',code:'jpb155'})).names,[{title:'Úvod do politiky',code:'JPB155'}])
 assert.deepEqual((await good('ben',{op:'name',title:'uvod do Politiky!',code:'JPB999'})).names.map(x=>x.code),['JPB999'])
 assert.deepEqual(await good('ben',{op:'name',title:'Úvod do politiky',code:''}),none)
})

test('wrong data, strangers and foreign pages are refused',async()=>{
 const status=async(...a)=>(await call(...a)).status
 assert.equal(await status(''),401);assert.equal(await status('nobody',links('JPB031','',[moodle])),403)
 assert.equal(await status('ben',links('JPB031','',[moodle]),'/courses',{origin:'https://example.com'}),403);assert.equal(await status('ben',{op:'forget'},'/courses',{'x-folio':''}),403)
 for(const body of [{},{op:'x'},links('','',[]),links('<b>','',[]),links('own-1','',[]),links('JPB1','',null),links('JPB1',1,[]),links('JPB1','',[null]),links('JPB1','',Array(21).fill(moodle)),links('JPB1','',[moodle],{term:'2026-3'}),{op:'name',title:'!',code:'JPB1'},{op:'name',title:'x'},
  ...['http://a.cz','javascript:alert(1)','https://','https://a:b@c.cz','https://a b.cz','https://a.cz/'+'x'.repeat(600)].map(url=>links('JPB1','',[{name:'x',url}]))])assert.equal(await status('ben',body),400,JSON.stringify(body).slice(0,90))
 assert.equal(await status('ben',links('JPB1','x'.repeat(17000),[])),413);assert.deepEqual(await good('ben'),none)
})

test('a request for a partner is public, one for a course, and disappears on time',async()=>{
 let s=await feed('ann',seek());assert.equal(s.partners.length,1);assert(s.partners[0].mine)
 s=await feed('ann',seek({topic:'Essay',days:3,code:'jpb031'}));assert.equal(s.partners.length,1);assert.equal(s.partners[0].topic,'Essay')
 s=await feed('ann',seek({code:'JPB032'}));assert.deepEqual(s.partners.map(p=>p.code).sort(),['JPB031','JPB032'])
 const seen=(await feed('ben')).partners.find(p=>p.code==='JPB031');assert.deepEqual([seen.mine,seen.language,seen.format,seen.term],[false,'en','any',term]);assert(!JSON.stringify(seen).includes('uid'))
 for(const more of [{code:''},{term:'2026'},{language:'xx'},{format:'x'},{days:8},{days:'7'},{topic:' '}])assert.equal((await call('ben',seek(more),'/feed')).status,400,JSON.stringify(more))
 assert.equal((await call('ben',{op:'unseek',id:seen.id},'/feed')).status,403);assert.equal((await call('ben',{op:'unseek',id:'x'},'/feed')).status,404)
 const real=Date.now;Date.now=()=>real()+4*86400000
 try{s=await feed('ben');assert.deepEqual(s.partners.map(p=>p.code),['JPB032'])}finally{Date.now=real}
 assert.deepEqual((await board()).partners.map(p=>p.code),['JPB032'],'it is deleted, not only hidden')
 for(let i=0;i<9;i++)await feed('ann',seek({code:'LIM'+i}))
 const full=await call('ann',seek({code:'LIM10'}),'/feed');assert.equal(full.status,409);assert.equal((await full.json()).error,'full')
})

test('requests obey blocking, reports, bans and account deletion',async()=>{
 const key='libraries/courses-'+createHash('sha256').update('ann').digest('base64').replaceAll('/','_')+'.json'
 const before=await feed('ben'),id=before.partners.find(p=>p.code==='JPB032').id
 assert.equal((await feed('ben',{op:'block',ref:ref(before,'ann')})).partners.length,0);assert.equal((await call('ben',{op:'report',kind:'partner',id},'/feed')).status,404)
 await feed('ben',seek({code:'JPB500'}));assert(!(await feed('ann')).partners.some(p=>p.code==='JPB500'),'hidden for both')
 assert((await feed('ben',{op:'unblock',ref:ref(before,'ann')})).partners.some(p=>p.id===id))
 assert.equal((await call('ann',{op:'report',kind:'partner',id},'/feed')).status,403)
 assert((await feed('eve',{op:'report',kind:'partner',id})).partners.find(p=>p.id===id).flagged)
 assert.equal((await feed('boss')).partners.find(p=>p.id===id).reports,1)
 await feed('ann',seek({code:'JPB032',topic:'Changed'}));const history=(await feed('boss')).history[0];assert.match(history.text,/Seminar readings/);assert.equal(history.kind,'partner')
 await feed('boss',{op:'ban',kind:'partner',id});assert(!(await feed('eve')).partners.some(p=>p.id===id));await feed('boss',{op:'unban',key:(await feed('boss')).banned[0].key})
 assert((await feed('eve')).partners.some(p=>p.id===id));assert(!(await feed('boss',{op:'unseek',id})).partners.some(p=>p.id===id),'the moderator can remove it')
 assert.ok(await cached(bucket).get(key));assert.equal((await call('ann',{confirm:true},'/account')).status,200)
 assert.equal(await cached(bucket).get(key),null);assert.deepEqual((await board()).partners.map(p=>p.code),['JPB500'])
})

test('every text exists in ten languages',()=>{
 const rows=Object.entries(campusStrings).filter(([k])=>/^(courses|partner)/.test(k));assert(rows.length>45)
 for(const [key,row] of rows)for(const lang of 'en cs ru uk sk de es fr pl zh'.split(' ')){
  assert.ok(row[lang]?.trim(),key+' '+lang);for(const x of ['{x}','{n}'])assert.equal(row[lang].includes(x),row.en.includes(x),key+' '+lang)
 }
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
 return {dom,doc,get,all,tick,click,post,ask,sent,failures,stored:async()=>(await ask('/courses')).json()}
}
const plan=readyPlans.find(p=>p.id==='J26BPPPE1843'),PPE={fac:'FSV',kind:'B',id:plan.id,name:plan.name,from:2026}
const rows=new Map(plan.groups.flatMap(g=>g.rows).map(r=>[r[0],r])),real=(id,...slots)=>({id,title:rows.get(id)[1],credits:rows.get(id)[2],slots})

const stamp=at=>new Date(at).toISOString().replace(/[-:]|\.\d+/g,'')
const lesson=(code,name,first,n=3)=>Array.from({length:n},(_,w)=>{const at=Date.parse(first)+w*604800000;return ['BEGIN:VEVENT','DTSTART:'+stamp(at),'DTEND:'+stamp(at+4800000),code?`UID:26a${code}x01_${w+10}@is.cuni.cz`:`UID:${w}-${name.length}@is.cuni.cz`,`DESCRIPTION:${name}\\nTeacher\\nRoom`,'SUMMARY:'+name,'LOCATION:J1031 (Jinonice)','END:VEVENT']}).flat()
const ics=['BEGIN:VCALENDAR','PRODID:-//Erudio//SIS//EN',...lesson('JPB031','Theory','2027-01-04T10:00Z'),...lesson('JPB777','Theory','2027-01-05T10:00Z'),...lesson('','Seminar <b>','2027-01-06T10:00Z'),'END:VCALENDAR',''].join('\r\n')
async function load({click,get,tick}){await click('lessons');const file=get('#dialogform [type=file]');Object.defineProperty(file,'files',{value:[{size:10,text:async()=>ics}]});await file.onchange({target:file});await tick()}

test('the timetable, credits and the semester plan lead to one page, and equal names with other codes stay apart',async t=>{
 const p=await open(t),{dom,get,all,tick,click,post,sent,failures,stored}=p,hash=()=>dom.window.location.hash,submit=async()=>{get('#dialogform').requestSubmit();await tick();await tick()}
 await post('/credits',{op:'plan',plan:PPE,goal:180});await post('/credits',{op:'save',courses:[['JPB031','Theory',6,1]]})
 await post('/semester',{op:'save',term,part:'a',rev:'',list:[{id:'JPB031',title:'Theory',credits:6,slots:[]}]})
 await click('campus');await load(p);sent.length=0
 // From the timetable: 4 January still belongs to the winter semester.
 await click('course:2026-1:JPB031');assert.equal(get('dialog').open,false);assert.equal(hash(),'#course/2026-1/JPB031');await tick()
 const page=get('main').textContent;assert.match(page,/Theory/);assert.match(page,/11:00 · J1031/);assert.match(page,/Winter semester 2026\/27/)
 assert.equal(get('.courseFind a').href,'https://dl1.cuni.cz/course/search.php?search=JPB031')
 await click('courses');assert.deepEqual(all('.courseCard').map(x=>x.dataset.a),['course:2026-1:JPB031','course:2026-1:JPB777'],'two courses called Theory')
 await click('campus');await click('credits');await tick();await click('creditShow:now');all('.courseName').find(b=>b.dataset.a.endsWith(':JPB031')).click();await tick();assert.equal(hash(),'#course/2026-1/JPB031')
 await click('courses');await click('campus');await click('semester');await tick();get('.semesterList .courseName').click();await tick();assert.equal(hash(),'#course/2026-1/JPB031')
 assert.equal(sent.length,0,'opening a page saves and publishes nothing');assert.deepEqual(await stored(),none)
 // No code: the student decides.
 await click('courses');assert.match(get('.courseLoose').textContent,/Seminar <b>/);assert.equal(get('main b b'),null)
 get('.courseLoose [data-a]').click();await tick();get('#dialogform').elements.code.value='seminar';await submit();assert.match(get('#error').textContent,/Check the code/)
 get('#dialogform').elements.code.value='jpb 200';await submit();assert.equal(hash(),'#course/2026-1/JPB200');assert.match(get('main').textContent,/Wed.*11:00/)
 await click('courseUntie:0');assert.deepEqual((await stored()).names,[]);assert.match(get('main').textContent,/No more classes/)
 assert.deepEqual(failures,[])
})

test('links, a request, groups and an invitation on the page of a course',async t=>{
 const {dom,get,all,tick,click,post,ask,failures,stored}=await open(t),submit=async()=>{get('#dialogform').requestSubmit();await tick();await tick()}
 await post('/credits',{op:'save',courses:[['JPB031','Theory',6,1],['own-1','Dance',2,1]]})
 await click('campus');await click('courses');await tick();assert.match(get('.courseLoose').textContent,/Dance/);await click('course:2026-1:JPB031')
 await click('courseLink');get('#dialogform').elements.url.value='http://a.cz';await submit();assert.match(get('#error').textContent,/https/)
 get('#dialogform').elements.url.value='https://dl1.cuni.cz/course/view.php?id=1';await submit();assert.equal((await stored()).links[0].list.length,1)
 const saved=all('.courseBox .semesterList a')[0];assert.equal(saved.textContent,'dl1.cuni.cz');assert.equal(saved.rel,'noopener noreferrer')
 await click('courseLinkDrop:0');assert.deepEqual(await stored(),none)
 assert.match(get('main').textContent,/Nobody yet/);assert.ok(get('[data-a=courseInvite]'))
 await click('seek');assert.match(get('.planHint').textContent,/Everyone in Folio sees your name/);assert.equal(get('#dialogform .primary').textContent,'Publish')
 get('#dialogform').elements.topic.value='Reading <i>';await submit();assert.equal(get('dialog').open,false);assert.match(get('.partner').textContent,/Your request.*Reading <i>.*English.*Online or in person.*Until/s);assert.equal(get('.partner i'),null)
 await click('courseGroup');const f=get('#dialogform').elements;assert.deepEqual([f.title.value,f.course.value,f.semester.value],['Theory','JPB031','Winter semester 2026/27']);f.place.value='Library';await submit()
 dom.window.location.hash='#course/2026-1/JPB031';await tick();await tick();assert.match(get('main').textContent,/Study group · Theory · Winter/)
 const wanted=(await (await ask('/feed')).json()).partners;assert.equal(wanted.length,1);await click('unseek:'+wanted[0].id)
 all('dialog button').find(b=>b.textContent==='Remove request').click();await tick();await tick();assert.equal(get('.partner'),null)
 dom.window.location.hash='#course/2026-1/%E0%A4%A';await tick();assert.deepEqual(failures,[])
})

test('the page of a course in every language',async t=>{
 for(const lang of 'cs ru uk sk de es fr pl zh'.split(' ')){
  const {get,tick,click,post,failures}=await open(t,lang);await post('/feed',seek());await click('campus');await click('courses');await tick();await click('course:2026-1:JPB031')
  const text=get('main').textContent;for(const key of ['coursesLinks','partners','partnerMine','partnerAny'])assert(text.includes(campusStrings[key][lang]),lang+' '+key);assert(!/undefined|\{[xn]\}/.test(text),lang);assert.deepEqual(failures,[])
 }
})
