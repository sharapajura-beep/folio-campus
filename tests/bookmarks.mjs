import {JSDOM} from '../../vtools/dom/node_modules/jsdom/lib/api.js'
import app from '../lib/app.js'
const origin='https://folio-campus.vercel.app'
let html=await (await app.fetch(new Request(origin+'/'))).text()
let data;const bucket={get:async()=>data,put:async(k,d)=>{data={etag:"1",json:async()=>JSON.parse(d)};return true}}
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
const wait=()=>new Promise(r=>setTimeout(r,60))
const click=a=>doc.querySelector('[data-a="'+a+'"]').click()
doc.querySelector('dialog').showModal=function(){this.open=true}
doc.querySelector('dialog').close=function(){this.open=false}
click('saved');await wait()
assert.equal(doc.querySelectorAll('.topicGrid button').length,4)
click('discover:study')
assert(doc.querySelector('[data-a="cat:study"].active'))
for(const [cat,text] of [['study','Семинар'],['life','Výlet']]){
 click('create')
 const form=doc.querySelector('#dialogform')
 form.elements.cat.value=cat
 form.elements.text.value=text
 form.requestSubmit();await wait()
 doc.querySelector('article [data-a^="saves:"]').click()
 await wait()
}
click('saved');await wait()
const count=()=>doc.querySelectorAll('#bookmarkList article').length
assert.equal(count(),2)
const search=value=>{
 const field=doc.querySelector('#bookmarkSearch')
 field.value=value
 field.dispatchEvent(new dom.window.Event('input',{bubbles:true}))
}
search('vylet');assert.equal(count(),1)
search('СЕМИНАР');assert.equal(count(),1)
search('PedF');assert.equal(count(),2)
search('missing');assert.equal(count(),0)
click('clearSaved')
click('savedTopic:life');assert.equal(count(),1)
for(const n of [1,0]){
 const toggle=doc.querySelector('article [data-a^="saves:"]')
 toggle.click()
 for(let retry=0;retry<30&&toggle.isConnected;retry++)await wait()
 assert(!toggle.isConnected)
 assert.equal(count(),n)
}
assert(doc.querySelector('.bookmarkIntro'))
console.log('Bookmarks OK')
process.exit(0)
