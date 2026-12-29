import {JSDOM} from 'jsdom'
import assert from 'node:assert/strict'
import {test} from 'node:test'
import app from '../lib/app.js'
import catalog from '../api/papers.js'

const origin='https://folio-campus.vercel.app'
const day=n=>new Date(Date.now()+n*86400000).toLocaleDateString('sv-SE',{timeZone:'Europe/Prague'})
const meal=(date,group,name,product,student,price)=>({date,group,name,price,otherPrices:[{categoryKey:'student',price:student}],
 product:{name:product,allergens:[{shortName:'7',longName:'Mléko'}],nutritionalInfo:{energy:{totalKcal:597.2}}}})
const boards=[
 {canteenId:17,menu:[meal(day(1),'Menu','Menu 2','Guláš',100.5,140),meal(day(0),'Menu','Menu 10','Rizoto',90,130),meal(day(0),'Menu','Menu 2','<img src=x>',105.04,143),meal(day(0),'Polévka','Polévka','Čočková',25,25),{date:'bad'}]},
 {canteenId:1}
]
let calls=[],broken=false
const site=async(url,opts)=>{
 const u=new URL(url);calls.push(u)
 assert.equal(u.origin,'https://kam-septim-fe.is.cuni.cz')
 if(broken)return new Response('',{status:503})
 if(u.pathname.endsWith('/sessionStart')){assert.equal(opts.method,'POST');return Response.json({sessionToken:'t'})}
 assert.equal(opts.headers['X-SESSION-TOKEN'],'t')
 return Response.json(u.pathname.endsWith('/canteenList')?[{id:17,name:'Menza Troja'},{id:1,name:'Menza Jednota'}]:boards)
}
const menus=()=>catalog.fetch(new Request(origin+'/api/papers?src=menza'))

test('canteen menus are read once, cached and survive an outage',async t=>{
 const real=globalThis.fetch,now=Date.now
 t.after(()=>{globalThis.fetch=real;Date.now=now})
 globalThis.fetch=site
 broken=true
 const failed=await menus()
 assert.equal(failed.status,502)
 assert.match(failed.headers.get('cache-control'),/no-store/)
 broken=false;calls=[]
 assert.equal((await menus()).status,502,'waits before asking a broken site again')
 assert.equal(calls.length,0)
 Date.now=()=>now()+61000
 const [res]=await Promise.all([menus(),menus(),menus()])
 assert.equal(calls.length,3)
 assert.match(res.headers.get('cache-control'),/s-maxage=900/)
 const {canteens}=await res.json()
 assert.deepEqual(canteens.map(c=>[c.name,c.menu.length]),[['Menza Jednota',0],['Menza Troja',4]])
 assert.deepEqual(canteens[1].menu.map(m=>m.kind),['Polévka','Menu 2','Menu 10','Menu 2'])
 assert.deepEqual({...canteens[1].menu[0]},{day:day(0),kind:'Polévka',soup:true,dish:'Čočková',price:25,student:25,kcal:597.2,allergens:[['7','Mléko']]})
 broken=true
 Date.now=()=>now()+3600000
 assert.equal((await menus()).status,200,'keeps the older copy')
 Date.now=()=>now()+86400000
 assert.equal((await menus()).status,502,'drops a copy from yesterday')
})

test('menus, calendar and search without accents on the Campus page',async t=>{
 const files=new Map()
 const bucket={get:async k=>files.get(k),put:async(k,data)=>{files.set(k,{etag:'test',json:async()=>JSON.parse(data)});return true}}
 let menuReply=()=>Response.json({},{status:502}),saved
 const watchers=[]
 const dom=new JSDOM(await (await app.fetch(new Request(origin))).text(),{url:origin+'/api/campus',runScripts:'dangerously',pretendToBeVisual:true,
  beforeParse(w){
   Object.defineProperty(w.navigator,'userAgent',{value:'Mozilla/5.0 Safari/605',configurable:true})
   w.localStorage.folioLang='en'
   w.MutationObserver=class extends w.MutationObserver{constructor(f){super(f);watchers.push(this)}}
   w.TextEncoder=TextEncoder;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false})
   w.Element.prototype.getAnimations=()=>[]
   w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
   w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))}
   w.Blob=class{constructor(parts){saved=parts.join('')}}
   w.URL.createObjectURL=()=>'blob:test';w.URL.revokeObjectURL=()=>{}
   w.fetch=async(url,opts)=>{
    const path=new URL(url,origin).searchParams.get('path')
    if(path==='/papers?src=menza')return menuReply()
    return app.fetch(new Request(origin+path,{...opts,headers:{...opts?.headers,'oai-authenticated-user-id':'test'}}),{BUCKET:bucket})
   }
  }})
 t.after(()=>{watchers.forEach(o=>o.disconnect());dom.window.close()})
 const w=dom.window,doc=w.document,get=s=>doc.querySelector(s)
 const tick=()=>new Promise(r=>setTimeout(r,40))
 const click=async a=>{const b=get(`[data-a="${a}"]`);assert.ok(b,a);b.click();await tick()}
 for(let i=0;i<50&&!get('#settings');i++)await tick()
 const form=get('#settings')
 form.elements.namedItem('name').value='Test';form.elements.namedItem('home').value='PedF'
 await form.onsubmit({preventDefault(){}})
 await click('campus')
 await click('menza')
 assert.match(get('#menzaBody').textContent,/Could not load/)
 const item=(d,dish)=>({day:d,kind:'Menu 1',dish,price:143,student:105.04,kcal:597.2,allergens:[['7','Mléko']]})
 menuReply=()=>Response.json({canteens:[{id:1,name:'Jednota',menu:[]},{id:17,name:'Troja',menu:[item(day(0),'<img src=x>'),item(day(1),'Guláš')]}]})
 get('#menzaBody [data-a=menza]').click();await tick()
 assert.equal(get('#menzaPlace').value,'17','opens a canteen that cooks')
 assert.equal(get('.dishes img'),null)
 assert.match(get('.dishes').textContent,/<img src=x>.*597 kcal.*Student.*105\.04.*Others.*143/s)
 await click('menzaDay:'+day(1))
 assert.match(get('.dishes').textContent,/Guláš/)
 get('#menzaPlace').value='1';get('#menzaPlace').onchange({target:get('#menzaPlace')})
 assert.match(get('#menzaBody').textContent,/No menu yet/)
 assert.equal(w.localStorage.folioMenza,'1')
 get('#menzaPlace').value='17';get('#menzaPlace').onchange({target:get('#menzaPlace')})
 assert.match(get('.dishes').textContent,/Guláš/,'the selected day survives a canteen without a menu')
 get('dialog').close()

 const start=new Date(Date.now()+86400000);start.setSeconds(0,0)
 await click('plan:event')
 const plan=get('#dialogform'),local=new Date(start-start.getTimezoneOffset()*60000).toISOString().slice(0,16)
 plan.elements.title.value='Přednáška, část 1; úvod'
 plan.elements.place.value='Celetná 20'
 plan.elements.details.value='První řádek\nC:\\n '+'ř'.repeat(90)
 plan.elements.start.value=local
 plan.requestSubmit();await tick()
 const search=text=>{const f=get('#findActivity');f.value=text;f.dispatchEvent(new w.Event('input'));return doc.querySelectorAll('.activity').length}
 assert.equal(search('PREDNASKA'),1)
 assert.equal(search('celetna'),1)
 assert.equal(search('přednáška'),1)
 assert.equal(search('seminar'),0)
 search('')
 get('.activity h3 button').click();await tick()
 get('[data-a^="calendar:"]').click()
 const stamp=start.toISOString().replace(/[-:]|\.\d+/g,'')
 const google=new URL(get('.calendarLinks a').href)
 assert.equal(google.origin,'https://calendar.google.com')
 assert.ok(google.searchParams.get('dates').startsWith(stamp+'/'))
 assert.equal(get('.calendarLinks a[download]').getAttribute('href'),'blob:test')
 assert.ok(saved.endsWith('END:VCALENDAR\r\n'))
 for(const line of saved.split('\r\n'))assert.ok(Buffer.byteLength(line)<=75,line)
 const lines=saved.replace(/\r\n /g,'').split('\r\n')
 assert.ok(lines.includes('SUMMARY:Přednáška\\, část 1\\; úvod'))
 assert.ok(lines.includes('DTSTART:'+stamp))
 assert.ok(lines.includes('DESCRIPTION:První řádek\\nC:\\\\n '+'ř'.repeat(90)))
 get('dialog').close()
 Object.defineProperty(w.navigator,'userAgent',{value:'Android; wv) Safari/605'})
 get('[data-a^="calendar:"]').click()
 assert.equal(doc.querySelectorAll('.calendarLinks a').length,1,'the Android app offers only the link')
})
