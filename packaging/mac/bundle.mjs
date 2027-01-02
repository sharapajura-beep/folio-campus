import {readFile,writeFile} from 'node:fs/promises'
import '../android/bundle.mjs'
const dir=process.argv[2]
const read=file=>readFile(dir+'/'+file,'utf8')
let page=await read('demo.html'),device=await read('device.js')
function change(input,match,output){
 const result=input.replace(match,()=>output)
 if(result===input)throw Error('Missing macOS hook '+match)
 return result
}
device=change(device,"const old=await (await fetch('/legacy.json')).json()","const old=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob('@@LEGACY@@'),c=>c.charCodeAt(0))))")
device=change(device,"await fetch('/api/papers'+uri.search)","new Response(await window.webkit.messageHandlers.papers.postMessage(uri.search),{headers:{'content-type':'application/json'}})")
device=change(device,'export const run=demo()','return demo()')
page=change(page,/return \(await import\('\/device\.js[^']*'\)\).run\(url,opts\)/,'return localFeed(url,opts)')
page=change(page,'<script>(function client(alertPlan){','<script>const localFeed=(()=>{\n'+device+'\n})()</script><script>(function client(alertPlan){')
for(const size of [32,180,192]){
 const data=await readFile('public/'+size+'.png')
 page=page.replaceAll('/'+size+'.png?v=dialog1','data:image/png;base64,'+data.toString('base64'))
}
// A page loaded from the bundle cannot reload itself. The app answers this address with a fresh demo.
page=change(page,/function leaveAccount\(\)\{.*\}$/m,"function leaveAccount(){location.assign('https://folio-campus.vercel.app/demo.html')}")
// The liquid glass travels inside the page and starts when the setting is switched on.
page=change(page,'<script id="glass">','<script type="text/plain" id="glassCode">'+await readFile('public/glass.js','utf8')+'</script><script id="glass">')
page=change(page,"s.src='/glass.js'","s.textContent=document.getElementById('glassCode').textContent")
page=page.replace(/<link rel="manifest"[^>]*>/,'')
page=change(page,'<title>',`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src blob: data:; font-src data:; media-src blob:; base-uri 'none'; form-action 'none'"><title>`)
page=change(page,'</style>',`
 .right .box.side{display:none}
 @media(min-width:811px){.social main{padding-bottom:32px}}
 </style>`)
await writeFile(dir+'/desktop.html',page)
