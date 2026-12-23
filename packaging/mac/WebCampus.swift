import SwiftUI
import WebKit
import AuthenticationServices
import CryptoKit
import UniformTypeIdentifiers

private let server="https://folio-campus.vercel.app"
private let local="https://folio-device.invalid"
private let callback="app.vercel.foliocampus.mac"
private let defaults=UserDefaults.standard
private let accents=["#be1035","#6638c8","#135cbe","#00755e","#a34406"]
private let navigate=Notification.Name("folio.navigate")

struct CampusCommands:Commands {
    @AppStorage("folio.mode") var mode=0
    @AppStorage("folio.tone") var tone=0
    func send(_ action:String){NotificationCenter.default.post(name:navigate,object:action)}
    var body:some Commands {
        CommandMenu("Кампус"){
            ForEach(0..<5,id: \.self){i in
                Button(tabs[i]){send(["feed","campus","lib","saved","account"][i])}
                    .keyboardShortcut(KeyEquivalent(Character(String(i+1))))
            }
            Divider()
            Button("Новая публикация"){send("new")}.keyboardShortcut("p",modifiers:[.command,.shift])
            Button("Настройки"){send("more")}.keyboardShortcut(",")
            Button("Обновить"){send("refresh")}.keyboardShortcut("r")
            Divider()
            Button("Войти через Google"){send("google")}
            Button("Другие способы входа"){send("login")}
            Button("Демо на этом Mac"){send("demo")}
        }
        CommandMenu("Оформление"){
            Picker("Тема",selection:$mode){
                Text("Системная").tag(0);Text("Светлая").tag(1);Text("Тёмная").tag(2)
            }
            Picker("Акцент",selection:$tone){
                Text("Кармин").tag(0);Text("Индиго").tag(1);Text("Океан").tag(2);Text("Мята").tag(3);Text("Янтарь").tag(4)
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
        config.userContentController.addScriptMessageHandler(b,contentWorld:.page,name:"papers")
        config.userContentController.addUserScript(WKUserScript(source:"if(location.origin==='https://folio-campus.vercel.app'&&!localStorage.folioLang)localStorage.folioLang='ru'",injectionTime:.atDocumentStart,forMainFrameOnly:true))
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
        coordinator.auth?.cancel()
        NotificationCenter.default.removeObserver(coordinator)
    }
}

@MainActor final class Bridge:NSObject,WKNavigationDelegate,WKUIDelegate,WKScriptMessageHandlerWithReply,ASWebAuthenticationPresentationContextProviding {
    weak var web:WKWebView?
    var auth:ASWebAuthenticationSession?
    var html="",theme="",dark=false,tone=0
    func resource(_ file:String,_ ext:String)->String{
        guard let url=Bundle.main.url(forResource:file,withExtension:ext),let text=try? String(contentsOf:url,encoding:.utf8) else{return ""}
        return text
    }
    func prepare(_ model:Model){
        let data=model.data
        var old:[String:Any]=["name":defaults.string(forKey:"folio.desktop.name") ?? "Я","count":data.posts.count]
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
    func demo(){defaults.set(false,forKey:"folio.cloud");web?.loadHTMLString(html,baseURL:URL(string:local+"/demo.html"))}
    func cloud(){web?.load(URLRequest(url:URL(string:server+"/api/campus")!,cachePolicy:.reloadIgnoringLocalCacheData))}
    func js(_ code:String){web?.evaluateJavaScript(code,completionHandler:nil)}
    func style(){
        guard let web,!web.isLoading,!theme.isEmpty else{return}
        web.appearance=NSAppearance(named:dark ? .darkAqua:.aqua)
        js("("+theme+")("+String(dark)+",'"+accents[accents.indices.contains(tone) ? tone:0]+"')")
    }
    @objc func action(_ note:Notification){
        guard web?.window?.isKeyWindow==true,let op=note.object as? String else{return}
        switch op{
        case "demo":demo()
        case "google":login(google:true)
        case "login":login()
        case "refresh":if web?.url?.host=="folio-device.invalid"{demo()}else{cloud()}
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
        if defaults.bool(forKey:"folio.cloud"){demo()}
        alert("Не удалось загрузить страницу. "+error.localizedDescription)
    }
    func webView(_ view:WKWebView,decidePolicyFor action:WKNavigationAction,decisionHandler reply:@escaping(WKNavigationActionPolicy)->Void){
        guard let u=action.request.url else{reply(.cancel);return}
        if u.absoluteString=="about:blank"{reply(.allow);return}
        if u.scheme=="https",u.port==nil,["folio-device.invalid","folio-campus.vercel.app"].contains(u.host){
            if u.path=="/online" || u.path=="/google"{reply(.cancel);login(google:u.path=="/google");return}
            if u.path=="/appearance"{reply(.cancel);appearance();return}
            if u.path=="/demo.html" && u.host=="folio-campus.vercel.app"{reply(.cancel);demo();return}
            reply(.allow);return
        }
        reply(.cancel)
        if action.navigationType == .linkActivated,["http","https"].contains(u.scheme){NSWorkspace.shared.open(u)}
    }
    func userContentController(_ controller:WKUserContentController,didReceive message:WKScriptMessage,replyHandler reply:@escaping(Any?,String?)->Void){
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
    func appearance(){
        let a=NSAlert();a.messageText="Оформление"
        let mode=NSPopUpButton(),tone=NSPopUpButton()
        mode.addItems(withTitles:["Системная","Светлая","Тёмная"])
        tone.addItems(withTitles:["Кармин","Индиго","Океан","Мята","Янтарь"])
        mode.selectItem(at:defaults.integer(forKey:"folio.mode"));tone.selectItem(at:self.tone)
        let box=NSStackView(views:[mode,tone]);box.frame=NSRect(x:0,y:0,width:300,height:36)
        a.accessoryView=box;a.addButton(withTitle:"Применить");a.addButton(withTitle:"Отмена")
        if a.runModal() == .alertFirstButtonReturn{
            defaults.set(mode.indexOfSelectedItem,forKey:"folio.mode")
            defaults.set(tone.indexOfSelectedItem,forKey:"folio.tone")
        }
    }
    func alert(_ text:String){let a=NSAlert();a.messageText=text;a.runModal()}
    func webView(_ w:WKWebView,runJavaScriptAlertPanelWithMessage message:String,initiatedByFrame frame:WKFrameInfo,completionHandler done:@escaping()->Void){alert(message);done()}
    func webView(_ w:WKWebView,runJavaScriptConfirmPanelWithMessage message:String,initiatedByFrame frame:WKFrameInfo,completionHandler done:@escaping(Bool)->Void){
        let a=NSAlert();a.messageText=message;a.addButton(withTitle:"Подтвердить");a.addButton(withTitle:"Отмена")
        done(a.runModal() == .alertFirstButtonReturn)
    }
    func webView(_ w:WKWebView,runOpenPanelWith parameters:WKOpenPanelParameters,initiatedByFrame frame:WKFrameInfo,completionHandler done:@escaping([URL]?)->Void){
        let panel=NSOpenPanel();panel.allowedContentTypes=[.jpeg,.png,.webP]
        panel.begin{result in done(result == .OK ? panel.urls:nil)}
    }
    func presentationAnchor(for session:ASWebAuthenticationSession)->ASPresentationAnchor{web!.window!}
    func login(google:Bool=false){
        guard auth==nil,web?.window != nil else{return}
        func encode(_ bytes:Data)->String{bytes.base64EncodedString().replacingOccurrences(of:"+",with:"-").replacingOccurrences(of:"/",with:"_").replacingOccurrences(of:"=",with:"")}
        func random()->String{encode(Data((0..<32).map{_ in UInt8.random(in:0...255)}))}
        let verifier=random(),state=random(),challenge=encode(Data(SHA256.hash(data:Data(verifier.utf8))))
        let start=URL(string:server+"/android.html#"+challenge+"."+state+(google ? ".mac.google" : ".mac"))!
        auth=ASWebAuthenticationSession(url:start,callbackURLScheme:callback){[weak self] url,error in
            Task{@MainActor in
                guard let self else{return}
                self.auth=nil
                guard let url else{return}
                let args=URLComponents(url:url,resolvingAgainstBaseURL:false)?.queryItems ?? []
                guard url.scheme==callback,url.host=="login",url.path=="/complete",args.first(where:{$0.name=="state"})?.value==state,
                      let code=args.first(where:{$0.name=="code"})?.value else{self.alert("Начните вход заново.");return}
                await self.redeem(code,verifier)
            }
        }
        auth?.presentationContextProvider=self
        if auth?.start() != true{auth=nil;alert("Не удалось открыть окно авторизации.")}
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
        }catch{alert("Вход не завершён. Повторите попытку.")}
    }
}
