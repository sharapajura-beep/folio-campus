import {JSDOM} from 'jsdom'
import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readFileSync} from 'node:fs'
import app from '../lib/app.js'

const origin='https://folio-campus.vercel.app'
const read=name=>readFileSync(new URL('../public/'+name,import.meta.url),'utf8')
const tick=()=>new Promise(resolve=>setTimeout(resolve,35))
function check(doc,lang,screen){
 assert.equal(doc.documentElement.lang,lang,screen)
 const root=doc.body.cloneNode(true)
 root.querySelectorAll('script,style').forEach(e=>e.remove())
 const labels=[doc.title,root.textContent,...Array.from(root.querySelectorAll('*'),el=>
  ['aria-label','title','placeholder','alt'].map(k=>el.getAttribute(k)).join(' '))]
 const bad=labels.join(' ').match(/.{0,18}(?:\p{Script=Cyrillic}+|undefined).{0,30}/gu)
 assert.deepEqual(bad,null,screen+' '+JSON.stringify(bad))
}
for(const lang of ['en','cs']){
 test(lang+' web app after switching from Russian',async t=>{
  const files=new Map(),observers=[]
  const bucket={get:async k=>files.get(k),put:async(k,data)=>{
   files.set(k,{etag:'test',json:async()=>JSON.parse(data)})
   return true
  }}
  const html=await (await app.fetch(new Request(origin))).text()
  const dom=new JSDOM(html,{url:origin+'/api/campus',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
   w.localStorage.folioLang='ru'
   w.MutationObserver=class extends w.MutationObserver{
    constructor(callback){super(callback);observers.push(this)}
   }
   w.scrollTo=()=>{}
   w.matchMedia=()=>({matches:false})
   w.Element.prototype.getAnimations=()=>[]
   w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
   w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))}
   w.fetch=async (url,opts)=>{
    const path=new URL(url,origin).searchParams.get('path')
    return app.fetch(new Request(origin+path,{...opts,headers:{...opts?.headers,'oai-authenticated-user-id':'test'}}),{BUCKET:bucket})
   }
  }})
  t.after(()=>{observers.forEach(o=>o.disconnect());dom.window.close()})
  const doc=dom.window.document
  const get=s=>doc.querySelector(s)
  const click=async action=>{
   const button=get('[data-a="'+action+'"]')
   assert.ok(button,action)
   button.click()
   await tick()
   check(doc,lang,action)
  }
  await tick()
  const selector=get('#lang')
  selector.value=lang
  selector.onchange()
  check(doc,lang,'registration')
  const form=get('#settings')
  form.elements.namedItem('name').value='Test'
  form.elements.namedItem('home').value='PedF'
  await form.onsubmit({preventDefault(){}})
  check(doc,lang,'feed')
  assert.equal(get('[data-a=feed]').textContent.trim(),lang==='cs'?'Nástěnka':'Feed')
  for(const a of ['create','poll','install']){
   await click(a)
   assert.ok(get('dialog').open)
   get('dialog').close()
  }
  await click('campus')
  for(const kind of ['group','study','event']){
   await click('plan:'+kind)
   get('dialog').close()
  }
  for(const a of ['lib','saved','account','more','prefEdit:socials'])await click(a)
 })
 test(lang+' sign-in, Google locale and native return page',async t=>{
  const dom=new JSDOM(read('index.html'),{url:origin,runScripts:'dangerously',beforeParse(w){
   w.localStorage.folioLang='ru'
   w.fetch=async()=>Response.json({providers:['cuni'],googleId:'test',nonce:'test'})
  }})
  t.after(()=>dom.window.close())
  await tick()
  const {document:doc}=dom.window
  let locale
  dom.window.google={accounts:{id:{initialize(){},renderButton(_,o){locale=o.locale}}}}
  doc.querySelector('script[src*="accounts.google"]').onload()
  const select=doc.querySelector('#lang')
  select.value=lang
  select.onchange()
  assert.equal(locale,lang)
  check(doc,lang,'login')
  for(const platform of ['mac','android']){
   const native=new JSDOM(read('android.html'),{url:origin+'/android.html?lang='+lang+'#confirm',runScripts:'outside-only'})
   t.after(()=>native.window.close())
   const w=native.window
   w.localStorage.folioLang='ru'
   w.sessionStorage.folioPlatform=platform
   w.sessionStorage.androidState='test'
   w.fetch=async()=>Response.json({state:'test',code:'test'})
   w.eval(read('android.js'))
   check(w.document,lang,platform)
   await w.document.querySelector('#approve').onclick()
   check(w.document,lang,platform+' return')
   w.eval('failed()')
   check(w.document,lang,platform+' error')
  }
 })
}
