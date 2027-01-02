import SwiftUI
import WebKit
import AuthenticationServices
import CryptoKit
import UniformTypeIdentifiers

private let server="https://folio-campus.vercel.app"
private let local="https://folio-device.invalid"
private let callback="app.vercel.foliocampus.mac"
private let defaults=UserDefaults.standard
private let accents=["","#6638c8","#135cbe","#00755e","#a34406","#be1035"]
private let navigate=Notification.Name("folio.navigate")

private let supportedLocales=["en","cs","ru","uk","de","fr","pl","es","sk","zh"]
private var folioLanguage:String{
    let code=defaults.string(forKey:"folio.language") ?? Locale.preferredLanguages.first?.components(separatedBy:"-").first ?? "en"
    return supportedLocales.contains(code) ? code : "en"
}
// words.txt: the English text and its translations. Czech and Russian stand next to the English text in the code.
private let words:[String:[String]]={
    let file=Bundle.main.url(forResource:"words",withExtension:"txt")!
    let rows=(try! String(contentsOf:file,encoding:.utf8)).split(separator:"\n").map{$0.components(separatedBy:"|")}
    return Dictionary(uniqueKeysWithValues:rows.map{($0[0],$0)})
}()
private func text(_ language:String,_ en:String,_ cs:String,_ ru:String)->String{
    if language=="cs"{return cs}
    if language=="ru"{return ru}
    // The first row names the languages.
    guard let column=words["en"]?.firstIndex(of:language),let row=words[en] else {return en}
    return row[column]
}
private func tr(_ en:String,_ cs:String,_ ru:String)->String{text(folioLanguage,en,cs,ru)}

struct CampusCommands:Commands {
    @AppStorage("folio.language") var language=folioLanguage
    private func label(_ en:String,_ cs:String,_ ru:String)->String{
        text(language,en,cs,ru)
    }
    @AppStorage("folio.mode") var mode=0
    @AppStorage("folio.tone") var tone=0
    func send(_ action:String){NotificationCenter.default.post(name:navigate,object:action)}
    var body:some Commands {
        CommandMenu(label("Campus","Kampus","Кампус")){
            ForEach(0..<5,id: \.self){i in
                Button([label("Feed","Nástěnka","Лента"),label("Campus","Kampus","Кампус"),label("Library","Knihovna","Библиотека"),label("Saved","Uložené","Закладки"),label("Profile","Profil","Профиль")][i]){send(["feed","campus","lib","saved","account"][i])}
                    .keyboardShortcut(KeyEquivalent(Character(String(i+1))))
            }
            Divider()
            Button(label("New post","Nový příspěvek","Новая публикация")){send("new")}.keyboardShortcut("p",modifiers:[.command,.shift])
            Button(label("Settings","Nastavení","Настройки")){send("more")}.keyboardShortcut(",")
            Button(label("Refresh","Obnovit","Обновить")){send("refresh")}.keyboardShortcut("r")
            Divider()
            Button(label("Sign in with Google","Přihlásit se přes Google","Войти через Google")){send("google")}
            Button(label("Other sign-in options","Další možnosti přihlášení","Другие способы входа")){send("login")}
            Button(label("Demo on this Mac","Ukázka na tomto Macu","Демо на этом Mac")){send("demo")}
        }
        CommandMenu(label("Appearance","Vzhled","Оформление")){
            Picker(label("Theme","Motiv","Тема"),selection:$mode){
                Text(label("System","Systémový","Системная")).tag(0);Text(label("Light","Světlý","Светлая")).tag(1);Text(label("Dark","Tmavý","Тёмная")).tag(2)
            }
            Picker(label("Accent colour","Barva zvýraznění","Акцент"),selection:$tone){
                Text("Folio").tag(0);Text(label("Indigo","Indigová","Индиго")).tag(1);Text(label("Ocean","Oceánská","Океан")).tag(2);Text(label("Mint","Mátová","Мята")).tag(3);Text(label("Amber","Jantarová","Янтарь")).tag(4);Text(label("Carmine","Karmínová","Кармин")).tag(5)
            }
        }
    }
}

struct WebCampus:NSViewRepresentable {
    let model:Model
    @AppStorage("folio.mode") var mode=0
    @AppStorage("folio.tone") var tone=0
    @Environment(\.colorScheme) var colors
    func makeCoordinator()->Bridge{Bridge()}
    func makeNSView(context:Context)->WKWebView{
        let b=context.coordinator, config=WKWebViewConfiguration()
        // The site offers a newer app if this version is too old.
        config.applicationNameForUserAgent="FolioApp/"+(Bundle.main.object(forInfoDictionaryKey:"CFBundleShortVersionString") as? String ?? "0.0.0")+" FolioSis"
        config.userContentController.addScriptMessageHandler(b,contentWorld:.page,name:"papers")
        config.userContentController.addScriptMessageHandler(b,contentWorld:.page,name:"folioLocale")
        let w=WKWebView(frame:.zero,configuration:config)
        w.allowsBackForwardNavigationGestures=true
        w.navigationDelegate=b;w.uiDelegate=b;b.web=w
        b.prepare(model)
        NotificationCenter.default.addObserver(b,selector:#selector(Bridge.action(_:)),name:navigate,object:nil)
        if defaults.bool(forKey:"folio.cloud"){b.cloud()}else{b.demo()}
        return w
    }
    func updateNSView(_ w:WKWebView,context:Context){
        let b=context.coordinator
        b.dark=mode==2 || (mode==0 && colors == .dark)
        b.tone=tone;b.style()
    }
    static func dismantleNSView(_ w:WKWebView,coordinator:Bridge){
        w.configuration.userContentController.removeScriptMessageHandler(forName:"papers",contentWorld:.page)
        w.configuration.userContentController.removeScriptMessageHandler(forName:"folioLocale",contentWorld:.page)
        coordinator.auth?.cancel()
        NotificationCenter.default.removeObserver(coordinator)
    }
}

// The private link must never lead to another address.
private final class NoRedirects:NSObject,URLSessionTaskDelegate {
    func urlSession(_ session:URLSession,task:URLSessionTask,willPerformHTTPRedirection response:HTTPURLResponse,newRequest request:URLRequest,completionHandler done:@escaping(URLRequest?)->Void){done(nil)}
}

@MainActor final class Bridge:NSObject,WKNavigationDelegate,WKUIDelegate,WKScriptMessageHandlerWithReply,ASWebAuthenticationPresentationContextProviding {
    weak var web:WKWebView?
    var auth:ASWebAuthenticationSession?
    var attempt=0
    var html="",theme="",dark=false,tone=0
    func resource(_ file:String,_ ext:String)->String{
        guard let url=Bundle.main.url(forResource:file,withExtension:ext),let text=try? String(contentsOf:url,encoding:.utf8) else{return ""}
        return text
    }
    func prepare(_ model:Model){
        let data=model.data
        var old:[String:Any]=["name":defaults.string(forKey:"folio.desktop.name") ?? "","count":data.posts.count]
        let likes=defaults.string(forKey:"folio.desktop.likes") ?? ""
        func transfer(_ item:Item,_ id:String){
            old["like"+id]=likes.contains("|"+item.id+"|")
            old["save"+id]=data.saved.contains(item.id)
            old["join"+id]=data.joined.contains(item.id)
        }
        for item in model.catalog{transfer(item,item.id)}
        for (index,item) in data.posts.reversed().enumerated(){
            let n=String(index+1),id="local"+n
            old["post"+n]=item.title;old["event"+id]=item.section==1
            old["category"+id]=item.tag.hasPrefix("Совместная") ? 1 : item.tag.hasPrefix("Событие") ? 2 : 3
            old["details"+id]=item.body
            transfer(item,id)
        }
        let bytes=(try? JSONSerialization.data(withJSONObject:old)) ?? Data("{}".utf8)
        html=resource("desktop","html").replacingOccurrences(of:"@@LEGACY@@",with:bytes.base64EncodedString())
        theme=resource("mobile","js")
    }
    // Without a connection the demo opens, but the app still remembers that the person is signed in.
    func demo(remember:Bool=true){if remember{defaults.set(false,forKey:"folio.cloud")};web?.loadHTMLString(html,baseURL:URL(string:local+"/demo.html"))}
    func cloud(){web?.load(URLRequest(url:URL(string:server+"/api/campus")!,cachePolicy:.reloadIgnoringLocalCacheData))}
    func js(_ code:String){web?.evaluateJavaScript(code,completionHandler:nil)}
    func style(){
        guard let web,!web.isLoading,!theme.isEmpty else{return}
        web.appearance=NSAppearance(named:dark ? .darkAqua:.aqua)
        let accent=accents[accents.indices.contains(tone) ? tone : 0]
        let code=defaults.string(forKey:"folio.language")==nil ? "" : folioLanguage
        js("(\(theme))(\(dark),'\(accent)','\(code)')")
    }
    @objc func action(_ note:Notification){
        guard web?.window?.isKeyWindow==true,let op=note.object as? String else{return}
        switch op{
        case "demo":demo()
        case "google":login(google:true)
        case "login":login()
        case "refresh":if web?.url?.host=="folio-device.invalid" && !defaults.bool(forKey:"folio.cloud"){demo()}else{cloud()}
        case "new":js("document.querySelector('[data-a=feed]')?.click();document.querySelector('.writeHere')?.click()")
        case "more":js("location.hash='settings'")
        default:js("document.querySelector('#nav [data-a="+op+"]')?.click()")
        }
    }
    func webView(_ view:WKWebView,didFinish navigation:WKNavigation!){
        if view.url?.host=="folio-campus.vercel.app"{
            if view.url?.path=="/"{demo();return}
            if view.url?.path=="/api/campus"{defaults.set(true,forKey:"folio.cloud")}
        }
        style()
    }
    func webView(_ view:WKWebView,didFailProvisionalNavigation navigation:WKNavigation!,withError error:Error){
        if (error as NSError).code==NSURLErrorCancelled{return}
        if defaults.bool(forKey:"folio.cloud"){demo(remember:false)}
        alert(tr("Could not load the page.","Stránku se nepodařilo načíst.","Не удалось загрузить страницу. "))
    }
    func webView(_ view:WKWebView,decidePolicyFor action:WKNavigationAction,decisionHandler reply:@escaping(WKNavigationActionPolicy)->Void){
        guard let u=action.request.url else{reply(.cancel);return}
        if u.absoluteString=="about:blank"{reply(.allow);return}
        if u.scheme=="https",u.port==nil,["folio-device.invalid","folio-campus.vercel.app"].contains(u.host){
            if u.path=="/online" || u.path=="/google"{reply(.cancel);login(google:u.path=="/google");return}
            if u.path=="/appearance"{reply(.cancel);appearance();return}
            if u.path=="/timetable"{reply(.cancel);timetable(u);return}
            if u.path=="/demo.html" && u.host=="folio-campus.vercel.app"{reply(.cancel);demo();return}
            reply(.allow);return
        }
        reply(.cancel)
        if action.navigationType == .linkActivated,["http","https","mailto"].contains(u.scheme){NSWorkspace.shared.open(u)}
    }
    func userContentController(_ controller:WKUserContentController,didReceive message:WKScriptMessage,replyHandler reply:@escaping(Any?,String?)->Void){
        if message.name=="folioLocale"{
            guard message.frameInfo.isMainFrame,
                  let host=message.frameInfo.request.url?.host,
                  ["folio-device.invalid","folio-campus.vercel.app"].contains(host),
                  let code=message.body as? String,supportedLocales.contains(code)
            else{reply(nil,"Invalid language");return}
            if defaults.string(forKey:"folio.language") != code{defaults.set(code,forKey:"folio.language")}
            reply(true,nil);return
        }
        guard message.frameInfo.isMainFrame,message.frameInfo.securityOrigin.host=="folio-device.invalid",
              let query=message.body as? String,query.hasPrefix("?"),query.count<4096,
              let url=URL(string:server+"/api/papers"+query) else{reply(nil,"Invalid request");return}
        Task{
            do{
                let (data,response)=try await URLSession.shared.data(from:url)
                guard (response as? HTTPURLResponse)?.statusCode==200 else{throw URLError(.badServerResponse)}
                reply(String(decoding:data,as:UTF8.self),nil)
            }catch{reply(nil,"Catalog unavailable")}
        }
    }
    // The page that SIS made for calendars, with the private key of the student. No other address is ever asked.
    func sis(_ page:URL)->URL?{
        guard let text=URLComponents(url:page,resolvingAgainstBaseURL:false)?.queryItems?.first(where:{$0.name=="link"})?.value,
              let parts=URLComponents(string:text),parts.scheme=="https",parts.host=="is.cuni.cz",parts.port==nil,parts.user==nil,parts.password==nil,
              ["/studium/rozvrhng/roz_externi.php","/studium/eng/rozvrhng/roz_externi.php"].contains(parts.path),
              parts.queryItems?.contains(where:{$0.name=="auth_key" && $0.value?.isEmpty==false})==true else{return nil}
        return parts.url
    }
    // The app loads the timetable by itself: SIS answers the student's own computer, but often refuses our server.
    func timetable(_ page:URL){
        let address=sis(page)
        Task{
            var detail="null"
            if let address{
                var request=URLRequest(url:address,cachePolicy:.reloadIgnoringLocalCacheData,timeoutInterval:20)
                request.setValue("FolioCampus/"+(Bundle.main.object(forInfoDictionaryKey:"CFBundleShortVersionString") as? String ?? "0.0.0"),forHTTPHeaderField:"User-Agent")
                let session=URLSession(configuration:.ephemeral)
                defer{session.finishTasksAndInvalidate()}
                if let (data,response)=try? await session.data(for:request,delegate:NoRedirects()),
                   (response as? HTTPURLResponse)?.statusCode==200,data.count<=1_400_000,
                   let json=try? JSONSerialization.data(withJSONObject:[String(decoding:data,as:UTF8.self)]){
                    detail=String(decoding:json,as:UTF8.self)+"[0]"
                }
            }
            js("dispatchEvent(new CustomEvent('folioSis',{detail:\(detail)}))")
        }
    }
    func appearance(){
        let a=NSAlert();a.messageText=tr("Appearance","Vzhled","Оформление")
        let mode=NSPopUpButton(),tone=NSPopUpButton()
        mode.addItems(withTitles:[tr("System","Systémový","Системная"),tr("Light","Světlý","Светлая"),tr("Dark","Tmavý","Тёмная")])
        tone.addItems(withTitles:["Folio",tr("Indigo","Indigová","Индиго"),tr("Ocean","Oceánská","Океан"),tr("Mint","Mátová","Мята"),tr("Amber","Jantarová","Янтарь"),tr("Carmine","Karmínová","Кармин")])
        mode.selectItem(at:defaults.integer(forKey:"folio.mode"));tone.selectItem(at:self.tone)
        let box=NSStackView(views:[mode,tone]);box.frame=NSRect(x:0,y:0,width:300,height:36)
        a.accessoryView=box;a.addButton(withTitle:tr("Apply","Použít","Применить"));a.addButton(withTitle:tr("Cancel","Zrušit","Отмена"))
        if a.runModal() == .alertFirstButtonReturn{
            defaults.set(mode.indexOfSelectedItem,forKey:"folio.mode")
            defaults.set(tone.indexOfSelectedItem,forKey:"folio.tone")
        }
    }
    func alert(_ text:String){let a=NSAlert();a.messageText=text;a.addButton(withTitle:"OK");a.runModal()}
    func webView(_ w:WKWebView,runJavaScriptAlertPanelWithMessage message:String,initiatedByFrame frame:WKFrameInfo,completionHandler done:@escaping()->Void){alert(message);done()}
    func webView(_ w:WKWebView,runJavaScriptConfirmPanelWithMessage message:String,initiatedByFrame frame:WKFrameInfo,completionHandler done:@escaping(Bool)->Void){
        let a=NSAlert();a.messageText=message;a.addButton(withTitle:tr("Confirm","Potvrdit","Подтвердить"));a.addButton(withTitle:tr("Cancel","Zrušit","Отмена"))
        done(a.runModal() == .alertFirstButtonReturn)
    }
    func webView(_ w:WKWebView,runOpenPanelWith parameters:WKOpenPanelParameters,initiatedByFrame frame:WKFrameInfo,completionHandler done:@escaping([URL]?)->Void){
        let panel=NSOpenPanel();panel.prompt=tr("Open","Otevřít","Открыть");panel.allowedContentTypes=[.jpeg,.png,.webP,.pdf]+[UTType(filenameExtension:"ics")].compactMap{$0}
        panel.begin{result in done(result == .OK ? panel.urls:nil)}
    }
    func presentationAnchor(for session:ASWebAuthenticationSession)->ASPresentationAnchor{web!.window!}
    func login(google:Bool=false){
        guard web?.window != nil else{return}
        // A forgotten browser window must not block the next attempt.
        auth?.cancel();auth=nil
        attempt+=1
        let current=attempt
        func encode(_ bytes:Data)->String{bytes.base64EncodedString().replacingOccurrences(of:"+",with:"-").replacingOccurrences(of:"/",with:"_").replacingOccurrences(of:"=",with:"")}
        func random()->String{encode(Data((0..<32).map{_ in UInt8.random(in:0...255)}))}
        let verifier=random(),state=random(),challenge=encode(Data(SHA256.hash(data:Data(verifier.utf8))))
        let start=URL(string:server+"/android.html?lang="+folioLanguage+"#"+challenge+"."+state+(google ? ".mac.google" : ".mac"))!
        auth=ASWebAuthenticationSession(url:start,callbackURLScheme:callback){[weak self] url,error in
            Task{@MainActor in
                guard let self,self.attempt==current else{return}
                self.auth=nil
                guard let url else{return}
                let args=URLComponents(url:url,resolvingAgainstBaseURL:false)?.queryItems ?? []
                guard url.scheme==callback,url.host=="login",url.path=="/complete",args.first(where:{$0.name=="state"})?.value==state,
                      let code=args.first(where:{$0.name=="code"})?.value else{self.alert(tr("Start sign-in again.","Spusťte přihlášení znovu.","Начните вход заново."));return}
                await self.redeem(code,verifier)
            }
        }
        auth?.presentationContextProvider=self
        if auth?.start() != true{auth=nil;alert(tr("Could not open the sign-in window.","Přihlašovací okno se nepodařilo otevřít.","Не удалось открыть окно авторизации."))}
    }
    func redeem(_ code:String,_ verifier:String)async{
        do{
            var request=URLRequest(url:URL(string:server+"/api/campus?op=android-redeem")!)
            request.httpMethod="POST";request.setValue(server,forHTTPHeaderField:"Origin");request.setValue("application/json",forHTTPHeaderField:"Content-Type")
            request.httpBody=try JSONSerialization.data(withJSONObject:["code":code,"verifier":verifier])
            let session=URLSession(configuration:.ephemeral)
            defer{session.finishTasksAndInvalidate()}
            let (_,res)=try await session.data(for:request)
            guard (res as? HTTPURLResponse)?.statusCode==200,
                  let cookie=session.configuration.httpCookieStorage?.cookies(for:request.url!)?.first(where:{$0.name=="__Host-folio" && $0.isSecure && $0.isHTTPOnly}),
                  let web else{throw URLError(.userAuthenticationRequired)}
            await web.configuration.websiteDataStore.httpCookieStore.setCookie(cookie)
            cloud()
        }catch{alert(tr("Sign-in failed. Try again.","Přihlášení se nezdařilo. Zkuste to znovu.","Вход не завершён. Повторите попытку."))}
    }
}
