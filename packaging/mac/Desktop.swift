import SwiftUI

private let emblem = NSImage(contentsOf:Bundle.main.url(forResource:"dialog",withExtension:"png")!)!
private let ink = Color(red:0.14, green:0.13, blue:0.15)
private let muted = Color(red:0.39, green:0.38, blue:0.41)
private let canvas = Color(white:0.968)
private let line = Color(white:0.91)
private let violet = Color(red:0.40,green:0.26,blue:0.73)
private let mint = Color(red:0.05,green:0.43,blue:0.37)
private let tones = [violet,mint,red]
private let topics = ["Учёба","События","Кампус"]
private let formats = ["Группа","Совместная учёба","Событие"]
private let glyphs = ["person.2","book","ticket"]
private extension View {
    func panel(_ inset:CGFloat=18) -> some View {
        padding(inset).frame(maxWidth:.infinity,alignment:.leading)
            .background(Color.white).cornerRadius(19)
            .overlay(RoundedRectangle(cornerRadius:19).stroke(line))
    }
    func pill(_ color:Color=red) -> some View {
        font(.system(size:12,weight:.semibold)).padding(.horizontal,11).padding(.vertical,6)
            .foregroundColor(color).background(color.opacity(0.085)).clipShape(Capsule())
    }
    func actionStyle() -> some View {
        font(.system(size:14,weight:.semibold)).foregroundColor(.white)
            .padding(.horizontal,16).padding(.vertical,10).background(red).clipShape(Capsule())
    }
}
private extension Item {
    var kind:Int {
        if section == 1 {return formats.firstIndex(where:{tag.hasPrefix($0)}) ?? 0}
        if section == 0 {return id == "p2" ? 1 : id == "p3" ? 2 : 0}
        return id == "b2" ? 1 : id == "b3" ? 2 : 0
    }
    var owner:String {tag.components(separatedBy:" · ").first ?? tag}
    var initials:String {owner == "Вы" ? "Я" : owner.split(separator:" ").prefix(2).map{String($0.prefix(1))}.joined()}
}
struct Desktop: View {
    @ObservedObject var model:Model
    @State var tab=0
    @AppStorage("folio.desktop.name") private var displayName="Мой профиль"
    @State private var rename=false
    @State private var newName=""
    @State private var query=""
    @State private var filter=0
    @State private var sort=0
    @State private var editor=false
    @State private var draft=""
    @State private var title=""
    @State private var place=""
    @State private var format=0
    @State private var searchVisible=false
    @FocusState private var focused:Bool
    @AppStorage("folio.desktop.likes") private var likes="|"
    private var all:[Item]{ model.data.posts + model.catalog }
    private var selected:[Item] {
        all.filter { row in
            switch tab {
            case 3: return model.data.saved.contains(row.id)
            case 4: return row.tag=="Вы" || row.tag.hasSuffix(" · Вы") || model.data.joined.contains(row.id)
            default: return row.section==tab
            }
        }
    }
    private func liked(_ row:Item)->Bool{likes.contains("|"+row.id+"|")}
    private func score(_ row:Item)->Int{(["p1":12,"p2":24,"p3":7][row.id] ?? 0)+(liked(row) ? 1:0)}
    private var visible:[Item] {
        let term=query.trimmingCharacters(in:.whitespacesAndNewlines)
        let rows=selected.filter { row in
            if !term.isEmpty && ![row.title,row.body,row.tag].joined(separator:" ").localizedCaseInsensitiveContains(term){return false}
            if filter==0{return true}
            if tab==1 && filter==4{return model.data.joined.contains(row.id)}
            if tab==4{return row.section==filter-1}
            return (tab==3 ? row.section:row.kind)==filter-1
        }
        if tab==0 && sort==1{return rows.sorted{score($0)>score($1)}}
        return rows
    }
    private func go(_ index:Int,_ selectedFilter:Int=0){
        tab=index;filter=selectedFilter;query="";searchVisible=false;focused=false
    }
    private func start(_ kind:Int=0){
        format=kind;title="";place="";draft="";editor=true
    }
    private func tile(_ icon:String,_ color:Color)->some View {
        Image(systemName:icon).font(.system(size:17,weight:.medium)).frame(width:38,height:38)
            .foregroundColor(color).background(color.opacity(0.1)).cornerRadius(12)
    }
    private func avatar(_ name:String,_ tone:Color=red)->some View{
        Text(name).font(.system(size:14,weight:.bold)).frame(width:39,height:39)
            .foregroundColor(tone).background(tone.opacity(0.1)).clipShape(Circle())
    }
    private var header:some View {
        HStack(spacing:18){
            Button{go(0)}label:{
                HStack(spacing:8){
                    Image(nsImage:emblem).resizable().frame(width:36,height:36).cornerRadius(10)
                    HStack(spacing:3){Text("Folio");Text("Campus").foregroundColor(red)}.font(.system(size:21,weight:.bold))
                }
            }
            Spacer(minLength:0)
            ForEach(tabs.indices,id:\.self){ i in
                Button{go(i)}label:{
                    Text(tabs[i]).font(.system(size:14,weight:.semibold)).foregroundColor(tab==i ? red:muted)
                        .padding(.horizontal,3).frame(height:68).contentShape(Rectangle())
                        .overlay(alignment:.bottom){if tab==i{Capsule().fill(red).frame(height:3)}}
                }.keyboardShortcut(KeyEquivalent(Character(String(i+1))),modifiers:.command)
            }
            Spacer(minLength:0)
            Button{go(4)}label:{avatar("Я")}.help("Профиль")
        }.frame(maxWidth:1040).padding(.horizontal,22).frame(maxWidth:.infinity)
            .background(Color.white).overlay(alignment:.bottom){Divider()}
    }
    private var heading:some View {
        HStack{
            if tab==0 {
                HStack(spacing:6){Text("Folio");Text("/").foregroundColor(red);Text("UK")}
                    .font(.system(size:29,weight:.bold))
            } else {
                Text(tabs[tab]).font(.system(size:29,weight:.bold))
                if tab != 4 {Text(String(selected.count)).pill()}
            }
            Spacer()
            if tab==0 || tab==4 {
                Button{searchVisible.toggle();query="";focused=searchVisible}label:{
                    tile(searchVisible ? "xmark":"magnifyingglass",muted)
                }.help("Поиск").keyboardShortcut("f",modifiers:.command)
            }
        }
    }
    private var search:some View{
        HStack(spacing:10){
            Image(systemName:"magnifyingglass").foregroundColor(muted)
            TextField(["Поиск в ленте","Тема, место или факультет","Поиск по материалам","Поиск в закладках","Мои записи и встречи"][tab],text:$query)
                .textFieldStyle(.plain).focused($focused)
            if !query.isEmpty {Button{query=""}label:{Image(systemName:"xmark.circle.fill").foregroundColor(muted)}.help("Очистить")}
        }.panel(14)
    }
    private var chips:some View{
        let options=[["Все"]+topics,["Все","Группы","Учёба","События","Мои"],["Все","Психология","Исследования","Языки"],["Все","Лента","Кампус","Библиотека"],["Все","Записи","Встречи"]][tab]
        return HStack(spacing:7){
            ForEach(options.indices,id:\.self){i in
                Button{filter=i}label:{
                    Text(options[i]).font(.system(size:13,weight:.semibold)).padding(.horizontal,12).padding(.vertical,8)
                        .foregroundColor(filter==i ? .white:muted).background(filter==i ? ink:Color.white)
                        .clipShape(Capsule()).overlay(Capsule().strokeBorder(filter==i ? ink:line))
                }
            }
        }
    }
    private var composer:some View{
        HStack(spacing:12){
            avatar("Я")
            Button{start()}label:{
                HStack{Text("Чем хочешь поделиться?").foregroundColor(muted);Spacer();Image(systemName:"square.and.pencil").foregroundColor(red)}
                    .padding(.horizontal,17).frame(height:43).background(canvas).clipShape(Capsule())
            }.keyboardShortcut("n",modifiers:.command)
        }.panel(15)
    }
    private var launchers:some View{
        HStack(spacing:9){
            ForEach(formats.indices,id:\.self){i in
                Button{start(i)}label:{
                    VStack(alignment:.leading,spacing:10){
                        HStack{tile(glyphs[i],tones[i]);Spacer();Image(systemName:"plus").foregroundColor(muted)}
                        Text(formats[i]).font(.system(size:14,weight:.semibold)).lineLimit(1).minimumScaleFactor(0.8)
                    }.panel(13)
                }
            }
        }
    }
    private func saveButton(_ row:Item)->some View {
        let on=model.data.saved.contains(row.id)
        return Button{model.toggle(row.id,join:false)}label:{
            Image(systemName:on ? "bookmark.fill":"bookmark").font(.system(size:17)).frame(width:32,height:32).foregroundColor(on ? red:muted)
        }.help(on ? "Убрать из закладок":"Сохранить в закладки")
    }
    private func card(_ row:Item)->some View {
        let tone=tones[row.kind]
        let joined=model.data.joined.contains(row.id)
        return VStack(alignment:.leading,spacing:11){
            HStack(spacing:10){
                if row.section==0{avatar(row.initials,tone)}
                else{tile(row.section==1 ? glyphs[row.kind]:"book.closed",tone)}
                Text(row.tag=="Вы" && displayName != "Мой профиль" ? displayName : row.tag).font(.system(size:14,weight:.semibold))
                Spacer()
                if row.section==0{Text(topics[row.kind]).pill(tone)}
                else{saveButton(row)}
            }
            Text(row.title).font(.system(size:19,weight:.bold)).fixedSize(horizontal:false,vertical:true).textSelection(.enabled)
            if !row.body.isEmpty{Text(row.body).font(.system(size:15)).lineSpacing(3).fixedSize(horizontal:false,vertical:true).textSelection(.enabled)}
            if row.section==0{
                Divider()
                HStack{
                    Button{
                        if liked(row){likes=likes.replacingOccurrences(of:"|"+row.id+"|",with:"|")}
                        else{likes+=row.id+"|"}
                    }label:{Label(String(score(row)),systemImage:liked(row) ? "heart.fill":"heart").foregroundColor(liked(row) ? red:muted).font(.system(size:14,weight:.medium))}
                    .help("Нравится")
                    Spacer();saveButton(row)
                }
            }else if row.section==1{
                if row.tag.hasSuffix(" · Вы"){Text("Вы организатор").pill(mint)}
                else{Button{model.toggle(row.id,join:true)}label:{
                    if joined{Label("Отменить запись",systemImage:"checkmark").pill(mint)}
                    else{Text("Записаться").actionStyle()}
                }}
            }
        }.panel()
    }
    private var empty:some View{
        let searching = !query.isEmpty || filter != 0
        return VStack(spacing:14){
            Image(systemName:searching ? "magnifyingglass":tab==3 ? "bookmark.fill":"person.2.fill").font(.system(size:38)).foregroundColor(red).padding(18).background(Color.white).clipShape(Circle())
            Text(searching ? "Ничего не найдено":tab==3 ? "Сохрани на потом":"Мои записи и встречи").font(.title2.bold())
            if !searching {Text(tab==3 ? "Нажми на закладку в карточке, чтобы вернуться к ней здесь.":"Здесь появятся твои записи и встречи из Кампуса.").foregroundColor(muted)}
            Button{go(searching ? tab:tab==3 ? 0:1)}label:{Text(searching ? "Сбросить фильтры":tab==3 ? "Открыть ленту":"Открыть Кампус").actionStyle()}
        }.multilineTextAlignment(.center).padding(32).frame(maxWidth:.infinity)
            .background(LinearGradient(colors:[Color(red:1,green:0.92,blue:0.94),.white],startPoint:.topLeading,endPoint:.bottom)).cornerRadius(22)
    }
    private var profile:some View {
        VStack(spacing:0){
            ZStack(alignment:.bottomTrailing){
                LinearGradient(colors:[red,Color(red:0.51,green:0.02,blue:0.17)],startPoint:.leading,endPoint:.trailing)
                Circle().fill(Color.pink.opacity(0.35)).frame(width:225,height:225).offset(x:45,y:92).frame(width:225,height:106,alignment:.bottom)
                HStack(alignment:.bottom,spacing:4){
                    ForEach(0..<9,id:\.self){i in
                        RoundedRectangle(cornerRadius:4).fill(Color.white.opacity(0.19))
                            .frame(width:34,height:CGFloat([32,56,40,68,46,87,54,34,52][i]))
                    }
                }.padding(.trailing,14)
                Text("P R A H A    /    U K").font(.caption.bold()).foregroundColor(.white).padding(18).frame(maxWidth:.infinity,maxHeight:.infinity,alignment:.topLeading)
            }.frame(height:106).clipped()
            HStack(spacing:15){
                Image(nsImage:emblem).resizable().frame(width:68,height:68).cornerRadius(19)
                    .padding(4).background(Color.white).cornerRadius(22).offset(y:-24)
                VStack(alignment:.leading,spacing:5){
                    Text(displayName).font(.title2.bold()).lineLimit(1)
                    Text("Univerzita Karlova · Демо").foregroundColor(muted)
                }
                Spacer()
                Button{newName=displayName;rename=true}label:{Label("Изменить имя",systemImage:"pencil").pill()}
            }.padding(.horizontal,18).padding(.bottom,5)
        }.background(Color.white).cornerRadius(20)
        .sheet(isPresented:$rename){
            VStack(alignment:.leading,spacing:16){
                Text("Имя профиля").font(.title2.bold())
                TextField("Имя",text:$newName)
                HStack{Button("Отмена"){rename=false}.keyboardShortcut(.cancelAction);Spacer()
                    Button("Сохранить"){displayName=String(newName.trimmingCharacters(in:.whitespacesAndNewlines).prefix(40));rename=false}
                      .keyboardShortcut(.defaultAction).disabled(newName.trimmingCharacters(in:.whitespacesAndNewlines).isEmpty)
                }
            }.padding(24).frame(width:380)
        }
    }
    private var folders:some View{
        HStack(spacing:10){
            ForEach(["Все материалы","Психология","Исследования","Языки"].indices,id:\.self){i in
                Button{filter=i}label:{
                    VStack(alignment:.leading,spacing:10){
                        HStack{
                            Image(systemName:"folder.fill").font(.title2).foregroundColor([red,violet,mint,Color.orange][i])
                            Spacer()
                            Text(String(selected.filter{i==0 || $0.kind==i-1}.count)).font(.caption.bold()).foregroundColor(muted)
                        }
                        Text(["Все материалы","Психология","Исследования","Языки"][i]).font(.system(size:14,weight:.semibold)).lineLimit(1).minimumScaleFactor(0.75)
                    }.panel(13).overlay(RoundedRectangle(cornerRadius:19).strokeBorder(filter==i ? red:Color.clear))
                }
            }
        }
    }
    private var discover:some View {
        VStack(alignment:.leading,spacing:12){
            Text("Выбери тему в ленте").font(.system(size:18,weight:.bold))
            HStack(spacing:10){
                ForEach(topics.indices,id:\.self){i in
                    Button{go(0,i+1)}label:{
                        HStack{tile(["book","ticket","person.2"][i],tones[i]);Text(topics[i]).font(.headline)}.panel(12)
                    }
                }
            }
        }.padding(.top,8)
    }
    private var mainColumn:some View {
        VStack(alignment:.leading,spacing:15){
            heading
            if tab==0{composer}
            if tab==1{launchers}
            if tab==4{profile}
            if tab==3{Label("Видно только тебе",systemImage:"lock").foregroundColor(muted)}
            if tab==2{Label("Материалы на устройстве",systemImage:"books.vertical").foregroundColor(muted)}
            if searchVisible || (1...3).contains(tab){search}
            if tab==0 {
                HStack(spacing:22){
                    ForEach(0..<2,id:\.self){i in
                        Button{sort=i}label:{Text(i==0 ? "Новые":"Топ").font(.system(size:16,weight:.bold)).foregroundColor(sort==i ? red:muted).padding(.bottom,6).overlay(alignment:.bottomLeading){if sort==i{Capsule().fill(red).frame(width:24,height:3)}}}
                    }
                }
            }
            if tab==2 {folders} else if !selected.isEmpty {chips}
            if visible.isEmpty {empty}
            if tab==3 && selected.isEmpty && query.isEmpty {discover}
            ForEach(visible){row in card(row)}
        }
    }
    private var side:some View{
        VStack(alignment:.leading,spacing:16){
            VStack(alignment:.leading,spacing:16){
                Text("На этой неделе").font(.system(size:18,weight:.bold))
                ForEach(["c1","c3","c2"],id:\.self){id in
                    if let row=model.catalog.first(where:{$0.id==id}){
                        Button{go(1);query=row.title}label:{
                            HStack(spacing:11){
                                tile(glyphs[row.kind],tones[row.kind])
                                VStack(alignment:.leading,spacing:5){
                                    Text(String(row.body.split(separator:"·")[0])).font(.caption).foregroundColor(muted)
                                    Text(row.title).font(.system(size:14,weight:.semibold)).fixedSize(horizontal:false,vertical:true)
                                }
                            }.multilineTextAlignment(.leading)
                        }
                    }
                }
                Divider()
                Button{go(1)}label:{HStack{Text("Все встречи");Spacer();Image(systemName:"arrow.right")}.foregroundColor(red).font(.headline)}
            }.panel()
            VStack(alignment:.leading,spacing:15){
                Text("Мои материалы").font(.system(size:17,weight:.bold))
                ForEach([2,3],id:\.self){i in
                    Button{go(i)}label:{HStack{Image(systemName:symbols[i]).foregroundColor(red);Text(tabs[i]);Spacer();Text(String(i==2 ? model.catalog.filter{$0.section==2}.count:model.data.saved.count)).pill()}}
                }
            }.panel()
            Label("Демо · Данные только на этом Mac",systemImage:"desktopcomputer").font(.caption).foregroundColor(muted).padding(.horizontal,5)
        }.frame(width:274)
    }
    private var composeSheet:some View {
        let isEvent=tab==1
        let clean=draft.trimmingCharacters(in:.whitespacesAndNewlines)
        let name=title.trimmingCharacters(in:.whitespacesAndNewlines)
        let location=place.trimmingCharacters(in:.whitespacesAndNewlines)
        return VStack(alignment:.leading,spacing:16){
            HStack{Text(isEvent ? formats[format]:"Новая запись").font(.title.bold());Spacer();Button{editor=false}label:{tile("xmark",muted)}.keyboardShortcut(.cancelAction)}
            Text("Демо · Сохранится только на этом Mac").foregroundColor(muted)
            if isEvent{TextField("Название",text:$title);TextField("Когда и где",text:$place)}
            Text(isEvent ? "Описание":"Текст записи").font(.headline)
            TextEditor(text:$draft).font(.system(size:16)).padding(8).background(Color.white).cornerRadius(12).overlay(RoundedRectangle(cornerRadius:12).stroke(line))
            HStack{Spacer();Button{
                let item=Item(section:isEvent ? 1:0,id:UUID().uuidString,tag:isEvent ? formats[format]+" · Вы":"Вы",title:isEvent ? name:clean,body:isEvent ? [location,clean].filter{!$0.isEmpty}.joined(separator:" · "):"")
                model.data.posts.insert(item,at:0)
                if isEvent {model.data.joined.insert(item.id)}
                sort=0;go(tab);editor=false
            }label:{Text(isEvent ? "Создать":"Добавить в ленту").actionStyle()}.disabled(isEvent ? name.isEmpty || location.isEmpty:clean.isEmpty)}
        }.padding(24).frame(width:480,height:isEvent ? 445:370).background(canvas)
    }
    var body:some View {
        VStack(spacing:0){
            header
            GeometryReader{ bounds in
                ScrollView{
                    HStack(alignment:.top,spacing:26){
                        mainColumn.frame(maxWidth:740)
                        if bounds.size.width>=935{side}
                    }.frame(maxWidth:1040).padding(.horizontal,22).padding(.vertical,24).frame(maxWidth:.infinity)
                }.id(tab)
            }
        }.frame(minWidth:800,idealWidth:1120,minHeight:580,idealHeight:790)
        .foregroundColor(ink).background(canvas).buttonStyle(.plain).accentColor(red)
        .sheet(isPresented:$editor){composeSheet}.preferredColorScheme(.light)
    }
}
