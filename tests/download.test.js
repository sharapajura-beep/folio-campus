import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {JSDOM} from './node_modules/jsdom/lib/api.js'
const html=readFileSync(new URL('../public/download.html',import.meta.url),'utf8')
const open=(userAgent,{touch=0,lang='en'}={})=>new JSDOM(html,{url:'https://folio-campus.vercel.app/download?lang='+lang,runScripts:'dangerously',beforeParse(w){
 Object.defineProperty(w.navigator,'userAgent',{value:userAgent});Object.defineProperty(w.navigator,'maxTouchPoints',{value:touch})
 w.matchMedia=()=>({matches:false})
}}).window.document
const buttons=doc=>[...doc.querySelectorAll('.get')].map(a=>a.href.split('/').at(-1))
const mac='Folio-Campus-Mac.dmg',windows='Folio-Campus-Windows-Setup.exe'

test('the download page puts this computer first',()=>{
 let doc=open('Mozilla/5.0 (Windows NT 10.0; Win64; x64)')
 assert.deepEqual(buttons(doc),[windows,mac]);assert.equal(doc.querySelector('.mine').dataset.os,'windows')
 assert.equal(doc.querySelector('.how section').id,'for-windows');assert.equal(doc.getElementById('window').dataset.os,'windows')
 doc=open('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)')
 assert.deepEqual(buttons(doc),[mac,windows]);assert.equal(doc.querySelector('.mine').dataset.os,'mac')
 for(const doc of [open('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',{touch:5}),open('Mozilla/5.0 (Linux; Android 15)')])assert.equal(doc.querySelector('.mine'),null)
})
test('every text of the download page exists in every language',()=>{
 const seen=new Set()
 for(const lang of ['cs','ru','uk','en','de','sk','es','fr','pl','zh']){
  const doc=open('',{lang}),texts=[...doc.querySelectorAll('[data-t]')].map(x=>x.textContent)
  assert.equal(doc.documentElement.lang,lang);assert.equal(texts.length,15)
  assert.ok(texts.every(x=>x&&x!=='undefined'));seen.add(texts.join())
 }
 assert.equal(seen.size,10)
})
test('the sign-in page leads to the download page',()=>{
 const doc=new JSDOM(readFileSync(new URL('../public/index.html',import.meta.url),'utf8'),{url:'https://folio-campus.vercel.app/'}).window.document
 assert.equal(doc.getElementById('desktop').getAttribute('href'),'/download')
 // A button with a picture in the lower right corner, under the sign-in card.
 assert.equal(doc.querySelector('main').lastElementChild.id,'desktop');assert.ok(doc.querySelector('#desktop svg'))
 for(const a of doc.querySelectorAll('.apps a[href^="/download#"]'))assert.ok(html.includes(`id="${a.hash.slice(1)}"`))
})
test('the button to the download page speaks the chosen language and is not in the installed app',()=>{
 const home=(lang,agent='')=>new JSDOM(readFileSync(new URL('../public/index.html',import.meta.url),'utf8'),{url:'https://folio-campus.vercel.app/',runScripts:'dangerously',userAgent:agent,beforeParse(w){
  w.localStorage.folioLang=lang;w.fetch=async()=>Response.json({providers:[]});if(agent)Object.defineProperty(w.navigator,'userAgent',{value:agent})
 }}).window.document.getElementById('desktop')
 assert.deepEqual(['cs','ru','uk','en'].map(l=>home(l).textContent),['Stáhnout do počítačeMac a Windows','Скачать на компьютерMac и Windows','Завантажити на комп’ютерMac і Windows','Get it on your computerMac and Windows'])
 assert.equal(home('en').hidden,false);assert.equal(home('en','Mozilla/5.0 FolioApp').hidden,true)
})
