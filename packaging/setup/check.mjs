// Uses the finished installer on real Windows as a person would and saves pictures of the screen.
// Usage: node check.mjs <installer.exe> <folder for pictures>
import assert from 'node:assert/strict'
import {spawn,execFileSync} from 'node:child_process'
import {existsSync,mkdirSync,readdirSync,readFileSync} from 'node:fs'
import {basename,resolve,join} from 'node:path'
import {tmpdir} from 'node:os'
const [exe,out]=process.argv.slice(2).map(p=>resolve(p)),port=9334
const version=JSON.parse(readFileSync(new URL('../../package.json',import.meta.url),'utf8')).version
mkdirSync(out,{recursive:true})
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
async function until(what,check,ms=25000){
 for(const end=Date.now()+ms;Date.now()<end;await sleep(100)){try{const x=await check();if(x)return x}catch{}}
 screen('timeout');console.log(shell("Get-Content $env:TEMP\\folio-setup-error.txt -ErrorAction SilentlyContinue; Get-Process *folio*,*installer*,msedgewebview2 -ErrorAction SilentlyContinue | Format-Table Id,ProcessName,MainWindowTitle -AutoSize | Out-String"));throw Error('Timed out: '+what)
}
const shell=command=>execFileSync('powershell',['-NoProfile','-Command',command],{encoding:'utf8'}).trim()
const screen=name=>shell(`Add-Type -AssemblyName System.Drawing,System.Windows.Forms; $s=[Windows.Forms.Screen]::PrimaryScreen.Bounds; $b=New-Object Drawing.Bitmap $s.Width,$s.Height; [Drawing.Graphics]::FromImage($b).CopyFromScreen(0,0,0,0,$b.Size); $b.Save('${out}\\${name}.png')`)
const key='HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\Folio Campus'
const has=()=>shell(`(Get-ItemProperty '${key}' -ErrorAction SilentlyContinue).DisplayVersion`)
const pretend=v=>shell(`Set-ItemProperty '${key}' DisplayVersion '${v}'`)
const app=join(process.env.LOCALAPPDATA,'Folio Campus','folio-campus.exe')
const link=join(shell("[Environment]::GetFolderPath('Desktop')"),'Folio Campus.lnk')
const running=()=>shell('(Get-Process folio-campus -ErrorAction SilentlyContinue | Measure-Object).Count')!=='0'
const leftovers=()=>readdirSync(tmpdir()).filter(f=>f.startsWith('folio-campus-'))
shell(`$k='HKLM:\\Software\\Policies\\Microsoft\\Edge\\WebView2\\AdditionalBrowserArguments'; New-Item $k -Force | Out-Null; Set-ItemProperty $k '${basename(exe)}' '--remote-debugging-port=${port}'`)

async function launch(...args){
 const start=Date.now(),setup=spawn(exe,args,{stdio:'ignore'});setup.on('exit',code=>console.log('installer exit',code))
 const target=await until('installer window',async()=>(await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page'),60000)
 const socket=new WebSocket(target.webSocketDebuggerUrl),waiting=new Map();let id=0
 await new Promise((ok,no)=>{socket.onopen=ok;socket.onerror=no})
 socket.onmessage=e=>{const m=JSON.parse(e.data);waiting.get(m.id)?.(m)}
 const run=expression=>new Promise((ok,no)=>{
  waiting.set(++id,m=>m.error||m.result.exceptionDetails?no(Error(JSON.stringify(m.error||m.result.exceptionDetails))):ok(m.result.result.value))
  socket.send(JSON.stringify({id,method:'Runtime.evaluate',params:{expression,returnByValue:true,userGesture:true}}))
 })
 const page=name=>until('page '+name,()=>run(`document.body.dataset.page==='${name}'`))
 const click=selector=>run(`document.querySelector('${selector}').click()`)
 const gone=()=>until('installer exit',()=>setup.exitCode!==null)
 await until('installer page',()=>run("!!document.querySelector('.go')"));console.log('window ready in',Date.now()-start,'ms')
 await sleep(1200)
 return {run,page,click,gone,setup}
}
let w=await launch('--lang=ru')
assert.equal(await w.run('document.body.dataset.page'),'fresh')
assert.deepEqual(await w.run('[innerWidth,innerHeight]'),[800,520])
screen('1-start')
for(const code of ['de','fr','zh']){await w.click(`[data-lang=${code}]`);await sleep(500);screen('1-start-'+code)}
await w.click('#desktop');await w.click('[data-lang=cs]');await sleep(700);screen('1-start-cs')
assert.equal(await w.run("document.querySelector('.go').textContent"),'Nainstalovat')
assert.equal(await w.run("document.querySelector('#desktop').checked"),false,'The choice has to survive a change of the language')
await w.click('.go');await sleep(500);screen('2-work')
await w.page('done');await sleep(800);screen('3-done')
assert.ok(existsSync(app));assert.equal(has(),version);assert.ok(!existsSync(link),'The shortcut was not wanted')
await w.click('.go');await w.gone();await until('app start',running)
await until('temporary files removed',()=>!leftovers().length,8000);await sleep(3000);screen('4-app');console.log('new install OK')

// An update while the app is open.
pretend('0.0.1');w=await launch();assert.equal(await w.run('document.body.dataset.page'),'update');screen('5-update')
await w.click('.go');await w.page('done');assert.equal(has(),version);assert.ok(!running(),'The old app has to be closed')
await w.click('#close');await w.gone();console.log('update OK')

w=await launch();assert.equal(await w.run('document.body.dataset.page'),'same')
await w.run("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))");await w.gone();assert.equal(w.setup.exitCode,0)
pretend('99.0.0');w=await launch();assert.equal(await w.run('document.body.dataset.page'),'newer');await w.click('#close');await w.gone()
console.log('same and newer version OK')
execFileSync(exe,['/S']);assert.equal(has(),version);assert.ok(existsSync(link));console.log('silent install OK')
process.exit(0)
