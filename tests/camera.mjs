import {JSDOM} from 'jsdom'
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
 assert.notEqual(opts.video.width.ideal,opts.video.height.ideal,'a square request gives square stories')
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
modal.close()
// A picture becomes a tall 9:16 story: a tall one fills the frame, a wide one stays whole until it is filled and moved.
const drawn=[],flips=[]
w.HTMLCanvasElement.prototype.getContext=function(){const c=this;return {fillRect(){},translate(){},scale(x){flips.push(x)},drawImage(im,...a){drawn.push([a.slice(0,4).map(Math.round),c.width,c.height])}}}
w.HTMLCanvasElement.prototype.toDataURL=()=>'data:image/jpeg;base64,'+Buffer.concat([Buffer.from([255,216,255]),Buffer.alloc(200),Buffer.from([255,217])]).toString('base64')
const pick=async(width,height)=>{
 w.createImageBitmap=async()=>({width,height,close(){}})
 const g=doc.querySelector('#storyGallery');Object.defineProperty(g,'files',{configurable:true,value:[new w.File(['x'],'a.jpg',{type:'image/jpeg'})]})
 await g.onchange();await wait()
}
const send=async()=>{drawn.length=0;await doc.querySelector('#dialogform').onsubmit({preventDefault(){}});await wait();return drawn[0]}
await open();await pick(1536,2048)
assert.equal(doc.querySelector('#storyFill').getAttribute('aria-pressed'),'true')
assert.deepEqual(await send(),[[180,0,1080,1920],900,1600])
assert(!modal.open)
await open();await pick(1920,1080)
assert.equal(doc.querySelector('#storyFill').getAttribute('aria-pressed'),'false')
doc.querySelector('#storyFill').click()
doc.querySelector('#storyStage').getBoundingClientRect=()=>({width:270,height:480})
doc.querySelector('#storyFill').onkeydown({key:'ArrowRight',preventDefault(){}})
const [[x,,width,height]]=await send()
assert(x>656);assert.equal(width,608);assert.equal(height,1080)
await open();await pick(1920,1080);assert.deepEqual(await send(),[[0,0,1920,1080],1600,900])
await open();await pick(1080,1920);assert(doc.querySelector('#storyFill').hidden);modal.close()
// A selfie is seen and taken as in a mirror, the other camera is not.
w.navigator.mediaDevices.getUserMedia=camera
for(const k of ['videoWidth','videoHeight'])Object.defineProperty(w.HTMLVideoElement.prototype,k,{value:k==='videoWidth'?1080:1920})
await open();flips.length=0
const video=doc.querySelector('#storyVideo');video.onloadedmetadata()
assert(!video.classList.contains('selfie'));doc.querySelector('#snapStory').click();assert.deepEqual(flips,[])
doc.querySelector('#storyCamera').click();await wait();doc.querySelector('#storyFlip').click();await wait();video.onloadedmetadata()
assert(video.classList.contains('selfie'));doc.querySelector('#snapStory').click();assert.deepEqual(flips,[-1])
modal.close()
console.log('Tall stories, whole photos and moving them OK')
console.log('Camera switching, cleanup, late permission and fallback OK')
process.exit(0)
