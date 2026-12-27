import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {runInNewContext} from 'node:vm'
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
 for(const name of ['Bilal Abdullah Gürşen','Glass HQ','unzoid','ktiays (UiUi)','ktiays (IPR)','ktiays (Respring)','Permission is hereby granted'])assert.ok(kit.includes(name),name)
 assert.ok(!kit.includes('</script'))
})
