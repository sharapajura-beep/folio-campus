function mobile(dark,accent,preferred){
 const root=document.documentElement
 if(!window.folioLocaleObserver){
  let lastCode
  const report=()=>{
   const code=document.getElementById('lang')?.value||root.lang
   if(!/^(cs|en|ru|uk|de|fr|pl|es|sk|zh)$/.test(code))return
   if(lastCode===code)return
   lastCode=code
   if(window.webkit?.messageHandlers?.folioLocale)window.webkit.messageHandlers.folioLocale.postMessage(code)
   else document.title='Folio Campus · '+code
  }
  const select=document.getElementById('lang')
  if(preferred&&select&&select.value!==preferred&&[...select.options].some(o=>o.value===preferred)){
   select.value=preferred
   select.dispatchEvent(new Event('change',{bubbles:true}))
  }
  window.folioLocaleObserver=new MutationObserver(report)
  window.folioLocaleObserver.observe(root,{attributes:true,attributeFilter:['lang']})
  report()
 }
 const skin=document.getElementById('androidTheme')||document.createElement('style')
 skin.id='androidTheme'
 if(!skin.isConnected)document.head.append(skin)
 const colors=dark?{'#bd1030':'#ff94a7','#221f21':'#f6f5f8','#6a666b':'#bcbac5','#e4e1e2':'#41414b','#fff':'#232329','#ffffff':'#232329','#f7f6f6':'#16161a','#fff2f3':'#39262f'}:{}
 const luminosity=hex=>{
  if(hex.length===4)hex='#'+hex.slice(1).split('').map(x=>x+x).join('')
  return [1,3,5].reduce((n,i)=>n+parseInt(hex.slice(i,i+2),16),0)/3
 }
 const light={'#be1035':'#ff94a7','#6638c8':'#c6acff','#135cbe':'#95c3ff','#00755e':'#72dfbe','#a34406':'#ffb77a'}[accent]
 const rules=[]
 for(const sheet of document.styleSheets){
  if(sheet===skin.sheet)continue
  try{
   for(const rule of sheet.cssRules){
    if(!dark||rule.selectorText?.includes(".accountCover"))continue
    rules.push(rule.cssText.replace(/\bwhite\b(?!-)/g,"#ffffff").replace(/rgb\((\d+), (\d+), (\d+)\)|#[\da-f]{6}\b|#[\da-f]{3}\b/gi,(s,r,g,b)=>{
     const hex=r?'#'+[r,g,b].map(n=>(+n).toString(16).padStart(2,'0')).join(''):s.toLowerCase()
     const value=luminosity(hex)
     return colors[hex]||(value>237?'#25252c':value>203?'#403b46':value<55?'#f0eef5':value<106?'#c5bfcd':s)
    }))
   }
  }catch{}
 }
 skin.textContent=rules.join('\n')+`
 :root{color-scheme:${dark?'dark':'light'};--red:${dark?light:accent};--rose:color-mix(in srgb,${accent} ${dark?24:8}%,var(--paper,#fff))}
 button.primary,.primary{background:${accent}!important;color:white!important}
 .prefGrid{isolation:isolate}.accountCard{contain:paint}
 .feedView .launchCreate{background:${accent}!important;color:white!important}
 [data-a="install"]{display:none!important}
 #androidLook{display:flex;width:100%;color:var(--ink);background:var(--paper);font-weight:650;justify-content:space-between}
 ${dark?`body{background:#16161a!important;color:#f6f5f8}header,nav,dialog{background:#232329!important;color:#f6f5f8!important}
 .storyview,.accountCover,.hero,.hero h1,.hero p,.hero .caps,.storyView,.storyView button{color:white!important}
 .chips .active,.boardTabs [aria-pressed=true]{color:#17171a!important;background:${light}!important}
 input,textarea,select{color:#f5f4fb}button{color:inherit}`:''}`
 const add=()=>{
  const group=document.querySelector('.prefOptions .prefCard')
  if(!group||document.getElementById('androidLook'))return
  const link=document.createElement('a')
  link.id='androidLook';link.className='prefRow';link.href='/appearance'
  link.textContent=({ru:'Оформление',cs:'Vzhled',uk:'Оформлення'}[root.lang]||'Appearance')+'  ›'
  group.prepend(link)
 }
 if(!window.folioMobile){
  window.folioMobile=new MutationObserver(add)
  window.folioMobile.observe(document.body,{childList:true,subtree:true})
 }
 add()
}
