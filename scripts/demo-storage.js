// Chats of the demo stay in this browser. "Folio" is a sample person who writes first and answers.
const demoWords={
 ru:['Привет! Это пример чата. Прими запрос и напиши что-нибудь.','Сообщение дошло. В настоящем Folio здесь ответит твой однокурсник.'],
 cs:['Ahoj! Tohle je ukázka chatu. Přijmi žádost a něco napiš.','Zpráva dorazila. Ve skutečném Foliu ti tu odpoví spolužák.'],
 uk:['Привіт! Це приклад чату. Прийми запит і напиши щось.','Повідомлення дійшло. У справжньому Folio тут відповість однокурсник.'],
 en:['Hi! This is a sample chat. Accept the request and write something.','Your message arrived. In the real Folio a classmate will answer here.'],
 sk:['Ahoj! Toto je ukážka četu. Prijmi žiadosť a niečo napíš.','Správa dorazila. V skutočnom Foliu ti tu odpovie spolužiak.'],
 de:['Hi! Das ist ein Beispielchat. Nimm die Anfrage an und schreib etwas.','Deine Nachricht ist da. Im echten Folio antwortet hier jemand aus deinem Studium.'],
 es:['¡Hola! Este es un chat de ejemplo. Acepta la solicitud y escribe algo.','Tu mensaje ha llegado. En el Folio de verdad te responderá alguien de clase.'],
 fr:['Salut ! Ceci est un exemple de discussion. Accepte la demande et écris quelque chose.','Ton message est arrivé. Dans le vrai Folio, quelqu’un de ta promo te répondra ici.'],
 pl:['Cześć! To przykładowy czat. Przyjmij prośbę i napisz coś.','Wiadomość dotarła. W prawdziwym Folio odpowie ci tu ktoś ze studiów.'],
 zh:['你好！这是一个示例聊天。请接受请求，然后写点什么。','消息已送达。在正式的 Folio 中，这里会有同学回复你。']
}
function demoChats(bucket){
 const read=async k=>{const obj=await bucket.get('im:'+k);return obj?{etag:obj.etag,data:await obj.json()}:null}
 const save=(k,data,etag)=>bucket.put('im:'+k,JSON.stringify(data),{onlyIf:etag?{etagMatches:etag}:{etagDoesNotMatch:'*'}})
 const inbox=async u=>(await read('inbox/'+u))?.data||{}
 const store={
  get:read,many:keys=>Promise.all(keys.map(read)),put:save,
  delete:keys=>bucket.delete(keys.map(k=>'im:'+k)),
  inbox,hit:async()=>1,forget:u=>bucket.delete('im:inbox/'+u),
  async mark(rows){for(const [u,chat,op,n=0] of rows)for(let done=false;!done;){
   const old=await read('inbox/'+u),box=old?.data||{}
   if(op==='del')delete box[chat]
   else if(op==='set')box[chat]=n
   else if(op==='ring')box[chat]=Math.max(box[chat]||0,0)+n
   else if(box[chat]>=0)box[chat]+=n
   box.v=(box.v||0)+1
   done=await save('inbox/'+u,box,old?.etag)
  }},
  async news(since){return new Response(null,{status:String((await inbox('visitor')).v||0)===since?204:200})}
 }
 return store
}
async function demoTalk(uri,opts,bucket,store){
 let lang='en';try{lang=localStorage.folioLang||navigator.language.split('-')[0]}catch{}
 const say=demoWords[lang]||demoWords.en,obj=await bucket.get('pilot-v1.json'),db=obj&&await obj.json(),friend='demo-friend'
 const friendly=body=>chatApi(new Request(new URL('/chats',uri),{method:'POST',headers:{'x-folio':'1','content-type':'application/json'},body:JSON.stringify(body)}),store,bucket,friend)
 if(db?.profiles?.visitor&&!db.profiles[friend]&&!Object.keys(await store.inbox('visitor')).length){
  db.profiles[friend]={home:'FF',follow:[]};db.names[friend]='Folio'
  if(await bucket.put('pilot-v1.json',JSON.stringify(db),{onlyIf:{etagMatches:obj.etag}}))await friendly({op:'write',ref:await publicRef('visitor'),text:say[0]})
 }
 const sent=opts?.body?JSON.parse(opts.body):{},res=await chatApi(new Request(uri,opts),store,bucket,'visitor')
 if(res.ok){
  const {chat}=await res.clone().json()
  if(['send','write'].includes(sent.op)&&chat?.kind==='direct')setTimeout(()=>friendly({op:'send',id:chat.id,text:say[1]}),1200)
  if(['group','invite'].includes(sent.op))setTimeout(()=>friendly({op:'accept',id:chat.id}),1200)
 }
 return res
}
// A made-up timetable, the same every week: three weeks back and six ahead. The page adds the names of the courses.
function demoLessons(){
 const monday=new Date()
 monday.setDate(monday.getDate()-(monday.getDay()+6)%7)
 return [[0,'p',0,9,30],[0,'x',2,14,0],[1,'x',1,11,0],[2,'p',1,12,30],[2,'x',4,9,30],[3,'p',3,15,30]].map(([n,kind,day,h,m])=>({
  title:'DEMO10'+n,course:'DEMO10'+n,kind,teacher:'',room:String(200+n*13+day),place:'',
  times:Array.from({length:10},(_,w)=>[new Date(monday.getFullYear(),monday.getMonth(),monday.getDate()+day+(w-3)*7,h,m).getTime(),80])}))
}
// Two sample changes: a class moved to another room and one that starts later.
function demoChanges(){
 const list=demoLessons(),now=Date.now(),change=(x,shift,room)=>{
  const ahead=x.times.filter(t=>t[0]>now),[start,length]=ahead[0],is=[start,length,x.room]
  return {id:crypto.randomUUID(),at:now-3600000,type:'moved',title:x.title,course:x.course,code:x.course,kind:x.kind,n:ahead.length,was:[start-shift*60000,length,room||x.room],is}
 }
 return [change(list[2],0,'112'),change(list[5],90)]
}
function demo(){
 const opened=new Promise((resolve,reject)=>{
  const req=indexedDB.open('folioLocalV1',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('files')
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
 const transact=async fn=>{const db=await opened;return new Promise((ok,fail)=>{
 const tx=db.transaction('files','readwrite'),os=tx.objectStore('files')
 let result
 fn(os,v=>{result=v})
 tx.oncomplete=()=>ok(result);tx.onabort=()=>fail(tx.error)
 })}
 const bucket={
 get:async k=>{const rec=await transact((os,done)=>{const a=os.get(k);a.onsuccess=()=>done(a.result)})
 return rec?{...rec,json:async()=>JSON.parse(rec.body)}:null},
 put:(k,body,options={})=>transact((os,done)=>{const cond=options.onlyIf||{},a=os.get(k);a.onsuccess=()=>{
 if((cond.etagMatches&&a.result?.etag!==cond.etagMatches)||(cond.etagDoesNotMatch&&a.result))return done(null)
 const etag=crypto.randomUUID()
 os.put({body,etag,customMetadata:options.customMetadata||{}},k);done({etag})}}),
 delete:keys=>transact((os,done)=>{for(const k of [keys].flat())os.delete(k);done(true)})
 }
 const chats=demoChats(bucket)
 const ready=(async()=>{
  if(await bucket.get('pilot-v1.json'))return
  const old={}
  const {feed:initial,shelf}=samples(old)
  const key='libraries/'+await digest('visitor')+'.json'
  await bucket.put(key,JSON.stringify(shelf),{onlyIf:{etagDoesNotMatch:'*'}})
  await bucket.put('pilot-v1.json',JSON.stringify(initial),{onlyIf:{etagDoesNotMatch:'*'}})
 })()
 return async(path,opts)=>{
 await ready
 if(path==='/reset'&&opts?.method==='POST'){
  await transact((os,done)=>{os.clear();done(true)})
  return send({ok:true})
 }
 const uri=new URL(path,location.origin)
 if(uri.pathname==='/shelf')return shelfApi(new Request(uri,opts),bucket,'visitor')
 if(uri.pathname==='/lessons'){
  const res=await lessonsApi(new Request(uri,opts),bucket,'visitor'),own=await bucket.get('demo-lessons')
  if(res.ok&&opts?.body)await bucket.put('demo-lessons','{}')
  return own||opts?.body?res:send({lessons:demoLessons(),at:Date.now(),linked:false})
 }
 if(uri.pathname==='/alerts'){
  const name=await digest('visitor')
  if(!await bucket.get(alertsPlace(name)))await editAlerts(bucket,name,r=>({...r,log:demoChanges()}))
  return alertsApi(new Request(uri,opts),bucket,'visitor')
 }
 if(uri.pathname==='/exams')return examsApi(new Request(uri,opts),bucket,'visitor')
 if(uri.pathname==='/credits')return creditsApi(new Request(uri,opts),bucket,'visitor')
 if(uri.pathname==='/semester')return semesterApi(new Request(uri,opts),bucket,'visitor')
 if(uri.pathname==='/courses')return coursesApi(new Request(uri,opts),bucket,'visitor')
 if(uri.pathname==='/tasks')return tasksApi(new Request(uri,opts),bucket,'visitor')
 if(uri.pathname==='/account'){await eraseAccount(bucket,'visitor',chats);return send({ok:true})}
 if(uri.pathname==='/feed'||uri.pathname==='/changes'){
  const res=uri.pathname==='/feed'?await feed(new Request(uri,opts),bucket,'visitor',false,chats)
   :await news(uri,async()=>(await bucket.get('pilot-v1.json'))?.etag)
  res.headers.set('x-folio-chats',inboxHeader(await chats.inbox('visitor')))
  return res
 }
 if(uri.pathname==='/chats')return uri.searchParams.has('since')?chats.news(uri.searchParams.get('since')):demoTalk(uri,opts,bucket,chats)
 if(uri.pathname.startsWith('/photo/'))return media(bucket,uri.pathname.slice(7))
 if(uri.pathname==='/papers'){try{const r=await fetch('/api/papers'+uri.search);if(r.ok&&r.headers.get('content-type')?.includes('application/json'))return r}catch{}return uri.searchParams.get('src')==='plans'?plans(uri):papers(uri)}
 return send({},404)
 }
}
export const run=demo()