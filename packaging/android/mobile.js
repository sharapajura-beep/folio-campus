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
 root.dataset.theme=dark?'dark':'light'
 // The app owns the theme: keep the website's own setting in step and hide its switch.
 try{localStorage.folioTheme=root.dataset.theme}catch{}
 const light={'#be1035':'#ff94a7','#6638c8':'#c6acff','#135cbe':'#95c3ff','#00755e':'#72dfbe','#a34406':'#ffb77a'}[accent]
 // An empty accent keeps the website palette.
 skin.textContent=(accent?`
 :root:root{--accent:${dark?light:accent};--primary:${accent};--primary-hover:${accent};--solid:${accent};--tint:color-mix(in srgb,${accent} ${dark?24:8}%,var(--card))}
 button.primary,.primary{background:${accent}!important;color:white!important}
 .feedView .launchCreate{background:${accent}!important;color:white!important}`:'')+`
 header{padding-top:env(safe-area-inset-top)}
 .prefGrid{isolation:isolate}.accountCard{contain:paint}
 [data-a="install"],.themeRow{display:none!important}
 #androidLook{color:var(--ink)}#androidLook:hover{text-decoration:none}`
 const add=()=>{
  const group=document.querySelector('.prefOptions .prefCard')
  if(!group||document.getElementById('androidLook'))return
  const link=document.createElement('a')
  link.id='androidLook';link.className='prefRow';link.href='/appearance'
  const svg=d=>'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
  link.innerHTML='<span class=prefIcon>'+svg('M12 3A9 9 0 1 0 12 21ZM12 3A9 9 0 0 1 12 21')+'</span><span class=prefText>'+
   ({cs:'Vzhled',en:'Appearance',ru:'Оформление',uk:'Оформлення',sk:'Vzhľad',de:'Darstellung',es:'Aspecto',fr:'Apparence',pl:'Wygląd',zh:'外观'}[root.lang]||'Appearance')+'</span>'+svg('M9 5L16 12L9 19')
  group.prepend(link)
 }
 if(!window.folioMobile){
  window.folioMobile=new MutationObserver(add)
  window.folioMobile.observe(document.body,{childList:true,subtree:true})
 }
 add()
}
