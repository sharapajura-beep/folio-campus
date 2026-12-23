const el=id=>document.getElementById(id)
const requested=new URLSearchParams(location.search).get('lang')
const fromApp=['en','cs','ru','uk'].includes(requested)?requested:null
const preferred=fromApp||(location.hash==='#confirm'&&sessionStorage.folioReturnLanguage)||globalThis.localStorage?.folioLang||globalThis.navigator?.language?.split('-')[0]
const locale=['cs','ru','uk'].includes(preferred)?preferred:'en'
const tr=(en,cs,ru,uk)=>({en,cs,ru,uk})[locale]
if(document.documentElement)document.documentElement.lang=locale
document.title='Folio Campus · '+tr('Sign in','Přihlášení','Вход','Вхід')
const heading=document.querySelector?.('h1')
if(heading)heading.textContent=tr('Sign in to Folio Campus','Přihlášení do Folio Campus','Вход в приложение Folio Campus','Вхід у Folio Campus')
const checking=tr('Checking sign-in…','Ověřuji přihlášení…','Проверяем вход…','Перевіряємо вхід…')
el('note').textContent=checking
el('retry').textContent=tr('Try Google again','Zkusit znovu přes Google','Повторить вход через Google','Повторити вхід через Google')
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
function finish(result,state,mac){
 if(result.state!==state||!result.code)throw Error()
 sessionStorage.removeItem('androidState')
   const link=el('open')
   const params=new URLSearchParams({code:result.code,state}).toString()
   link.href=mac?'app.vercel.foliocampus.mac://login/complete?'+params:
    'intent://login/complete?'+params+'#Intent;scheme=app.vercel.foliocampus;package=app.vercel.foliocampus;end'
   el('approve').hidden=true;link.hidden=false
   el('note').textContent=tr('Return to the app within 90 seconds.','Vraťte se do aplikace do 90 sekund.','Вернись в приложение в течение 90 секунд.','Поверніться до застосунку протягом 90 секунд.')
}
let loading
function googleFlow(challenge,state,mac){
 const box=el('google'),retry=el('retry')
 el('note').textContent=tr('Choose a Google account for Folio Campus','Vyberte účet Google pro Folio Campus','Выбери аккаунт Google для Folio Campus','Виберіть обліковий запис Google для Folio Campus')+(mac?' (Mac)':' (Android)')
 function error(){
  box.replaceChildren()
  el('note').textContent=tr('Check your connection and allow the Google sign-in window to open.','Zkontrolujte připojení a povolte otevření přihlašovacího okna Google.','Не удалось завершить вход. Проверь подключение и разреши открытие окна Google.','Перевірте з’єднання та дозвольте відкриття вікна Google.')
  retry.hidden=false
 }
 retry.onclick=()=>{location.hash=challenge+'.'+state+'.'+(mac?'mac':'android')+'.google';location.reload()}
 const script=document.createElement('script')
 script.src='https://accounts.google.com/gsi/client'
 script.onerror=error
 script.onload=async()=>{
  try{
   const {googleId,nonce}=await call('start',{challenge,state,provider:'google'})
   if(!googleId||!nonce)throw Error()
   const gis=window.google.accounts.id
   gis.initialize({client_id:googleId,nonce,auto_select:false,callback:async ({credential})=>{
    if(loading)return
    loading=true
    el('note').textContent=checking
    try{
     const result=await call('google-app',{credential,state})
     box.replaceChildren()
     finish(result,state,mac)
    }catch{loading=false;error()}
   }})
   gis.renderButton(box,{type:'standard',size:'large',theme:'outline',shape:'pill',text:'continue_with',locale,width:Math.min(350,box.clientWidth)})
  }catch{error()}
 }
 document.head.append(script)
}
async function start(){
 const hash=location.hash.slice(1)
 history.replaceState(null,'','/android.html'+(fromApp?'?lang='+fromApp:''))
 if(hash!=='confirm'){
  const [challenge,state,platform,provider]=hash.split('.')
  if(provider==='google'){
   if(![challenge,state].every(x=>/^[A-Za-z0-9_-]{43}$/.test(x)))throw Error()
   return googleFlow(challenge,state,platform==='mac')
  }
  sessionStorage.folioPlatform=platform==='mac'?'mac':'android'
  const result=await call('start',{challenge,state})
  sessionStorage.androidState=state
  sessionStorage.folioReturnLanguage=locale
  if(!result.signedIn){location.replace('/?nativeLang='+locale);return}
 }
 sessionStorage.removeItem('folioReturnLanguage')
 const mac=sessionStorage.folioPlatform==='mac'
 const state=sessionStorage.androidState
 if(mac){document.title='Folio Campus · Mac';heading.textContent=tr('Sign in on Mac','Přihlášení na Macu','Вход в приложение для Mac','Вхід на Mac')}
 if(!state)throw Error()
 el('note').textContent=tr('Confirm only if you opened Folio Campus on this device. The app will get access to your account. Do not share the link.','Přihlášení potvrďte pouze v případě, že jste na tomto zařízení otevřeli Folio Campus. Aplikace získá přístup k vašemu účtu. Odkaz nikomu neposílejte.','Подтверди вход только если сам открыл Folio Campus на этом устройстве. Приложение получит доступ к твоему аккаунту. Не пересылай ссылку.','Підтвердьте вхід, лише якщо ви відкрили Folio Campus на цьому пристрої. Застосунок отримає доступ до вашого облікового запису. Не пересилайте посилання.')
 el('approve').hidden=false
 el('approve').onclick=async()=>{
  el('approve').disabled=true
  try{
   const result=await call('approve',{state})
   finish(result,state,mac)
  }catch{failed()}
 }
}
start().catch(failed)
