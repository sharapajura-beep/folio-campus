import {JSDOM} from 'jsdom'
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
f.elements.namedItem('home').value='PedF'
// A refused text keeps the form and explains why.
f.elements.namedItem('name').value='faggot'
await f.onsubmit({preventDefault(){}})
assert.equal(doc.querySelector('#settings'),f)
assert.match([...doc.body.querySelectorAll('*')].filter(e=>e.tagName!=='SCRIPT'&&!e.children.length).map(e=>e.textContent).join(' '),/Текст нарушает правила сообщества: оскорбления/)
f.elements.namedItem('name').value='Test'
await f.onsubmit({preventDefault(){}})
assert(!doc.querySelector('#settings'))
assert(doc.querySelector('#profile').textContent.includes('Test'))
console.log('Saved profile and rendered feed')
process.exit(0)
