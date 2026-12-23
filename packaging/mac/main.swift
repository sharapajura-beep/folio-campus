import SwiftUI
struct Item: Identifiable, Codable {
 let section:Int, id:String, tag:String, title:String, body:String
}
struct Snapshot: Codable {
 var posts:[Item]=[]
 var saved:Set<String>=[]
 var joined:Set<String>=[]
}
final class Model: ObservableObject {
 let key="folio.presentation.v1"
 let catalog:[Item]
 @Published var data=Snapshot() {
  didSet { if let bytes=try? JSONEncoder().encode(data){UserDefaults.standard.set(bytes,forKey:key)} }
 }
 init(){
  let file=Bundle.main.url(forResource:"catalog",withExtension:"txt")!
  catalog=(try! String(contentsOf:file,encoding:.utf8)).split(separator:"\n").compactMap { line in
   let f=line.components(separatedBy:"|")
   guard f.count==5,let section=Int(f[0]) else {return nil}
   return Item(section:section,id:f[1],tag:f[2],title:f[3],body:f[4])
  }
  if let bytes=UserDefaults.standard.data(forKey:key),let snapshot=try? JSONDecoder().decode(Snapshot.self,from:bytes){data=snapshot}
 }
 func toggle(_ id:String,join:Bool){
  if join {if data.joined.contains(id){data.joined.remove(id)}else{data.joined.insert(id)}}
  else if data.saved.contains(id){data.saved.remove(id)}else{data.saved.insert(id)}
 }
}
let red=Color(red:0.76,green:0.02,blue:0.18)
#if !os(macOS)
let tabs=["Лента","Кампус","Библиотека","Закладки","Профиль"]
let symbols=["house","calendar","book","bookmark","person"]
struct Campus:View {
 @StateObject var model=Model()
 @State var tab=0
 @State var query=""
 @State var draft=""
 @State var composing=false
 var brand:some View {
  HStack(spacing:8){
   Image("dialog").resizable().frame(width:36,height:36).cornerRadius(10)
   HStack(spacing:2){Text("Folio");Text("Campus").foregroundColor(red)}.font(.system(size:20,weight:.bold))
   Spacer()
   Text("ДЕМО").font(.caption.bold()).foregroundColor(red).padding(7).background(red.opacity(0.09)).cornerRadius(12)
  }
 }
 var nav:some View {
  ForEach(tabs.indices,id:\.self){ i in
   Button(action:{tab=i;query=""}){
    #if os(macOS)
    HStack{Image(systemName:symbols[i]).frame(width:24);Text(tabs[i]);Spacer()}.font(.system(size:15,weight:.semibold)).padding(12).background(tab==i ? red.opacity(0.08):Color.clear).cornerRadius(12)
    #else
    VStack(spacing:5){Image(systemName:symbols[i]).font(.title3);Text(tabs[i]).font(.caption2).lineLimit(1).minimumScaleFactor(0.7)}.frame(maxWidth:.infinity).padding(.vertical,9)
    #endif
   }.buttonStyle(.plain).foregroundColor(tab==i ? red:.secondary)
  }
 }
 var rows:[Item] {
  (model.data.posts+model.catalog).filter { row in
   let section=tab==3 ? model.data.saved.contains(row.id):tab==4 ? (row.tag=="Вы" || model.data.joined.contains(row.id)):row.section==tab
   return section && (query.isEmpty || [row.title,row.tag,row.body].joined(separator:" ").localizedCaseInsensitiveContains(query))
  }
 }
 func card(_ row:Item)->some View {
  let saved=model.data.saved.contains(row.id), joined=model.data.joined.contains(row.id)
  return VStack(alignment:.leading,spacing:12){
   HStack{
    Image(systemName:symbols[row.section]).frame(width:34,height:34).background(red.opacity(0.08)).cornerRadius(11)
    Text(row.tag).font(.subheadline.bold())
    Spacer()
    Button(action:{model.toggle(row.id,join:false)}){Image(systemName:saved ? "bookmark.fill":"bookmark").font(.title3).frame(width:36,height:36)}.buttonStyle(.plain).accessibilityLabel(saved ? "Убрать из закладок":"Сохранить")
   }.foregroundColor(red)
   Text(row.title).font(.system(size:19,weight:.bold)).fixedSize(horizontal:false,vertical:true)
   if !row.body.isEmpty{Text(row.body).font(.system(size:16)).lineSpacing(3).fixedSize(horizontal:false,vertical:true)}
   if row.section==1{Button(joined ? "Отменить запись":"Записаться"){model.toggle(row.id,join:true)}.buttonStyle(.borderedProminent).tint(red)}
  }.frame(maxWidth:.infinity,alignment:.leading).padding(18).background(Color.white).cornerRadius(20).overlay(RoundedRectangle(cornerRadius:20).stroke(Color.black.opacity(0.06)))
 }
 var pane:some View {
  ScrollView{
   VStack(alignment:.leading,spacing:15){
    HStack{Text(tabs[tab]).font(.largeTitle.bold());Spacer()
     if tab==0{Button(action:{composing=true}){Image(systemName:"plus").font(.title2.bold()).frame(width:44,height:44).background(red).foregroundColor(.white).clipShape(Circle())}.buttonStyle(.plain).accessibilityLabel("Новая запись")}
    }
    if tab==4{Text("Мои записи и встречи").font(.headline);Text("Демонстрационный профиль · Данные только на этом устройстве").foregroundColor(.secondary)}
    if tab != 4{HStack{Image(systemName:"magnifyingglass").foregroundColor(.secondary);TextField("Поиск",text:$query).textFieldStyle(.plain)}.padding(14).background(Color.white).cornerRadius(14)}
    ForEach(rows){row in card(row)}
    if rows.isEmpty{Text(!query.isEmpty ? "Ничего не найдено":tab==3 ? "Нажмите на закладку в карточке, чтобы сохранить её здесь.":"Здесь появятся ваши записи и встречи.").padding(22).frame(maxWidth:.infinity).background(red.opacity(0.06)).cornerRadius(18)}
   }.padding(16).frame(maxWidth:730).frame(maxWidth:.infinity)
  }.id(tab).background(Color(white:0.966))
 }
 var body:some View {
  Group{
   #if os(macOS)
   HStack(spacing:0){VStack(spacing:9){brand.padding(.bottom,20);nav;Spacer();Text("Univerzita Karlova · Praha").foregroundColor(.secondary)}.padding(18).frame(width:245);Divider();pane}.frame(minWidth:760,minHeight:550)
   #else
   VStack(spacing:0){brand.padding(.horizontal,16).padding(.vertical,10);pane;HStack(spacing:0){nav}}
   #endif
  }.background(Color.white).sheet(isPresented:$composing){
   VStack(alignment:.leading,spacing:18){
    Text("Новая запись").font(.title.bold())
    Text("Запись останется на этом устройстве.").foregroundColor(.secondary)
    TextEditor(text:$draft).font(.body).padding(8).overlay(RoundedRectangle(cornerRadius:12).stroke(Color.gray.opacity(0.35)))
    HStack{Button("Отмена"){composing=false};Spacer()
     Button("Добавить в ленту"){
      let text=draft.trimmingCharacters(in:.whitespacesAndNewlines)
      model.data.posts.insert(Item(section:0,id:UUID().uuidString,tag:"Вы",title:text,body:""),at:0)
      draft="";query="";composing=false
     }.buttonStyle(.borderedProminent).tint(red).disabled(draft.trimmingCharacters(in:.whitespacesAndNewlines).isEmpty)
    }
   }.padding(24).frame(minWidth:300,minHeight:320).preferredColorScheme(.light)
  }.preferredColorScheme(.light)
 }
}
#endif
@main struct FolioApp:App {
 #if os(macOS)
 @StateObject private var model=Model()
 var body:some Scene{WindowGroup("Folio Campus"){WebCampus(model:model).frame(minWidth:820,idealWidth:1220,minHeight:600,idealHeight:820)}.commands{CampusCommands()}}
 #else
 var body:some Scene{WindowGroup{Campus()}}
 #endif
}
