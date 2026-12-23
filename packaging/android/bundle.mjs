import {readFile,writeFile} from 'node:fs/promises'
const dir=process.argv[2]
const read=name=>readFile(dir+'/'+name,'utf8')
let html=await read('demo.html'),device=await read('device.js')
function patch(s,pattern,value){
 const out=s.replace(pattern,()=>value)
 if(s===out)throw Error('Missing Android hook '+pattern)
 return out
}
html=patch(html,'<script>(function client(){',"<script>localStorage.folioLang ||= 'ru'</script><script>(function client(){")
html=patch(html,/^ \$\('demomode'\).textContent=.*$/m,
 " $('demomode').innerHTML='<span>'+({ru:'Демо',cs:'Ukázka'}[lang]||'Demo')+'</span><a href=\"/google\">'+({ru:'Войти через Google',cs:'Přihlásit přes Google'}[lang]||'Sign in with Google')+' →</a>'")
html=patch(html,/^if\('serviceWorker'.*$/m,'')
html=patch(html,/<form class=prefLogout.*?<\/form>/,`<a class=prefLogout href="/online">\${t('Přihlásit se','Другие способы входа')}</a>`)
html=patch(html,"t('Uvidí ho všichni s přístupem k pilotu.','Увидят все участники пилота.')",
 "({ru:'Демо · сохранится только на этом устройстве',cs:'Ukázka · pouze v tomto zařízení'}[lang]||'Demo · only on this device')")
html=patch(html,'Сервер хранит автора.','Автор сохранён на устройстве.')
html=patch(html,/^ if\(op==='install'\).*$/m," if(op==='install')return location.assign('/appearance')")
html=patch(html,"t('Jak přidat aplikaci','Как установить')","t('Vzhled','Оформление')")
html=patch(html,'</style>',`
#demomode{display:flex;justify-content:center;align-items:center;gap:14px;background:var(--rose)!important;color:var(--ink)!important;padding:4px!important}
#demomode a{font-weight:750;color:var(--red);padding:5px}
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
const catalog=(await read('catalog.txt')).trim().split('\n').map(s=>s.split('|'))
const seed=await readFile(new URL('samples.js',import.meta.url),'utf8')
await writeFile(dir+'/device.js','const catalog='+JSON.stringify(catalog)+';\n'+seed+'\n'+device)
await writeFile(dir+'/demo.html',html)
