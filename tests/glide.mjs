// Page changes: a browser with view transitions gets the right movement, the feed keeps its place,
// the profile shows short faculty names and badges, and a window leaves Safari with a movement.
import assert from 'node:assert/strict'
import {JSDOM} from 'jsdom'
import app from '../lib/app.js'
const origin='https://folio-campus.vercel.app'
const html=await (await app.fetch(new Request(origin+'/'))).text()
let data,y=0;const turns=[]
const bucket={get:async()=>data,put:async(k,d)=>{data={etag:'1',json:async()=>JSON.parse(d)};return true}}
const dom=new JSDOM(html,{runScripts:'dangerously',url:origin+'/api/campus',pretendToBeVisual:true,beforeParse(w){
 w.scrollTo=(a,b)=>{y=typeof a==='object'?a.top:b};Object.defineProperty(w,'scrollY',{get:()=>y})
 w.localStorage.folioLang='ru';w.matchMedia=()=>({matches:false})
 w.CSS={supports:p=>p!=='overlay',escape:x=>x}
 w.Element.prototype.getAnimations=()=>[]
 w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open')}
 w.Element.prototype.animate=()=>({finished:Promise.resolve()})
 w.document.startViewTransition=draw=>{turns.push(w.document.documentElement.dataset.turn);draw();return {finished:Promise.resolve()}}
 w.fetch=(url,opts)=>app.fetch(new Request(origin+new URL(url,origin).searchParams.get('path'),{...opts,headers:{...opts?.headers,'oai-authenticated-user-id':'test'}}),{BUCKET:bucket})
}})
const doc=dom.window.document,wait=(ms=80)=>new Promise(r=>setTimeout(r,ms)),click=a=>doc.querySelector(a).click()
await wait(150)
const f=doc.querySelector('#settings')
f.elements.namedItem('name').value='Test';f.elements.namedItem('home').value='PedF'
f.elements.namedItem('instagram').value='test.user'
await f.onsubmit({preventDefault(){}});await wait()
turns.length=0;y=420
click('nav [data-a=campus]');assert.equal(y,0);await wait()
click('nav [data-a=feed]');await wait()
y=420;click('#profile');await wait()
const shown=doc.querySelector('.userFaculty')
assert.equal(shown.textContent.trim(),'PedF');assert.match(shown.title,/Pedagog/)
const badge=doc.querySelector('.netLink')
assert.equal(badge.href,'https://www.instagram.com/test.user');assert.equal(badge.rel,'noopener noreferrer');assert.match(badge.textContent,/Instagram@test\.user/)
click('#profile');await wait();assert(doc.querySelector('.accountBody'))
click('[data-a=account].returnAccount');await wait()
assert.deepEqual(turns,['right','left','right','in','out'])
dom.window.history.go(-3);await wait(200)
assert.equal(dom.window.location.hash,'');assert.equal(y,420,'the feed comes back where it was left')
assert.equal(doc.documentElement.dataset.turn,undefined)
const modal=doc.querySelector('#modal')
modal.setAttribute('open','');modal.innerHTML='<p>Bye</p>'
modal.close();assert(!modal.open);assert.equal(doc.querySelectorAll('.parting').length,1);assert(doc.querySelector('.parting').inert)
await wait(350);assert.equal(doc.querySelectorAll('.parting').length,0)
console.log('Glides, badges and closing windows OK')
process.exit()
