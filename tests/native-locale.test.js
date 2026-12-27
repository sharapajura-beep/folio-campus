import {test} from 'node:test'
import assert from 'node:assert/strict'
import {JSDOM,VirtualConsole} from 'jsdom'
import {IDBFactory} from 'fake-indexeddb'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readFileSync,copyFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const read=path=>readFileSync(path,'utf8')
const pause=()=>new Promise(resolve=>setTimeout(resolve,70))

test('Android and Mac bundles translate existing demo records and sync the native locale',async t=>{
 const dir=mkdtempSync(join(tmpdir(),'folio-locale-'))
 t.after(()=>rmSync(dir,{recursive:true,force:true}))
 copyFileSync('packaging/catalog.txt',join(dir,'catalog.txt'))
 execFileSync(process.execPath,['scripts/build-demo.mjs'],{env:{...process.env,FOLIO_DEMO_OUT:dir}})
 execFileSync(process.execPath,['packaging/mac/bundle.mjs',dir])
 for(const mac of [false,true]){
  const errors=[],messages=[],observers=[]
  const vc=new VirtualConsole()
  vc.on('jsdomError',e=>errors.push(e.message))
  let html=read(join(dir,mac?'desktop.html':'demo.html'))
  if(mac)html=html.replace('@@LEGACY@@','e30=')
  else html=html.replace(/\(await import\('\/device\.js[^']*'\)\).run/,'window.deviceRun')
  const dom=new JSDOM(html,{url:mac?'https://folio-device.invalid/demo.html':'https://appassets.androidplatform.net/demo.html',
   pretendToBeVisual:true,runScripts:'dangerously',virtualConsole:vc,beforeParse(w){
    w.MutationObserver=class extends w.MutationObserver{
     constructor(callback){super(callback);observers.push(this)}
    }
    w.localStorage.folioLang='ru'
    w.indexedDB=new IDBFactory()
    w.fetch=async()=>Response.json({})
    Object.assign(w,{Request,Response,TextEncoder,TextDecoder,scrollTo(){},matchMedia:()=>({matches:false})})
    Object.defineProperty(w.crypto,'subtle',{value:crypto.subtle})
    w.Element.prototype.getAnimations=()=>[]
    if(mac)w.webkit={messageHandlers:{folioLocale:{postMessage:v=>messages.push(v)}}}
    else w.eval(read(join(dir,'device.js')).replace('export const run=demo()','window.deviceRun=demo()'))
   }})
  t.after(()=>{observers.forEach(o=>o.disconnect());dom.window.close()})
  const w=dom.window,d=w.document
  const get=s=>d.querySelector(s)
  const wait=check=>t.waitFor(check,{interval:20,timeout:3500})
  const click=async(key,check)=>{
   get('[data-a="'+key+'"]').click()
   await (check?wait(check):pause())
  }
  const verify=()=>{
   const page=d.body.cloneNode(true)
   page.querySelectorAll('script,style').forEach(n=>n.remove())
   const content=page.textContent+Array.from(page.querySelectorAll('*'),n=>['title','aria-label','placeholder','alt'].map(k=>n.getAttribute(k)).join(' ')).join(' ')
   assert.deepEqual(content.match(/.{0,14}\p{Script=Cyrillic}+.{0,14}/gu),null)
   assert.deepEqual(errors,[])
  }
  await wait(()=>assert.ok(get('article')))
  assert.deepEqual(errors,[])
  assert.match(get('main').textContent,/психологии/)
  const mobile=w.eval('('+read('packaging/android/mobile.js')+')')
  mobile(false,'#be1035','en')
  for(const lang of ['en','cs']){
   const select=get('#lang')
   if(lang==='cs'){select.value=lang;select.dispatchEvent(new w.Event('change',{bubbles:true}))}
   await pause()
   assert.equal(d.documentElement.lang,lang)
   assert.equal(mac?messages.at(-1):d.title,mac?lang:'Folio Campus · '+lang)
   await click('feed')
   assert.match(get('main').textContent,lang==='cs'?/zkoušku z psychologie/:/psychology exam/)
   verify()
   await click('campus')
   await click('event:c1')
   if(lang==='en')await click('attend:c1',()=>assert.ok(get('[data-a="im:go:c1"]')))
   const title=get('.activity.whole h3').textContent
   await click('im:go:c1',()=>assert.ok(get('#say textarea'),'the bundled sample event opens its chat'))
   assert.equal(get('.talkName b').textContent,title)
   const messageVisible=()=>assert.match(get('#talkLog').textContent,/See you there/)
   if(lang==='en'){
    get('#say textarea').value='See you there'
    await click('im:send',messageVisible)
   }else await wait(messageVisible)
   await click('im:list',()=>assert.ok(get('[data-a="im:go:c1"]')?.textContent.includes(title)))
   await click('feed')
   for(const action of ['chat','campus','lib','saved','account','more']){
    const button=get('[data-a="'+action+'"]')||get('[data-a^="'+action+':"]')
    assert.ok(button,action)
    button.click();await pause()
    verify()
   }
  }
 }
})

test('native UI strings and offline catalogues have English and Czech labels',()=>{
 for(const file of ['android/MainActivity.java','android/Library.java','android/CampusActivity.java','android/SignIn.java','mac/WebCampus.swift']){
  const code=read('packaging/'+file)
  const labels=[...code.matchAll(/(?:tr|label)\("([^"]+)","([^"]+)","([^"]+)"\)/g)]
  assert.ok(labels.length>=4,file)
  for(const [,en,cs] of labels)assert.doesNotMatch(en+cs,/\p{Script=Cyrillic}/u)
  const rest=code.replace(/(?:tr|label)\("[^"]+","[^"]+","[^"]+"\)/g,'')
    .replace(/hasPrefix\("(Совместная|Событие)"\)/g,'')
  assert.doesNotMatch(rest,/\p{Script=Cyrillic}/u,file)
 }
 const rows=path=>read(path).trim().split(/\r?\n/).map(row=>row.split('|'))
 const ids=rows('packaging/catalog.txt').map(r=>r[1])
 for(const lang of ['en','cs']){
  const catalog=rows('packaging/catalog.'+lang+'.txt')
  assert.deepEqual(catalog.map(r=>r[1]),ids)
  for(const row of catalog){
   assert.equal(row.length,5)
   assert.doesNotMatch(row.join(''),/\p{Script=Cyrillic}/u)
  }
  assert.doesNotMatch(read('packaging/mac/'+lang+'.lproj/InfoPlist.strings'),/\p{Script=Cyrillic}/u)
 }
})
