// Only translate the original demo records. Do not edit the IndexedDB copy.
// Columns follow sampleLangs; the same order is used for sampleCatalogs.
const sampleWords={
 me:'Me|Já|Я|Я|Ja|Ich|Yo|Moi|Ja|我',
 anna:'Cognitive psychology · Year 2|Kognitivní psychologie · 2. ročník|Когнитивная психология · 2 курс|Когнітивна психологія · 2 курс|Kognitívna psychológia · 2. ročník|Kognitive Psychologie · 2. Jahr|Psicología cognitiva · 2.º curso|Psychologie cognitive · 2e année|Psychologia poznawcza · 2 rok|认知心理学 · 二年级',
 mark:'Street photography and the history of Prague|Pouliční fotografie a historie Prahy|Уличная фотография и история Праги|Вулична фотографія та історія Праги|Pouličná fotografia a história Prahy|Straßenfotografie und Prager Geschichte|Fotografía callejera e historia de Praga|Photo de rue et histoire de Prague|Fotografia uliczna i historia Pragi|街头摄影与布拉格历史',
 sofia:'Media and communication|Média a komunikace|Медиа и коммуникации|Медіа та комунікації|Médiá a komunikácia|Medien und Kommunikation|Medios y comunicación|Médias et communication|Media i komunikacja|媒体与传播',
 jan:'Czech language and literature|Český jazyk a literatura|Чешский язык и литература|Чеська мова та література|Český jazyk a literatúra|Tschechische Sprache und Literatur|Lengua y literatura checas|Langue et littérature tchèques|Język i literatura czeska|捷克语言文学',
 reply:'I’ll bring flashcards on memory and attention. I can be there at four.|Přinesu kartičky o paměti a pozornosti. Můžu dorazit ve čtyři.|Принесу карточки по памяти и вниманию. Могу быть к четырём.|Принесу картки про пам’ять та увагу. Можу бути о четвертій.|Prinesiem kartičky o pamäti a pozornosti. Môžem prísť o štvrtej.|Ich bringe Karten zu Gedächtnis und Aufmerksamkeit mit. Um vier kann ich da sein.|Llevaré tarjetas sobre memoria y atención. Puedo estar a las cuatro.|J’apporte des fiches sur la mémoire et l’attention. Je peux être là à quatre heures.|Przyniosę fiszki o pamięci i uwadze. Mogę być o czwartej.|我会带关于记忆和注意力的卡片，四点能到。',
 inRoom:'In the reading room|Ve studovně|Приду в читальный зал|Прийду до читального залу|V študovni|Im Lesesaal|En la sala de lectura|En salle de lecture|W czytelni|到阅览室',
 online:'Online|Online|Подключусь онлайн|Долучуся онлайн|Online|Online|En línea|En ligne|Online|线上参加',
 market:'Free B1 Czech textbook and workbook. Pick up by Staroměstská metro after class.|Daruji učebnici češtiny B1 a pracovní sešit. Předání po výuce u metra Staroměstská.|Отдам учебник чешского B1 и рабочую тетрадь. Можно забрать у метро Staroměstská после пар.|Віддам підручник чеської B1 і робочий зошит. Можна забрати біля метро Staroměstská після пар.|Darujem učebnicu češtiny B1 a pracovný zošit. Odovzdanie po výučbe pri metre Staroměstská.|Verschenke Tschechisch-Lehrbuch B1 mit Arbeitsheft. Abholung nach der Uni an der Metro Staroměstská.|Regalo libro de checo B1 y cuaderno de ejercicios. Recogida después de clase en el metro Staroměstská.|Je donne un manuel de tchèque B1 et son cahier. À récupérer après les cours au métro Staroměstská.|Oddam podręcznik do czeskiego B1 i zeszyt ćwiczeń. Odbiór po zajęciach przy metrze Staroměstská.|免费赠送捷克语 B1 教材和练习册。下课后在 Staroměstská 地铁站领取。',
 exam:'General psychology|Obecná psychologie|Общая психология|Загальна психологія|Všeobecná psychológia|Allgemeine Psychologie|Psicología general|Psychologie générale|Psychologia ogólna|普通心理学',
 room:'Room 12|Učebna 12|Аудитория 12|Аудиторія 12|Učebňa 12|Raum 12|Aula 12|Salle 12|Sala 12|12 号教室',
 c1:'Reading room, table 4|Studovna, stůl 4|Читальный зал, стол 4|Читальний зал, стіл 4|Študovňa, stôl 4|Lesesaal, Tisch 4|Sala de lectura, mesa 4|Salle de lecture, table 4|Czytelnia, stolik 4|阅览室 4 号桌',
 c2:'Carolinum|Karolinum|Каролинум|Каролінум|Karolinum|Karolinum|Carolinum|Carolinum|Karolinum|Karolinum',
 c3:'University café|Univerzitní kavárna|Университетское кафе|Університетське кафе|Univerzitná kaviareň|Unicafé|Cafetería de la universidad|Café de l’université|Kawiarnia uniwersytecka|大学咖啡馆',
 partner:'Preparing for the seminar. Shall we go through the papers together?|Připravuji se na seminář. Projdeme články spolu?|Готовлюсь к семинару, обсудим статьи вместе?|Готуюся до семінару, обговоримо статті разом?|Pripravujem sa na seminár. Prejdeme si články spolu?|Ich bereite mich aufs Seminar vor. Gehen wir die Texte zusammen durch?|Preparo el seminario. ¿Repasamos los artículos en compañía?|Je prépare le séminaire. On relit les articles ensemble ?|Przygotowuję się do seminarium. Przejdziemy razem przez artykuły?|我在准备研讨课，要不要一起讨论文章？',
 annaStory:'Flashcards ready! See you in the reading room.|Kartičky jsou připravené! Uvidíme se ve studovně.|Карточки готовы! Встречаемся в читальном зале.|Картки готові! Зустрічаємося в читальному залі.|Kartičky sú pripravené! Vidíme sa v študovni.|Karteikarten fertig! Wir sehen uns im Lesesaal.|¡Tarjetas listas! Nos vemos en la sala de lectura.|Les fiches sont prêtes ! On se voit en salle de lecture.|Fiszki gotowe! Widzimy się w czytelni.|卡片准备好了！阅览室见。',
 markStory:'Photo walk theme — reflections in Prague shop windows.|Téma fotoprocházky — odrazy v pražských výlohách.|Тема фотопрогулки — отражения в витринах Праги.|Тема фотопрогулянки — відображення у вітринах Праги.|Téma fotoprechádzky — odrazy v pražských výkladoch.|Thema des Fotospaziergangs — Spiegelungen in Prager Schaufenstern.|Tema del paseo fotográfico — reflejos en los escaparates de Praga.|Thème de la balade photo — les reflets dans les vitrines de Prague.|Temat fotospaceru — odbicia w praskich witrynach.|摄影漫步主题——布拉格橱窗里的倒影。',
 memory:'Psychology|Psychologie|Психология|Психологія|Psychológia|Psychologie|Psicología|Psychologie|Psychologia|心理学',
 media:'Media|Média|Медиа|Медіа|Médiá|Medien|Medios|Médias|Media|媒体'
}
const sampleIndex=lang=>Math.max(0,sampleLangs.indexOf(lang))
function localizeSamples(feed,shelf,lang){
 const index=sampleIndex(lang)
 const say=key=>sampleWords[key].split('|')[index]
 const catalog=sampleCatalogs[index]
 const byId=id=>catalog.find(row=>row[1]===id)
 // Name in Russian, in Ukrainian and in all the other languages.
 const names=[
  ['anna','Анна Новак','Анна Новак','Anna Nováková'],
  ['mark','Марк Свобода','Марк Свобода','Marek Svoboda'],
  ['sofia','София Горак','Софія Горак','Sofie Horáková'],
  ['jan','Ян Веселы','Ян Веселий','Jan Veselý']
 ]
 if(feed){
  if(feed.name==='Я'||feed.sampleName===feed.name)feed.sampleName=feed.name=say('me')
  for(const person of feed.authors){
   if(person.mine){person.name=feed.name;continue}
   const row=names.find(all=>all.slice(1).includes(person.name))
   if(row){
    person.name=row[lang==='ru'?1:lang==='uk'?2:3]
    person.bio=say(row[0])
   }
  }
  for(const post of feed.posts){
   if(!post.hidden)post.by=feed.authors[post.who]?.name||post.by
   for(const c of post.comments){
    if(c.who!=null)c.by=feed.authors[c.who]?.name||c.by
    if(post.id==='p1'&&c.id==='reply')c.text=say('reply')
   }
   if(post.mine)continue
   const row=byId(post.id)
   if(row)post.text=row[3]+'\n'+row[4]
   if(post.id==='p1'&&post.poll?.length===2){
    post.poll[0].label=say('inRoom')
    post.poll[1].label=say('online')
   }
   if(post.id==='market')post.text=say('market')
  }
  for(const activity of feed.activities){
   if(['x1','x2'].includes(activity.id)){
    activity.title=say('exam')
    activity.place=say('room')
    continue
   }
   const row=byId(activity.id)
   if(!row||activity.mine)continue
   activity.title=row[3]
   activity.place=say(row[1])
   // The first sentence holds the time and the place.
   const end=row[4].search(/\. |。/)
   activity.details=end<0?'':row[4].slice(end+1).trim()
  }
  for(const request of feed.partners||[])if(request.id==='partner1')request.topic=say('partner')
  for(const story of feed.stories){
   if(story.id==='anna')story.text=say('annaStory')
   if(story.id==='mark')story.text=say('markStory')
  }
 }
 for(const folder of shelf?.folders||[])
  if(['memory','media'].includes(folder.id)&&sampleWords[folder.id].split('|').includes(folder.name))folder.name=say(folder.id)
}
// The timetable of the demo changes its language with the app.
const demoCourses={
 en:['Microeconomics','Academic Writing','Statistics','Political Philosophy'],cs:['Mikroekonomie','Akademické psaní','Statistika','Politická filozofie'],
 ru:['Микроэкономика','Академическое письмо','Статистика','Политическая философия'],uk:['Мікроекономіка','Академічне письмо','Статистика','Політична філософія'],
 sk:['Mikroekonómia','Akademické písanie','Štatistika','Politická filozofia'],de:['Mikroökonomie','Akademisches Schreiben','Statistik','Politische Philosophie'],
 es:['Microeconomía','Escritura académica','Estadística','Filosofía política'],fr:['Microéconomie','Écriture académique','Statistiques','Philosophie politique'],
 pl:['Mikroekonomia','Pisanie akademickie','Statystyka','Filozofia polityczna'],zh:['微观经济学','学术写作','统计学','政治哲学']
}
function localizeLessons(data,lang){
 for(const x of data?.lessons||[])if(/^DEMO10\d$/.test(x.course))x.title=(demoCourses[lang]||demoCourses.en)[x.course.at(-1)]
}
