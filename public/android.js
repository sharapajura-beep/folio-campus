const el=id=>document.getElementById(id)
async function call(op,body={}){
 const r=await fetch('/api/campus?op='+(op==='google-app'?op:'android-'+op),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 if(!r.ok)throw Error()
 return r.json()
}
function failed(){
 el('note').textContent='Вход не завершён. Открой Folio Campus на устройстве и начни заново.'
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
   el('note').textContent='Вернись в приложение в течение 90 секунд.'
}
let loading
function googleFlow(challenge,state,mac){
 const box=el('google'),retry=el('retry')
 el('note').textContent='Выбери аккаунт Google для входа в Folio Campus на '+(mac?'Mac.':'Android.')
 function error(){
  box.replaceChildren()
  el('note').textContent='Не удалось завершить вход. Проверь подключение и разреши открытие окна Google.'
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
    el('note').textContent='Проверяем вход…'
    try{
     const result=await call('google-app',{credential,state})
     box.replaceChildren()
     finish(result,state,mac)
    }catch{loading=false;error()}
   }})
   gis.renderButton(box,{type:'standard',size:'large',theme:'outline',shape:'pill',text:'continue_with',locale:'ru',width:Math.min(350,box.clientWidth)})
  }catch{error()}
 }
 document.head.append(script)
}
async function start(){
 const hash=location.hash.slice(1)
 history.replaceState(null,'','/android.html')
 if(hash!=='confirm'){
  const [challenge,state,platform,provider]=hash.split('.')
  if(provider==='google'){
   if(![challenge,state].every(x=>/^[A-Za-z0-9_-]{43}$/.test(x)))throw Error()
   return googleFlow(challenge,state,platform==='mac')
  }
  sessionStorage.folioPlatform=platform==='mac'?'mac':'android'
  const result=await call('start',{challenge,state})
  sessionStorage.androidState=state
  if(!result.signedIn){location.replace('/');return}
 }
 const mac=sessionStorage.folioPlatform==='mac'
 const state=sessionStorage.androidState
 if(mac){document.title='Folio Campus · Mac';document.querySelector('h1').textContent='Вход в приложение для Mac'}
 if(!state)throw Error()
 el('note').textContent='Подтверди вход только если сам открыл Folio Campus на этом устройстве. Приложение получит доступ к твоему аккаунту. Не пересылай ссылку.'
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
