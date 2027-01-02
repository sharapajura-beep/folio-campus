self.addEventListener('fetch',()=>{})
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 const {chat,open:to}=event.notification.data||{},page=/^#(?:lessons|week|exams|changes|event\/[\w-]{1,40})$/.test(to)?to:''
 if(!page&&(!chat||!/^[a-zA-Z0-9_+=-]{1,48}$/.test(chat)))return
 // An open Folio window comes forward and opens the right page itself, so a draft in it is never lost.
 event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  const open=list.find(c=>new URL(c.url).pathname==='/api/campus')
  if(!open)return self.clients.openWindow('/api/campus'+(page||'#chat/'+chat))
  open.postMessage(page?{open:page}:{chat})
  return open.focus()
 }))
})
// A reminder. A later one of the same thing takes the place of the earlier one.
self.addEventListener('push',event=>{
 let m
 try{m=event.data.json()}catch{return}
 const left=Math.round((m.start-Date.now())/60000)
 event.waitUntil(self.registration.showNotification(m.title,{body:[left>0&&m.soon.replace('{n}',left),m.body].filter(Boolean).join(' · '),tag:'folio-'+(m.tag||'lesson'),renotify:true,icon:'/192.png',data:{open:m.open||'#lessons'}}))
})
