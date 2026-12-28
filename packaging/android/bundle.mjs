import {readFile,writeFile} from 'node:fs/promises'
const dir=process.argv[2]
const read=name=>readFile(dir+'/'+name,'utf8')
let html=await read('demo.html'),device=await read('device.js')
function patch(s,pattern,value){
 const out=s.replace(pattern,()=>value)
 if(s===out)throw Error('Missing Android hook '+pattern)
 return out
}
html=patch(html,/^ \$\('demomode'\).innerHTML=.*$/m,
 " $('demomode').innerHTML='<span>'+({ru:'Демо',cs:'Ukázka',uk:'Демо',sk:'Ukážka',fr:'Démo',zh:'演示'}[lang]||'Demo')+'</span><a href=\"/google\">'+({ru:'Войти через Google',cs:'Přihlásit přes Google',uk:'Увійти через Google',de:'Mit Google anmelden',sk:'Prihlásiť cez Google',es:'Entrar con Google',fr:'Se connecter avec Google',pl:'Zaloguj przez Google',zh:'使用 Google 登录'}[lang]||'Sign in with Google')+' →</a>'")
html=patch(html,/^if\('serviceWorker'.*$/m,'')
// The native shell owns the theme and passes it to mobile.js.
html=patch(html,/<script id="theme">[\s\S]*?<\/script>\n/,'')
html=patch(html,/^ <label class="prefRow themeRow">.*<\/label>$/m,'')
html=patch(html,/^  \$\('prefTheme'\).*\n.*prefTheme.*$/m,'')
html=patch(html,/<form class=prefLogout.*?<\/form>/,`<a class=prefLogout href="/online">\${({cs:'Další možnosti přihlášení',ru:'Другие способы входа',uk:'Інші способи входу',de:'Andere Anmeldemöglichkeiten',sk:'Ďalšie možnosti prihlásenia',es:'Otras formas de entrar',fr:'Autres modes de connexion',pl:'Inne sposoby logowania',zh:'其他登录方式'}[lang]||'Other sign-in options')}</a>`)
html=patch(html,/^ if\(op==='install'\).*$/m," if(op==='install')return location.assign('/appearance')")
html=patch(html,"t('Jak přidat aplikaci','Как установить')","({cs:'Vzhled',en:'Appearance',ru:'Оформление',uk:'Оформлення',sk:'Vzhľad',de:'Darstellung',es:'Aspecto',fr:'Apparence',pl:'Wygląd',zh:'外观'}[lang]||'Appearance')")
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
device=patch(device,'  const old={}',"  const old=await (await fetch('/legacy.json')).json()")
await writeFile(dir+'/device.js',device)
await writeFile(dir+'/demo.html',html)
