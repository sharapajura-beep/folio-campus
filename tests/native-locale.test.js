import {test} from 'node:test'
import assert from 'node:assert/strict'
import {JSDOM,VirtualConsole} from 'jsdom'
import {IDBFactory} from 'fake-indexeddb'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readFileSync,copyFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const read=path=>readFileSync(path,'utf8')
const all=['cs','de','en','es','fr','pl','ru','sk','uk','zh'],cyrillic=/\p{Script=Cyrillic}/u
const rows=path=>read(path).trim().split(/\r?\n/).map(row=>row.split('|'))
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
  const verify=(skip='')=>{
   const page=d.body.cloneNode(true)
   page.querySelectorAll('script,style'+skip).forEach(n=>n.remove())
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
  for(const lang of all){
   const select=get('#lang'),sample=rows('packaging/catalog'+(lang==='ru'?'':'.'+lang)+'.txt')
   select.value=lang;select.dispatchEvent(new w.Event('change',{bubbles:true}));await pause()
   await click('feed',()=>assert.ok(get('main').textContent.includes(sample[0][3]),lang))
   await click('campus');await click('event:c1',()=>assert.equal(get('.activity.whole h3').textContent,sample[3][3]))
   const place=sample[3][4].split(/ · |\. |。/)[1],told=get('.activity.whole').textContent
   assert.ok(told.includes(place),lang+' '+place);assert.ok(told.includes(sample[3][4].split(/\. |。/)[1]),lang+' details')
   // Every language calls itself by its own name in the list.
   if(!['ru','uk'].includes(lang))verify(',option[value=ru],option[value=uk]')
  }
 }
})

test('native UI strings have all ten languages',()=>{
 const [names,...table]=rows('packaging/words.txt'),used=new Set()
 assert.deepEqual([...names,'cs','ru'].sort(),all)
 const known=new Map(table.map(row=>[row[0],row]))
 assert.equal(known.size,table.length,'every text stands in the table once')
 for(const file of ['android/MainActivity.java','android/Library.java','android/CampusActivity.java','android/SignIn.java','mac/WebCampus.swift','tauri/src/lib.rs']){
  const code=read('packaging/'+file).split('#[cfg(test)]')[0],text=/(?:tr|label|words|message)\((?:&?app, )?"([^"]+)", ?"([^"]+)", ?"([^"]+)"\)/g
  const labels=[...code.matchAll(text)]
  assert.ok(labels.length>=4,file)
  for(const [,en,cs,ru] of labels){
   assert.doesNotMatch(en+cs,cyrillic);assert.match(ru,/\p{Script=Cyrillic}/u)
   assert.ok(known.has(en),file+': '+en);used.add(en)
  }
  const rest=code.replace(text,'').replace(/hasPrefix\("(Совместная|Событие)"\)/g,'')
  assert.doesNotMatch(rest,cyrillic,file)
 }
 for(const row of table){
  assert.ok(used.has(row[0]),'nobody uses '+row[0])
  assert.equal(row.length,names.length,row[0]);assert.ok(row.every(x=>x.trim()),row[0])
  // A text that something is added to ends with the same separator everywhere.
  assert.equal(new Set(row.map(x=>x.endsWith(' · '))).size,1,row[0])
  row.forEach((x,i)=>assert.equal(cyrillic.test(x),names[i]==='uk',row[0]+' '+names[i]))
 }
})

test('demo samples, installers and small windows have all ten languages',()=>{
 const samples=all.map(lang=>[lang,rows('packaging/catalog'+(lang==='ru'?'':'.'+lang)+'.txt')])
 for(const [lang,catalog] of samples){
  assert.deepEqual(catalog.map(r=>r.slice(0,2)),samples[0][1].map(r=>r.slice(0,2)),lang)
  for(const row of catalog){assert.equal(row.length,5,lang);assert.ok(row.every(x=>x.trim()),lang);assert.equal(cyrillic.test(row[4].replace(/\p{Script=Latin}/gu,'')),['ru','uk'].includes(lang),lang)}
  assert.match(read('packaging/mac/'+lang+'.lproj/InfoPlist.strings'),/^"NSCameraUsageDescription" = ".+";\n$/)
 }
 assert.equal(new Set(samples.map(([,catalog])=>catalog[0][3])).size,all.length)
 const words=new Function(read('packaging/android/sample-locales.js')+';return sampleWords')()
 for(const [key,row] of Object.entries(words)){assert.equal(row.split('|').length,all.length,key);assert.ok(row.split('|').every(x=>x.trim()),key)}
 const answers=new Function(read('scripts/demo-storage.js').match(/^const demoWords=\{[\s\S]*?^\}/m)[0]+';return demoWords')()
 assert.deepEqual(Object.keys(answers).sort(),all);assert.ok(Object.values(answers).every(x=>x.length===2))
 // The installer window for Windows.
 const page=read('packaging/setup/page.html'),shape=x=>typeof x==='string'?(assert.ok(x.trim()),'text'):Object.keys(x).sort().map(k=>[k,shape(x[k])])
 const {T,names}=new Function(page.slice(page.indexOf('const T='),page.indexOf('const setup='))+page.match(/^const names=.*$/m)[0]+';return {T,names}')()
 assert.deepEqual(Object.keys(T).sort(),all);assert.deepEqual(Object.keys(names).sort(),all)
 for(const lang of all)assert.deepEqual(shape(T[lang]),shape(T.en),lang)
 // The standard installer behind it, which also removes the app.
 const list=JSON.parse(read('packaging/tauri/tauri.conf.json')).bundle.windows.nsis,own=read('packaging/tauri/installer/installer.nsh')
 assert.equal(list.languages.length,all.length);assert.equal(list.languages[0],'English','other systems get English')
 const codes=[...own.matchAll(/^LangString (\w+) (\d+) "(.+)"$/gm)],keys=code=>codes.filter(r=>r[2]===code).map(r=>r[1]).sort()
 assert.deepEqual([...new Set(codes.map(r=>r[2]))].sort(),['1029','1031','1033','1034','1036','1045','1049','1051','1058','2052'])
 for(const [,,code] of codes)assert.deepEqual(keys(code),keys('1033'),code)
 const lines=file=>[...read('packaging/tauri/installer/'+file).matchAll(/^LangString (\w+) \$\{LANG_\w+\} "(.+)"$/gm)].map(r=>[r[1],(r[2].match(/\$(?:\{\w+\}|\w+|\\n)/g)||[]).sort()])
 assert.deepEqual(lines('slovak.nsh'),lines('czech.nsh'))
 // The button of the small windows, the name of the theme settings and the page after signing out.
 for(const [file,start] of [['packaging/tauri/src/dialog.js',"{en:'Close'"],['packaging/android/mobile.js',"{cs:'Vzhled'"],['packaging/android/bundle.mjs',"{cs:'Vzhled'"],['api/campus.js',"{cs:'Odhlašování"]]){
  const code=read(file),from=code.indexOf(start);assert.ok(from>0,file)
  assert.deepEqual(Object.keys(new Function('return '+code.slice(from,code.indexOf('}',from)+1))()).sort(),all,file)
 }
})
