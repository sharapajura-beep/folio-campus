import {JSDOM} from '../../vtools/dom/node_modules/jsdom/lib/api.js'
import app from '../lib/app.js'
const origin='https://folio-campus.vercel.app'
let html=await (await app.fetch(new Request(origin+'/'))).text()
const bucket={get:async()=>null,put:async()=>true}
const dom=new JSDOM(html.replace('}catch(e){\n const s=e.message','}catch(e){console.error(e.stack);\n const s=e.message'),{runScripts:'dangerously',url:origin+'/api/campus',pretendToBeVisual:true,beforeParse(w){
 w.scrollTo=()=>{};w.localStorage.folioLang='ru'
 w.matchMedia=()=>({matches:false})
 w.Element.prototype.getAnimations=()=>[]
 w.fetch=async (url,opts)=>{
 const dest=new URL(url,origin).searchParams.get('path')
 const response=await app.fetch(new Request(origin+dest,{...opts,headers:{...opts.headers,'oai-authenticated-user-id':'test'}}),{BUCKET:bucket})
 console.log(dest,response.status);return response
 }
}})
await new Promise(r=>setTimeout(r,150))
console.log(dom.window.document.querySelector('main').textContent.slice(0,105))
const doc=dom.window.document
const f=doc.querySelector('#settings')
const assert=(await import('node:assert/strict')).default
assert(f)
f.elements.namedItem('name').value='Test'
f.elements.namedItem('home').value='PedF'
await f.onsubmit({preventDefault(){}})
assert(!doc.querySelector('#settings'))
assert(doc.querySelector('#profile').textContent.includes('Test'))
console.log('Saved profile and rendered feed')
const click=a=>doc.querySelector('[data-a="'+a+'"]').click()
click('account');click('more')
assert.equal(doc.querySelectorAll('[data-a=install]').length,1)
assert(doc.querySelector('.securityState').textContent.includes('Выключена'))
assert(doc.querySelector('[data-a=begin]'))
assert.equal(doc.querySelectorAll('.prefLinks a').length,4)
for(const lang of [...doc.querySelector('#prefLang').options].map(x=>x.value)){
 const select=doc.querySelector('#prefLang')
 select.value=lang;select.dispatchEvent(new dom.window.Event("change"))
 assert.equal(doc.documentElement.lang,lang)
 assert(!doc.querySelector('.prefGrid').textContent.includes('undefined'))
}
click('prefEdit:socials')
assert(doc.querySelector('#socials').open)
doc.querySelector('.backPrefs').click()
click('prefEdit:options')
assert(doc.querySelector('#options').open)
await doc.querySelector('#settings').onsubmit({preventDefault(){}})
assert(doc.querySelector('.prefGrid'))
console.log('Preferences OK')
process.exit(0)
