// Only translate the original demo records. Do not edit the IndexedDB copy.
function localizeSamples(feed,shelf,lang){
 const index=lang==='cs'?1:lang==='ru'?2:0
 const local=(en,cs,ru)=>[en,cs,ru][index]
 const catalog=sampleCatalogs[index]
 const byId=id=>catalog.find(row=>row[1]===id)
 const names=[
  ['Анна Новак','Anna Nováková','Когнитивная психология · 2 курс','Cognitive psychology · Year 2','Kognitivní psychologie · 2. ročník'],
  ['Марк Свобода','Marek Svoboda','Уличная фотография и история Праги','Street photography and the history of Prague','Pouliční fotografie a historie Prahy'],
  ['София Горак','Sofie Horáková','Медиа и коммуникации','Media and communication','Média a komunikace'],
  ['Ян Веселы','Jan Veselý','Чешский язык и литература','Czech language and literature','Český jazyk a literatura']
 ]
 if(feed){
  if(feed.name==='Я'||feed.sampleName===feed.name)feed.sampleName=feed.name=local('Me','Já','Я')
  for(const person of feed.authors){
   if(person.mine){person.name=feed.name;continue}
   const row=names.find(([ru,latin])=>[ru,latin].includes(person.name))
   if(row){
    person.name=index===2?row[0]:row[1]
    person.bio=local(row[3],row[4],row[2])
   }
  }
  for(const post of feed.posts){
   if(!post.hidden)post.by=feed.authors[post.who]?.name||post.by
   for(const c of post.comments){
    if(c.who!=null)c.by=feed.authors[c.who]?.name||c.by
    if(post.id==='p1'&&c.id==='reply')c.text=local('I’ll bring flashcards on memory and attention. I can be there at four.','Přinesu kartičky o paměti a pozornosti. Můžu dorazit ve čtyři.','Принесу карточки по памяти и вниманию. Могу быть к четырём.')
   }
   if(post.mine)continue
   const row=byId(post.id)
   if(row)post.text=row[3]+'\n'+row[4]
   if(post.id==='p1'&&post.poll?.length===2){
    post.poll[0].label=local('In the reading room','Ve studovně','Приду в читальный зал')
    post.poll[1].label=local('Online','Online','Подключусь онлайн')
   }
   if(post.id==='market')post.text=local('Free B1 Czech textbook and workbook. Pick up by Staroměstská metro after class.','Daruji učebnici češtiny B1 a pracovní sešit. Předání po výuce u metra Staroměstská.','Отдам учебник чешского B1 и рабочую тетрадь. Можно забрать у метро Staroměstská после пар.')
  }
  for(const activity of feed.activities){
   if(['x1','x2'].includes(activity.id)){
    activity.title=local('General psychology','Obecná psychologie','Общая психология')
    activity.place=local('Room 12','Učebna 12','Аудитория 12')
    continue
   }
   const row=byId(activity.id)
   if(!row||activity.mine)continue
   activity.title=row[3]
   activity.place=local(['Reading room, table 4','Carolinum','University café'],['Studovna, stůl 4','Karolinum','Univerzitní kavárna'],['Читальный зал, стол 4','Каролинум','Университетское кафе'])[Number(row[1][1])-1]
   activity.details=row[4].split('. ').slice(1).join('. ')
  }
  for(const story of feed.stories){
   if(story.id==='anna')story.text=local('Flashcards ready! See you in the reading room.','Kartičky jsou připravené! Uvidíme se ve studovně.','Карточки готовы! Встречаемся в читальном зале.')
   if(story.id==='mark')story.text=local('Photo walk theme — reflections in Prague shop windows.','Téma fotoprocházky — odrazy v pražských výlohách.','Тема фотопрогулки — отражения в витринах Праги.')
  }
 }
 for(const folder of shelf?.folders||[]){
  const titles={memory:['Psychology','Psychologie','Психология'],media:['Media','Média','Медиа']}[folder.id]
  if(titles?.includes(folder.name))folder.name=titles[index]
 }
}
