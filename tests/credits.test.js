import test from 'node:test'
import assert from 'node:assert/strict'
import {createHmac,createHash,randomUUID} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {JSDOM} from 'jsdom'
import {log} from './redis-mock.mjs'
import api from '../api/campus.js'
import papersApi from '../api/papers.js'
import app from '../lib/app.js'
import {campusStrings} from '../lib/campus-strings.js'
import {readyPlans} from '../lib/plans.js'
import {bucket} from '../lib/storage.js'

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
const call=(uid,body,path='/credits',more={})=>api.fetch(new Request(origin+'/api/campus?op=app&path='+encodeURIComponent(path),{method:body?'POST':'GET',headers:{cookie:uid?session(uid):'',origin,'x-folio':'1','content-type':'application/json',...more},body:body&&JSON.stringify(body)}))
const good=async(...a)=>{const r=await call(...a);assert.equal(r.status,200,await r.clone().text());return r.json()}
const join=name=>good(name,{op:'profile',name,home:'FSV',follow:[]},'/feed')
const none={plan:null,goal:0,courses:[]},PPE={fac:'FSV',kind:'B',id:'J25BPPPE1743',name:'Politics, Philosophy and Economics',from:2025}

// Both table layouts of SIS, in Czech and in English. All courses are made up.
const link=(code,text)=>`<a href="../predmety/redir.php?redir=predmet&amp;kod=${code}"  class="link2">${text}</a>`
const hint=(text,letter)=>`&nbsp;<span onmousemove="ShowHint('hint',this.id,0,'${text}');">${letter}</span>`
const wide=(code,title,year,term,credits,swap='',flag='')=>`<tr class="row1"><td><a href="../predmety/redir.php?redir=predmet&amp;kod=${code}&amp;skr=2026" ><img src="a.png"></a></td>\n\t<td>${link(code,code)}${flag}</td>\n\t<td>${link(code,title)}</td><td>${year||'&nbsp;'}</td><td>${term}</td><td>2/1&nbsp;Zk</td><td>&nbsp;</td><td>${credits}</td><td>23-KP</td><td>${swap}</td><td>čeština</td><td></td><td>FSV</td></tr>`
const slim=(code,title,year,term,credits)=>`<tr class="row1"><td>${link(code,code)}</td><td>${link(code,title)}</td><td>${year}</td><td>${term}</td><td>0/2&nbsp;Z</td><td>0 <span>[hodiny]</span></td><td>${credits}</td><td><a href="../predmety/redir.php?redir=sezn_ucit&amp;kod=1" class="link3">Jana Nováková</a></td><td>21-X</td><td>čeština</td><td></td><td>FF</td></tr>`
const head=cells=>'<tr class="head1">'+cells.split('|').map(c=>`<td>${c}</td>`).join('')+'</tr>'
const wideHead='|Kód|Název|Doporučený ročník|Semestr|Rozsah, examinace|Rozsah za akademický rok|Body/E-Kredity|Katedra|Záměnnost|Jazyk výuky||Fakulta'
const gone=hint('Předmět je zrušen.','Z'),idle=hint('Předmět je nevyučovaný.','N')
const cs=`<div>Jana Nováková, student</div><table><tr><td><table><tr><td>Menu</td></tr></table></td></tr></table><h1>Politika &amp; ekonomie (platnost od 2025)</h1><table>${head(wideHead)}<tr class="head2"><td colspan="13">povinný předmět</td></tr>
${wide('JPB1','Mikroekonomie','','zimní',6)}${wide('JPB2','Filozofie &amp; logika','2.','letní',6)}${wide('JPB3','Seminář','2.–3.','oba',4)}
${wide('X00047067','Economics 01','','oba',6,'JPB1')}${wide('JPX1','Mikroekonomie (stará)','','zimní',6,'JPB1',gone)}${wide('JPB9','Matematika pro ekonomy','','zimní',8,'JPB1')}
<tr class="head2"><td colspan="13">povinně volitelný předmět</td></tr>${wide('JPB4','&lt;img src=x&gt;','','zimní',5)}${wide('JPB5','Regret','','letní',5,'',idle)}
<tr class="head2"><td colspan="13">volitelný předmět</td></tr>${wide('JTV1','Tělesná výchova','','zimní+letní',1)}
<tr class="head1"><td colspan="13">Státní zkoušky</td></tr><tr class="row1"><td>JSZ1</td><td>Economics</td></tr></table>`
const en=cs.replace(wideHead.split('|').map(c=>`<td>${c}</td>`).join(''),'|Code|Title|Recommended year of study|Semester|Hours per week, examination|Extent per academic year|Points/E-Credits|Department|Interchangeability|Language||Faculty'.split('|').map(c=>`<td>${c}</td>`).join(''))
 .replace('povinný předmět','obligatory course').replace('povinně volitelný předmět','obligatory with alternative course').replace('volitelný předmět','optional course').replaceAll('zimní','winter').replaceAll('letní','summer').replaceAll('oba','both').replace('je zrušen','is canceled').replace('Předmět je nevyučovaný','Course is not taught').replace('Mikroekonomie<','Microeconomics<').replace('Politika &amp; ekonomie (platnost od','Politics &amp; Economics (valid since')
const grouped=`<table>${head('|Kód|Název|Doporučený ročník|Semestr|Rozsah, examinace|Rozsah za akademický rok|Kredity/Body|Vyučující|Garant|Jazyk výuky||Fakulta')}<tr class="head4"><td colspan="13"><b>Povinný předmět</b></td></tr><tr class="head4"><td></td><td colspan="13"><b>AAA - Povinné předměty (Bc1 od 2016/17), 1 <img src="a.gif" onmousemove="ShowHint('hint',this.id,0,'Doporučený ročník plnění');"></b></td></tr>${slim('AAA1','Morfologie','1.','letní',5)}
<tr class="head4"><td colspan="13"><b>Povinně volitelný předmět</b></td></tr><tr class="head4"><td></td><td colspan="13"><b>Cizí jazyk II (ANFRŠIL) (minimum pro splnění skupiny: 10 [interní body]), <img src="a.gif"></b></td></tr>${slim('ASZ1','Latina','','oba',6)}${slim('ASZ2','Zrušené cykly','','zimní+letní',3)}</table>`
let asked=0
const realFetch=globalThis.fetch
globalThis.fetch=async()=>{asked++;return new Response('',{status:500})}
test.after(()=>{globalThis.fetch=realFetch})
let caller=0
const open=q=>papersApi.fetch(new Request(origin+'/api/papers?src=plans&'+q,{headers:{'x-real-ip':'10.0.0.'+ ++caller}}))
const plans=async q=>{const r=await open(q);assert.equal(r.status,200,q);return r.json()}
// The page is read in the browser, so the reader is taken out of the page.
const source=readFileSync(new URL('../lib/app.js',import.meta.url),'utf8')
const planOf=new Function('DOMParser',source.slice(source.indexOf('function planOf('),source.indexOf('function copiedPlan('))+'return planOf')(new JSDOM('').window.DOMParser)
// What a browser puts on the clipboard as plain text: tabs between cells and a line for every row.
const flat=html=>{const d=new JSDOM(html).window.document;return [...d.querySelectorAll('h1,tr')].filter(r=>!r.querySelector('tr')).map(r=>r.cells?[...r.cells].map(c=>c.textContent.replace(/\s+/g,' ')).join('\t'):r.textContent).join('\r\n')}
const bare=html=>html.replace(/ class="[^"]*"/g,'')

test('a copied study plan is read in both languages, from the table and from plain text',()=>{
 const v=planOf(bare(cs),'')
 assert.deepEqual([v.name,v.from],['Politika & ekonomie',2025])
 assert.deepEqual(v.groups.map(g=>[g.part,g.name,g.min]),[[1,'',0],[2,'',0],[3,'',0]])
 assert.deepEqual(v.groups[0].rows,[['JPB1','Mikroekonomie',6,'',1,0,''],['JPB2','Filozofie & logika',6,'2',2,0,''],['JPB3','Seminář',4,'2–3',3,0,''],['JPB9','Matematika pro ekonomy',8,'',1,0,'JPB1']],'old codes and courses from abroad give way to the course itself')
 assert.deepEqual(v.groups[1].rows,[['JPB4','<img src=x>',5,'',1,0,''],['JPB5','Regret',5,'',2,1,'']])
 assert.deepEqual(v.groups[2].rows,[['JTV1','Tělesná výchova',1,'',3,0,'']],'final exams are not courses')
 assert(!JSON.stringify(v).includes('Nováková'),'nothing else from the page is taken')
 const other=planOf(bare(en),'')
 assert.deepEqual([other.name,other.from,other.groups[0].rows[0][1]],['Politics & Economics',2025,'Microeconomics'])
 const facts=v=>v.groups.map(g=>[g.part,g.rows.map(([code,,...rest])=>[code,...rest])])
 assert.deepEqual(facts(other),facts(v))
 assert.deepEqual(planOf('',flat(cs)),v);assert.deepEqual(planOf('',flat(en)),other)
 for(const nothing of [['',''],['<p>Hello</p>','Hello'],[cs.slice(0,cs.indexOf('<tr class="row1">')),''],['','Kód\tNázev']])assert.equal(planOf(...nothing),null)
})

test('groups with a minimum and tables without the first column',()=>{
 const groups=[{part:1,name:'AAA - Povinné předměty (Bc1 od 2016/17)',min:0,rows:[['AAA1','Morfologie',5,'1',2,0,'']]},{part:2,name:'Cizí jazyk II (ANFRŠIL)',min:10,rows:[['ASZ1','Latina',6,'',3,0,''],['ASZ2','Zrušené cykly',3,'',3,0,'']]}]
 assert.deepEqual(planOf(bare(grouped),''),{name:'',from:0,groups});assert.deepEqual(planOf('',flat(grouped)),{name:'',from:0,groups})
})

test('plans that come with Folio are complete, and the server never asks SIS for one',async()=>{
 const res=await open('fac=FSV&kind=B'),list=(await res.json()).plans
 assert.match(res.headers.get('cache-control'),/s-maxage=86400/)
 assert.deepEqual(list.map(p=>[p.id,p.from]),[['J26BPPPE1843',2026],['J25BPPPE1743',2025],['J24BPPPE1643',2024]]);assert.deepEqual(list[1],{id:PPE.id,name:PPE.name,from:2025})
 for(const q of ['fac=FSV&kind=N','fac=MFF&kind=B','fac=constructor&kind=B',''])assert.deepEqual(await plans(q),{plans:[]})
 for(const p of readyPlans){
  const {groups}=await plans('id='+p.id),rows=groups.flatMap(g=>g.rows)
  assert(rows.length>60&&groups[0].part===1&&groups[1].part===2,p.id)
  assert(groups[0].rows.reduce((n,r)=>n+r[2],0)>100,'most of the 180 credits are compulsory')
  await join('all');assert.equal((await good('all',{op:'plan',plan:{...PPE,id:'own'},goal:180,groups})).groups.length,groups.length,'the same shape as a copied plan')
 }
 for(const q of ['id=J25','id=../x','id=constructor']){const r=await open(q);assert.equal(r.status,404);assert.match(r.headers.get('cache-control'),/no-store/)}
 assert.equal(asked,0)
})

test('credits belong to one student and survive a change of the plan',async()=>{
 await join('ann');await join('ben')
 assert.deepEqual(await good('ann'),none)
 log.length=0
 assert.deepEqual(await good('ann',{op:'plan',plan:{...PPE,extra:1},goal:180}),{plan:PPE,goal:180,courses:[]})
 await good('ann',{op:'save',courses:[['JPB1','Mikroekonomie',6,2],['JPB2','Filozofie',6,1],['own-1','Tanec',2,2]]})
 const v=await good('ann',{op:'save',courses:[['JPB2','Filozofie',6,2],['own-1','Tanec',2,0]]})
 assert.deepEqual(v.courses,[['JPB1','Mikroekonomie',6,2],['JPB2','Filozofie',6,2]])
 assert.deepEqual((await good('ann',{op:'plan',plan:null,goal:120})).courses,v.courses)
 assert.deepEqual(await good('ann'),{plan:null,goal:120,courses:v.courses});assert.deepEqual(await good('ben'),none)
 for(const text of [JSON.stringify(log),JSON.stringify([...files]),JSON.stringify(await good('ben',null,'/feed'))])assert(!text.includes('Mikroekonomie'),'encrypted and seen by nobody else')
})

test('a copied plan stays with the student and only until another one is chosen',async()=>{
 await join('cat')
 const {groups}=planOf(cs,''),own={...PPE,id:'own',name:'Politika & ekonomie'}
 assert.equal((await call('cat',{op:'plan',plan:own,goal:180})).status,400,'a copied plan needs its courses')
 assert.deepEqual(await good('cat',{op:'plan',plan:own,goal:180,groups:[...groups.map(g=>({...g,extra:1}))]}),{plan:own,goal:180,courses:[],groups})
 const saved=await good('cat',{op:'save',courses:[['JPB1','Mikroekonomie',6,2]]})
 assert.equal(saved.groups,undefined,'a mark does not send the long plan back');assert.deepEqual((await good('cat')).groups,groups)
 assert.deepEqual((await good('cat',{op:'plan',plan:own,goal:200})).groups,groups,'a new goal keeps the plan')
 const row=groups[0].rows[0],bad=change=>[{...groups[0],...change}]
 for(const wrong of [null,[],{},'x',[null],Array(61).fill(groups[0]),bad({part:4}),bad({min:-1}),bad({rows:[]}),bad({rows:'x'}),bad({rows:[null]}),bad({rows:Array(2001).fill(row)}),
  ...[['a:b'],['<b>'],['JPB1',''],['JPB1','A','6'],['JPB1','A',6,'',4],['JPB1','A',6,'',1,2],['JPB1','A',6,'',1,0,null]].map(x=>bad({rows:[[...x,...row.slice(x.length)]]}))])assert.equal((await call('cat',{op:'plan',plan:own,goal:180,groups:wrong})).status,400,JSON.stringify(wrong)?.slice(0,120))
 assert.deepEqual((await good('cat')).groups,groups)
 assert.equal((await good('cat',{op:'plan',plan:PPE,goal:180,groups})).groups,undefined,'a plan of Folio needs no copy')
 assert.equal((await good('cat')).groups,undefined)
})

test('two devices saving at once lose nothing',async()=>{
 await join('eva')
 await Promise.all(Array.from({length:4},(_,i)=>good('eva',{op:'save',courses:[['C'+i,'Course '+i,3,1]]})))
 assert.deepEqual((await good('eva')).courses.map(c=>c[0]).sort(),['C0','C1','C2','C3'])
})

test('wrong data, strangers and foreign pages are refused',async()=>{
 const refused=async(uid,body,status,more)=>{const r=await call(uid,body,'/credits',more);assert.equal(r.status,status,JSON.stringify(body)?.slice(0,90));return r.json()}
 await refused('',null,401);await refused('',{op:'forget'},401);await refused('nobody',{op:'plan',plan:null,goal:180},403)
 await refused('ann',{op:'plan',plan:null,goal:180},403,{origin:'https://example.com'});await refused('ann',{op:'forget'},403,{'x-folio':''})
 for(const body of [{},{op:'x'},{op:'plan',goal:180},{op:'plan',plan:null},{op:'plan',plan:null,goal:0},{op:'plan',plan:null,goal:1.5},{op:'plan',plan:{...PPE,fac:'constructor'},goal:180},{op:'plan',plan:{...PPE,kind:''},goal:180},{op:'plan',plan:{...PPE,id:'a&b'},goal:180},{op:'plan',plan:{...PPE,name:''},goal:180},
  {op:'save'},{op:'save',courses:[['','a',1,1]]},{op:'save',courses:[['a','',1,1]]},{op:'save',courses:[['a','a',-1,1]]},{op:'save',courses:[['a','a','6',1]]},{op:'save',courses:[['a','a',1,3]]},{op:'save',courses:[null]},{op:'save',courses:Array(301).fill(['a','a',1,1])}])await refused('ann',body,400)
 await refused('ann',{op:'save',courses:[['a','x'.repeat(400000),1,1]]},413)
 const many=n=>Array.from({length:300},(_,i)=>['M'+n+'-'+i,'Course',1,1])
 await join('max');await good('max',{op:'save',courses:many(1)});assert.equal((await refused('max',{op:'save',courses:many(2)},400)).error,'full');assert.equal((await good('max')).courses.length,300)
})

test('deleting the credits or the account leaves nothing behind',async()=>{
 const key=u=>'libraries/credits-'+createHash('sha256').update(u).digest('base64').replaceAll('/','_')+'.json',{cached}=await import('../lib/cache.js')
 await good('ben',{op:'save',courses:[['JPB1','Mikroekonomie',6,2]]});assert.ok(await cached(bucket).get(key('ben')))
 assert.deepEqual(await good('ben',{op:'forget'}),none);assert.equal(await cached(bucket).get(key('ben')),null)
 await good('ben',{op:'save',courses:[['JPB1','Mikroekonomie',6,2]]})
 assert.equal((await call('ben',{confirm:true},'/account')).status,200);assert.equal(await cached(bucket).get(key('ben')),null)
})

test('every text exists in ten languages',()=>{
 for(const [key,row] of Object.entries(campusStrings).filter(([k])=>k.startsWith('credits')))for(const lang of 'en cs ru uk sk de es fr pl zh'.split(' ')){
  assert.ok(row[lang]?.trim(),key+' '+lang)
  for(const mark of ['{n}','{x}'])assert.equal(row[lang].includes(mark),row.en.includes(mark),key+' '+lang)
 }
})

test('the page: copying a plan or taking a ready one, marking courses, searching and starting over',async t=>{
 const store=new Map(),observers=[],failures=[],sent=[];let slow=false,refuse=false
 const memory={get:async k=>store.get(k),put:async(k,data)=>{const f={etag:randomUUID(),json:async()=>JSON.parse(data)};store.set(k,f);return f},delete:async k=>{for(const x of [k].flat())store.delete(x)}}
 const page=await (await app.fetch(new Request(origin))).text()
 const ask=(path,opts={})=>app.fetch(new Request(origin+path,{...opts,headers:{...opts.headers,'oai-authenticated-user-id':'test'}}),{BUCKET:memory})
 const stamp=at=>new Date(at).toISOString().replace(/[-:]|\.\d+/g,'')
 const lesson=(code,at)=>['BEGIN:VEVENT','DTSTART:'+stamp(at),'DTEND:'+stamp(at+3600000),`UID:26a${code}p1_1@1`,'SUMMARY:'+code,'END:VEVENT'].join('\r\n')
 const dom=new JSDOM(page,{url:origin+'/api/campus',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
  w.localStorage.folioLang='en'
  w.MutationObserver=class extends w.MutationObserver{constructor(f){super(f);observers.push(this)}}
  w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});w.Element.prototype.getAnimations=()=>[]
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
  w.HTMLDialogElement.prototype.close=function(v){this.open=false;if(v!==undefined)this.returnValue=v;this.dispatchEvent(new w.Event('close'))}
  w.crypto.randomUUID??=randomUUID
  w.addEventListener('error',e=>failures.push(e.message))
  w.fetch=async(url,opts)=>{
   const u=new URL(url,origin)
   if(u.pathname==='/api/papers')return slow?new Response('{}',{status:502}):papersApi.fetch(new Request(u,{headers:{'x-real-ip':'10.1.1.1'}}))
   const path=u.searchParams.get('path')
   if(path==='/credits'&&opts?.body){sent.push(JSON.parse(opts.body));if(refuse)return new Response('{"error":"busy"}',{status:409})}
   return ask(path,opts)
  }
 }})
 t.after(()=>{observers.forEach(o=>o.disconnect());dom.window.close()})
 const doc=dom.window.document,get=s=>doc.querySelector(s),all=s=>[...doc.querySelectorAll(s)],tick=(ms=45)=>new Promise(r=>setTimeout(r,ms))
 const click=async a=>{const b=get(`[data-a="${a}"]`);assert.ok(b,a+' / '+get('main').textContent.slice(0,300));b.click();await tick()}
 const type=async(id,v)=>{const i=get(id);i.focus();i.value=v;i.dispatchEvent(new dom.window.Event('input'));await tick(5)}
 const total=()=>all('.creditFacts b').map(b=>+b.textContent),rows=()=>all('.creditList li').map(li=>li.textContent)
 await tick()
 const form=get('#settings');form.elements.namedItem('name').value='Test';form.elements.namedItem('home').value='FSV'
 await form.onsubmit({preventDefault(){}});await tick()
 const calendar=['BEGIN:VCALENDAR','PRODID:-//Erudio//SIS//EN',lesson('JPB2',Date.now()+DAY),lesson('JPB3',Date.now()-90*DAY),lesson('JPB77',Date.now()+DAY),'END:VCALENDAR',''].join('\r\n')
 await click('campus');await click('lessons');assert.equal(all('#lessonsBody .steps li').length,3);const file=get('#dialogform [type=file]')
 Object.defineProperty(file,'files',{value:[{size:10,text:async()=>calendar}]});await file.onchange({target:file});await tick()
 await click('lessonForm');assert.ok(get('#dialogform [type=file]'),'a newer file can replace the timetable');get('dialog').close()
 assert.match(get('[data-a=credits]').textContent,/Credits.*study plan/s)
 const paste=async(html,text='')=>{const e=new dom.window.Event('paste',{cancelable:true});e.clipboardData={getData:k=>k==='text/html'?html:text};get('#creditPaste').dispatchEvent(e);await tick();await tick();return e}
 slow=true;await click('credits');assert.equal(dom.window.location.hash,'#credits');assert.equal(get('#creditFac').value,'FSV')
 // Without the plans of Folio everything else still works.
 assert.equal(get('.creditPick'),null);assert.ok(get('#creditPaste'));slow=false
 get('#creditFac').value='MFF';get('#creditFac').onchange({target:get('#creditFac')});await tick();assert.equal(get('.creditPick'),null)
 const sis=new URL(get('.creditSetup .steps a').href);assert.equal(sis.origin+sis.pathname,'https://is.cuni.cz/studium/eng/predmety/index.php');assert.deepEqual(['do','fak','druh'].map(k=>sis.searchParams.get(k)),['prohl','11320','B'])
 await click('creditKind:N');assert.equal(new URL(get('.creditSetup .steps a').href).searchParams.get('druh'),'N');await click('creditKind:B')
 const wrong=await paste('<p>Something else</p>','Something else');assert.equal(wrong.defaultPrevented,true);assert.match(get('#creditBad').textContent,/no study plan/);assert.equal(sent.length,0)
 await paste(bare(en))
 const plan={fac:'MFF',kind:'B',id:'own',name:'Politics & Economics',from:2025}
 const first=sent.shift();assert.deepEqual(first,{op:'plan',plan,goal:180,groups:planOf(en,'').groups});assert(!JSON.stringify(first).includes('Nováková'),'the rest of the page stays on the device')
 // The timetable knows what is running this semester. A course that ended long ago and one outside the plan are left alone.
 assert.deepEqual(total(),[0,6,174]);assert.match(get('.creditTotal').textContent,/0 \/ 180 cr\..*Politics & Economics · 2025/s);assert.match(get('#note').textContent,/timetable/)
 assert.equal(get('[data-part="1"] small').textContent,'0 / 16','what replaces another course is not counted twice');assert.equal(rows().length,4,'the other parts are closed')
 assert.deepEqual(rows().map(r=>/J\w+\d/.exec(r)[0].slice(-4)),['JPB2','JPB3','JPB9','JPB1'],'by the recommended year, then by name');assert.match(rows()[3],/^MicroeconomicsJPB1 · 6 cr\. · winter$/);assert.match(rows().find(r=>r.includes('JPB9')),/instead of JPB1/);assert.match(rows().find(r=>r.includes('JPB3')),/year 2–3$/)
 await click('creditMark:2:JPB1');await click('creditMark:2:JPB2');await click('creditMark:1:JPB3')
 assert.deepEqual(total(),[12,4,164]);assert.equal(get('[data-a="creditMark:2:JPB2"]').getAttribute('aria-pressed'),'true');assert.equal(get('[data-a="creditMark:1:JPB2"]').getAttribute('aria-pressed'),'false')
 assert.equal(sent.length,0);await tick(1300)
 assert.deepEqual(sent,[{op:'save',courses:[['JPB2','Filozofie & logika',6,2],['JPB1','Microeconomics',6,2],['JPB3','Seminář',4,1]]}],'taps in a row are saved together');sent.length=0
 await click('creditMark:1:JPB3');assert.deepEqual(total(),[12,0,168],'the second tap takes the mark back');await click('creditMark:1:JPB3')
 await type('#creditFind','regret');assert.equal(rows().length,1);assert.match(rows()[0],/not taught now/);await type('#creditFind','img');assert.equal(get('main img[src=x]'),null);await type('#creditFind','')
 await click('creditShow:done');assert.equal(rows().length,2);await click('creditShow:now');assert.equal(rows().length,1);await click('creditShow:all')
 await click('creditOwn');let box=get('#dialogform');box.elements.title.value='Dance <b>';box.elements.count.value='2';box.elements.mark.value='2';box.requestSubmit();await tick()
 assert.deepEqual(total(),[14,4,162]);assert.match(get('[data-part=own]').textContent,/Other courses2.*Dance <b>2 cr\./s)
 // Leaving the page saves at once.
 Object.defineProperty(doc,'hidden',{value:true,configurable:true});doc.dispatchEvent(new dom.window.Event('visibilitychange'));await tick()
 assert.equal(sent.length,1);assert.equal(sent[0].courses.length,2);delete doc.hidden;sent.length=0
 refuse=true;await click('creditMark:0:'+get('[data-part=own] [data-a^="creditMark:0"]').dataset.a.split(':')[2]);assert.deepEqual(total(),[12,4,164]);await tick(1300)
 assert.deepEqual(total(),[14,4,162],'what was not saved comes back');assert.match(get('#note').textContent,/not saved/);refuse=false
 await click('creditEdit');box=get('#dialogform');box.elements.goal.value='100';box.requestSubmit();await tick();assert.deepEqual(total(),[14,4,82]);assert.equal(rows().length,5,'the copied plan is still here')
 // Another plan: the marks stay, courses it does not know move to the others.
 await click('creditEdit');await click('creditPlan');assert.ok(get('[data-a=creditBack]'));await paste('',flat(grouped))
 assert.match(get('.creditTotal').textContent,/MFF · Bc\./,'a plan without a heading is named after the faculty')
 assert.deepEqual(total(),[14,4,82]);assert.match(get('[data-part=own] summary').textContent,/14/);assert.equal(get('[data-part="2"] small').textContent,'0 / 10')
 // A plan that comes with Folio needs one tap.
 await click('creditEdit');await click('creditPlan');get('#creditFac').value='FSV';get('#creditFac').onchange({target:get('#creditFac')});await tick();await tick()
 assert.deepEqual(all('.creditPick button').map(b=>b.textContent.slice(-4)),['2026','2025','2024']);await click('creditTake:'+PPE.id);await tick()
 assert.match(get('.creditTotal').textContent,/Politics, Philosophy and Economics · 2025/);assert.match(get('[data-part="1"] small').textContent,/^0 \/ 1\d\d$/)
 await click('campus');assert.match(get('[data-a=credits]').textContent,/14 \/ 100 cr\./)
 await click('credits');await click('creditEdit');get('[data-a=creditDrop]').click();await tick()
 const sure=all('dialog button').find(b=>b.textContent.trim()==='Delete credits'&&b.dataset.a!=='creditDrop');assert.ok(sure,'asks first');sure.click();await tick();await tick()
 assert.ok(get('#creditFac'));await click('creditFree');assert.deepEqual(total(),[0,0,180]);assert.match(get('#creditRows').textContent,/No courses here yet/)
 assert.deepEqual(failures,[])
})
