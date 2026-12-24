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
 const light={'#be1035':'#ff94a7','#6638c8':'#c6acff','#135cbe':'#95c3ff','#00755e':'#72dfbe','#a34406':'#ffb77a'}[accent]
 skin.textContent=`
 :root:root{--accent:${dark?light:accent};--primary:${accent};--primary-hover:${accent};--solid:${accent};--tint:color-mix(in srgb,${accent} ${dark?24:8}%,var(--card))}
 button.primary,.primary{background:${accent}!important;color:white!important}
 .prefGrid{isolation:isolate}.accountCard{contain:paint}
 .feedView .launchCreate{background:${accent}!important;color:white!important}
 [data-a="install"]{display:none!important}
 #androidLook{display:flex;width:100%;color:var(--ink);background:var(--card);font-weight:650;justify-content:space-between}`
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
