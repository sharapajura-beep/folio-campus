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
async function act(u,body){
 const req=new Request(origin+'/feed',{method:'POST',headers:{'oai-authenticated-user-id':u,'content-type':'application/json','x-folio':'1'},body:JSON.stringify(body)})
 const res=await app.fetch(req,{BUCKET:bucket})
 assert.equal(res.status,200)
 return res.json()
}
await act('guest',{op:'profile',name:'Guest',home:'FF',follow:[]})
for(const name of ['test','guest'])for(const hidden of [true,false])await act(name,{op:'post',name,hidden,cat:'study',text:name+(hidden?'Private':'Public')})
const click=async selector=>{doc.querySelector(selector).click();await new Promise(r=>setTimeout(r,60))}
const text=()=>doc.querySelector('#main').textContent
await click('#nav [data-a=account]')
assert(text().includes('testPublic')&&!text().includes('testPrivate')&&!text().includes('guestPublic'))
await click('[data-a="myPosts:private"]')
assert(text().includes('testPrivate')&&!text().includes('guestPrivate'))
await click('#profile')
assert(doc.querySelector('.prefGrid'))
await click('#nav [data-a=feed]')
doc.querySelector('#scope').value='uk'
doc.querySelector('#scope').dispatchEvent(new dom.window.Event('change',{bubbles:true}))
await click('[data-a="person:1"]')
assert(text().includes('guestPublic')&&!text().includes('guestPrivate'))
assert(!doc.querySelector('[data-a="myPosts:private"]'))
assert(!doc.querySelector('.editUser'))
await click('article .voteBar button')
assert(text().includes('guestPublic')&&!text().includes('guestPrivate'))
console.log('Account navigation, interaction and visibility OK')
process.exit(0)
