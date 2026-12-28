const el=id=>document.getElementById(id)
const words={
en:{title:'Sign in',heading:'Sign in to Folio Campus',mac:'Sign in on Mac',windows:'Sign in on Windows',ios:'Sign in on iPhone',checking:'Checking sign-in…',
 google:'Continue with Google',choose:'Choose a Google account for Folio Campus',approve:'Confirm sign-in',open:'Return to the app',cancel:'Cancel',soon:'Return to the app within 90 seconds.',
 failed:'Sign-in failed. Open Folio Campus on your device and try again.',
 confirm:'Confirm only if you opened Folio Campus on this device. The app will get access to your account. Do not share the link.'},
cs:{title:'Přihlášení',heading:'Přihlášení do Folio Campus',mac:'Přihlášení na Macu',windows:'Přihlášení ve Windows',ios:'Přihlášení na iPhonu',checking:'Ověřuji přihlášení…',
 google:'Pokračovat přes Google',choose:'Vyberte účet Google pro Folio Campus',approve:'Potvrdit přihlášení',open:'Zpět do aplikace',cancel:'Zrušit',soon:'Vraťte se do aplikace do 90 sekund.',
 failed:'Přihlášení se nezdařilo. Otevřete Folio Campus na svém zařízení a zkuste to znovu.',
 confirm:'Přihlášení potvrďte pouze v případě, že jste na tomto zařízení otevřeli Folio Campus. Aplikace získá přístup k vašemu účtu. Odkaz nikomu neposílejte.'},
ru:{title:'Вход',heading:'Вход в приложение Folio Campus',mac:'Вход в приложение для Mac',windows:'Вход в приложение для Windows',ios:'Вход в приложение для iPhone',checking:'Проверяем вход…',
 google:'Войти через Google',choose:'Выбери аккаунт Google для Folio Campus',approve:'Подтвердить вход',open:'Вернуться в приложение',cancel:'Отмена',soon:'Вернись в приложение в течение 90 секунд.',
 failed:'Вход не завершён. Открой Folio Campus на устройстве и начни заново.',
 confirm:'Подтверди вход только если сам открыл Folio Campus на этом устройстве. Приложение получит доступ к твоему аккаунту. Не пересылай ссылку.'},
uk:{title:'Вхід',heading:'Вхід у Folio Campus',mac:'Вхід на Mac',windows:'Вхід у Windows',ios:'Вхід на iPhone',checking:'Перевіряємо вхід…',
 google:'Увійти через Google',choose:'Виберіть обліковий запис Google для Folio Campus',approve:'Підтвердити вхід',open:'Повернутися до застосунку',cancel:'Скасувати',soon:'Поверніться до застосунку протягом 90 секунд.',
 failed:'Не вдалося увійти. Відкрийте Folio Campus і повторіть спробу.',
 confirm:'Підтвердьте вхід, лише якщо ви відкрили Folio Campus на цьому пристрої. Застосунок отримає доступ до вашого облікового запису. Не пересилайте посилання.'},
de:{title:'Anmelden',heading:'Bei Folio Campus anmelden',mac:'Auf dem Mac anmelden',windows:'Unter Windows anmelden',ios:'Auf dem iPhone anmelden',checking:'Anmeldung wird geprüft…',
 google:'Weiter mit Google',choose:'Wähle ein Google-Konto für Folio Campus',approve:'Anmeldung bestätigen',open:'Zurück zur App',cancel:'Abbrechen',soon:'Kehre innerhalb von 90 Sekunden zur App zurück.',
 failed:'Anmeldung fehlgeschlagen. Öffne Folio Campus auf deinem Gerät und versuche es erneut.',
 confirm:'Bestätige nur, wenn du Folio Campus selbst auf diesem Gerät geöffnet hast. Die App erhält Zugriff auf dein Konto. Gib den Link nicht weiter.'},
sk:{title:'Prihlásenie',heading:'Prihlásenie do Folio Campus',mac:'Prihlásenie na Macu',windows:'Prihlásenie vo Windows',ios:'Prihlásenie na iPhone',checking:'Overujem prihlásenie…',
 google:'Pokračovať cez Google',choose:'Vyber účet Google pre Folio Campus',approve:'Potvrdiť prihlásenie',open:'Späť do aplikácie',cancel:'Zrušiť',soon:'Vráť sa do aplikácie do 90 sekúnd.',
 failed:'Prihlásenie sa nepodarilo. Otvor Folio Campus na svojom zariadení a skús to znova.',
 confirm:'Potvrď prihlásenie, iba ak ho začínaš ty v aplikácii Folio Campus na tomto zariadení. Aplikácia získa prístup k tvojmu účtu. Odkaz nikomu neposielaj.'},
es:{title:'Iniciar sesión',heading:'Iniciar sesión en Folio Campus',mac:'Iniciar sesión en el Mac',windows:'Iniciar sesión en Windows',ios:'Iniciar sesión en el iPhone',checking:'Comprobando el inicio de sesión…',
 google:'Continuar con Google',choose:'Elige una cuenta de Google para Folio Campus',approve:'Confirmar inicio de sesión',open:'Volver a la aplicación',cancel:'Cancelar',soon:'Vuelve a la aplicación en menos de 90 segundos.',
 failed:'No se pudo iniciar sesión. Abre Folio Campus en tu dispositivo e inténtalo de nuevo.',
 confirm:'Confirma solo si has abierto Folio Campus en este dispositivo. La aplicación tendrá acceso a tu cuenta. No compartas el enlace.'},
fr:{title:'Connexion',heading:'Connexion à Folio Campus',mac:'Connexion sur Mac',windows:'Connexion sur Windows',ios:'Connexion sur iPhone',checking:'Vérification de la connexion…',
 google:'Continuer avec Google',choose:'Choisis un compte Google pour Folio Campus',approve:'Confirmer la connexion',open:'Revenir à l’application',cancel:'Annuler',soon:'Reviens dans l’application dans les 90 secondes.',
 failed:'Échec de la connexion. Ouvre Folio Campus sur ton appareil et réessaie.',
 confirm:'Confirme seulement si tu as ouvert Folio Campus sur cet appareil. L’application aura accès à ton compte. Ne partage pas le lien.'},
pl:{title:'Logowanie',heading:'Logowanie do Folio Campus',mac:'Logowanie na Macu',windows:'Logowanie w Windows',ios:'Logowanie na iPhonie',checking:'Sprawdzanie logowania…',
 google:'Kontynuuj przez Google',choose:'Wybierz konto Google dla Folio Campus',approve:'Potwierdź logowanie',open:'Wróć do aplikacji',cancel:'Anuluj',soon:'Wróć do aplikacji w ciągu 90 sekund.',
 failed:'Logowanie nie powiodło się. Otwórz Folio Campus na swoim urządzeniu i spróbuj ponownie.',
 confirm:'Potwierdź tylko wtedy, gdy logujesz się w aplikacji Folio Campus na tym urządzeniu. Aplikacja uzyska dostęp do twojego konta. Nie udostępniaj linku.'},
zh:{title:'登录',heading:'登录 Folio Campus',mac:'在 Mac 上登录',windows:'在 Windows 上登录',ios:'在 iPhone 上登录',checking:'正在检查登录…',
 google:'使用 Google 登录',choose:'选择用于 Folio Campus 的 Google 账号',approve:'确认登录',open:'返回应用',cancel:'取消',soon:'请在 90 秒内返回应用。',
 failed:'登录失败。请在你的设备上打开 Folio Campus 后重试。',
 confirm:'仅当你本人在此设备上打开了 Folio Campus 时才确认。应用将获得你账号的访问权限。请勿分享此链接。'}
}
const spoken=code=>Object.hasOwn(words,code)
const requested=new URLSearchParams(location.search).get('lang')
const fromApp=spoken(requested)?requested:null
const preferred=fromApp||(/^#(confirm$|(.*&)?(id_token|error)=)/.test(location.hash)&&sessionStorage.folioReturnLanguage)||globalThis.localStorage?.folioLang||globalThis.navigator?.language?.split('-')[0]
const locale=spoken(preferred)?preferred:'en',text=words[locale]
if(document.documentElement)document.documentElement.lang=locale
document.title='Folio Campus · '+text.title
const heading=document.querySelector?.('h1')
if(heading)heading.textContent=text.heading
el('note').textContent=text.checking
for(const id of ['google','approve','open','cancel'])el(id).textContent=text[id]
async function call(op,body={}){
 const r=await fetch('/api/campus?op='+(op==='google-app'?op:'android-'+op),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 if(!r.ok)throw Error()
 return r.json()
}
function failed(){
 el('note').textContent=text.failed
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
   el('note').textContent=text.soon
}
// Google opens in this same tab and returns here: pop-up windows fail on iPhones and with blockers.
function googleFlow(challenge,state,platform){
 el('note').textContent=text.choose+devices[platform]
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
 const device={mac:'Mac',windows:'Windows',ios:'iPhone'}[platform]
 if(device){document.title='Folio Campus · '+device;heading.textContent=text[platform]}
 if(!state)throw Error()
 el('note').textContent=text.confirm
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
