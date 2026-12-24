const el=id=>document.getElementById(id)
const requested=new URLSearchParams(location.search).get('lang')
const fromApp=['en','cs','ru','uk'].includes(requested)?requested:null
const preferred=fromApp||(/^#(confirm$|(.*&)?(id_token|error)=)/.test(location.hash)&&sessionStorage.folioReturnLanguage)||globalThis.localStorage?.folioLang||globalThis.navigator?.language?.split('-')[0]
const locale=['cs','ru','uk'].includes(preferred)?preferred:'en'
const tr=(en,cs,ru,uk)=>({en,cs,ru,uk})[locale]
if(document.documentElement)document.documentElement.lang=locale
document.title='Folio Campus · '+tr('Sign in','Přihlášení','Вход','Вхід')
const heading=document.querySelector?.('h1')
if(heading)heading.textContent=tr('Sign in to Folio Campus','Přihlášení do Folio Campus','Вход в приложение Folio Campus','Вхід у Folio Campus')
const checking=tr('Checking sign-in…','Ověřuji přihlášení…','Проверяем вход…','Перевіряємо вхід…')
el('note').textContent=checking
el('google').textContent=tr('Continue with Google','Pokračovat přes Google','Войти через Google','Увійти через Google')
el('approve').textContent=tr('Confirm sign-in','Potvrdit přihlášení','Подтвердить вход','Підтвердити вхід')
el('open').textContent=tr('Return to the app','Zpět do aplikace','Вернуться в приложение','Повернутися до застосунку')
el('cancel').textContent=tr('Cancel','Zrušit','Отмена','Скасувати')
async function call(op,body={}){
 const r=await fetch('/api/campus?op='+(op==='google-app'?op:'android-'+op),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 if(!r.ok)throw Error()
 return r.json()
}
function failed(){
 el('note').textContent=tr('Sign-in failed. Open Folio Campus on your device and try again.','Přihlášení se nezdařilo. Otevřete Folio Campus na svém zařízení a zkuste to znovu.','Вход не завершён. Открой Folio Campus на устройстве и начни заново.','Не вдалося увійти. Відкрийте Folio Campus і повторіть спробу.')
 el('approve').hidden=true
}
el('cancel').onclick=async()=>{
 sessionStorage.removeItem('androidState')
 try{await call('cancel');location.replace('/')}catch{failed()}
}
// Windows, macOS and iPhone open their own address. Android uses an intent, which names the exact app.
const devices={mac:' (Mac)',windows:' (Windows)',ios:' (iPhone)',android:' (Android)'}
const known=name=>['mac','windows','ios'].includes(name)?name:'android'
function finish(result,state,platform){
 if(result.state!==state||!result.code)throw Error()
 sessionStorage.removeItem('androidState')
   const link=el('open')
   const params=new URLSearchParams({code:result.code,state}).toString()
   link.href=platform!=='android'?'app.vercel.foliocampus.'+platform+'://login/complete?'+params:
    'intent://login/complete?'+params+'#Intent;scheme=app.vercel.foliocampus;package=app.vercel.foliocampus;end'
   el('approve').hidden=true;link.hidden=false
   el('note').textContent=tr('Return to the app within 90 seconds.','Vraťte se do aplikace do 90 sekund.','Вернись в приложение в течение 90 секунд.','Поверніться до застосунку протягом 90 секунд.')
}
// Google opens in this same tab and returns here: pop-up windows fail on iPhones and with blockers.
function googleFlow(challenge,state,platform){
 el('note').textContent=tr('Choose a Google account for Folio Campus','Vyberte účet Google pro Folio Campus','Выбери аккаунт Google для Folio Campus','Виберіть обліковий запис Google для Folio Campus')+devices[platform]
 const button=el('google')
 button.hidden=false
 button.onclick=async()=>{
  button.disabled=true
  try{
   const {googleId,nonce}=await call('start',{challenge,state,provider:'google'})
   if(!googleId||!nonce)throw Error()
   sessionStorage.folioGoogle=JSON.stringify({challenge,state,platform})
   sessionStorage.folioReturnLanguage=locale
   location.assign('https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:googleId,redirect_uri:location.origin+'/android.html',response_type:'id_token',scope:'openid',nonce,state,prompt:'select_account',hl:locale}))
  }catch{button.disabled=false;failed()}
 }
}
async function googleReturn(answer){
 const saved=JSON.parse(sessionStorage.folioGoogle||'null')
 sessionStorage.removeItem('folioGoogle');sessionStorage.removeItem('folioReturnLanguage')
 if(!saved||answer.get('state')!==saved.state)throw Error()
 if(answer.get('error')==='access_denied')return googleFlow(saved.challenge,saved.state,known(saved.platform))
 if(!answer.get('id_token'))throw Error()
 finish(await call('google-app',{credential:answer.get('id_token'),state:saved.state}),saved.state,known(saved.platform))
}
async function start(){
 const hash=location.hash.slice(1)
 history.replaceState(null,'','/android.html'+(fromApp?'?lang='+fromApp:''))
 const answer=new URLSearchParams(hash)
 if(answer.has('id_token')||answer.has('error'))return googleReturn(answer)
 if(hash!=='confirm'){
  const [challenge,state,platform,provider]=hash.split('.')
  if(provider==='google'){
   if(![challenge,state].every(x=>/^[A-Za-z0-9_-]{43}$/.test(x)))throw Error()
   return googleFlow(challenge,state,known(platform))
  }
  sessionStorage.folioPlatform=known(platform)
  const result=await call('start',{challenge,state})
  sessionStorage.androidState=state
  sessionStorage.folioReturnLanguage=locale
  if(!result.signedIn){location.replace('/?nativeLang='+locale);return}
 }
 sessionStorage.removeItem('folioReturnLanguage')
 const platform=known(sessionStorage.folioPlatform)
 const state=sessionStorage.androidState
 if(platform==='mac'){document.title='Folio Campus · Mac';heading.textContent=tr('Sign in on Mac','Přihlášení na Macu','Вход в приложение для Mac','Вхід на Mac')}
 if(platform==='windows'){document.title='Folio Campus · Windows';heading.textContent=tr('Sign in on Windows','Přihlášení ve Windows','Вход в приложение для Windows','Вхід у Windows')}
 if(platform==='ios'){document.title='Folio Campus · iPhone';heading.textContent=tr('Sign in on iPhone','Přihlášení na iPhonu','Вход в приложение для iPhone','Вхід на iPhone')}
 if(!state)throw Error()
 el('note').textContent=tr('Confirm only if you opened Folio Campus on this device. The app will get access to your account. Do not share the link.','Přihlášení potvrďte pouze v případě, že jste na tomto zařízení otevřeli Folio Campus. Aplikace získá přístup k vašemu účtu. Odkaz nikomu neposílejte.','Подтверди вход только если сам открыл Folio Campus на этом устройстве. Приложение получит доступ к твоему аккаунту. Не пересылай ссылку.','Підтвердьте вхід, лише якщо ви відкрили Folio Campus на цьому пристрої. Застосунок отримає доступ до вашого облікового запису. Не пересилайте посилання.')
 el('approve').hidden=false
 el('approve').onclick=async()=>{
  el('approve').disabled=true
  try{
   const result=await call('approve',{state})
   finish(result,state,platform)
  }catch{failed()}
 }
}
start().catch(failed)
