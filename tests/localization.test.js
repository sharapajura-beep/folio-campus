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
  const select=doc.querySelector('#lang')
  select.value=lang
  select.onchange()
  assert.match(doc.querySelector('#googleLogin').textContent,lang==='cs'?/^Pokračovat přes Google$/:/^Continue with Google$/)
  select.value='zh';select.onchange();assert.equal(doc.querySelector('#googleLogin').textContent,'使用 Google 登录');select.value=lang;select.onchange()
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
// The apps open this page for every sign-in, in the language chosen in the app.
test('app sign-in page and the button to it speak all ten languages',async t=>{
 const {mkdtemp,copyFile,readFile}=await import('node:fs/promises'),{tmpdir}=await import('node:os'),{execFileSync}=await import('node:child_process')
 const langs=['en','cs','ru','uk','de','sk','es','fr','pl','zh'],abc='a'.repeat(43),seen={}
 for(const lang of langs)for(const platform of ['mac','windows','ios','android']){
  const open=async(hash,ready)=>{
   const dom=new JSDOM(read('android.html'),{url:origin+'/android.html?lang='+lang+hash,runScripts:'outside-only'}),w=dom.window
   t.after(()=>w.close())
   if(ready)Object.assign(w.sessionStorage,{folioPlatform:platform,androidState:abc})
   w.fetch=async()=>Response.json({state:abc,code:'test'})
   w.eval(read('android.js'));await tick()
   assert.equal(w.document.documentElement.lang,lang)
   const say=[],get=s=>w.document.querySelector(s)
   return {w,get,say,note:()=>say.push(get('#note').textContent),all:()=>[w.document.title.replace('Folio Campus · ',''),get('h1').textContent,...['google','approve','open','cancel'].map(id=>get('#'+id).textContent)]}
  }
  const google=await open('#'+abc+'.'+abc+'.'+platform+'.google'),confirm=await open('#confirm',true)
  google.note();confirm.note()
  await confirm.get('#approve').onclick();confirm.note()
  confirm.w.eval('failed()');confirm.note()
  const words=[...google.all(),...google.say,...confirm.all(),...confirm.say]
  for(const word of words)assert.ok(word?.trim()&&!/undefined/.test(word),lang+' '+platform+': '+words.join(' | '))
  seen[lang+platform]=words
 }
 // Nothing stays in English: only the names of the devices are the same everywhere.
 for(const lang of langs.slice(1))for(const platform of ['mac','windows','ios','android'])seen[lang+platform].forEach((word,i)=>{
  if(!/^(Mac|Windows|iPhone)$/.test(word))assert.notEqual(word,seen['en'+platform][i],lang+' '+platform)
 })
 const dir=await mkdtemp(tmpdir()+'/folio-bundle-')
 for(const name of ['demo.html','device.js'])await copyFile(new URL('../public/'+name,import.meta.url),dir+'/'+name)
 execFileSync(process.execPath,['packaging/android/bundle.mjs',dir],{cwd:new URL('..',import.meta.url)})
 const html=await readFile(dir+'/demo.html','utf8')
 for(const [line,english] of [[/^.*href="\/google".*$/m,'Sign in with Google'],[/^.*href="\/online".*$/m,'Other sign-in options']]){
  const table=html.match(line)[0].match(new RegExp('\\((\\{[^{}]*\\})\\[lang\\]\\|\\|\''+english+'\'\\)'))[1]
  assert.deepEqual(Object.keys(new Function('return '+table)()).sort(),langs.slice(1).sort(),english)
 }
})
