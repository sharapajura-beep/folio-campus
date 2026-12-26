import {readFile,writeFile} from 'node:fs/promises'
const dir=process.argv[2]
const read=name=>readFile(dir+'/'+name,'utf8')
let html=await read('demo.html'),device=await read('device.js')
function patch(s,pattern,value){
 const out=s.replace(pattern,()=>value)
 if(s===out)throw Error('Missing Android hook '+pattern)
 return out
}
const sampleCatalogs=await Promise.all(['.en','.cs',''].map(async suffix=>
 (await readFile(new URL('../catalog'+suffix+'.txt',import.meta.url),'utf8')).trim().split(/\r?\n/).map(line=>line.split('|'))))
const localizer=await readFile(new URL('sample-locales.js',import.meta.url),'utf8')
html=patch(html,'function client(){','function client(){\nconst sampleCatalogs='+JSON.stringify(sampleCatalogs)+';\n'+localizer)
// Only the packaged demo has catalogue IDs (c1–c3) and imported local events.
// Keep the online chat validator unchanged and translate chat titles on read.
device=patch(device,'const chatId=v=>', "const chatId=v=>typeof v==='string'&&/^(?:c[1-3]|local[0-9]+)$/.test(v)||")
html=patch(html,'  noteChats(res)',`  noteChats(res)
  for(const chat of v.chat?[v.chat]:v.chats||[]){
   const sample=sampleCatalogs[lang==='cs'?1:lang==='ru'?2:0].find(row=>row[0]==='1'&&row[1]===chat.id)
   if(sample)chat.name=sample[3]
  }`)
html=patch(html,' if(!state)return\n', ' if(!state)return\n localizeSamples(state,shelf,lang)\n')
html=patch(html,'  shelf=result','  shelf=result;localizeSamples(null,shelf,lang)')

html=patch(html,/^ \$\('demomode'\).textContent=.*$/m,
 " $('demomode').innerHTML='<span>'+({ru:'Демо',cs:'Ukázka'}[lang]||'Demo')+'</span><a href=\"/google\">'+({ru:'Войти через Google',cs:'Přihlásit přes Google'}[lang]||'Sign in with Google')+' →</a>'")
html=patch(html,/^if\('serviceWorker'.*$/m,'')
// The native shell owns the theme and passes it to mobile.js.
html=patch(html,/<script id="theme">[\s\S]*?<\/script>\n/,'')
html=patch(html,/^ <label class="prefRow themeRow">.*<\/label>$/m,'')
html=patch(html,/^  \$\('prefTheme'\).*\n.*prefTheme.*$/m,'')
html=patch(html,/<form class=prefLogout.*?<\/form>/,`<a class=prefLogout href="/online">\${({cs:'Další možnosti přihlášení',ru:'Другие способы входа'}[lang]||'Other sign-in options')}</a>`)
html=patch(html,"t('Uvidí ho všichni s přístupem k pilotu.','Увидят все участники пилота.')",
 "({ru:'Демо · сохранится только на этом устройстве',cs:'Ukázka · pouze v tomto zařízení'}[lang]||'Demo · only on this device')")
html=patch(html,'Сервер хранит автора.','Автор сохранён на устройстве.')
html=patch(html,/^ if\(op==='install'\).*$/m," if(op==='install')return location.assign('/appearance')")
html=patch(html,"t('Jak přidat aplikaci','Как установить')","({cs:'Vzhled',ru:'Оформление'}[lang]||'Appearance')")
// The apps have no server for the font files, so the page carries them.
for(const name of ['latin','latin-ext','cyrillic']){
 const font=await readFile(new URL('../../public/manrope-'+name+'.woff2',import.meta.url))
 html=patch(html,'url(/manrope-'+name+'.woff2)','url(data:font/woff2;base64,'+font.toString('base64')+')')
}
html=patch(html,'</style>',`
#demomode{display:flex;justify-content:center;align-items:center;gap:14px;background:var(--tint)!important;color:var(--ink)!important;padding:4px!important}
#demomode a{font-weight:750;color:var(--accent);padding:5px}
.prefLogout{font-weight:700;color:var(--red);padding:14px}
</style>`)
device=patch(device,' return async(path,opts)=>{',`
 const ready=(async()=>{
  if(await bucket.get('pilot-v1.json'))return
  const old=await (await fetch('/legacy.json')).json()
  const {feed:initial,shelf}=samples(old)
  const key='libraries/'+await digest('visitor')+'.json'
  await bucket.put(key,JSON.stringify(shelf),{onlyIf:{etagDoesNotMatch:'*'}})
  await bucket.put('pilot-v1.json',JSON.stringify(initial),{onlyIf:{etagDoesNotMatch:'*'}})
 })()
 return async(path,opts)=>{
 await ready`)
const catalog=sampleCatalogs[2]
const seed=await readFile(new URL('samples.js',import.meta.url),'utf8')
await writeFile(dir+'/device.js','const catalog='+JSON.stringify(catalog)+';\n'+seed+'\n'+device)
await writeFile(dir+'/demo.html',html)
