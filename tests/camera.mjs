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
const w=dom.window,modal=doc.querySelector('dialog'),wait=()=>new Promise(r=>setTimeout(r,40))
modal.showModal=()=>{modal.open=true}
modal.close=()=>{modal.open=false;modal.dispatchEvent(new w.Event('close'))}
w.matchMedia=()=>({matches:true})
w.HTMLMediaElement.prototype.play=async()=>{}
let active=0,devices=[]
const camera=async opts=>{
 assert.equal(opts.audio,false)
 devices.push(opts.video.facingMode.ideal);active++
 const track={stop(){active--}}
 return {getTracks:()=>[track],getVideoTracks:()=>[track]}
}
Object.defineProperty(w.navigator,'mediaDevices',{value:{getUserMedia:camera}})
const open=async()=>{doc.querySelector('[data-a=story]').click();await wait()}
await open();assert.equal(active,1)
doc.querySelector('#storyFlip').click();await wait()
assert.deepEqual(devices,['environment','user']);assert.equal(active,1)
modal.close();assert.equal(active,0)
await open();w.dispatchEvent(new w.Event('pagehide'));assert.equal(active,0)
modal.close()
let release
w.navigator.mediaDevices.getUserMedia=async opts=>{await new Promise(r=>release=r);return camera(opts)}
await open();modal.close();release();await wait();assert.equal(active,0)
w.navigator.mediaDevices.getUserMedia=async()=>{throw Error()}
await open()
assert(!doc.querySelector('#storyCamera').hidden)
assert(!doc.querySelector('#storyPick').disabled)
console.log('Camera switching, cleanup, late permission and fallback OK')
process.exit(0)
