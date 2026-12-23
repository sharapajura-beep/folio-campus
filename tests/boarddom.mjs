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
click('campus');await wait()
assert.equal(doc.querySelectorAll('.launchers button').length,3)
for(const kind of ['group','study','event']){
 click('plan:'+kind)
 const form=doc.querySelector('#dialogform')
 form.elements.title.value='Test '+kind
 form.elements.place.value='Prague'
 if(kind!=='group')form.elements.start.value=new Date(Date.now()+86400000).toISOString().slice(0,16)
 form.requestSubmit();await wait()
 assert(doc.querySelector('#resultsBoard').textContent.includes('Test '+kind))
}
click('filterBoard:study')
assert.equal(doc.querySelectorAll('.activity').length,1)
assert.equal(doc.querySelector('.boardTabs [aria-pressed=true]').dataset.a,'filterBoard:study')
const search=doc.querySelector('#findActivity')
search.value='no matches'
search.dispatchEvent(new dom.window.Event('input'))
assert(doc.querySelector('.quietBoard'))
click('resetBoard')
assert.equal(doc.querySelectorAll('.activity').length,3)
assert.equal(doc.querySelector('#findActivity').value,'')
assert.equal(doc.querySelector('.bookmarkHead b').textContent,'3')
click('feed');assert(!doc.querySelector('.activity'))
console.log('Board UI OK')
process.exit(0)
