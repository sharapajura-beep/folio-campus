// What changed and what to remind of. No secrets and no server here: the server, the page and the demo share it.
export const ALERTS={kinds:['lessons','exams','tasks','meetings'],log:60,keep:30*86400000,moves:200,phones:5,from:1320,to:420}

// The choice of one phone: kinds of reminders and the quiet hours, in minutes of a Prague day.
export function alertSet(v){
 const minute=(x,other)=>Number.isInteger(x)&&x>=0&&x<1440?x:other
 return {kinds:ALERTS.kinds.filter(k=>v?.kinds?.includes?.(k)),from:minute(v?.from,ALERTS.from),to:minute(v?.to,ALERTS.to)}
}

// Everything that will ring after this moment, in the order of time. The page gets this function as text, so it uses nothing from outside.
// Text of a reminder: title, then "In {n} min" or the day, then the rest.
export function alertPlan({lessons=[],exams=[],tasks=[],meetings=[],moves=[]},{kinds,from,to},say,lang,after){
 const MIN=60000,out=[]
 const clock=new Intl.DateTimeFormat('en',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Europe/Prague'})
 const date=new Intl.DateTimeFormat(lang,{weekday:'short',day:'numeric',month:'short',timeZone:'Europe/Prague'})
 const minute=at=>{const [h,m]=clock.format(at).split(':').map(Number);return h*60+m}
 const silent=m=>from<to?m>=from&&m<to:from>to&&(m>=from||m<to)
 // Nothing rings in the quiet hours. A reminder comes before they begin; news of a change waits until they end.
 const calm=(at,later)=>{
  const m=minute(at)
  if(!silent(m))return at
  const goal=later?to:from,way=later?(to-m+1440)%1440:-((m-from+1440)%1440)
  let moved=at+way*MIN
  // On the nights when the clock changes, an hour more or less is missing.
  const off=(minute(moved)-goal+2160)%1440-720
  if(Math.abs(off)===60)moved-=off*MIN
  return moved
 }
 const add=(x,title,at,start,tag,open,rest,soon)=>{
  const when=calm(at)
  if(when<=after||when>=start)return
  // Shortly before, the minutes matter. Long before, the day does.
  out.push({at:when,start,tag,open,title:say(title).replace('{x}',()=>x),soon:soon||(start-when>90*MIN?date.format(start):say('bellSoon')),body:rest.filter(Boolean).join(' · ')})
 }
 if(kinds.includes('lessons')){
  const starts=new Map()
  for(const x of lessons)for(const [start] of x.times)if(start>after)starts.set(start,[...starts.get(start)||[],x])
  for(const [start,list] of starts)for(const m of [30,15])
   add(list.map(x=>x.title).join(', '),'bellTitle',start-m*MIN,start,'lesson','#lessons',[clock.format(start),...new Set(list.flatMap(x=>[x.room,x.place]))])
 }
 if(kinds.includes('exams'))for(const x of exams){
  const start=x.at||x.until,tag='exam-'+x.id,rest=[x.at?clock.format(x.at):'',x.place]
  // Without a known hour the reminder comes at six in the evening before.
  for(const m of x.at?[1440,60]:[1800])add(x.title,'remindExam',start-m*MIN,start,tag,'#exams',rest,x.at?'':date.format(start))
  if(x.prepAt)add(x.title,'remindPrep',x.prepAt-10*MIN,x.prepAt,'prep-'+x.id,'#week',[clock.format(x.prepAt)])
 }
 if(kinds.includes('tasks'))for(const x of tasks){
  if(x.done)continue
  // Folio knows only the mark of the student, never whether something was handed in.
  add(x.title,'remindTask',x.until-1440*MIN,x.until,'task-'+x.id,'#week',[x.time,say('remindOpen')],date.format(x.until))
  if(x.workAt)add(x.title,'remindWork',x.workAt-10*MIN,x.workAt,'work-'+x.id,'#week',[clock.format(x.workAt)])
 }
 if(kinds.includes('meetings')){
  for(const x of meetings)if(x.start)add(x.title,'remindMeet',x.start-60*MIN,x.start,'meet-'+x.id,'#event/'+x.id,[clock.format(x.start),x.place])
  // Only the last change of a meeting counts. It waits a minute, in case the host corrects it.
  const last=new Map()
  for(const x of moves)if(!last.has(x.id)||last.get(x.id).at<x.at)last.set(x.id,x)
  for(const x of last.values()){
   const when=calm(x.at+MIN,true),start=x.start[1]||x.start[0]||when+1440*MIN,moment=at=>date.format(at)+', '+clock.format(at)
   if(when<=after||when>=start)continue
   const moved=!x.gone&&x.start[0]!==x.start[1]
   out.push({at:when,start,tag:'move-'+x.id,open:x.gone?'#changes':'#event/'+x.id,title:say(x.gone?'remindGone':'remindMoved').replace('{x}',()=>x.title),
    soon:moved?moment(x.start[0])+' → '+moment(x.start[1]):x.start[1]||x.start[0]?moment(x.start[1]||x.start[0]):'',body:x.gone||x.place[0]===x.place[1]?'':x.place.filter(Boolean).join(' → ')})
  }
 }
 // Two reminders of one thing at the same minute are one.
 const seen=new Set()
 return out.sort((a,b)=>a.at-b.at||a.start-b.start).filter(x=>{const key=x.at+' '+x.tag+' '+x.start;return !seen.has(key)&&seen.add(key)})
}

// What a new timetable says differently about the classes that are still ahead. The same change every week is one line.
// Each line: type, title, code, kind, how many times and the first old and new [start, minutes, room].
export function lessonChanges(before,next,now=Date.now()){
 const spread=list=>{
  const groups=new Map()
  for(const x of list||[]){
   const key=[x.course||x.title,x.kind].join('\n'),g=groups.get(key)||{x,times:[]}
   for(const [start,length] of x.times)g.times.push([start,length,x.room||x.place||''])
   groups.set(key,g)
  }
  return groups
 }
 const was=spread(before),is=spread(next),out=[],DAY=86400000
 const clock=new Intl.DateTimeFormat('en',{weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Europe/Prague'})
 const face=t=>t?clock.format(t[0])+' '+t[1]+' '+t[2]:''
 const ahead=g=>(g?.times||[]).filter(t=>t[0]>now).sort((a,b)=>a[0]-b[0])
 const line=(type,x,list)=>{
  const same=new Map()
  for(const [a,b] of list){
   const key=face(a)+'|'+face(b)+'|'+(a&&b?Math.round((b[0]-a[0])/DAY):'')
   if(same.has(key))same.get(key).n++
   else same.set(key,{type,title:x.title,code:x.course||'',kind:x.kind||'',n:1,was:a||null,is:b||null})
  }
  out.push(...same.values())
 }
 for(const key of new Set([...was.keys(),...is.keys()])){
  const old=was.get(key),fresh=is.get(key),x=(fresh||old).x
  let a=ahead(old),b=ahead(fresh)
  if(!old||!fresh){
   if((old?a:b).length)out.push({type:old?'dropped':'added',title:x.title,code:x.course||'',kind:x.kind||'',n:(old?a:b).length,was:a[0]||null,is:b[0]||null})
   continue
  }
  const pairs=[],take=(list,t)=>list.splice(list.indexOf(t),1)
  for(const t of [...a]){
   const same=b.find(s=>s[0]===t[0]&&s[2]===t[2])||b.find(s=>s[0]===t[0])
   if(!same)continue
   take(a,t);take(b,same)
   if(same[1]!==t[1]||same[2]!==t[2])pairs.push([t,same])
  }
  // A class that is gone and one that appeared within a week are the same class, moved.
  for(const t of [...a]){
   const near=b.filter(s=>Math.abs(s[0]-t[0])<7*DAY).sort((p,q)=>Math.abs(p[0]-t[0])-Math.abs(q[0]-t[0]))[0]
   if(!near)continue
   take(a,t);take(b,near);pairs.push([t,near])
  }
  line('moved',x,pairs);line('off',x,a.map(t=>[t,null]));line('extra',x,b.map(t=>[null,t]))
 }
 return out.sort((p,q)=>(p.was||p.is)[0]-(q.was||q.is)[0])
}

// Phones, the journal and when it was last read, in one private record. Before 7.10.0 phones were kept with the timetable.
export const alertsPlace=name=>'libraries/alerts-'+name+'.json'
export async function alertsOf(bucket,name){
 const file=await bucket.get(alertsPlace(name))
 if(file)return {etag:file.etag,record:await file.json()}
 const old=await bucket.get('libraries/lessons-'+name+'.json').then(f=>f?.json())
 return {record:{push:old?.push||[],log:[],seen:0}}
}
export async function editAlerts(bucket,name,change){
 for(let i=0;i<5;i++){
  const {etag,record}=await alertsOf(bucket,name),next=change(record)
  if(!next)return record
  next.log=next.log.filter(x=>x.at>Date.now()-ALERTS.keep).slice(0,ALERTS.log)
  if(await bucket.put(alertsPlace(name),JSON.stringify(next),{onlyIf:etag?{etagMatches:etag}:{etagDoesNotMatch:'*'}}))return next
 }
 throw Error('Alerts are busy')
}

// Changes of meetings live in the shared board, because the host makes them for everybody at once.
export const movesFor=(db,u,hidden)=>(db.moves||[]).filter(x=>x.members.includes(u)&&!hidden?.has(x.uid))
export function noteMove(db,item,u,was,gone,now=Date.now()){
 if(item.kind==='exam')return
 const list=db.moves??=[],members=item.members.filter(id=>id!==u)
 if(!members.length)return
 if(gone&&was.start&&was.start<=now)return
 const last=list.find(x=>x.id===item.id),join=last&&!gone&&!last.gone&&now-last.at<60000
 const entry={id:item.id,uid:u,at:now,title:item.title,start:[join?last.start[0]:was.start||0,gone?0:item.start||0],place:[join?last.place[0]:was.place||'',gone?'':item.place||''],members,...gone?{gone:true}:{}}
 const same=!gone&&entry.start[0]===entry.start[1]&&entry.place[0]===entry.place[1]
 // A correction within a minute, before anybody was told, is the same change. If all is as it was, nothing has changed.
 if(join)list.splice(list.indexOf(last),1)
 if(!same)list.unshift(entry)
 list.length=Math.min(list.length,ALERTS.moves)
}
