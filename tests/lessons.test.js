import test from 'node:test'
import assert from 'node:assert/strict'
import {createHmac,createHash,randomUUID} from 'node:crypto'
import {JSDOM} from 'jsdom'
import {log} from './redis-mock.mjs'
import api from '../api/campus.js'
import app from '../lib/app.js'
import {campusStrings} from '../lib/campus-strings.js'
import {bucket} from '../lib/storage.js'
import {bells} from '../lib/bells.js'

const origin='https://folio-campus.vercel.app',files=new Map(),DAY=86400000
Object.assign(process.env,{FOLIO_SESSION_KEY:randomUUID(),FOLIO_TOTP_KEY:Buffer.alloc(32,1).toString('base64'),BLOB_READ_WRITE_TOKEN:'mock',FOLIO_ADMIN_ID:'boss'})
bucket.get=async k=>files.get(k)??null
bucket.put=async(k,body,{onlyIf}={})=>{
 const old=files.get(k)
 if(onlyIf?.etagMatches&&old?.etag!==onlyIf.etagMatches||onlyIf?.etagDoesNotMatch&&old)return null
 const file={etag:randomUUID(),body,json:async()=>JSON.parse(body)};files.set(k,file);return file
}
bucket.delete=async keys=>{for(const k of [keys].flat())files.delete(k)}
const session=uid=>{const raw=Buffer.from(JSON.stringify({uid,exp:Date.now()+3600000})).toString('base64url');return '__Host-folio='+raw+'.'+createHmac('sha256',process.env.FOLIO_SESSION_KEY).update('folio'+raw).digest('base64url')}
const call=(uid,body,path='/lessons',more={})=>api.fetch(new Request(origin+'/api/campus?op=app&path='+encodeURIComponent(path),{method:body?'POST':'GET',headers:{cookie:uid?session(uid):'',origin,'x-folio':'1','content-type':'application/json',...more},body:body?JSON.stringify(body):undefined}))
const good=async(...a)=>{const r=await call(...a);assert.equal(r.status,200,await r.clone().text());return r.json()}
const refused=async(uid,body,status,error)=>{const r=await call(uid,body);assert.equal(r.status,status,JSON.stringify(body).slice(0,90));if(error)assert.equal((await r.json()).error,error)}
const empty={lessons:[],linked:false,bellKey:bells.key(),bells:[]}
const join=name=>good(name,{op:'profile',name,home:'FSV',follow:[]},'/feed')

// Both kinds of calendars as SIS writes them: lines of 75 bytes, times in UTC. All names are made up.
const stamp=at=>new Date(at).toISOString().replace(/[-:]|\.\d+/g,'')
const fold=text=>text.split('\n').map(l=>l.replace(/(.{60})(?=.)/gu,'$1\r\n ')).join('\r\n')
const event=(uid,at,rows,length=80)=>['BEGIN:VEVENT','DTSTART:'+stamp(at),'DTEND:'+stamp(at+length*60000),'UID:'+uid,...rows,'END:VEVENT'].join('\n')
const calendar=(events,id='-//Erudio//SIS - RozvrhNG//EN')=>fold(['BEGIN:VCALENDAR','VERSION:2.0','PRODID:'+id,...events,'END:VCALENDAR',''].join('\n'))
const start=new Date(Date.now()+DAY).setUTCHours(8,30,0,0)
const micro=(at,n=0)=>event('26aJPM123p1_246131'+n+'@11230',at,['LOCATION:109 (U Kříže 8\\, 158 00 Praha 5)','STATUS:CONFIRMED','SUMMARY:Mikroekonomie - Nováková Jana\\, Ph.D.','DESCRIPTION:Mikroekonomie\\nNováková Jana\\, Ph.D.\\n109 10:30 JPM123 '])
const seminar=event('26aJPM123x04_2461319@11230',start+3*3600000,['LOCATION:212','SUMMARY:Mikroekonomie - Dvořák Petr','DESCRIPTION:Mikroekonomie\\nDvořák Petr\\n212 13:30 JPM123 '])
const LINK='https://is.cuni.cz/studium/rozvrhng/roz_externi.php?format=ical&auth_key=abcDEF123456'
let asked=[],reply=()=>new Response(calendar([micro(start+7*DAY,2),micro(start,1),seminar]))
const realFetch=globalThis.fetch
globalThis.fetch=async(url,opts)=>{asked.push([String(url),opts]);return reply()}
test.after(()=>{globalThis.fetch=realFetch})

test('a link from SIS brings the timetable and stays secret',async()=>{
 await join('ann')
 assert.deepEqual(await good('ann'),empty)
 log.length=0
 const v=await good('ann',{op:'link',link:' '+LINK.replace('https','webcal')+' '})
 assert.equal(asked.length,1);assert.equal(asked[0][0],LINK);assert.equal(asked[0][1].redirect,'manual')
 assert.equal(v.linked,true);assert.equal(v.lessons.length,2)
 assert.deepEqual(v.lessons.find(x=>x.kind==='p'),{title:'Mikroekonomie',course:'JPM123',kind:'p',teacher:'Nováková Jana, Ph.D.',room:'109',place:'U Kříže 8, 158 00 Praha 5',times:[[start,80],[start+7*DAY,80]]})
 assert.equal(v.lessons.find(x=>x.kind==='x').room,'212')
 for(const text of [JSON.stringify(v),JSON.stringify(await good('ann')),JSON.stringify(log),JSON.stringify([...files])]){
  assert(!text.includes('abcDEF123456'),'the key is neither shown nor stored as plain text')
 }
 await join('ben');assert.equal((await good('ben')).lessons.length,0,'nobody else sees it')
 assert(!JSON.stringify(await good('ben',null,'/feed')).includes('Mikroekonomie'))
})

test('only the timetable page of SIS is ever asked',async()=>{
 asked=[]
 for(const link of ['','abc','https://example.com/studium/rozvrhng/roz_externi.php?auth_key=a',LINK.replace('is.cuni.cz','is.cuni.cz.example.com'),LINK.replace('is.cuni.cz','is.cuni.cz:8080'),LINK.replace('is.cuni.cz','user@example.com'),
  'https://is.cuni.cz/studium/ical.php?typ=rozvrhng&token=abc','https://is.cuni.cz/studium/rozvrhng/../index.php?auth_key=a',LINK.replace(/auth_key=.*/,'auth_key='),'file:///etc/passwd'])await refused('ann',{op:'link',link},400,'sisLink')
 assert.equal(asked.length,0)
 assert.equal((await good('ann')).lessons.length,2,'a wrong link does not touch what is there')
})

test('trouble in SIS keeps the timetable that is already here',async()=>{
 const usual=reply
 for(const [answer,status,error] of [[()=>new Response('',{status:503}),502,'sis'],[()=>{throw Error('down')},502,'sis'],[()=>new Response('',{status:302,headers:{location:'/studium/res/security/riskcheck.php'}}),502,'sisWall']]){
  reply=answer;await refused('ann',{op:'renew'},status,error)
  assert.equal((await good('ann')).lessons.length,2);assert.equal((await good('ann')).broken,undefined,'the link is still good')
 }
 for(const [answer,status,error] of [[()=>new Response('<html>login</html>'),400,'sisLink'],[()=>new Response('',{status:302,headers:{location:'https://example.com'}}),400,'sisLink']]){
  reply=answer;await refused('ann',{op:'renew'},status,error)
  assert.equal((await good('ann')).lessons.length,2)
 }
 assert.equal((await good('ann')).broken,true,'the person hears that the link no longer works')
 reply=()=>new Response(calendar([]));let v=await good('ann',{op:'renew'})
 assert.equal(v.lessons.length,2,'an empty answer between semesters removes nothing');assert.equal(v.broken,undefined)
 await refused('ben',{op:'link',link:LINK},400,'sisEmpty')
 reply=()=>new Response(calendar([seminar]));v=await good('ann',{op:'renew'})
 assert.equal(v.lessons.length,1,'a change in SIS arrives');reply=usual
 await refused('ben',{op:'renew'},404)
})

test('a file from SIS works too, any other calendar is refused',async()=>{
 const rows=['SUMMARY:Statistika','DESCRIPTION:Rozvrhový lístek: Statistika\\; Malá Eva\\, Ing.\\; 314 9:30 1. - 13. týden JEB105 ','STATUS:CONFIRMED','LOCATION:314 - Jinonice']
 const id='-//Erudio//SIS//EN'
 const v=await good('ben',{op:'file',text:calendar([event('RNG26bJEB105x02_2461313@11230@is.cuni.cz',start,rows),event('x',start,['SUMMARY:Cancelled','STATUS:CANCELLED']),event('y',start,['SUMMARY:Endless'],9000)],id)})
 assert.equal(v.linked,false)
 // SIS uses more letters than p and x. The course must not get lost.
 const other=await good('ben',{op:'file',text:calendar([event('26aOPBA4A013Ay01_2461320@11410',start,['SUMMARY:Modern English I'])],id)})
 assert.deepEqual([other.lessons[0].course,other.lessons[0].kind],['OPBA4A013A',''])
 assert.deepEqual(v.lessons,[{title:'Statistika',course:'JEB105',kind:'x',teacher:'Malá Eva, Ing.',room:'314',place:'Jinonice',times:[[start,80]]}])
 await refused('ben',{op:'file',text:calendar([micro(start)],'-//Google Inc//EN')},400,'sisLink')
 await refused('ben',{op:'file',text:'hello'},400,'sisLink');await refused('ben',{op:'file',text:5},400,'sisLink')
 await refused('ben',{op:'file',text:calendar([],id)+' '.repeat(1500000)},413)
 const many=calendar(Array.from({length:2300},(_,i)=>event('26aABC'+i%90+'p1_1@1',start+i*60000,['SUMMARY:C'+i%90])),id)
 const big=await good('ben',{op:'file',text:many});assert.equal(big.lessons.length,80);assert(big.lessons.reduce((n,x)=>n+x.times.length,0)<=2000)
})

test('strangers, foreign pages and closed accounts get nothing',async()=>{
 await refused('nobody',{op:'link',link:LINK},403)
 assert.equal((await call('ann',{op:'renew'},'/lessons',{'x-folio':''})).status,403)
 assert.equal((await call('ann',{op:'renew'},'/lessons',{origin:'https://example.com'})).status,403)
 await refused('ann',{op:'steal'},400)
 assert.notEqual((await call('',null)).status,200)
})

test('removing the timetable or the account leaves nothing behind',async()=>{
 await good('ben',{op:'forget'});assert.deepEqual(await good('ben'),empty)
 assert((await good('ann')).lessons.length)
 await good('ann',{confirm:true},'/account')
 const {cached}=await import('../lib/cache.js')
 assert.equal(await cached(bucket).get('libraries/lessons-'+createHash('sha256').update('ann').digest('base64').replaceAll('/','_')+'.json'),null)
})

test('every text exists in ten languages',()=>{
 for(const [key,all] of Object.entries(campusStrings))if(/^(lesson|lecture|seminar|week|bell)/.test(key)){
  assert.equal(Object.values(all).filter(Boolean).length,10,key)
  for(const lang of ['en','cs','sk','de','es','fr','pl','zh'])assert(!/[а-яіїє]/i.test(all[lang]),key+lang)
  if(['lessonsSteps','lessonsLinkSteps'].includes(key))for(const v of Object.values(all))assert.equal(v.split('/').length,3)
 }
})

test('the timetable on the page: adding, days, exams and groups without typing',async t=>{
 const store=new Map(),observers=[],failures=[];let earlier=false
 const memory={get:async k=>store.get(k),put:async(k,data)=>{const f={etag:randomUUID(),json:async()=>JSON.parse(data)};store.set(k,f);return f},delete:async k=>{for(const x of [k].flat())store.delete(x)}}
 const page=await (await app.fetch(new Request(origin))).text()
 const dom=new JSDOM(page,{url:origin+'/api/campus',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
  w.localStorage.folioLang='en'
  w.MutationObserver=class extends w.MutationObserver{constructor(f){super(f);observers.push(this)}}
  w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});w.Element.prototype.getAnimations=()=>[]
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
  w.HTMLDialogElement.prototype.close=function(v){this.open=false;if(v!==undefined)this.returnValue=v;this.dispatchEvent(new w.Event('close'))}
  w.addEventListener('error',e=>failures.push(e.message))
  // Someone who added a link before this version: the same form, but the server knows a link.
  w.fetch=async(url,opts)=>app.fetch(new Request(origin+new URL(url,origin).searchParams.get('path'),{...opts,...earlier&&opts?.body?.includes('"file"')&&{body:JSON.stringify({op:'link',link:LINK})},headers:{...opts?.headers,'oai-authenticated-user-id':'test'}}),{BUCKET:memory})
 }})
 t.after(()=>{observers.forEach(o=>o.disconnect());dom.window.close()})
 const doc=dom.window.document,get=s=>doc.querySelector(s),tick=()=>new Promise(r=>setTimeout(r,45))
 const click=async a=>{const b=get(`[data-a="${a}"]`);assert.ok(b,a);b.click();await tick()}
 await tick()
 const form=get('#settings');form.elements.namedItem('name').value='Test';form.elements.namedItem('home').value='FSV'
 await form.onsubmit({preventDefault(){}});await tick()
 assert.equal(get('.dayLine [data-a=lessons]'),null,'the feed does not advertise it')
 await click('campus');assert.match(get('[data-a=lessons]').textContent,/Timetable.*Your classes from SIS/s)
 await click('lessons');assert.equal(doc.querySelectorAll('.steps li').length,3)
 const pick=async text=>{const input=get('#lessonsBody [type=file]');Object.defineProperty(input,'files',{configurable:true,value:[{size:text.length,text:async()=>text}]});input.dispatchEvent(new dom.window.Event('change'));await tick()}
 const send=async text=>{get('#dialogform').elements.link.value=text;get('#dialogform').requestSubmit();await tick();await tick()}
 asked=[];await send('https://is.cuni.cz/studium/index.php');assert.match(get('#error').textContent,/not a timetable from SIS/);assert.equal(asked.length,0,'a wrong address is not sent anywhere')
 // SIS refuses our server: the same link then opens in the browser of the student.
 const usual=reply;reply=()=>new Response('',{status:302,headers:{location:'/studium/res/security/riskcheck.php'}})
 await send('Kalendář: '+LINK.replace('https','webcal'));assert.equal(asked.length,1)
 assert(get('#lessonWall').textContent.includes(campusStrings.lessonsWall.en));assert.equal(get('#lessonWall a').href,LINK);assert.equal(get('#error').textContent,'')
 reply=usual;asked=[]
 await pick('x'.repeat(1400001));assert.match(get('#error').textContent,/not a timetable from SIS/)
 await pick('BEGIN:VCALENDAR');assert.match(get('#error').textContent,/not a timetable from SIS/);assert.equal(get('#lessonsBody [type=file]').disabled,false)
 await pick(calendar([micro(start+14*DAY,2),micro(start,1),seminar,event('26aJPM9p1_1@1',start+DAY/24*5,['SUMMARY:<img src=x>','LOCATION:1'])]));assert.equal(asked.length,0)
 const rows=()=>[...doc.querySelectorAll('.lessonList li')].map(x=>x.textContent)
 assert.equal(rows().length,3,get('#lessonsBody').textContent);assert.equal(get('.lessonList img'),null)
 const hour=at=>new Date(at).toLocaleTimeString('en',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Europe/Prague'})
 assert(rows()[0].includes(hour(start))&&/Mikroekonomie.*109 · Lecture.*Nováková Jana, Ph\.D\..*U Kříže 8.*JPM123/s.test(rows()[0]),rows()[0])
 const now=get('.weekDays [aria-pressed=true]').dataset.a
 get('.weekLine [data-a]:last-child').click();await tick()
 assert.notEqual(get('.weekDays [aria-pressed=true]').dataset.a,now);assert.equal(rows().length,1,'the arrow skips the empty week')
 assert.equal(get('.weekLine [data-a]:last-child').disabled,true)
 get('.weekLine .back').click();await tick();assert.equal(rows().length,3)
 // From a class to the exam: the course is already filled in.
 await click('lessonExam:0')
 const exam=get('#dialogform').elements;assert.equal(exam.title.value,'Mikroekonomie');assert.equal(exam.course.value,'JPM123')
 const when=new Date(Date.now()+20*DAY);exam.start.value=new Date(when-when.getTimezoneOffset()*60000).toISOString().slice(0,16)
 get('#dialogform').requestSubmit();await tick();await tick()
 assert.match(get('main').textContent,/Exam.*Mikroekonomie/s)
 await click('campus');await click('lessons')
 assert.match(get('.lessonList .sessionList').textContent,/Exam · Participants: 1/);assert.equal(get('[data-a="lessonExam:0"]'),null,'already taking it')
 await click('lessonGroup:0');assert.equal(get('#dialogform').elements.title.value,'Mikroekonomie');assert.equal(get('#dialogform').elements.course.value,'JPM123')
 assert(!get('#dialogform').textContent.includes(campusStrings.membersOnly.en))
 get('dialog').close();await click('feed')
 // On a phone one card with the next class, on a computer the whole nearest day beside the feed. Both open the timetable.
 const home=()=>get('.lessonsHome')?.textContent,side=()=>[...doc.querySelectorAll('.lessonsSide .what')].map(x=>x.textContent)
 assert.match(home(),/^TimetableTomorrow, .*Mikroekonomie · 109/);assert.match(get('.lessonsSide h3').textContent,/^Timetable · Tomorrow$/)
 assert.deepEqual(side(),['Mikroekonomie109 · Lecture','Mikroekonomie212 · Seminar','<img src=x>1 · Lecture']);assert.equal(get('main img[src=x]'),null)
 // After the holidays: the next class is two weeks away and still stands on the main page, as soon as the window is closed.
 await click('lessons');assert.equal(get('[data-a=renewLessons]'),null);await click('lessonForm');await pick(calendar([micro(start+14*DAY,2)]))
 assert(get('[data-a=lessonForm]').textContent.includes(campusStrings.lessonsRenew.en));get('dialog').close();await tick()
 const later=new Date(start+14*DAY).toLocaleDateString('en',{weekday:'short',day:'numeric',month:'numeric',timeZone:'Europe/Prague'})
 assert.equal(side().length,1);assert(home().includes(later)&&get('.lessonsSide h3').textContent.endsWith(later),home())
 // A link saved earlier still works where SIS answers. When it refuses, the same window offers the file.
 earlier=true;reply=()=>new Response(calendar([micro(start+14*DAY,2),seminar]))
 await click('lessons');await click('lessonForm');await pick('any');earlier=false
 reply=()=>new Response(calendar([seminar]));await click('renewLessons');assert.equal(get('[data-a=lessonForm]'),null)
 reply=()=>new Response('',{status:302,headers:{location:'/studium/res/security/riskcheck.php'}});await click('renewLessons')
 assert(get('.lessonAlert').textContent.includes(campusStrings.lessonsWall.en));assert(get('[data-a=renewLessons]'),'it may work next time')
 reply=()=>new Response('<html>login</html>');await click('renewLessons')
 assert.equal(get('[data-a=renewLessons]'),null);assert(get('.lessonAlert').textContent.includes(campusStrings.lessonsBroken.en));assert(get('.lessonList li'),'the classes stay')
 get('dialog').close();await tick()
 await click('lessons');get('[data-a=dropLessons]').click();await tick()
 const sure=[...doc.querySelectorAll('dialog')].flatMap(d=>[...d.querySelectorAll('button')]).find(b=>b.textContent.trim()==='Remove timetable'&&b.dataset.a!=='dropLessons')
 assert.ok(sure,'asks first');sure.click();await tick();await tick()
 assert.equal(get('.lessonsHome, .lessonsSide'),null);assert.deepEqual(failures,[])
})

test('our own apps load the timetable themselves and keep the link on the device',async t=>{
 const store=new Map(),observers=[],failures=[],opened=[];let sis=()=>calendar([micro(start,1),seminar])
 const memory={get:async k=>store.get(k),put:async(k,data)=>{const f={etag:randomUUID(),json:async()=>JSON.parse(data),data};store.set(k,f);return f},delete:async k=>{for(const x of [k].flat())store.delete(x)}}
 const page=(await (await app.fetch(new Request(origin))).text()).replace(' location.assign(address)',' window.native(address)')
 assert(page.includes('window.native(address)'))
 const visit=async keep=>{
  const dom=new JSDOM(page,{url:origin+'/api/campus',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
   w.localStorage.folioLang='en';for(const [k,v] of Object.entries(keep||{}))w.localStorage[k]=v
   w.folioShell='7.6.1';w.folioSis=1
   w.native=address=>{opened.push(address);setTimeout(()=>w.dispatchEvent(new w.CustomEvent('folioSis',{detail:sis()})),5)}
   w.MutationObserver=class extends w.MutationObserver{constructor(f){super(f);observers.push(this)}}
   w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});w.Element.prototype.getAnimations=()=>[]
   w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
   w.HTMLDialogElement.prototype.close=function(v){this.open=false;if(v!==undefined)this.returnValue=v;this.dispatchEvent(new w.Event('close'))}
   w.addEventListener('error',e=>failures.push(e.message))
   w.fetch=async(url,opts)=>app.fetch(new Request(origin+new URL(url,origin).searchParams.get('path'),{...opts,headers:{...opts?.headers,'oai-authenticated-user-id':'test'}}),{BUCKET:memory})
  }})
  t.after(()=>{observers.forEach(o=>o.disconnect());dom.window.close()})
  const get=s=>dom.window.document.querySelector(s),tick=()=>new Promise(r=>setTimeout(r,60))
  await tick()
  return {dom,get,tick,own:()=>Object.entries({...dom.window.localStorage}).filter(([k])=>k.startsWith('folioSisLink.')),click:async a=>{get(`[data-a="${a}"]`).click();await tick();await tick()}}
 }
 const one=await visit(),form=one.get('#settings')
 form.elements.namedItem('name').value='Test';form.elements.namedItem('home').value='FSV'
 await form.onsubmit({preventDefault(){}});await one.tick()
 await one.click('campus');await one.click('lessons');asked=[]
 const send=async()=>{one.get('#dialogform').elements.link.value=LINK;one.get('#dialogform').requestSubmit();await one.tick();await one.tick()}
 sis=()=>null;await send();assert.match(one.get('#error').textContent,/Try again later/);assert.deepEqual(one.own(),[])
 sis=()=>'<html>login</html>';await send();assert.match(one.get('#error').textContent,/not a timetable from SIS/);assert.deepEqual(one.own(),[])
 sis=()=>calendar([micro(start,1),seminar]);await send()
 assert.equal(one.get('#lessonsBody').querySelectorAll('.lessonList li').length,2)
 assert.deepEqual(opened.slice(-1),['/timetable?link='+encodeURIComponent(LINK)]);assert.equal(one.own()[0][1],LINK)
 assert.equal(asked.length,0,'our server asks nobody');assert(![...store.values()].some(f=>String(f.data).includes('abcDEF123456')),'and never gets the link')
 // The button and the next day bring changes without typing.
 sis=()=>calendar([seminar]);await one.click('renewLessons');assert.equal(one.get('#lessonsBody').querySelectorAll('.lessonList li').length,1)
 const key=[...store.keys()].find(k=>k.includes('lessons-')),saved=await store.get(key).json()
 await memory.put(key,JSON.stringify({...saved,at:Date.now()-DAY}));sis=()=>calendar([micro(start,1),seminar]);opened.length=0
 const two=await visit(Object.fromEntries(one.own()));await two.tick();await two.tick()
 assert.equal(opened.length,1);assert.equal((await store.get(key).json()).lessons.length,2)
 // SIS has given the student a new link: the classes stay and the app asks for it.
 await two.click('campus');await two.click('lessons');sis=()=>'<html>login</html>';await two.click('renewLessons')
 assert(two.get('.lessonAlert').textContent.includes(campusStrings.lessonsBroken.en));assert(two.get('.lessonList li'));assert.deepEqual(two.own(),[])
 assert.deepEqual(failures,[])
})
