self.addEventListener('fetch',()=>{})
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 const {chat,lessons}=event.notification.data||{}
 if(!lessons&&!/^[a-zA-Z0-9_+=-]{1,48}$/.test(chat))return
 // An open Folio window comes forward and opens the chat or the timetable itself, so a draft in it is never lost.
 event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  const open=list.find(c=>new URL(c.url).pathname==='/api/campus')
  if(!open)return self.clients.openWindow('/api/campus#'+(lessons?'lessons':'chat/'+chat))
  open.postMessage(lessons?{lessons}:{chat})
  return open.focus()
 }))
})
// A reminder before a class. The later one takes the place of the earlier one.
self.addEventListener('push',event=>{
 let m
 try{m=event.data.json()}catch{return}
 const left=Math.round((m.start-Date.now())/60000)
 event.waitUntil(self.registration.showNotification(m.title,{body:(left>0?m.soon.replace('{n}',left)+' · ':'')+m.body,tag:'folio-lesson',renotify:true,icon:'/192.png',data:{lessons:true}}))
})
