import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash,randomUUID} from 'node:crypto'
import {JSDOM} from 'jsdom'
import app from '../lib/app.js'
import {ALERTS,lessonChanges,noteMove} from '../lib/alerts.js'

const origin='https://folio.test',MIN=60000,DAY=1440*MIN,nameOf=uid=>createHash('sha256').update(uid).digest('base64').replaceAll('/','_')
const now=Date.UTC(2027,0,2,10),at=(day,h,m=0)=>Date.UTC(2027,0,day,h-1,m)
const lesson=(title,times,more={})=>({title,course:title.slice(0,2)+'1',kind:'p',teacher:'',room:'227',place:'',times,...more})
const weekly=(day,h,n=4)=>Array.from({length:n},(_,i)=>[at(day,h)+i*7*DAY,80])

test('the same timetable again says nothing, and the past never changes',()=>{
 const list=[lesson('Etika',weekly(4,9)),lesson('Logika',weekly(5,11))]
 assert.deepEqual(lessonChanges(list,structuredClone(list),now),[])
 assert.deepEqual(lessonChanges([lesson('Etika',[[now-DAY,80],...weekly(4,9)])],[lesson('Etika',weekly(4,9))],now),[],'SIS may leave out old weeks')
})

test('a new room, a new time, a cancelled and an extra class',()=>{
 const old=[lesson('Etika',weekly(4,9))]
 assert.deepEqual(lessonChanges(old,[lesson('Etika',weekly(4,9),{room:'112'})],now),[{type:'moved',title:'Etika',code:'Et1',kind:'p',n:4,was:[at(4,9),80,'227'],is:[at(4,9),80,'112']}],'one line for every week')
 const later=lessonChanges(old,[lesson('Etika',[[at(5,14),80],...weekly(4,9).slice(1)])],now)
 assert.deepEqual(later.map(x=>[x.type,x.n,x.was[0],x.is[0]]),[['moved',1,at(4,9),at(5,14)]])
 assert.deepEqual(lessonChanges(old,[lesson('Etika',weekly(4,9).slice(1))],now).map(x=>[x.type,x.n,x.is]),[['off',1,null]])
 assert.deepEqual(lessonChanges(old,[lesson('Etika',[...weekly(4,9),[at(31,9)+DAY,80]])],now).map(x=>[x.type,x.was]),[['extra',null]])
 // The teacher or the spelling of a name are not a change of the class.
 assert.deepEqual(lessonChanges(old,[lesson('Etika',weekly(4,9),{teacher:'X'})],now),[])
})

test('a course that came or went is one line',()=>{
 const changes=lessonChanges([lesson('Etika',weekly(4,9))],[lesson('Logika',weekly(5,11))],now)
 assert.deepEqual(changes.map(x=>[x.type,x.title,x.n]),[['dropped','Etika',4],['added','Logika',4]])
 assert.deepEqual(lessonChanges([lesson('Etika',[[now-DAY,80]])],[],now),[],'a course that is over was not dropped')
 // A lecture and a seminar of one course stay apart.
 assert.deepEqual(lessonChanges([lesson('Etika',weekly(4,9)),lesson('Etika',weekly(6,9),{kind:'x'})],[lesson('Etika',weekly(4,9)),lesson('Etika',weekly(6,9),{kind:'x',room:'5'})],now).map(x=>x.kind),['x'])
})

test('changes of a meeting: who sees them and when they count as one',()=>{
 const db={},item={id:'m',kind:'event',title:'Кофе',start:at(9,18),place:'A',members:['host','ann']}
 noteMove(db,{...item,start:at(9,19)},'host',item,false,now)
 noteMove(db,{...item,start:at(9,20)},'host',{...item,start:at(9,19)},false,now+30000)
 assert.equal(db.moves.length,1);assert.deepEqual(db.moves[0].start,[at(9,18),at(9,20)]);assert.deepEqual(db.moves[0].members,['ann'])
 noteMove(db,{...item,start:at(9,18)},'host',{...item,start:at(9,20)},false,now+DAY)
 assert.equal(db.moves.length,2,'later it is a change of its own')
 noteMove(db,{...item,members:['host']},'host',item,true,now);noteMove(db,{...item,kind:'exam'},'host',item,true,now);noteMove(db,item,'host',item,false,now+2*DAY)
 assert.equal(db.moves.length,2,'nobody to tell, an exam group, nothing new')
 for(let i=0;i<ALERTS.moves+5;i++)noteMove(db,{...item,id:'n'+i,place:'B'},'host',item,false,now)
 assert.equal(db.moves.length,ALERTS.moves)
})

// The server and the page together.
function storage(){
 const files=new Map()
 return {files,get:async k=>files.get(k)||null,put:async(k,body,{onlyIf}={})=>{
  const old=files.get(k)
  if(onlyIf?.etagMatches&&old?.etag!==onlyIf.etagMatches||onlyIf?.etagDoesNotMatch&&old)return null
  const f={etag:randomUUID(),json:async()=>JSON.parse(body)};files.set(k,f);return f
 },delete:async keys=>{for(const k of [keys].flat())files.delete(k)}}
}
const call=(box,uid,path,body,headers={})=>app.fetch(new Request(origin+path,{method:body?'POST':'GET',headers:{'oai-authenticated-user-id':uid,'x-folio':'1','content-type':'application/json',...headers},body:body?JSON.stringify(body):undefined}),{BUCKET:box})
const good=async(...a)=>{const r=await call(...a);assert.equal(r.status,200,await r.clone().text());return r.json()}
const stamp=t=>new Date(t).toISOString().replace(/[-:]|\.\d+/g,'')
const calendar=list=>['BEGIN:VCALENDAR','PRODID:-//Erudio//SIS//EN',...list.flatMap(([title,t,room])=>['BEGIN:VEVENT','DTSTART:'+stamp(t),'DTEND:'+stamp(t+80*MIN),'UID:26aX'+title.length+title[0]+'p1_'+t+'@1','SUMMARY:'+title,'LOCATION:'+room,'END:VEVENT']),'END:VCALENDAR'].join('\r\n')
const soon=Math.floor(Date.now()/DAY)*DAY+5*DAY+9*60*MIN,join=(box,uid)=>good(box,uid,'/feed',{op:'profile',name:uid,home:'FSV',follow:[]})

test('the journal fills after an import, never twice, and belongs to one person',async()=>{
 const box=storage();await join(box,'ann');await join(box,'ben')
 const file=room=>({op:'file',text:calendar([['Etika',soon,room],['Logika',soon+DAY,'5']])}),news=uid=>good(box,uid,'/alerts')
 await good(box,'ann','/lessons',file('227'));assert.deepEqual(await news('ann'),{log:[],seen:0},'the first timetable is not a change')
 await good(box,'ann','/lessons',file('112'));await good(box,'ann','/lessons',file('112'))
 let v=await news('ann')
 assert.equal(v.log.length,1);assert.deepEqual([v.log[0].title,v.log[0].was[2],v.log[0].is[2]],['Etika','227','112']);assert.deepEqual((await news('ben')).log,[])
 v=await good(box,'ann','/alerts',{op:'seen',at:v.log[0].at});assert.equal(v.seen,v.log[0].at)
 assert((await good(box,'ann','/alerts',{op:'seen',at:Date.now()+DAY})).seen<=Date.now(),'nobody reads the future')
 // A calendar of somebody else is refused and leaves the journal alone.
 assert.equal((await call(box,'ann','/lessons',{op:'file',text:calendar([['x',soon,'1']]).replace('//Erudio//SIS','//Moodle Pty Ltd//NONSGML Moodle Version 2024')})).status,400)
 assert.equal((await news('ann')).log.length,1)
 for(const body of [{},{op:'seen',at:'1'},{op:'phone',sub:{},set:{kinds:['tasks']}},{op:'x'}])assert.equal((await call(box,'ann','/alerts',body)).status,400)
 assert.equal((await call(box,'ann','/alerts',{op:'clear'},{'x-folio':''})).status,403);assert.equal((await call(box,'nobody','/alerts',{op:'clear'})).status,403)
 assert.deepEqual((await good(box,'ann','/alerts',{op:'clear'})).log,[]);assert.equal((await good(box,'ann','/lessons')).lessons.length,2)
 assert([...box.files.keys()].includes('libraries/alerts-'+nameOf('ann')+'.json'))
})

async function open(box,t,lang='ru'){
 const page=await (await app.fetch(new Request(origin))).text(),observers=[]
 const dom=new JSDOM(page,{url:origin+'/api/campus#changes',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
  w.localStorage.folioLang=lang
  w.MutationObserver=class extends w.MutationObserver{constructor(f){super(f);observers.push(this)}}
  w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});w.Element.prototype.getAnimations=()=>[]
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(v){this.open=false;if(v!==undefined)this.returnValue=v;this.dispatchEvent(new w.Event('close'))}
  w.fetch=async(url,opts)=>app.fetch(new Request(origin+new URL(url,origin).searchParams.get('path'),{...opts,headers:{...opts?.headers,'oai-authenticated-user-id':'ann'}}),{BUCKET:box})
 }})
 t.after(()=>{observers.forEach(o=>o.disconnect());dom.window.close()})
 await new Promise(r=>setTimeout(r,250))
 return dom.window.document
}
test('the page shows old and new, where it comes from, and marks what was not read',async t=>{
 const box=storage();await join(box,'ann');await join(box,'host')
 await good(box,'ann','/lessons',{op:'file',text:calendar([['Etika',soon,'227'],['Etika',soon+7*DAY,'227']])})
 await good(box,'ann','/lessons',{op:'file',text:calendar([['Etika',soon,'112'],['Etika',soon+7*DAY,'112']])})
 const event={op:'organize',kind:'event',title:'<b>Кофе',place:'Káva',details:'',limit:5,duration:60,start:soon},id=(await good(box,'host','/feed',event)).activities[0].id
 await good(box,'ann','/feed',{op:'attend',id});await good(box,'host','/feed',{...event,op:'editActivity',id,start:soon+120*MIN,place:'Park'})
 const doc=await open(box,t),rows=[...doc.querySelectorAll('.changeRow')]
 assert.equal(rows.length,2);assert(rows.every(x=>x.classList.contains('fresh')))
 assert.match(rows[0].querySelector('s').textContent,/10:00 · Káva|11:00 · Káva/);assert.match(rows[0].querySelector('b').textContent,/Park/);assert.equal(rows[0].querySelector('strong').textContent,'<b>Кофе');assert.match(rows[0].textContent,/Folio, /)
 assert.match(rows[1].querySelector('s').textContent,/227/);assert.match(rows[1].querySelector('b').textContent,/112/);assert.match(rows[1].textContent,/Другая аудитория/);assert.match(rows[1].textContent,/2×/);assert.match(rows[1].textContent,/SIS, /)
 const v=await good(box,'ann','/alerts');assert(v.seen>=v.log[0].at,'opening the page marks it as read')
 rows[0].querySelector('[data-a^="event:"]').click();await new Promise(r=>setTimeout(r,60));assert.match(doc.defaultView.location.hash,/^#event\//)
 const again=await open(box,t);assert.equal(again.querySelectorAll('.changeRow.fresh').length,0);assert.equal(again.querySelectorAll('.changeRow').length,2)
})

test('the page speaks ten languages',async t=>{
 const box=storage();await join(box,'ann')
 const titles=new Set()
 for(const lang of 'en cs ru uk sk de es fr pl zh'.split(' ')){const doc=await open(box,t,lang);titles.add(doc.querySelector('#main h2').textContent);assert(!doc.querySelector('#main').textContent.includes('undefined'))}
 assert.equal(titles.size,10)
})
