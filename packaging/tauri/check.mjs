// Checks the installed Windows app through the debugging port of its web view.
// Usage: node check.mjs <installed exe> <folder for screenshots>
import assert from 'node:assert/strict'
import {spawn,execFileSync} from 'node:child_process'
import {mkdirSync,writeFileSync} from 'node:fs'
const [exe,out]=process.argv.slice(2),port=9333
mkdirSync(out,{recursive:true})
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
async function until(what,check,ms=25000){
 for(const end=Date.now()+ms;Date.now()<end;await sleep(250)){
  try{const x=await check();if(x)return x}catch{}
 }
 throw Error('Timed out: '+what)
}
const shell=command=>execFileSync('powershell',['-NoProfile','-Command',command],{encoding:'utf8'})
// Only a system policy opens the port of this app: the web view ignores the environment variable here.
shell(`$k='HKLM:\\Software\\Policies\\Microsoft\\Edge\\WebView2\\AdditionalBrowserArguments'; New-Item $k -Force | Out-Null; Set-ItemProperty $k 'folio-campus.exe' '--remote-debugging-port=${port}'`)
const problems=[]
async function launch(){
 const app=spawn(exe,[],{stdio:'ignore'})
 const target=await until('app window',async()=>(await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page'&&x.url.includes('folio')))
 const socket=new WebSocket(target.webSocketDebuggerUrl),waiting=new Map()
 await new Promise((ok,no)=>{socket.onopen=ok;socket.onerror=no})
 let id=0
 socket.onmessage=e=>{
  const m=JSON.parse(e.data)
  if(m.id){waiting.get(m.id)(m);waiting.delete(m.id)}
  else if(m.method==='Runtime.exceptionThrown')problems.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)
  else if(m.method==='Log.entryAdded'&&m.params.entry.level==='error')problems.push(m.params.entry.text+' '+(m.params.entry.url||''))
 }
 const send=(method,params={})=>new Promise((ok,no)=>{
  waiting.set(++id,m=>m.error?no(Error(m.error.message)):ok(m.result))
  socket.send(JSON.stringify({id,method,params}))
 })
 const run=async expression=>{
  const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true,userGesture:true})
  if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text)
  return r.result.value
 }
 const shot=async name=>writeFileSync(out+'/'+name+'.png',Buffer.from((await send('Page.captureScreenshot')).data,'base64'))
 await send('Runtime.enable');await send('Log.enable')
 await until('demo feed',()=>run("document.querySelector('main')?.innerText.length>200&&!!window.folioMobile"))
 const close=async()=>{app.kill();socket.close();await until('app exit',()=>app.exitCode!==null||app.signalCode!==null);await sleep(1500)}
 return {run,shot,close,app}
}
let app=await launch()
const {run,shot}=app
assert.equal(await run('location.href'),'https://folio.localhost/demo.html')
assert.equal(await run('isSecureContext'),true)
assert.ok(await run('innerWidth<=screen.availWidth&&innerHeight<=screen.availHeight'),'The window is larger than the screen')
await shot('1-feed');console.log('demo opens OK')

assert.ok(await run("fetch('/api/papers?q=biology').then(r=>r.ok&&r.json()).then(x=>!!x)"));console.log('library search through the app OK')

await run("location.hash='settings'")
await until('appearance row',()=>run("!!document.querySelector('#androidLook')"))
await shot('2-settings')
await run("document.querySelector('#androidLook').click()")
await until('appearance window',()=>run("document.querySelectorAll('#folioDialog button').length===10"))
await shot('3-appearance')
await run("document.querySelectorAll('#folioDialog button')[2].click()")
await until('dark theme',()=>run("document.documentElement.dataset.theme==='dark'&&matchMedia('(prefers-color-scheme:dark)').matches"))
await shot('4-dark');console.log('appearance OK')

const select="(()=>{const s=document.getElementById('lang');s.value='cs';s.dispatchEvent(new Event('change',{bubbles:true}))})()"
await run(select);await until('Czech',()=>run("document.documentElement.lang==='cs'"));await sleep(700)

await run("location.assign('/google')")
const line=await until('browser with the sign-in page',()=>shell("(Get-CimInstance Win32_Process).CommandLine | Select-String 'android.html'").trim())
assert.match(line.replace(/\s/g,''),/folio-campus\.vercel\.app\/android\.html\?lang=cs#[\w-]{43}\.[\w-]{43}\.windows\.google/)
assert.equal(await run('location.pathname'),'/demo.html');console.log('sign-in opens in the browser OK')

const code='a'.repeat(43)
shell(`Start-Process 'app.vercel.foliocampus.windows://login/complete?code=${code}&state=${code}'`)
await until('answer to a foreign sign-in link',()=>run("/Spusťte přihlášení znovu/.test(document.querySelector('#folioDialog')?.innerText)"))
assert.equal(shell("(Get-Process | Where-Object Path -eq '"+exe+"').Count").trim(),'1')
await shot('5-foreign-link');await run("document.querySelector('#folioDialog button').click()");console.log('foreign sign-in link is refused, one window OK')

await run("location.assign('https://example.com/')");await sleep(1500)
assert.equal(await run('location.host'),'folio.localhost');console.log('foreign pages stay outside OK')

await app.close()
app=await launch()
assert.equal(await app.run('document.documentElement.dataset.theme'),'dark')
assert.equal(await app.run('document.documentElement.lang'),'cs')
await app.shot('6-restarted');await app.close();console.log('settings survive a restart OK')
assert.deepEqual(problems,[]);console.log('no page errors OK')
process.exit(0)
