import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {runInNewContext} from 'node:vm'
import {JSDOM} from 'jsdom'
import {drawDom} from '../packaging/glass/kit/dom-snapshot.ts'
const read=file=>readFile(new URL('../'+file,import.meta.url),'utf8')
const page=await read('public/demo.html'),kit=await read('public/glass.js')
const starter=page.match(/<script id="glass">([\s\S]*?)<\/script>/)[1]
function start(choice){
 const seen=[],tags={},root={toggleAttribute:(name,on)=>{root.on=on}}
 const window={},document={documentElement:root,getElementById:id=>tags[id]||null,createElement:()=>({}),head:{append:s=>{seen.push(s.src);tags[s.id]=s}}}
 const storage={folioGlass:choice}
 runInNewContext(starter,{window,document,localStorage:storage,get folioPanes(){return window.folioPanes}})
 return {seen,root,window,storage}
}
test('The glass is loaded only for those who switched it on, and once',()=>{
 const off=start('')
 assert.equal(off.root.on,false);assert.deepEqual(off.seen,[])
 off.storage.folioGlass='1';off.window.folioGlass();off.window.folioGlass()
 assert.equal(off.root.on,true);assert.deepEqual(off.seen,['/glass.js'])
 let drawn=0;off.window.folioPanes=()=>drawn++
 off.storage.folioGlass='';off.window.folioGlass()
 assert.equal(off.root.on,false);assert.equal(drawn,1);assert.equal(off.seen.length,1)
})
test('The glass keeps the notices of its authors and can stand inside a page',()=>{
 for(const name of ['Bilal Abdullah Gürşen','Glass HQ','unzoid','ktiays (UiUi)','ktiays (IPR)','ktiays (Respring)','MAX ROVENSKY','Permission is hereby granted'])assert.ok(kit.includes(name),name)
 assert.ok(!kit.includes('</script'))
})
// The side menu showed a step where a short page ended, on every tab at another height.
test('The glass sees the background of the page down to the end of the window',()=>{
 const {window}=new JSDOM('<body style="background:rgb(1, 2, 3)"><p>short</p></body>'),{document}=window,old={}
 const env={document,innerWidth:1000,innerHeight:800,Node:window.Node,Element:window.Element,getComputedStyle:e=>window.getComputedStyle(e)}
 for(const name of ['HTMLDetailsElement','SVGSVGElement','HTMLCanvasElement','HTMLImageElement','HTMLVideoElement'])env[name]=window[name]
 for(const name in env){old[name]=Object.getOwnPropertyDescriptor(globalThis,name);Object.defineProperty(globalThis,name,{value:env[name],configurable:true,writable:true})}
 try{
  document.body.getBoundingClientRect=()=>({left:0,top:-50,right:1000,bottom:300,width:1000,height:350})
  document.querySelector('p').getBoundingClientRect=()=>({left:0,top:0,right:0,bottom:0,width:0,height:0})
  const painted=()=>{const boxes=[],ctx=new Proxy({},{get:(o,k)=>k==='roundRect'?(...a)=>boxes.push(a.slice(0,4)):k in o?o[k]:()=>{},set:(o,k,v)=>{o[k]=v;return true}})
   drawDom(ctx,document.body,{origin:{left:12,top:12},region:{left:12,top:12,right:240,bottom:788}});return boxes}
  assert.deepEqual(painted(),[[-12,-62,1000,850]])
  document.documentElement.style.background='rgb(9, 9, 9)'
  assert.deepEqual(painted(),[[-12,-62,1000,350]],'a root with a background of its own keeps the body to its box')
 }finally{for(const name in old)old[name]?Object.defineProperty(globalThis,name,old[name]):delete globalThis[name]}
})
