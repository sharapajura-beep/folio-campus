import test from 'node:test'
import assert from 'node:assert/strict'
import {createHmac,randomUUID} from 'node:crypto'
import {JSDOM} from 'jsdom'
import './redis-mock.mjs'
import api from '../api/campus.js'
import app,{digest} from '../lib/app.js'
import {campusStrings} from '../lib/campus-strings.js'
import {bucket} from '../lib/storage.js'
import {redis} from '../lib/redis.js'
import {cached} from '../lib/cache.js'

const origin='https://folio-campus.vercel.app',files=new Map(),DAY=86400000,nap=ms=>new Promise(r=>setTimeout(r,ms))
Object.assign(process.env,{FOLIO_SESSION_KEY:randomUUID(),FOLIO_TOTP_KEY:Buffer.alloc(32,1).toString('base64'),BLOB_READ_WRITE_TOKEN:'mock',FOLIO_ADMIN_ID:'boss'})
bucket.get=async k=>files.get(k)??null
bucket.put=async(k,body,{onlyIf}={})=>{
 const old=files.get(k)
 if(onlyIf?.etagMatches&&old?.etag!==onlyIf.etagMatches||onlyIf?.etagDoesNotMatch&&old)return null
 const file={etag:randomUUID(),body,json:async()=>JSON.parse(body)};files.set(k,file);return file
}
bucket.delete=async keys=>{for(const k of [keys].flat())files.delete(k)}
const session=uid=>{const raw=Buffer.from(JSON.stringify({uid,exp:Date.now()+3600000})).toString('base64url');return '__Host-folio='+raw+'.'+createHmac('sha256',process.env.FOLIO_SESSION_KEY).update('folio'+raw).digest('base64url')}
const call=(uid,body,path='/feed',signal)=>api.fetch(new Request(origin+'/api/campus?op=app&path='+encodeURIComponent(path),{method:body?'POST':'GET',signal,headers:{cookie:session(uid),origin,'x-folio':'1','content-type':'application/json'},body:body?JSON.stringify(body):undefined}))
const feed=async(uid,body,path)=>{const r=await call(uid,body,path);assert.equal(r.status,200,uid+JSON.stringify(body)+await r.clone().text());return r.json()}
const chat=(uid,body)=>feed(uid,body,'/chats')
const refused=async(uid,body,status,error,path)=>{const r=await call(uid,body,path);assert.equal(r.status,status,uid+JSON.stringify(body));if(error)assert.equal((await r.json()).error,error)}
const stored=async()=>(await cached(bucket).get('pilot-v1.json')).json()
// 09:00 UTC, far from midnight in Prague.
const at=(days,hour=9)=>new Date(Date.now()+days*DAY).setUTCHours(hour,0,0,0)
const exams=data=>data.activities.filter(x=>x.kind==='exam')
async function cast(names,home='FF'){
 files.clear()
 for(let at='0';;){
  const [next,keys]=await redis.run('SCAN',at,'COUNT',1000)
  if(keys.length)await redis.run('DEL',...keys)
  if((at=next)==='0')break
 }
 for(const n of names)await feed(n,{op:'profile',name:n[0].toUpperCase()+n.slice(1),home,follow:[]})
}
const add=(uid,more={})=>feed(uid,{op:'organize',kind:'exam',title:'Logic',start:at(10),...more})

test('whoever adds the same exam joins the one that is already there',async()=>{
 await cast(['ann','ben','cat','dan'])
 const first=exams(await add('ann',{course:'ABC 100'}))
 assert.equal(first.length,1);assert.equal(first[0].count,1);assert.equal(first[0].place,'')
 // Another hour of the same day, another spelling of the code and of the title.
 let list=exams(await add('ben',{title:'Úvod do logiky',course:'abc100',start:at(10,12)}))
 assert.equal(list.length,1);assert.equal(list[0].count,2);assert.equal(list[0].joined,true);assert.equal(list[0].mine,false)
 list=exams(await add('ben',{course:'ABC100'}));assert.equal(list[0].count,2,'a second try changes nothing')
 assert.equal(exams(await add('cat',{title:'  lógic '}))[0].count,3,'without a code the title of the same faculty is enough')
 assert.equal(exams(await add('dan',{course:'XYZ1'})).length,2,'another code is another exam')
 assert.equal(exams(await add('dan',{start:at(17)})).length,3,'another day is another exam')
 await feed('dan',{op:'profile',name:'Dan',home:'PedF',follow:[]})
 assert.equal(exams(await add('dan')).length,4,'the same title at another faculty is another exam')
})

test('names are only for those who take the exam too, not even for the moderator',async()=>{
 await cast(['ann','ben','boss']);const [{id}]=exams(await add('ann'))
 for(const uid of ['ben','boss']){
  const data=await feed(uid),x=exams(data)[0]
  assert.equal(x.host,null);assert.deepEqual(x.people,[]);assert.equal(x.count,1)
  assert.doesNotMatch(JSON.stringify(x),/ann/i)
 }
 const joined=await feed('ben',{op:'attend',id}),x=exams(joined)[0]
 assert.deepEqual(x.people.map(i=>joined.authors[i].name).sort(),['Ann','Ben']);assert.equal(x.host,null)
 // A report keeps the author secret as well.
 await feed('ben',{op:'report',kind:'event',id});await feed('ann',{op:'editActivity',id,title:'Logic II',start:at(10)})
 assert.equal((await stored()).history[0].hidden,true)
 await feed('boss',{op:'ban',kind:'event',id});assert.equal((await stored()).banned.ann.name,undefined)
 assert.equal(exams(await feed('ben')).length,0,'a banned text is gone for everybody')
})

test('an exam goes on without the person who added it, and ends with the last one',async()=>{
 await cast(['ann','ben']);const [{id}]=exams(await add('ann'))
 await feed('ben',{op:'attend',id})
 await chat('ben',{op:'open',id});await chat('ben',{op:'send',id,text:'Who has notes?'})
 await refused('ann',{op:'cancelActivity',id},403)
 let x=exams(await feed('ann',{op:'withdraw',id}))[0]
 assert.equal(x.joined,false);assert.equal(x.count,1);assert.deepEqual(x.people,[])
 await refused('ann',{op:'editActivity',id,title:'Mine',start:at(10)},403)
 await refused('ann',{op:'open',id},404,'','/chats')
 assert.equal((await chat('ben',{op:'open',id})).chat.mine,true)
 assert.equal(exams(await add('ann'))[0].id,id,'and it takes the same person back');await feed('ann',{op:'withdraw',id})
 assert.equal(exams(await feed('ben',{op:'withdraw',id})).length,0)
 assert.equal((await chat('ben',{op:'list'})).chats.length,0)
})

test('a deleted account, a ban or a block leaves the exam to the others',async()=>{
 await cast(['ann','ben','cat','eve','boss']);const [{id}]=exams(await add('ann'))
 for(const uid of ['ben','cat','eve'])await feed(uid,{op:'attend',id})
 await chat('ann',{op:'open',id});await chat('ann',{op:'send',id,text:'From Ann'});await chat('ben',{op:'send',id,text:'From Ben'})
 assert.equal((await call('ann',{confirm:true},'/account')).status,200)
 let x=exams(await feed('ben'))[0]
 assert.equal(x.id,id);assert.equal(x.count,3);assert.equal(x.mine,true)
 const talk=JSON.stringify(await chat('ben',{op:'open',id}));assert.match(talk,/From Ben/);assert.doesNotMatch(talk,/From Ann/)
 const {authors}=await feed('ben');await feed('ben',{op:'block',ref:authors.find(a=>a.name==='Cat').ref})
 for(const uid of ['ben','cat']){
  const data=await feed(uid),x=exams(data)[0]
  assert.equal(x.count,3,uid);assert.equal(x.joined,true)
  assert(!x.people.map(i=>data.authors[i].name).includes(uid==='ben'?'Cat':'Ben'),'but neither sees the other')
  assert.equal((await chat(uid,{op:'open',id})).chat.id,id)
 }
 const all=(await feed('boss')).authors
 await feed('boss',{op:'ban',ref:(await feed('cat')).authors.find(a=>a.name==='Eve').ref});assert(all)
 assert.equal(exams(await feed('cat'))[0].count,2)
 // Nobody is left: the last ones are banned or gone.
 const data=await feed('cat');await feed('cat',{op:'withdraw',id})
 assert.equal((await call('ben',{confirm:true},'/account')).status,200);assert(data)
 assert.equal((await stored()).activities.length,0)
})

test('the day changes only while nobody else has signed up',async()=>{
 await cast(['ann','ben','cat']);const [{id}]=exams(await add('ann'))
 await feed('ann',{op:'editActivity',id,title:'Logic',start:at(12)})
 assert.equal(exams(await add('ben',{start:at(12)}))[0].id,id)
 await refused('ann',{op:'editActivity',id,title:'Logic',start:at(13)},409,'examDay')
 const x=exams(await feed('ann',{op:'editActivity',id,title:'Logic',place:'Room 5',start:at(12,11)}))[0]
 assert.equal(x.place,'Room 5');assert.equal(x.start,at(12,11));assert.equal(x.limit,500)
 // A wrong date put right leads to the others instead of a second exam.
 const own=exams(await add('cat',{start:at(13)})).find(x=>x.joined)
 const after=exams(await feed('cat',{op:'editActivity',id:own.id,title:'Logic',start:at(12)}))
 assert.deepEqual(after.map(x=>[x.id,x.count]),[[id,3]])
})

test('exams need a course and a future date, and leave room for groups',async()=>{
 await cast(['ann'])
 for(const more of [{title:' '},{start:Date.now()-1000},{start:'x'},{start:null}])await refused('ann',{op:'organize',kind:'exam',title:'Logic',start:at(3),...more},400)
 for(let i=0;i<30;i++)await add('ann',{title:'Course '+i})
 await refused('ann',{op:'organize',kind:'exam',title:'One more',start:at(3)},409)
 assert.equal((await feed('ann',{op:'organize',kind:'group',title:'G',place:'P',limit:5})).activities[0].kind,'group')
})

test('every language has all words of an exam',()=>{
 for(const key of ['exam','exams','examTake','examHint','examToo','examLeave','examTitle','examCode','examRoom','examNote','examHere','examDates','examDay']){
  const all=campusStrings[key]
  assert.equal(Object.keys(all).length,10,key);for(const [lang,v] of Object.entries(all))assert(v&&v.trim()===v,key+' '+lang)
 }
})

async function page(uid,t,{hash='',lang='en'}={}){
 const html=await (await app.fetch(new Request(origin+'/'))).text(),stop=new AbortController()
 const dom=new JSDOM(html,{runScripts:'dangerously',url:origin+'/api/campus'+hash,pretendToBeVisual:true,beforeParse(w){
  w.scrollTo=()=>{};w.localStorage.folioLang=lang;w.matchMedia=()=>({matches:false});w.Element.prototype.getAnimations=()=>[];w.Element.prototype.scrollIntoView=()=>{}
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))}
  w.fetch=(url,o={})=>call(uid,o.body&&JSON.parse(o.body),new URL(url,origin).searchParams.get('path'),stop.signal)
 }})
 t.after(()=>{dom.window.close();stop.abort()})
 const $=s=>dom.window.document.querySelector(s);await nap(150)
 const text=()=>{const copy=$('#main').cloneNode(true);copy.querySelectorAll('script,style').forEach(x=>x.remove());return copy.textContent}
 return {w:dom.window,$,text,click:async a=>{const b=$(`#main [data-a^="${a}"]`)||$(`[data-a^="${a}"]`);assert(b,a);b.click();await nap(150)},
  fill:async values=>{for(const [k,v] of Object.entries(values)){const f=$('#dialogform').elements[k];f.value=v;f.dispatchEvent(new dom.window.Event('change',{bubbles:true}))}
   $('#dialogform').dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true}));await nap(250)}}
}
const local=v=>new Date(v-new Date(v).getTimezoneOffset()*60000).toISOString().slice(0,16)

test('a student says they take an exam, finds the others and sees the days left',async t=>{
 await cast(['ann','ben']);await add('ann',{title:'Logic',course:'ABC100',place:'Room 5'});await add('ann',{title:'Logic',course:'ABC100',start:at(20)})
 const p=await page('ben',t,{hash:'#campus'})
 const card=p.$('.launchers [data-a="plan:exam"]');assert(card);assert.equal(p.w.document.querySelectorAll('.launchers button').length,4)
 await p.click('plan:exam')
 assert.equal(p.$('#knownExams option').value,'Logic');assert.match(p.$('dialog').textContent,/Only those who take it too see the names/)
 await p.fill({title:'Logic',start:local(at(10))})
 assert.equal(p.$('#dialogform').elements.course.value,'ABC100','a known course brings its code')
 assert.match(p.$('#note').textContent,/already here/)
 const text=p.text()
 assert.match(text,/in 10 days/);assert.match(text,/Room 5/);assert.match(text,/Ann/);assert.match(text,/Other dates of this course/)
 assert.doesNotMatch(text,/\/ 500|undefined|null/)
 assert(p.$('[data-a^="withdraw:"]'));assert(!p.$('#main [data-a^="cancelActivity:"]'))
 await p.click('feed')
 assert.match(p.$('.examLine').textContent,/Exam in 10 days · Logic/)
 await p.click('event:');await p.click('withdraw:')
 assert(p.$('[data-a^="attend:"]'));assert.doesNotMatch(p.text(),/Ann\b/)
 await p.click('feed');assert.equal(p.$('.examLine'),null)
 await p.click('launchCreate');assert.match(p.$('#modal [data-a="plan:exam"]').textContent,/I’m taking an exam/)
})

test('the exam filter shows exams, and the form stops a past date',async t=>{
 await cast(['ann','ben']);await add('ann');await feed('ann',{op:'organize',kind:'event',title:'Party',place:'Hall',limit:5,start:at(2)})
 const p=await page('ben',t,{hash:'#campus',lang:'ru'})
 assert.match(p.text(),/Party/)
 await p.click('filterBoard:exam')
 assert.match(p.text(),/Logic/);assert.doesNotMatch(p.text(),/Party/)
 assert.match(p.$('[data-a="filterBoard:exam"]').textContent,/Экзамены/)
 await p.click('plan:exam');await p.fill({title:'X',start:local(Date.now()-DAY)})
 assert(p.$('dialog').open);assert(p.$('#error').textContent)
})

const dateOf=ms=>new Date(ms).toLocaleDateString('sv-SE',{timeZone:'Europe/Prague'})
const planner=(uid,body)=>feed(uid,body,'/exams')
const sitting=(more={})=>({op:'save',title:'Logic',course:'ABC100',day:dateOf(at(10)),time:'09:00',...more})

test('personal plans have no participants and are erased with their owner',async()=>{
 await cast(['ann','ben','boss'])
 const [p]=(await planner('ann',sitting({place:'Private room',topics:[{text:'Private topic',done:true}],verified:true}))).exams
 assert.equal(p.time,'09:00');assert.equal(p.verified,true)
 assert.equal(new Date(p.at).toLocaleTimeString('en-GB',{timeZone:'Europe/Prague'}),'09:00:00')
 assert.deepEqual((await planner('ann')).exams,[p])
 for(const user of ['ben','boss']){
  assert.deepEqual(await planner(user),{exams:[]})
  await refused(user,{op:'remove',id:p.id,rev:p.rev},409,'changed','/exams')
  assert.deepEqual(exams(await feed(user)),[])
 }
 assert.doesNotMatch(JSON.stringify(await stored()),/Private room|Private topic|ABC100/)
 assert.doesNotMatch(JSON.stringify([...files]),/Private room|Private topic/)
 await refused('stranger',sitting(),403,'','/exams')
 const key='libraries/exams-'+await digest('ann')+'.json'
 assert.ok(await cached(bucket).get(key))
 assert.equal((await call('ann',{confirm:true},'/account')).status,200)
 assert.equal(await cached(bucket).get(key),null)
 assert.equal((await call('ann',null,'/exams')).status,401)
})

test('a date without a time stays untimed, bad changes do not replace the plan',async()=>{
 await cast(['ann'])
 const [p]=(await planner('ann',sitting({time:''}))).exams
 assert.equal(p.at,null);assert.equal(p.time,'');assert.equal(dateOf(p.until),p.day)
 for(const bad of [{day:'2028-02-31'},{day:dateOf(at(-1))},{time:'24:61'},{prep:p.day+'T10:00'},{topics:[{done:true,text:'x'.repeat(121)}]},{duration:0},{verified:'yes'}]){
  await refused('ann',sitting(bad),400,'invalid','/exams')
 }
 const changed=(await planner('ann',{...p,op:'save',time:'14:00'})).exams[0]
 await refused('ann',{...p,op:'save',time:'15:00'},409,'changed','/exams')
 assert.deepEqual((await planner('ann')).exams,[changed])
 const other=sitting({course:'DEF',day:dateOf(at(15))})
 await Promise.all([planner('ann',other),planner('ann',sitting({course:'XYZ'}))])
 assert.equal((await planner('ann')).exams.length,3)
 assert.equal((await planner('ann',{op:'remove',id:changed.id,rev:changed.rev})).exams.length,2)
})

test('different sittings share only the course and day, moving one preserves the other and their chat',async t=>{
 await cast(['ann','ben'])
 const day=dateOf(at(10))
 for(const [name,time,room] of [['ann','09:00','West 12'],['ben','14:00','East 32']]){
  const p=await page(name,t,{hash:'#campus'})
  await p.click('plan:exam')
  await p.fill({title:'Logic',course:'ABC100',start:day+'T'+time,place:room,topics:'Secret '+name})
  assert.ok(p.w.location.hash.startsWith('#event/'),p.$('#error')?.textContent)
  assert.ok(p.text().includes(room));assert.ok(p.text().includes(time))
  assert.doesNotMatch(p.text(),/23:59/)
 }
 const groups=exams(await feed('ann')),id=groups[0].id
 assert.equal(groups.length,1);assert.equal(groups[0].count,2);assert.equal(groups[0].place,'')
 assert.doesNotMatch(JSON.stringify(await stored()),/West 12|East 32|Secret/)
 await chat('ben',{op:'open',id});await chat('ben',{op:'send',id,text:'Study at noon?'})
 const [ann]=(await planner('ann')).exams,[ben]=(await planner('ben')).exams
 assert.equal(ann.time,'09:00');assert.equal(ben.time,'14:00')
 await planner('ann',{...ann,op:'save',time:'11:00'})
 assert.deepEqual((await planner('ben')).exams,[ben])
 assert.deepEqual(exams(await feed('ann')),groups)
 assert.match(JSON.stringify(await chat('ann',{op:'open',id})),/Study at noon/)
 const home=await page('ann',t)
 assert.match(home.$('.examReminder').textContent,/11:00/)
 assert.doesNotMatch(home.text(),/09:00|14:00|East 32/)
})

test('my exams show clashes, topics, unconfirmed group dates and private calendar export',async t=>{
 await cast(['ann'])
 const group=exams(await add('ann',{title:'Writing',start:at(17)}))[0]
 const p=await page('ann',t,{hash:'#campus'})
 await p.click('exams')
 assert.equal(p.w.location.hash,'#exams')
 assert.ok(p.$('[data-a="examFor:'+group.id+'"]'))
 await p.click('examFor:')
 const form=p.$('#dialogform').elements
 assert.equal(form.start.value,dateOf(group.start))
 assert.equal(form.place.value,'')
 await p.fill({title:'Writing'})
 assert.equal(p.$('.examWhen').textContent.includes(':'),false)
 assert.equal(p.$('[data-a^="examCalendar:"]'),null)
 const day=dateOf(at(10))
 for(const [title,time] of [['Logic','09:00'],['Math','09:45'],['History','10:45']]){
  await p.click('examAdd')
  assert.equal(p.$('[name=share]'),null)
  await p.fill({title,start:day,time,topics:'First\n<svg onload=alert(1)>'})
 }
 assert.equal(p.w.document.querySelectorAll('.examClash').length,2)
 assert.equal(exams(await feed('ann')).length,1)
 assert.equal(p.$('.topicTick svg[onload]'),null)
 await p.click('examTopic:')
 assert.equal(p.$('.topicTick').getAttribute('aria-pressed'),'true')
 await p.click('examEdit:')
 await p.fill({start:day,time:'08:30',topics:'First\nSecond'})
 assert.equal(p.$('.examClash'),null)
 assert.equal(p.$('.topicTick').getAttribute('aria-pressed'),'true')
 await p.click('examCalendar:')
 const href=new URL(p.$('.calendarLinks a').href)
 assert.equal(href.searchParams.get('details'),'')
 assert.match(href.searchParams.get('text'),/Logic/)
 assert.doesNotMatch(href.href,/First|Second|event%2F/)
})

test('Prague times follow the semester and reject the missing and repeated hour',async t=>{
 await cast(['ann'])
 t.mock.method(Date,'now',()=>Date.parse('2027-01-02T09:00Z'))
 for(const day of ['2027-03-28','2027-10-31']){
  await refused('ann',sitting({day,time:'02:30'}),400,'invalid','/exams')
 }
 for(const [day,hour] of [['2027-02-01','08'],['2027-06-01','07']]){
  const {exams:list}=await planner('ann',sitting({day}))
  assert.equal(list.at(-1).at,Date.parse(day+'T'+hour+':00Z'))
 }
})

test('in-app reminders follow preparation and the private sitting, never the group time',async t=>{
 await cast(['ann'])
 const day=dateOf(at(8))
 const [p]=(await planner('ann',sitting({day,prep:day+'T07:15'}))).exams
 const ui=await page('ann',t)
 const clock=ui.w.Date
 clock.now=()=>p.prepAt
 await ui.click('exams')
 assert.match(ui.$('.examCue').textContent,/Time to study/)
 clock.now=()=>p.at-30*60000
 await ui.click('feed')
 assert.match(ui.$('.examReminder.due').textContent,/30 minutes.*09:00/)
 await planner('ann',{op:'save',...p,time:'14:00'})
 await ui.click('exams')
 assert.equal(ui.$('.examCue'),null)
 assert.match(ui.$('.examWhen').textContent,/14:00/)
 await ui.click('feed')
 assert.equal(ui.$('.examReminder.due'),null)
 assert.match(ui.$('.examReminder').textContent,/14:00/)
 assert.equal(exams(await feed('ann')).length,0)
})
