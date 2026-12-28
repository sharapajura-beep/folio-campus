function folioDialog(title,choices){
 const tr=x=>typeof x==='string'?x:x[document.documentElement.lang]||x.en
 const css=(el,style)=>{el.style.cssText=style;return el}
 document.getElementById('folioDialog')?.remove()
 const box=css(document.createElement('dialog'),'margin:auto;border:0;border-radius:20px;padding:22px;width:min(360px,90vw);background:var(--card);color:var(--ink);font:inherit')
 box.id='folioDialog'
 const head=css(document.createElement('h2'),'margin:0 0 14px;font-size:19px;line-height:1.35')
 head.textContent=tr(title)
 box.append(head)
 const row=(text,run,on)=>{
  const b=css(document.createElement('button'),'display:block;width:100%;text-align:left;padding:10px 12px;margin:2px 0;border:0;border-radius:11px;cursor:pointer;font:inherit;color:inherit;background:'+(on?'var(--tint)':'transparent')+';font-weight:'+(on?700:400))
  b.type='button';b.textContent=(on?'✓  ':'')+text
  if(on)b.setAttribute('aria-pressed','true')
  b.onclick=run
  box.append(b)
 }
 for(const [text,link,on] of choices)row(tr(text),()=>{box.close();location.assign(link)},on)
 row(choices.length?tr({en:'Close',cs:'Zavřít',ru:'Закрыть',uk:'Закрити',sk:'Zavrieť',de:'Schließen',es:'Cerrar',fr:'Fermer',pl:'Zamknij',zh:'关闭'}):'OK',()=>box.close())
 if(!choices.length)box.lastChild.style.cssText+=';text-align:center;background:var(--tint);font-weight:700'
 box.onclose=()=>box.remove()
 document.body.append(box)
 box.showModal()
}
