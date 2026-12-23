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
const w=dom.window,wait=ms=>new Promise(r=>setTimeout(r,ms))
const calls=[]
w.fetch=async(url,opts)=>{
 const dest=new URL(new URL(url,origin).searchParams.get('path'),origin)
 const q=dest.searchParams.get('q');calls.push(dest.searchParams)
 if(q==='lag')await wait(550)
 return Response.json({total:1,rows:[{title:q+' <b>article</b>',author:'Charles',year:'2025',id:'local'}]})
}
doc.querySelector('[data-a=lib]').click()
const input=()=>doc.querySelector('[name=q]')
const type=q=>{input().focus();input().value=q;input().dispatchEvent(new w.Event('input'))}
const key=key=>input().dispatchEvent(new w.KeyboardEvent('keydown',{key,cancelable:true}))
const menu=()=>doc.querySelector('#catalogMenu')
type('li');assert(menu().textContent.includes('lingvistika'))
key('ArrowDown');assert.equal(input().getAttribute('aria-activedescendant'),'hint-0')
key('Escape');assert(menu().hidden)
type('lag');await wait(355);type('xxb');await wait(615)
assert(menu().textContent.includes('xxb'));assert(!menu().textContent.includes('lag'))
key('ArrowDown');key('Enter')
assert(doc.querySelector('[data-a=allPapers]'));assert(doc.querySelector('#main h3').textContent.includes('<b>'))
doc.querySelector('[data-a=allPapers]').click();await wait(50)
assert(!calls.at(-1).has('suggest'))
type('xx');assert(menu().textContent.includes('Недавнее'))
doc.querySelector('[name=field]').value='2';type('chom')
assert(menu().textContent.includes('Chomsky'))
doc.querySelector('[name=src]').value='cross';type('chomsky')
await wait(420);assert.equal(calls.at(-1).get('src'),'cross');assert.equal(calls.at(-1).get('field'),'2')
key('ArrowDown');key('Enter');await wait(50);assert.equal(calls.at(-1).get('q'),'Noam Chomsky')
console.log('Suggestions, keyboard, stale responses, sources, fields OK')
process.exit(0)
