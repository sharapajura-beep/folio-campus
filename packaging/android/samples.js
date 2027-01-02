// Initial local content only. Never submit the device's demo records to the account API.
function samples(old){
 const now=Date.now(),day=86400000,me='visitor'
 const names={visitor:old.name||'Я',anna:'Анна Новак',mark:'Марк Свобода',sofia:'София Горак',jan:'Ян Веселы'}
 const profiles={}
 for(const [id,home,theme,bio] of [
  [me,'PedF','waves',''],['anna','PedF','sunset','Когнитивная психология · 2 курс'],
  ['mark','FF','graphite','Уличная фотография и история Праги'],['sofia','FSV','waves','Медиа и коммуникации'],['jan','FF','sunset','Чешский язык и литература']
 ])profiles[id]={home,theme,bio,follow:id===me?['FF','FSV']:[],social:{},photo:'',cover:''}
 const posts=[],activities=[],stories=[]
 function post(id,uid,cat,text,likes=0,hidden=false){
  const p={id,uid,cat,fac:profiles[uid].home,text,at:now-(posts.length+1)*2100000,hidden,
    likes:Array.from({length:likes},(_,i)=>'like'+i),saves:old['save'+id]?[me]:[],flags:[],comments:[]}
  if(old['like'+id])p.likes.push(me)
  posts.push(p);return p
 }
 function event(id,uid,kind,title,place,details,days){
  const members=[uid]
  if(uid!==me&&old['join'+id])members.push(me)
  const time=new Date(now+days*day);time.setHours(16,0,0,0)
  activities.push({id,uid,kind,title,place,details,fac:profiles[uid].home,members,limit:kind==='group'?30:12,start:kind==='group'||uid===me?null:+time})
 }
 for(let n=old.count||0;n>0;n--){
  const id='local'+n,c=old['category'+id]||3
  if(old['event'+id])event(id,me,['','study','event','group'][c],old['post'+n],old['details'+id]||'Прага','',2)
  else post(id,me,['','study','events','life','market'][c],old['post'+n],0,!!old['hidden'+id])
 }
 for(const [section,id,,title,body] of catalog){
  const i=+id[1],author=['','anna','mark','sofia'][i]
  if(section==='0')post(id,author,['','study','events','life'][i],title+'\n'+body,[0,12,24,7][i])
  if(section==='1')event(id,author,['','study','event','group'][i],title,['','Читальный зал, стол 4','Каролинум','Университетское кафе'][i],body.split('. ').slice(1).join('. '),i)
  if(section==='2'&&old['save'+id])post(id,author,'study',title+'\n'+body)
 }
 for(const [id,days,hour,members] of [['x1',9,9,['anna','sofia','jan']],['x2',23,13,['mark']]]){
  if(old['join'+id])members.push(me)
  activities.push({id,uid:members[0],kind:'exam',title:'Общая психология',place:'Аудитория 12',details:'',course:'',fac:'PedF',members,limit:500,start:new Date(now+days*day).setHours(hour,0,0,0)})
 }
 const first=posts.find(p=>p.id==='p1')
 first.eventId='c1';posts.find(p=>p.id==='p2').eventId='c2'
 first.comments.push({uid:'sofia',id:'reply',text:'Принесу карточки по памяти и вниманию. Могу быть к четырём.'})
 first.poll=[{label:'Приду в читальный зал',ids:['sofia','mark']},{label:'Подключусь онлайн',ids:['jan']}]
 if(!old.count&&!posts.some(p=>p.saves.length)){first.saves.push(me);posts.find(p=>p.id==='p2').saves.push(me)}
 post('market','jan','market','Отдам учебник чешского B1 и рабочую тетрадь. Можно забрать у метро Staroměstská после пар.',5)
 for(const [uid,text] of [['anna','Карточки готовы! Встречаемся в читальном зале.'],['mark','Тема фотопрогулки — отражения в витринах Праги.']])
  stories.push({id:uid,uid,at:now,until:now+day,text,photo:''})
 const shelf={folders:[{id:'memory',name:'Психология'},{id:'media',name:'Медиа'}],papers:[
  {key:'m1',title:'Memory States and Memory Tasks: An Integrative Framework for Eyewitness Memory and Suggestibility',author:'Blank',year:'1998',doi:'10.1080/741943086',folders:['memory']},
  {key:'m2',title:'Memory texts and memory work: Performances of memory in and with visual media',author:'Kuhn',year:'2010',doi:'10.1177/1750698010370034',folders:['media']},
  {key:'m3',title:'From collective memory to memory systems',author:'Hoskins',year:'2011',doi:'10.1177/1750698011399526',folders:['media','memory']}
 ]}
 // A request for a partner in the first course of the sample timetable, in the semester that is running now.
 const [year,month,date]=new Date(now).toLocaleDateString('sv-SE',{timeZone:'Europe/Prague'}).split('-').map(Number)
 const term=month>9||month===9&&date>=15?year+'-1':month===1?year-1+'-1':year-1+'-2'
 const partners=[{id:'partner1',uid:'anna',code:'DEMO100',term,topic:'Готовлюсь к семинару, обсудим статьи вместе?',language:'en',format:'any',at:now,until:now+14*day,flags:[]}]
 return {feed:{owner:null,names,profiles,posts,activities,partners,stories,banner:null},shelf}
}
