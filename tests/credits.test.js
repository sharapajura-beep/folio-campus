import test from 'node:test'
import assert from 'node:assert/strict'
import {createHmac,createHash,randomUUID} from 'node:crypto'
import {JSDOM} from 'jsdom'
import {log} from './redis-mock.mjs'
import api from '../api/campus.js'
import papersApi from '../api/papers.js'
import app from '../lib/app.js'
import {campusStrings} from '../lib/campus-strings.js'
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
const none={plan:null,goal:0,courses:[]},PPE={fac:'FSV',kind:'B',id:'J25PPE1',name:'Politics & Economics',from:2025}

// Both table layouts of SIS, in Czech and in English. All courses are made up.
const link=(code,text)=>`<a href="../predmety/redir.php?redir=predmet&amp;kod=${code}"  class="link2">${text}</a>`
const hint=(text,letter)=>`&nbsp;<span onmousemove="ShowHint('hint',this.id,0,'${text}');">${letter}</span>`
const wide=(code,title,year,term,credits,swap='',flag='')=>`<tr class="row1"><td><a href="../predmety/redir.php?redir=predmet&amp;kod=${code}&amp;skr=2026" ><img src="a.png"></a></td>\n\t<td>${link(code,code)}${flag}</td>\n\t<td>${link(code,title)}</td><td>${year||'&nbsp;'}</td><td>${term}</td><td>2/1&nbsp;Zk</td><td>&nbsp;</td><td>${credits}</td><td>23-KP</td><td>${swap}</td><td>čeština</td><td></td><td>FSV</td></tr>`
const slim=(code,title,year,term,credits)=>`<tr class="row1"><td>${link(code,code)}</td><td>${link(code,title)}</td><td>${year}</td><td>${term}</td><td>0/2&nbsp;Z</td><td>0 <span>[hodiny]</span></td><td>${credits}</td><td><a href="../predmety/redir.php?redir=sezn_ucit&amp;kod=1" class="link3">Jana Nováková</a></td><td>21-X</td><td>čeština</td><td></td><td>FF</td></tr>`
const head=cells=>'<tr class="head1">'+cells.split('|').map(c=>`<td>${c}</td>`).join('')+'</tr>'
const wideHead='|Kód|Název|Doporučený ročník|Semestr|Rozsah, examinace|Rozsah za akademický rok|Body/E-Kredity|Katedra|Záměnnost|Jazyk výuky||Fakulta'
const gone=hint('Předmět je zrušen.','Z'),idle=hint('Předmět je nevyučovaný.','N')
const cs=`<select name="obor"></select><table>${head(wideHead)}<tr class="head2"><td colspan="13">povinný předmět</td></tr>
${wide('JPB1','Mikroekonomie','','zimní',6)}${wide('JPB2','Filozofie &amp; logika','2.','letní',6)}${wide('JPB3','Seminář','2.–3.','oba',4)}
${wide('X00047067','Economics 01','','oba',6,'JPB1')}${wide('JPX1','Mikroekonomie (stará)','','zimní',6,'JPB1',gone)}${wide('JPB9','Matematika pro ekonomy','','zimní',8,'JPB1')}
<tr class="head2"><td colspan="13">povinně volitelný předmět</td></tr>${wide('JPB4','&lt;img src=x&gt;','','zimní',5)}${wide('JPB5','Regret','','letní',5,'',idle)}
<tr class="head2"><td colspan="13">volitelný předmět</td></tr>${wide('JTV1','Tělesná výchova','','zimní+letní',1)}
<tr class="head1"><td colspan="13">Státní zkoušky</td></tr><tr class="row1"><td>JSZ1</td><td>Economics</td></tr></table>`
const en=cs.replace(wideHead.split('|').map(c=>`<td>${c}</td>`).join(''),'|Code|Title|Recommended year of study|Semester|Hours per week, examination|Extent per academic year|Points/E-Credits|Department|Interchangeability|Language||Faculty'.split('|').map(c=>`<td>${c}</td>`).join(''))
 .replace('povinný předmět','obligatory course').replace('povinně volitelný předmět','obligatory with alternative course').replace('volitelný předmět','optional course').replaceAll('zimní','winter').replaceAll('letní','summer').replaceAll('oba','both').replace('je zrušen','is canceled').replace('Předmět je nevyučovaný','Course is not taught').replace('Mikroekonomie<','Microeconomics<')
const grouped=`<table>${head('|Kód|Název|Doporučený ročník|Semestr|Rozsah, examinace|Rozsah za akademický rok|Kredity/Body|Vyučující|Garant|Jazyk výuky||Fakulta')}<tr class="head4"><td colspan="13"><b>Povinný předmět</b></td></tr><tr class="head4"><td></td><td colspan="13"><b>AAA - Povinné předměty (Bc1 od 2016/17), 1 <img src="a.gif" onmousemove="ShowHint('hint',this.id,0,'Doporučený ročník plnění');"></b></td></tr>${slim('AAA1','Morfologie','1.','letní',5)}
<tr class="head4"><td colspan="13"><b>Povinně volitelný předmět</b></td></tr><tr class="head4"><td></td><td colspan="13"><b>Cizí jazyk II (ANFRŠIL) (minimum pro splnění skupiny: 10 [interní body]), <img src="a.gif"></b></td></tr>${slim('ASZ1','Latina','','oba',6)}${slim('ASZ2','Zrušené cykly','','zimní+letní',3)}</table>`
const year=new Date().getFullYear(),plan=(id,name,field,from,to)=>`<tr class="row1"><td><a href="../predmety/index.php?do=prohl&amp;oborplan=${id}&amp;graficky=0"></a></td><td>${id}</td><td>${name}</td><td>ano</td><td>bakalářské</td><td>${field}</td><td>${from}</td><td>${to}</td></tr>`
const listing=`<select name="obor" id="obor"><option class="opt1" value="">---</option><option value="PPE">Politics &amp; Economics (PPE)</option><option value="TS">Area Studies:History (TS)</option></select><table>${head('|Kód|Název|Kreditní|Druh|Obor|od|do')}
${plan('J25PPE1','Politics &amp; Economics','PPE',2025,9999)}${plan('J24PPE1','Politics &amp; Economics','PPE',2024,9999)}${plan('J24PPE2','Politics &amp; Economics','PPE',2024,9999)}${plan('TS'+year,'Historie',"TS",year-2,year-2)}${plan('OLD07','Historie 07','TS',2007,2007)}${plan('GONE','Bez oboru','XX','','')}${plan('BAD:1&quot;','Historie','TS',year,9999)}</table>`
let asked=[],reply=url=>url.includes('oborplan=')?url.includes('/eng/')?en:cs:listing
const realFetch=globalThis.fetch
globalThis.fetch=async(url,opts)=>{asked.push([String(url),opts]);const r=reply(String(url));return r instanceof Response?r:new Response(r)}
test.after(()=>{globalThis.fetch=realFetch})
let caller=0
const open=(q,headers={'x-real-ip':'10.0.0.'+ ++caller})=>papersApi.fetch(new Request(origin+'/api/papers?src=plans&'+q,{headers}))
const plans=async q=>{const r=await open(q);assert.equal(r.status,200,q);return r.json()}

test('a study plan from SIS is read in both languages',async()=>{
 asked=[]
 const v=await plans('fac=FSV&id=J25PPE1&lang=cs')
 assert.deepEqual(v.groups.map(g=>[g.part,g.name,g.min]),[[1,'',0],[2,'',0],[3,'',0]])
 assert.deepEqual(v.groups[0].rows,[['JPB1','Mikroekonomie',6,'',1,0,''],['JPB2','Filozofie & logika',6,'2',2,0,''],['JPB3','Seminář',4,'2–3',3,0,''],['JPB9','Matematika pro ekonomy',8,'',1,0,'JPB1']],'old codes and courses from abroad give way to the course itself')
 assert.deepEqual(v.groups[1].rows,[['JPB4','<img src=x>',5,'',1,0,''],['JPB5','Regret',5,'',2,1,'']])
 assert.deepEqual(v.groups[2].rows,[['JTV1','Tělesná výchova',1,'',3,0,'']],'final exams are not courses')
 const other=await plans('fac=FSV&id=J25PPE1&lang=en')
 assert.equal(other.groups[0].rows[0][1],'Microeconomics')
 const facts=v=>v.groups.map(g=>[g.part,g.rows.map(([code,,...rest])=>[code,...rest])])
 assert.deepEqual(facts(other),facts(v))
 await plans('fac=FSV&id=J25PPE1&lang=en')
 assert.equal(asked.length,2,'the same page is asked once')
 for(const [url,opts] of asked){const u=new URL(url);assert.equal(u.host,'is.cuni.cz');assert.match(u.pathname,/^\/studium\/(eng\/)?predmety\/index\.php$/);assert.equal(opts.redirect,'manual');assert.equal(opts.headers,undefined,'nothing about the student is sent')}
})

test('groups with a minimum and tables without the first column',async()=>{
 reply=()=>grouped
 const v=await plans('fac=FF&id=AAAA12&lang=cs')
 assert.deepEqual(v.groups,[{part:1,name:'AAA - Povinné předměty (Bc1 od 2016/17)',min:0,rows:[['AAA1','Morfologie',5,'1',2,0,'']]},{part:2,name:'Cizí jazyk II (ANFRŠIL)',min:10,rows:[['ASZ1','Latina',6,'',3,0,''],['ASZ2','Zrušené cykly',3,'',3,0,'']]}])
})

test('the list of plans has fields and years, very old plans are left out',async()=>{
 reply=()=>listing
 const res=await open('fac=FSV&kind=B&lang=cs'),v=await res.json()
 assert.deepEqual(v.plans,[{id:'J25PPE1',name:'Politics & Economics',field:'Politics & Economics',from:2025},{id:'J24PPE1',name:'Politics & Economics',field:'Politics & Economics',from:2024},{id:'J24PPE2',name:'Politics & Economics',field:'Politics & Economics',from:2024},{id:'TS'+year,name:'Historie',field:'Area Studies: History',from:year-2},{id:'GONE',name:'Bez oboru',field:'Bez oboru',from:0}])
 assert.match(res.headers.get('cache-control'),/s-maxage=604800/)
})

test('trouble in SIS is not kept, and only study plans can be asked for',async()=>{
 for(const bad of [new Response('',{status:503}),new Response('',{status:302,headers:{location:'https://example.com/'}}),'<p>Údržba</p>']){
  reply=()=>bad
  const res=await open('fac=MFF&id=NEW1');assert.equal(res.status,502);assert.match(res.headers.get('cache-control'),/no-store/)
 }
 reply=()=>{throw Error('offline')};assert.equal((await open('fac=MFF&id=NEW1')).status,502)
 reply=()=>cs;assert.equal((await open('fac=MFF&id=NEW1')).status,200,'the next question goes to SIS again')
 asked=[]
 for(const q of ['','fac=FSV','fac=FSV&kind=X','fac=FSV&kind=BN','fac=XXX&kind=B','fac=constructor&kind=B','fac=FSV&id=a%26do%3Dx','fac=FSV&id=../x%3F','fac=FSV&id='+'A'.repeat(41)])assert.equal((await open(q)).status,400,q)
 assert.equal(asked.length,0)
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
 await refused('ann',{op:'save',courses:[['a','x'.repeat(130000),1,1]]},413)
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

test('the page: choosing the plan, marking courses, searching and starting over',async t=>{
 const store=new Map(),observers=[],failures=[],sent=[];let slow=false,refuse=false
 const memory={get:async k=>store.get(k),put:async(k,data)=>{const f={etag:randomUUID(),json:async()=>JSON.parse(data)};store.set(k,f);return f},delete:async k=>{for(const x of [k].flat())store.delete(x)}}
 reply=url=>url.includes('oborplan=')?url.includes('/eng/')?en:cs:listing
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
 await click('campus');await click('lessons');get('#dialogform').elements.link.value='';const file=get('#dialogform [type=file]')
 Object.defineProperty(file,'files',{value:[{size:10,text:async()=>calendar}]});await file.onchange({target:file});await tick();get('dialog').close()
 assert.match(get('[data-a=credits]').textContent,/Credits.*study plan/s)
 slow=true;await click('credits');assert.equal(dom.window.location.hash,'#credits');assert.match(get('main').textContent,/SIS is not answering/)
 slow=false;await click('creditAgain')
 assert.equal(get('#creditFac').value,'FSV');assert.deepEqual(all('#creditFields .creditPick button').map(b=>b.textContent),['Area Studies: History','Bez oboru','Politics & Economics'])
 await type('#creditField','zzz');assert.match(get('#creditFields').textContent,/No programme found/)
 await type('#creditField','politics');assert.equal(all('#creditFields .creditPick button').length,1)
 get('#creditFields .creditPick button').click();await tick()
 assert.deepEqual(all('#creditFields .creditPick button').map(b=>b.textContent),['2025Politics & Economics','2024Politics & Economics · J24PPE1','2024Politics & Economics · J24PPE2'],'the newest year first, equal names with their codes')
 await click('creditTake:J25PPE1');await tick()
 assert.deepEqual(sent.shift(),{op:'plan',plan:PPE,goal:180})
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
 await click('creditEdit');box=get('#dialogform');box.elements.goal.value='100';box.requestSubmit();await tick();assert.deepEqual(total(),[14,4,82])
 // Another plan: the marks stay, courses it does not know move to the others.
 reply=url=>url.includes('oborplan=')?grouped:listing
 await click('creditEdit');await click('creditPlan');assert.ok(get('[data-a=creditBack]'));get('#creditFields .creditPick button').click();await tick();await tick()
 assert.deepEqual(total(),[14,4,82]);assert.match(get('[data-part=own] summary').textContent,/14/);assert.equal(get('[data-part="2"] small').textContent,'0 / 10')
 await click('campus');assert.match(get('[data-a=credits]').textContent,/14 \/ 100 cr\./)
 await click('credits');await click('creditEdit');get('[data-a=creditDrop]').click();await tick()
 const sure=all('dialog button').find(b=>b.textContent.trim()==='Delete credits'&&b.dataset.a!=='creditDrop');assert.ok(sure,'asks first');sure.click();await tick();await tick()
 assert.ok(get('#creditFac'));await click('creditFree');assert.deepEqual(total(),[0,0,180]);assert.match(get('#creditRows').textContent,/No courses here yet/)
 assert.deepEqual(failures,[])
})
