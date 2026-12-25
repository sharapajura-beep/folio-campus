// Draws the pictures of the Windows installer with Chrome: node scripts/installer-art.mjs
// Run it again after a change of the scene or the icon. The results are kept in the repository.
import {spawn} from 'node:child_process'
import {mkdtempSync,readFileSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {fileURLToPath} from 'node:url'
import {scene} from '../lib/scene.js'
const root=fileURLToPath(new URL('../',import.meta.url)),out=root+'packaging/tauri/installer/'
const chrome=spawn(process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port=9336','--user-data-dir='+mkdtempSync(tmpdir()+'/folio-art-'),'--no-first-run','about:blank'],{stdio:'ignore'})
const end=code=>{chrome.kill();process.exit(code)}
setTimeout(()=>{console.error('Chrome did not answer');end(1)},50000)
let page
while(!(page=(await fetch('http://127.0.0.1:9336/json').then(r=>r.json()).catch(()=>[])).find(t=>t.type==='page')))await new Promise(r=>setTimeout(r,250))
const socket=new WebSocket(page.webSocketDebuggerUrl);await new Promise(r=>socket.onopen=r)
let id=0;const waiting={}
socket.onmessage=m=>{const d=JSON.parse(m.data);waiting[d.id]?.(d.result)}
const send=(method,params={})=>new Promise(r=>{waiting[++id]=r;socket.send(JSON.stringify({id,method,params}))})
const run=async expression=>(await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true})).result.value
const icon='data:image/png;base64,'+readFileSync(root+'public/512.png','base64')
const top=`<style>*{margin:0}body{width:580px;height:200px;overflow:hidden;position:relative;background:linear-gradient(#fff 30%,#ece5ff 70%,#ffd9c9);font-family:"Segoe UI",-apple-system,Arial}
.brand{position:absolute;left:0;right:0;top:20px;display:flex;justify-content:center;align-items:center;gap:14px;z-index:1}.brand img{width:54px;border-radius:15px;box-shadow:0 5px 14px #00365730}
b{font-size:34px;letter-spacing:-.5px;font-weight:600;color:#003657}b i{font-style:normal;color:#b80f2e}svg{position:absolute;left:0;bottom:0;width:100%;height:112px}</style>
<div class=brand><img src="${icon}"><b>Folio <i>Campus</i></b></div>${scene()}`
const small=`<style>*{margin:0}body{width:150px;height:57px;overflow:hidden;background:#fff}svg{position:absolute;left:0;bottom:0;width:150px;height:57px}</style>${scene()}`
// 24-bit BMP, the only format the installer reads.
async function bitmap(name,html,width,height,scale){
 await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:scale,mobile:false})
 await run(`document.documentElement.innerHTML=${JSON.stringify(html)};Promise.all([...document.images].map(i=>i.decode()))`)
 const png=(await send('Page.captureScreenshot')).data,w=width*scale,h=height*scale
 const rgba=Buffer.from(await run(`(async()=>{const i=new Image;i.src='data:image/png;base64,${png}';await i.decode();const c=document.createElement('canvas');c.width=${w};c.height=${h};const x=c.getContext('2d');x.drawImage(i,0,0);const d=x.getImageData(0,0,${w},${h}).data;let s='';for(let k=0;k<d.length;k+=32768)s+=String.fromCharCode(...d.subarray(k,k+32768));return btoa(s)})()`),'base64')
 const row=Math.ceil(w*3/4)*4,file=Buffer.alloc(54+row*h)
 file.write('BM');file.writeUInt32LE(file.length,2);file.writeUInt32LE(54,10);file.writeUInt32LE(40,14);file.writeInt32LE(w,18);file.writeInt32LE(h,22);file.writeUInt16LE(1,26);file.writeUInt16LE(24,28);file.writeUInt32LE(row*h,34)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=(y*w+x)*4,b=54+(h-1-y)*row+x*3;file[b]=rgba[a+2];file[b+1]=rgba[a+1];file[b+2]=rgba[a]}
 writeFileSync(out+name+'.bmp',file);console.log(name,w+'x'+h)
}
await bitmap('top-100',top,580,200,1);await bitmap('top-150',top,580,200,1.5);await bitmap('top-200',top,580,200,2)
await bitmap('header',small,150,57,2)
end(0)
