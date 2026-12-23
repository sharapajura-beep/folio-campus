import {JSDOM} from '../../vtools/dom/node_modules/jsdom/lib/api.js'
import app from '../lib/app.js'
const origin='https://folio-campus.vercel.app'
let html=await (await app.fetch(new Request(origin+'/'))).text()
const data=new Map();const bucket={get:async k=>data.get(k),put:async(k,d)=>{data.set(k,{etag:"1",json:async()=>JSON.parse(d)});return true}}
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
const original=dom.window.fetch
dom.window.fetch=async(url,opts)=>url.includes('papers')?Response.json({total:1,rows:[{id:'foo',title:'Modern languages',doi:'10.1/123',year:1990,author:'Example'}]}):original(url,opts)
const wait=()=>new Promise(r=>setTimeout(r,60))
const click=async a=>{doc.querySelector('[data-a="'+a+'"]').click();await wait()}
doc.querySelector('dialog').showModal=function(){this.open=true}
doc.querySelector('dialog').close=function(){this.open=false}
const submit=async s=>{doc.querySelector(s).requestSubmit();await wait()}
await click('lib')
assert.equal(dom.window.location.hash,'#library')
assert.equal(doc.querySelector('#paperCount').textContent,'0')
await click('focusCatalog')
assert.equal(doc.activeElement,doc.querySelector('[name=q]'))
await click('newFolder')
doc.querySelector('[name=folderName]').value='Languages'
await submit('#dialogform')
doc.querySelector('[name=q]').value='Linguistics'
await submit('#search')
await click('filePaper:0')
doc.querySelector('[name=pick]').checked=true
doc.querySelector('[name=folderName]').value='Seminar'
await submit('#dialogform')
assert.equal(doc.querySelector('[data-save] button').textContent,'Сохранено')
assert.equal(doc.querySelector('#paperCount').textContent,'1')
assert.equal(doc.querySelector('.shelfSwitch [aria-pressed=true]').dataset.a,'openFolder:results')
await click('openFolder:all')
assert.equal(doc.querySelectorAll('#bookRows .paperCard').length,1)
assert.equal(doc.querySelectorAll('.folderTags button').length,2)
await click('feed');await click('lib')
assert(doc.querySelector('#bookRows').textContent.includes('Modern languages'))
await click('openFolder:results')
assert(!doc.querySelector('#paperResults').hidden)
console.log('Library flow OK')
process.exit(0)
