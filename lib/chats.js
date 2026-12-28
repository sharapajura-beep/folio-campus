import {send,cut,banned,digest,publicRef} from './app.js'
export {chatApi,eraseChats,eventChat,inboxHeader}
// Private and group chats. The store is Redis on the server and IndexedDB in the demo.
const CHAT={people:50,text:1000,tail:60,page:30,pages:16,days:180,open:150}
const chatKey=id=>'chat/'+id,pageKey=(id,n)=>'page/'+id+'/'+n
const chatId=v=>typeof v==='string'&&/^[a-f0-9-]{36}$|^d[\w+=-]{30}$/.test(v)
// Blocking works both ways here, for the admin too.
const severed=(db,u)=>new Set([...Object.keys(db.banned||{}),...db.blocks?.[u]||[],...Object.entries(db.blocks||{}).filter(([,list])=>list.includes(u)).map(([id])=>id)])
const unreadChats=inbox=>Object.entries(inbox).filter(([k,n])=>k!=='v'&&n>0).length
const inboxHeader=inbox=>(inbox.v||'0')+':'+unreadChats(inbox)
// The message contains a private reference only. Resolve it again for every download.
const fileKeys=list=>list.filter(m=>m.file).map(m=>m.file.key)
const currentMessage=m=>Date.now()-m.at<CHAT.days*86400000
async function findMessage(store,chat,n,page){
 const own=chat.messages.find(m=>m.n===n)
 if(own)return currentMessage(own)?{message:own}:null
 if(!Number.isSafeInteger(n)||n<1||n>chat.seq)return null
 const first=firstPage(chat)
 for(let i=page??chat.pages-1;i>=first&&i<chat.pages;i--){
  const list=(await store.get(pageKey(chat.id,i)))?.data.messages||[]
  const message=list.find(m=>m.n===n)
  if(message)return currentMessage(message)?{message,page:i}:null
  if(page!==undefined||n>list.at(-1)?.n)break
 }
 return null
}
function uploadInfo(upload){
 if(typeof upload?.data!=='string'||upload.data.length>1333336)return null
 let bytes
 try{bytes=atob(upload.data)}catch{return null}
 if(!bytes||bytes.length>1000000)return null
 const type=bytes.startsWith('%PDF-')?'pdf':bytes.startsWith('\xff\xd8\xff')?'jpg':bytes.startsWith('\x89PNG\r\n\x1a\n')?'png':''
 if(!type)return null
 const stem=cut(upload.name,90).replace(/\.[^.]+$/,'').replace(/[^\p{L}\p{N} ._()-]/gu,'_').replace(/^[._ ]+|[. ]+$/g,'')
 return {name:(stem||'Folio')+'.'+type,size:bytes.length,key:'file/'+crypto.randomUUID(),until:Date.now()+7*86400000}
}
async function editChat(store,id,change){
 for(let i=0;i<14;i++){
  // Several people writing at once would keep getting in each other's way without a short random pause.
  if(i)await new Promise(r=>setTimeout(r,Math.random()*Math.min(20*i,150)))
  const obj=await store.get(chatKey(id))
  if(!obj)return {error:404}
  const chat=obj.data,prior=fileKeys(chat.messages),out=await change(chat)
  if(out?.error||out?.skip)return out
  // Old messages move to their own pages, so sending stays quick in a long chat.
  let stale,moved=[]
  if(chat.messages.length>CHAT.tail){
   const page=await store.get(pageKey(id,chat.pages))
   if(!await store.put(pageKey(id,chat.pages),{messages:chat.messages.slice(0,CHAT.page)},page?.etag||'',CHAT.days))continue
   moved=chat.messages.slice(0,CHAT.page)
   if(moved.some(m=>m.n===chat.pinned?.n))chat.pinned.page=chat.pages
   chat.messages=chat.messages.slice(CHAT.page)
   chat.pages++
   if(chat.pages>CHAT.pages)stale=pageKey(id,chat.pages-CHAT.pages-1)
  }
  chat.messages=chat.messages.filter(currentMessage)
  if(await store.put(chatKey(id),chat,obj.etag,CHAT.days)){
   const keep=fileKeys([...chat.messages,...moved]),drop=prior.filter(k=>!keep.includes(k))
   if(stale){
    if(chat.hasFiles)drop.push(...fileKeys((await store.get(stale))?.data.messages||[]))
    drop.push(stale)
   }
   if(drop.length)await store.delete(drop)
   return {chat,...out}
  }
 }
 return {error:409}
}
const firstPage=chat=>Math.max(0,chat.pages-CHAT.pages)
const pageKeys=chat=>Array.from({length:chat.pages-firstPage(chat)},(_,i)=>pageKey(chat.id,firstPage(chat)+i))
const addMessage=(chat,u,rest)=>{chat.seq++;chat.at=Date.now();chat.messages.push({n:chat.seq,u,at:chat.at,...rest})}
const wake=(chat,except)=>[...chat.members,...chat.invited].filter(id=>id!==except).map(id=>[id,chat.id,'add',0])
async function destroyChat(store,chat){
 const keys=pageKeys(chat),files=fileKeys(chat.messages)
 if(chat.hasFiles&&keys.length)for(const obj of await store.many(keys))files.push(...fileKeys(obj?.data.messages||[]))
 await store.delete([chatKey(chat.id),...keys,...files])
 await store.mark([...chat.members,...chat.invited].map(id=>[id,chat.id,'del']))
}
// Changes or removes one message, wherever it is stored. "change" returns null to remove it.
async function editMessage(store,id,n,change){
 const apply=list=>{
  const i=list.findIndex(m=>m.n===n&&!m.e)
  if(i<0)return {error:404}
  const next=change(list[i])
  if(next?.error)return next
  next?list[i]=next:list.splice(i,1)
 }
 const result=await editChat(store,id,chat=>apply(chat.messages))
 if(result.error!==404)return result
 const obj=await store.get(chatKey(id))
 if(!obj)return result
 for(const key of pageKeys(obj.data).reverse())for(let i=0;i<5;i++){
  const page=await store.get(key)
  if(!page||!page.data.messages.some(m=>m.n===n))break
  const old=page.data.messages.find(m=>m.n===n)
  const out=apply(page.data.messages)
  if(out?.error)return out
  if(await store.put(key,page.data,page.etag,CHAT.days)){
   if(old?.file&&!page.data.messages.some(m=>m.n===n))await store.delete([old.file.key])
   return {chat:obj.data}
  }
 }
 return result
}
async function editReports(store,change){
 for(let i=0;i<8;i++){
  const obj=await store.get('reports'),list=obj?.data||[],next=change(list)
  if(!next)return list
  if(await store.put('reports',next.slice(-300),obj?.etag||'',CHAT.days))return next
 }
 throw Error('Reports are busy')
}
function removeMember(chat,u){
 chat.members=chat.members.filter(id=>id!==u)
 chat.invited=chat.invited.filter(id=>id!==u)
 if(chat.owner===u)chat.owner=chat.members[0]
}
// The chat of an event has the same ID as the event. Whoever signs up is in, so the guest list decides.
// It opens when somebody needs it first. After the event it stays as an ordinary group.
const takenPlace=chat=>!!chat.start&&chat.start<=Date.now()
async function openEventChat(store,item,u,n=0){
 const chat={id:item.id,kind:'group',event:true,...item.kind==='exam'?{exam:true}:{},start:item.start,name:item.title,owner:item.members.includes(item.uid)?item.uid:item.members[0],members:[...item.members],invited:[],seq:0,pages:0,at:Date.now(),messages:[]}
 if(!await store.put(chatKey(chat.id),chat,'',CHAT.days))return null
 await store.mark(chat.members.map(id=>[id,chat.id,'set',id===u?0:n]))
 return chat
}
async function joinEventChat(store,item,u){
 if(!await store.get(chatKey(item.id))){const chat=await openEventChat(store,item,u);if(chat)return {chat}}
 const r=await editChat(store,item.id,chat=>{
  if(chat.members.includes(u))return {skip:true,chat}
  chat.members.push(u)
  if(chat.members.length<=CHAT.people)addMessage(chat,u,{e:'come'})
 })
 if(!r.error&&!r.skip)await store.mark([[u,item.id,'set',0],...wake(r.chat,u)])
 return r
}
// The feed calls this after every change of an event.
async function eventChat(store,item,u,what,text,update){
 const id=item.id,exists=!!await store.get(chatKey(id))
 if(what==='come')return exists&&joinEventChat(store,item,u)
 if(what==='gone'){
  const r=await editChat(store,id,chat=>{
   if(!chat.members.includes(u))return {skip:true}
   removeMember(chat,u)
   if(chat.members.length<=CHAT.people)addMessage(chat,u,{e:'gone'})
  })
  // Hidden, not deleted: account deletion still has to find messages left there.
  if(!r.error&&!r.skip)await store.mark([[u,id,'set',-1],...wake(r.chat)])
  return
 }
 const alone=item.members.length<2
 if(what==='erase'||what==='cancel'&&alone){
  const obj=await store.get(chatKey(id))
  if(obj)await destroyChat(store,obj.data)
  return
 }
 if(!exists&&alone)return
 if(!exists)await openEventChat(store,item,u)
 const r=await editChat(store,id,chat=>{
  chat.name=item.title;chat.start=item.start
  // People should still learn about a cancelled event and be able to talk, so its chat turns into a group.
  if(what==='cancel'||what==='archive')delete chat.event
  addMessage(chat,u,{e:what,...text?{text}:{},...update?{update}:{}})
 })
 if(!r.error)await store.mark([[u,id,'set',0],...r.chat.members.filter(m=>m!==u).map(m=>[m,id,'add',1])])
}
async function eraseChats(store,u){
 const inbox=await store.inbox(u)
 for(const id of Object.keys(inbox).filter(chatId)){
  const obj=await store.get(chatKey(id))
  if(!obj)continue
  if(obj.data.kind==='direct'||obj.data.event&&!obj.data.exam&&obj.data.owner===u&&!takenPlace(obj.data)){await destroyChat(store,obj.data);continue}
  for(const key of pageKeys(obj.data))for(let i=0;;i++){
   const page=await store.get(key)
   if(!page?.data.messages.some(m=>m.u===u))break
   const files=fileKeys(page.data.messages.filter(m=>m.u===u))
   page.data.messages=page.data.messages.filter(m=>m.u!==u)
   if(await store.put(key,page.data,page.etag,CHAT.days)){if(files.length)await store.delete(files);break}
   if(i>5)throw Error('Chat is busy')
  }
  const r=await editChat(store,id,chat=>{removeMember(chat,u);chat.messages=chat.messages.filter(m=>m.u!==u)})
  if(r.error===409)throw Error('Chat is busy')
  if(r.chat)r.chat.members.length?await store.mark(wake(r.chat)):await destroyChat(store,r.chat)
 }
 await editReports(store,list=>list.some(r=>r.uid===u||r.by.includes(u))?list.filter(r=>r.uid!==u).map(r=>({...r,by:r.by.filter(id=>id!==u)})).filter(r=>r.by.length):null)
 await store.forget(u)
}
async function chatApi(req,store,b,u,tell){
 if(!store)return send({error:'off'},503)
 let a={op:'list'}
 if(req.method==='POST'){
  if(req.headers.get('x-folio')!=='1'||!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return send({},403)
  const raw=await req.text()
  if(raw.length>1350000)return send({},413)
  try{a=JSON.parse(raw)||{}}catch{return send({},400)}
  if(raw.length>12000&&(a.op!=='send'||!a.upload))return send({},413)
 }else if(req.method!=='GET')return send({},405)
 const file=await b.get('pilot-v1.json')
 // A backup may predate leaving an event or blocking another user.
 if(file?.stale)return send({error:'service'},503)
 const db=file?await file.json():{profiles:{},names:{}}
 if(!db.profiles?.[u])return send({},403)
 if(db.banned?.[u])return send({error:'banned'},403)
 const admin=process.env.FOLIO_ADMIN_ID===u,barred=severed(db,u),text=cut(a.text,CHAT.text),name=cut(a.name,60).replace(/\s+/g,' ')
 const fail=(status,error)=>send(error?{error}:{},status)
 const people=[],index=new Map()
 const person=id=>{
  if(!index.has(id)){
   const x=db.profiles[id]||{}
   index.set(id,people.length)
   people.push({name:db.names[id]||'',home:x.home,bio:x.bio||'',social:x.social||{},photo:x.photo||'',cover:x.cover||'',theme:x.theme||'',nick:x.nick||'',mine:u===id})
  }
  return index.get(id)
 }
 async function answer(body){
  await Promise.all([...index].map(async([id,i])=>{people[i].ref=await publicRef(id)}))
  const res=send({...body,people})
  res.headers.set('x-folio-chats',inboxHeader(await store.inbox(u)))
  return res
 }
 async function targets(refs){
  const wanted=new Set(refs),found=[]
  for(const id of Object.keys(db.profiles))if(id!==u&&!barred.has(id)&&wanted.has(await publicRef(id)))found.push(id)
  return found
 }
 const other=chat=>chat.members.find(id=>id!==u)
 // Friends need no request to write to each other.
 const friendly=id=>!!db.friends?.[u]?.includes(id)
 // A chat with a blocked person disappears for both, until they are unblocked.
 const activity=id=>(db.activities||[]).find(x=>x.id===id),signedUp=x=>!!x&&x.members.includes(u)&&!(x.kind==='exam'?db.banned?.[x.uid]:barred.has(x.uid))
 const tied=chat=>!!chat.event&&(!!activity(chat.id)||!takenPlace(chat))
 const visible=chat=>tied(chat)?signedUp(activity(chat.id)):chat.kind==='direct'?chat.members.includes(u)&&!barred.has(other(chat)):chat.members.includes(u)||chat.invited.includes(u)&&!barred.has(chat.owner)
 const stateOf=chat=>chat.kind==='group'?chat.members.includes(u)||tied(chat)?'open':'invite':chat.state==='open'||friendly(other(chat))?'open':chat.asker===u?'asked':'request'
 const messages=list=>list.filter(m=>currentMessage(m)&&!barred.has(m.u)).map(m=>({n:m.n,file:m.file?{size:m.file.size,name:m.file.name,until:m.file.until}:undefined,who:person(m.u),at:m.at,text:m.text||'',event:m.e||'',update:m.update,mine:m.u===u,flagged:!!m.f?.includes(u)}))
 const summary=chat=>{
  const state=stateOf(chat),last=state==='invite'?null:chat.messages.findLast(m=>currentMessage(m)&&!barred.has(m.u))
  return {id:chat.id,kind:chat.kind,event:tied(chat),name:chat.name||'',state,count:chat.members.length,who:person(chat.kind==='direct'?other(chat):chat.owner),mine:chat.owner===u,at:chat.at,last:last?{who:person(last.u),text:(last.text||'').slice(0,120),event:last.e||'',update:last.update,mine:last.u===u}:null}
 }
 const detail=async chat=>{
  const state=stateOf(chat),group=chat.kind==='group'&&state==='open'&&!tied(chat)
  const pin=state==='open'&&chat.pinned?await findMessage(store,chat,chat.pinned.n,chat.pinned.page):null
  return {...summary(chat),pinned:pin?messages([pin.message])[0]:undefined,messages:state==='invite'?[]:messages(chat.messages),older:state!=='invite'&&chat.pages>firstPage(chat)?chat.pages-1:-1,members:group?chat.members.map(person):[],invited:group?chat.invited.map(person):[]}
 }
 async function show(chat){
  if(await seen(chat.id))await store.mark([[u,chat.id,'set',0]])
  return answer({chat:await detail(chat)})
 }
 const seen=async id=>(await store.inbox(u))[id]>0
 const tooFast=async(what,limit,seconds)=>await store.hit(what+':'+u,seconds)>limit
 // Whoever left a group hears nothing more. A direct chat that was declined comes back once both write to each other.
 const heard=(chat,n=1)=>chat.members.filter(id=>id!==u&&!barred.has(id)).map(id=>[id,chat.id,chat.kind==='direct'?'ring':'add',n])
 // Adds a message to a direct chat or a group and says who should be told.
 const attachment=a.op==='send'&&a.upload?uploadInfo(a.upload):null
 function say(chat){
  if(!visible(chat)||!chat.members.includes(u))return {error:404}
  if(chat.kind==='direct'&&!db.profiles[other(chat)])return {error:404}
  if(chat.kind==='direct'&&chat.state!=='open'){
   // The asker is never told that the request was declined.
   if(chat.asker===u&&!friendly(other(chat)))return {error:409,why:'wait'}
   chat.state='open'
  }
  if(attachment){
   if(stateOf(chat)!=='open')return {error:403}
   chat.hasFiles=true
  }
  addMessage(chat,u,{text:text||attachment.name,...attachment?{file:attachment}:{}})
 }
 async function sent(r){
  if(r.error)return fail(r.error,r.why)
  await store.mark([[u,r.chat.id,'set',0],...heard(r.chat)])
  return answer({chat:await detail(r.chat)})
 }
 if(['write','send'].includes(a.op)){
  if(a.upload&&!attachment)return fail(400,'upload')
  if(!text&&!attachment)return fail(400,'empty')
  if(banned(text,attachment?.name||''))return fail(422,'words')
  if(await tooFast('minute',20,60)||await tooFast('day',600,86400))return fail(429,'fast')
 }
 if(a.id!==undefined&&!chatId(a.id))return fail(404)
 const load=async()=>{const obj=await store.get(chatKey(a.id));return obj&&visible(obj.data)?obj.data:null}

 if(a.op==='list'){
  const inbox=await store.inbox(u),ids=Object.keys(inbox).filter(k=>chatId(k)&&inbox[k]>=0)
  const rows=await store.many(ids.map(chatKey)),shown=[],clean=[]
  rows.forEach((obj,i)=>{
   const unread=+inbox[ids[i]]
   if(!obj)clean.push([u,ids[i],'del'])
   else if(!visible(obj.data)){if(unread)clean.push([u,ids[i],'set',0])}
   else shown.push({...summary(obj.data),unread})
  })
  if(clean.length)await store.mark(clean)
  return answer({chats:shown.sort((x,y)=>y.at-x.at)})
 }
 if(a.op==='open'){
  let chat=await load()
  const item=activity(a.id)
  if(item?.groupId)return fail(404)
  if(signedUp(item)&&!chat?.members.includes(u)){
   const r=await joinEventChat(store,item,u)
   if(r.error)return fail(r.error)
   chat=r.chat
  }
  return chat?show(chat):fail(404)
 }
 if(a.op==='older'){
  const chat=await load(),n=Number(a.page)
  if(!chat||!chat.members.includes(u)||!Number.isInteger(n)||n<firstPage(chat)||n>=chat.pages)return fail(404)
  const page=await store.get(pageKey(chat.id,n))
  return answer({messages:messages(page?.data.messages||[]),older:n>firstPage(chat)?n-1:-1})
 }
 if(a.op==='find'){
  const plainName=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),q=plainName(cut(a.q,36)),nick=q.replace(/^@/,'')
  if(nick.length<3)return answer({found:[]})
  if(await tooFast('find',40,60))return fail(429,'fast')
  const ids=Object.keys(db.profiles).filter(id=>id!==u&&!barred.has(id)&&(plainName(db.names[id]||'').includes(q)||db.profiles[id].nick?.startsWith(nick))).slice(0,15)
  return answer({found:ids.map(person)})
 }
 if(a.op==='with'||a.op==='write'){
  const [target]=await targets([a.ref])
  if(!target)return fail(404)
  const id='d'+(await digest('direct:'+[u,target].sort().join(':'))).slice(0,30),old=await store.get(chatKey(id))
  if(a.op==='with')return old&&!(old.data.state==='declined'&&old.data.asker!==u)?show(old.data):answer({chat:null,who:person(target)})
  if(old)return sent(await editChat(store,id,say))
  if(await tooFast('ask',15,86400))return fail(429,'asks')
  if(Object.values(await store.inbox(target)).filter(n=>n>=0).length>CHAT.open)return fail(429,'full')
  const chat={id,kind:'direct',members:[u,target],invited:[],asker:u,state:friendly(target)?'open':'asked',seq:0,pages:0,messages:[]}
  addMessage(chat,u,{text})
  if(!await store.put(chatKey(id),chat,'',CHAT.days))return sent(await editChat(store,id,say))
  await store.mark([[u,id,'set',0],[target,id,'set',1]])
  return answer({chat:await detail(chat)})
 }
 if(a.op==='pin'){
  const r=await editChat(store,a.id,async chat=>{
   if(!visible(chat)||!chat.members.includes(u))return {error:404}
   if(chat.kind!=='group'||chat.owner!==u)return {error:403}
   if(a.n===null)delete chat.pinned
   else{
    const found=await findMessage(store,chat,a.n)
    if(!found||found.message.e||barred.has(found.message.u))return {error:404}
    chat.pinned={n:a.n,page:found.page}
   }
  })
  if(r.error)return fail(r.error)
  await store.mark(wake(r.chat,u))
  return show(r.chat)
 }
 if(a.op==='file'){
  const chat=await load()
  if(!chat||stateOf(chat)!=='open'||!chat.members.includes(u))return fail(404)
  const m=(await findMessage(store,chat,a.n))?.message
  if(!m?.file||barred.has(m.u)||m.file.until<=Date.now())return fail(404)
  if(await tooFast('download',60,86400))return fail(429,'files')
  const blob=await store.get(m.file.key)
  return blob?send({name:m.file.name,data:blob.data.data}):fail(404)
 }
 if(a.op==='send'){
  if(!attachment)return sent(await editChat(store,a.id,say))
  const chat=await load()
  if(!chat||!chat.members.includes(u)||stateOf(chat)!=='open')return fail(404)
  // Encrypted files take 1.8 times their size and stay for 7 days, so 12 MB a day keep the free 250 MB safe.
  if(await tooFast('files',6,86400)||await store.hit('files:campus',86400,Math.ceil(attachment.size/1000),12000)>12000)return fail(429,'files')
  if(!await store.put(attachment.key,{data:a.upload.data},'',7))return fail(409)
  const r=await editChat(store,a.id,say)
  if(r.error)await store.delete([attachment.key])
  return sent(r)
 }
 if(a.op==='accept'||a.op==='decline'){
  const yes=a.op==='accept'
  const r=await editChat(store,a.id,chat=>{
   if(!visible(chat))return {error:404}
   if(chat.kind==='direct'){
    if(chat.asker===u)return {error:403}
    if(chat.state==='open')return {skip:true,chat}
    chat.state=yes?'open':'declined'
   }else{
    if(!chat.invited.includes(u))return {skip:true,chat}
    if(yes&&chat.members.length>=CHAT.people)return {error:409,why:'full'}
    chat.invited=chat.invited.filter(id=>id!==u)
    if(yes){chat.members.push(u);addMessage(chat,u,{e:'join'})}
   }
  })
  if(r.error)return fail(r.error,r.why)
  if(!yes&&!r.skip)await store.mark([r.chat.kind==='direct'?[u,a.id,'set',-1]:[u,a.id,'del']])
  if(yes&&!r.skip)await store.mark([[u,a.id,'set',0],...wake(r.chat,u)])
  return yes?answer({chat:await detail(r.chat)}):answer({})
 }
 if(a.op==='group'||a.op==='invite'){
  if(!Array.isArray(a.refs)||a.refs.length>=CHAT.people)return fail(400)
  const ids=await targets(a.refs.map(String))
  if(!ids.length)return fail(400,'people')
  if(await tooFast(a.op,a.op==='group'?5:20,86400))return fail(429,'fast')
  if(a.op==='group'){
   if(!name)return fail(400,'empty')
   if(banned(name))return fail(422,'words')
   const chat={id:crypto.randomUUID(),kind:'group',name,owner:u,members:[u],invited:ids,seq:0,pages:0,messages:[]}
   addMessage(chat,u,{e:'made'})
   if(!await store.put(chatKey(chat.id),chat,'',CHAT.days))return fail(409)
   await store.mark([[u,chat.id,'set',0],...ids.map(id=>[id,chat.id,'set',1])])
   return answer({chat:await detail(chat)})
  }
  let fresh
  const r=await editChat(store,a.id,chat=>{
   if(chat.kind!=='group'||chat.owner!==u||tied(chat))return {error:403}
   fresh=ids.filter(id=>!chat.members.includes(id)&&!chat.invited.includes(id))
   if(chat.members.length+chat.invited.length+fresh.length>CHAT.people)return {error:409,why:'full'}
   chat.invited.push(...fresh)
  })
  if(r.error)return fail(r.error,r.why)
  await store.mark([...wake(r.chat,u).filter(([id])=>!fresh.includes(id)),...fresh.map(id=>[id,a.id,'set',1])])
  return answer({chat:await detail(r.chat)})
 }
 if(a.op==='rename'){
  if(!name)return fail(400,'empty')
  if(banned(name))return fail(422,'words')
  const r=await editChat(store,a.id,chat=>{
   if(chat.kind!=='group'||chat.owner!==u||tied(chat))return {error:403}
   if(chat.name===name)return {skip:true,chat}
   chat.name=name;addMessage(chat,u,{e:'name',text:name})
  })
  if(r.error)return fail(r.error)
  await store.mark(wake(r.chat,u))
  return answer({chat:await detail(r.chat)})
 }
 if(a.op==='kick'||a.op==='leave'){
  let gone=u,member=true
  if(a.op==='kick'){
   const chat=await load()
   gone=null
   for(const id of chat?[...chat.members,...chat.invited]:[])if(id!==u&&await publicRef(id)===a.ref)gone=id
   if(!gone)return fail(404)
  }
  const r=await editChat(store,a.id,chat=>{
   if(chat.kind!=='group'||tied(chat)||a.op==='kick'&&chat.owner!==u)return {error:403}
   if(!chat.members.includes(gone)&&!chat.invited.includes(gone))return {error:404}
   member=chat.members.includes(gone)
   removeMember(chat,gone)
   if(member)addMessage(chat,gone,{e:'left'})
  })
  if(r.error)return fail(r.error)
  // Hidden, not deleted: account deletion still has to find messages left in the group.
  await store.mark([member?[gone,a.id,'set',-1]:[gone,a.id,'del'],...wake(r.chat,u)])
  if(!r.chat.members.length)await destroyChat(store,r.chat)
  return a.op==='kick'?answer({chat:await detail(r.chat)}):answer({})
 }
 if(a.op==='drop'){
  const chat=await load()
  if(!chat)return fail(404)
  if(chat.kind!=='group'||chat.owner!==u||tied(chat))return fail(403)
  await destroyChat(store,chat)
  return answer({})
 }
 if(a.op==='unsend'){
  if(!await load())return fail(404)
  const r=await editMessage(store,a.id,a.n,m=>m.u===u?null:{error:403})
  if(r.error)return fail(r.error)
  await store.mark(wake(r.chat,u))
  return answer({})
 }
 if(a.op==='report'){
  const chat=await load()
  if(!chat||!chat.members.includes(u))return fail(404)
  let copy
  const r=await editMessage(store,a.id,a.n,m=>{
   if(m.u===u||barred.has(m.u))return {error:403}
   copy=m
   return {...m,f:[...new Set([...m.f||[],u])]}
  })
  if(r.error)return fail(r.error)
  // The admin gets a copy of this one message and cannot open the chat.
  await editReports(store,list=>{
   const old=list.find(x=>x.id===a.id&&x.n===a.n)
   if(old?.by.includes(u))return null
   return old?list.map(x=>x===old?{...x,by:[...x.by,u]}:x):[...list,{id:a.id,n:a.n,uid:copy.u,text:copy.text,at:copy.at,by:[u]}]
  })
  await tell?.()
  return answer({})
 }
 if(a.op==='reports'||a.op==='judge'){
  if(!admin)return fail(403)
  if(a.op==='judge'){
   if(a.remove){
    const r=await editMessage(store,a.id,a.n,()=>null)
    if(r.error&&r.error!==404)return fail(r.error)
    if(r.chat)await store.mark(wake(r.chat))
   }
   await editReports(store,list=>list.filter(x=>x.id!==a.id||x.n!==a.n))
  }
  const list=(await store.get('reports'))?.data||[]
  return answer({reports:list.map(r=>({id:r.id,n:r.n,text:r.text,at:r.at,count:r.by.length,who:person(r.uid)}))})
 }
 return fail(400)
}
