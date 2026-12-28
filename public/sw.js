self.addEventListener('fetch',()=>{})
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 const id=event.notification.data?.chat
 if(!/^[a-zA-Z0-9_+=-]{1,48}$/.test(id))return
 // An open Folio window comes forward and opens the chat itself, so a draft in it is never lost.
 event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  const open=list.find(c=>new URL(c.url).pathname==='/api/campus')
  if(!open)return self.clients.openWindow('/api/campus#chat/'+id)
  open.postMessage({chat:id})
  return open.focus()
 }))
})
