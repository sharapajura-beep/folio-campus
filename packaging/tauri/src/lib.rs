// Folio Campus for Windows and iPhone: a small shell around the same pages as the website.
use base64::{engine::general_purpose::URL_SAFE_NO_PAD, Engine};
use serde_json::{json, Value};
use sha2::{Digest, Sha256};
use std::{
    fs,
    path::PathBuf,
    sync::Mutex,
    thread,
    time::{Duration, Instant},
};
use tauri::{
    http::{Request, Response},
    webview::{NewWindowResponse, PageLoadEvent},
    AppHandle, Manager, Url, WebviewUrl, WebviewWindow, WebviewWindowBuilder,
};
use tauri_plugin_opener::OpenerExt;

#[cfg(target_os = "ios")]
mod ios;

const SITE: &str = "https://folio-campus.vercel.app";
#[cfg(not(target_os = "ios"))]
const PLATFORM: &str = "windows";
#[cfg(target_os = "ios")]
const PLATFORM: &str = "ios";
#[cfg(not(target_os = "ios"))]
const SCHEME: &str = "app.vercel.foliocampus.windows";
#[cfg(target_os = "ios")]
const SCHEME: &str = "app.vercel.foliocampus.ios";
// WebView2 cannot open custom schemes directly, so Tauri maps them to a local https address.
#[cfg(windows)]
const LOCAL: &str = "https://folio.localhost";
#[cfg(not(windows))]
const LOCAL: &str = "folio://localhost";
// The first colour is empty: it keeps the palette of the website.
const ACCENTS: [&str; 6] = ["", "#6638c8", "#135cbe", "#00755e", "#a34406", "#be1035"];
const LANGUAGES: [&str; 10] = ["cs", "en", "ru", "uk", "de", "fr", "pl", "es", "sk", "zh"];
const POLICY: &str = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src data:; media-src blob:; frame-src 'none'; object-src 'none'; base-uri 'none'";

struct Attempt {
    verifier: String,
    state: String,
    started: Instant,
}
struct Shell {
    file: PathBuf,
    settings: Mutex<Value>,
    attempt: Mutex<Option<Attempt>>,
}
impl Shell {
    fn get(&self, key: &str) -> Value {
        self.settings.lock().unwrap()[key].clone()
    }
    fn number(&self, key: &str) -> usize {
        self.get(key).as_u64().unwrap_or(0) as usize
    }
    fn online(&self) -> bool {
        self.get("online") == true
    }
    fn set(&self, key: &str, value: Value) {
        let mut settings = self.settings.lock().unwrap();
        if settings[key] == value {
            return;
        }
        settings[key] = value;
        if let Some(dir) = self.file.parent() {
            let _ = fs::create_dir_all(dir);
        }
        let _ = fs::write(&self.file, settings.to_string());
    }
}

#[derive(Debug, PartialEq)]
enum Page {
    Local,
    Site,
    Other,
}
fn page(url: &Url) -> Page {
    let is = |base: &str| {
        let base = Url::parse(base).unwrap();
        url.scheme() == base.scheme()
            && url.host_str() == base.host_str()
            && url.port().is_none()
            && url.username().is_empty()
            && url.password().is_none()
    };
    if is(LOCAL) {
        Page::Local
    } else if is(SITE) {
        Page::Site
    } else {
        Page::Other
    }
}

fn window(app: &AppHandle) -> Option<WebviewWindow> {
    app.get_webview_window("main")
}
fn open(app: &AppHandle, address: &str) {
    if let (Some(window), Ok(url)) = (window(app), Url::parse(address)) {
        let _ = window.navigate(url);
    }
}
fn demo(app: &AppHandle) {
    // Signed out: the classes of this person must not appear here any more.
    #[cfg(target_os = "ios")]
    ios::remind(&[]);
    app.state::<Shell>().set("online", json!(false));
    open(app, &format!("{LOCAL}/demo.html"));
}
/// The page hands over the next reminders before classes: when to ring, when the class begins, title, "In {n} min", hour and room.
#[cfg(target_os = "ios")]
fn reminders(app: &AppHandle, url: &Url) {
    let now = std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).unwrap_or_default().as_secs_f64();
    let list = url.query_pairs().find(|(key, _)| key == "list").and_then(|(_, text)| bells(&text, now));
    let on = list.is_some_and(|list| ios::remind(&list));
    if let Some(window) = window(app) {
        let _ = window.eval(format!("dispatchEvent(new CustomEvent('folioBells',{{detail:{on}}}))"));
    }
}
#[cfg(any(target_os = "ios", test))]
fn bells(text: &str, now: f64) -> Option<Vec<(f64, String, String)>> {
    let list: Vec<(f64, f64, String, String, String)> = serde_json::from_str(text).ok()?;
    // The system keeps 64 waiting notifications at most.
    let next = list.into_iter().filter(|x| x.0 / 1000.0 > now).take(60);
    Some(next.map(|(at, start, title, soon, rest)| {
        let minutes = ((start - at) / 60000.0).round();
        (at / 1000.0 - now, title, format!("{} · {rest}", soon.replace("{n}", &minutes.to_string())))
    }).collect())
}
/// The page that SIS made for calendars, with the private key of the student. No other address is ever asked.
fn sis(link: &str) -> Option<Url> {
    let url = Url::parse(link).ok()?;
    let own = url.scheme() == "https"
        && url.host_str() == Some("is.cuni.cz")
        && url.port().is_none()
        && url.username().is_empty()
        && url.password().is_none()
        && ["/studium/rozvrhng/roz_externi.php", "/studium/eng/rozvrhng/roz_externi.php"].contains(&url.path())
        && url.query_pairs().any(|(key, value)| key == "auth_key" && !value.is_empty());
    own.then_some(url)
}
fn calendar(app: &AppHandle, link: &str) -> Option<String> {
    let url = sis(link)?;
    let version = &app.package_info().version;
    let mut response = agent().get(url.as_str()).header("User-Agent", format!("FolioCampus/{version}")).call().ok()?;
    if response.status() != 200 {
        return None;
    }
    let bytes = response.body_mut().with_config().limit(1_400_000).read_to_vec().ok()?;
    Some(String::from_utf8_lossy(&bytes).into_owned())
}
/// The app loads the timetable by itself: SIS answers the student's own device, but often refuses our server.
fn timetable(app: &AppHandle, url: &Url) {
    let link = url.query_pairs().find(|(key, _)| key == "link").map(|(_, link)| link.into_owned());
    let text = json!(link.and_then(|link| calendar(app, &link)));
    if let Some(window) = window(app) {
        let _ = window.eval(format!("dispatchEvent(new CustomEvent('folioSis',{{detail:{text}}}))"));
    }
}
/// A tap on a reminder opens the timetable, at once or as soon as the page is ready.
#[cfg(target_os = "ios")]
pub(crate) fn lessons(app: &AppHandle, tapped: bool) {
    use std::sync::atomic::{AtomicBool, Ordering::Relaxed};
    static WAITING: AtomicBool = AtomicBool::new(false);
    static READY: AtomicBool = AtomicBool::new(false);
    if tapped { &WAITING } else { &READY }.store(true, Relaxed);
    if READY.load(Relaxed) && WAITING.swap(false, Relaxed) {
        if let Some(window) = window(app) {
            let _ = window.eval("if(location.pathname==='/api/campus')location.hash='lessons'");
        }
    }
}
fn external(app: &AppHandle, url: &Url) {
    if matches!(url.scheme(), "http" | "https" | "mailto") {
        let _ = app.opener().open_url(url.as_str(), None::<&str>);
    }
}
fn dialog(app: &AppHandle, title: Value, choices: Value) {
    if let Some(window) = window(app) {
        let script = include_str!("dialog.js");
        let _ = window.eval(format!("({script})({title},{choices})"));
    }
}
/// One text in every language of the app: the rest of the translations is in packaging/words.txt.
fn words(en: &str, cs: &str, ru: &str) -> Value {
    let mut rows = include_str!("../../words.txt").lines().map(|line| line.split('|').collect::<Vec<_>>());
    // The first row names the languages.
    let names = rows.next().unwrap_or_default();
    let mut all = json!({"en": en, "cs": cs, "ru": ru});
    if let Some(row) = rows.find(|row| row[0] == en) {
        for (name, text) in names.iter().zip(row) {
            all[*name] = json!(text);
        }
    }
    all
}
fn message(app: &AppHandle, en: &str, cs: &str, ru: &str) {
    dialog(app, words(en, cs, ru), json!([]));
}

fn style(app: &AppHandle) {
    let shell = app.state::<Shell>();
    let Some(window) = window(app) else { return };
    if !window.url().is_ok_and(|url| page(&url) != Page::Other) {
        return;
    }
    let accent = ACCENTS.get(shell.number("tone")).unwrap_or(&"");
    let language = shell.get("language");
    // Mode 0 follows the system, also when the system changes later.
    let _ = window.eval(format!(
        "(()=>{{const system=window.folioSystem??=matchMedia('(prefers-color-scheme:dark)'),mode={},
         apply=()=>({})(mode?mode===2:system.matches,{},{});system.onchange=mode?null:apply;apply()}})()",
        shell.number("mode"),
        include_str!("../assets/mobile.js"),
        json!(accent),
        json!(language.as_str().unwrap_or(""))
    ));
}
#[cfg(desktop)]
fn window_theme(mode: usize) -> Option<tauri::Theme> {
    [None, Some(tauri::Theme::Light), Some(tauri::Theme::Dark)][mode.min(2)]
}
/// Applies the theme to the parts drawn by the system, such as the title bar or the iPhone clock.
fn system_theme(window: &WebviewWindow, mode: usize) {
    #[cfg(desktop)]
    let _ = window.set_theme(window_theme(mode));
    #[cfg(target_os = "ios")]
    let _ = window.with_webview(move |view| unsafe {
        use objc2::{msg_send, runtime::AnyObject};
        let view: *mut AnyObject = view.inner().cast();
        let window: *mut AnyObject = msg_send![view, window];
        // UIUserInterfaceStyle has the same order: system, light, dark.
        let _: () = msg_send![window, setOverrideUserInterfaceStyle: mode.min(2) as isize];
    });
}
fn appearance(app: &AppHandle, url: &Url) {
    let shell = app.state::<Shell>();
    let mut changed = false;
    for (key, value) in url.query_pairs() {
        let limit = if key == "mode" { 3 } else { ACCENTS.len() };
        if let (true, Ok(value)) = (key == "mode" || key == "tone", value.parse::<usize>()) {
            if value < limit {
                shell.set(&key, json!(value));
                changed = true;
            }
        }
    }
    if changed {
        if let Some(window) = window(app) {
            system_theme(&window, shell.number("mode"));
        }
        return style(app);
    }
    let names = [
        words("System theme", "Systémový motiv", "Системная тема"),
        words("Light theme", "Světlý motiv", "Светлая тема"),
        words("Dark theme", "Tmavý motiv", "Тёмная тема"),
        json!("Folio"),
        words("Indigo", "Indigová", "Индиго"),
        words("Ocean", "Oceánská", "Океан"),
        words("Mint", "Mátová", "Мята"),
        words("Amber", "Jantarová", "Янтарь"),
        words("Carmine", "Karmínová", "Кармин"),
    ];
    let (mode, tone) = (shell.number("mode"), shell.number("tone"));
    let choices: Vec<Value> = names
        .into_iter()
        .enumerate()
        .map(|(i, name)| {
            let (key, value, current) = if i < 3 { ("mode", i, mode) } else { ("tone", i - 3, tone) };
            json!([name, format!("/appearance?{key}={value}"), value == current])
        })
        .collect();
    dialog(
        app,
        words("Appearance", "Vzhled", "Оформление"),
        json!(choices),
    );
}

fn random() -> String {
    let mut bytes = [0u8; 32];
    getrandom::fill(&mut bytes).expect("system random generator");
    URL_SAFE_NO_PAD.encode(bytes)
}
fn challenge(verifier: &str) -> String {
    URL_SAFE_NO_PAD.encode(Sha256::digest(verifier))
}
/// Sign-in runs in the browser, which returns a one-time code to this app.
fn login(app: &AppHandle, google: bool) {
    let shell = app.state::<Shell>();
    let (verifier, state) = (random(), random());
    let language = shell.get("language");
    let address = format!(
        "{SITE}/android.html?lang={}#{}.{state}.{PLATFORM}{}",
        language.as_str().unwrap_or("en"),
        challenge(&verifier),
        if google { ".google" } else { "" }
    );
    *shell.attempt.lock().unwrap() = Some(Attempt { verifier, state, started: Instant::now() });
    // iPhone shows Safari inside the app and hands the answer back directly.
    #[cfg(target_os = "ios")]
    {
        use tauri_plugin_web_auth::{AuthenticateRequest, WebAuthExt};
        let request = AuthenticateRequest { url: address, callback_scheme: SCHEME.into() };
        // An error means that the user closed the sign-in window.
        if let Ok(answer) = app.web_auth().authenticate(request) {
            receive(app, &answer.callback_url);
        }
    }
    #[cfg(desktop)]
    if app.opener().open_url(address, None::<&str>).is_err() {
        message(app, "A browser is required to sign in", "K přihlášení je potřeba prohlížeč", "Для входа нужен браузер");
    }
}
/// Returns the one-time code only when the link answers the current sign-in attempt.
fn returned_code(address: &str, attempt: &Attempt) -> Option<String> {
    let url = Url::parse(address).ok()?;
    if url.scheme() != SCHEME || url.host_str() != Some("login") || url.path() != "/complete" {
        return None;
    }
    let value = |name: &str| url.query_pairs().find(|(key, _)| key == name).map(|(_, value)| value.into_owned());
    let code = value("code")?;
    let valid = code.len() == 43 && code.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-' || b == b'_');
    (valid && value("state")? == attempt.state && attempt.started.elapsed() < Duration::from_secs(600)).then_some(code)
}
fn receive(app: &AppHandle, address: &str) {
    let shell = app.state::<Shell>();
    let ready = {
        let mut attempt = shell.attempt.lock().unwrap();
        let code = attempt.as_ref().and_then(|attempt| returned_code(address, attempt));
        code.and_then(|code| Some((code, attempt.take()?.verifier)))
    };
    let Some((code, verifier)) = ready else {
        return message(app, "Start sign-in again in the app", "Spusťte přihlášení znovu v aplikaci", "Начни вход заново из приложения");
    };
    let app = app.clone();
    // Cookies must not be changed on the window thread: WebView2 would lock up.
    thread::spawn(move || {
        let done = redeem(&code, &verifier).and_then(|cookie| store(&app, &cookie));
        if done.is_some() {
            open(&app, &format!("{SITE}/api/campus"));
        } else {
            message(&app, "Sign-in failed. Try again.", "Přihlášení se nezdařilo. Zkuste to znovu.", "Вход не завершён. Повтори попытку.");
        }
    });
}
fn agent() -> ureq::Agent {
    ureq::Agent::config_builder()
        .timeout_global(Some(Duration::from_secs(20)))
        .max_redirects(0)
        .build()
        .into()
}
fn redeem(code: &str, verifier: &str) -> Option<String> {
    let response = agent()
        .post(format!("{SITE}/api/campus?op=android-redeem"))
        .header("Origin", SITE)
        .header("Content-Type", "application/json")
        .send(json!({"code": code, "verifier": verifier}).to_string())
        .ok()?;
    if response.status() != 200 {
        return None;
    }
    let cookies = response.headers().get_all("set-cookie");
    cookies.iter().filter_map(|value| value.to_str().ok()).find(|value| value.starts_with("__Host-folio=")).map(Into::into)
}
#[cfg(target_os = "ios")]
fn store(app: &AppHandle, header: &str) -> Option<()> {
    ios::store(&window(app)?, &Url::parse(SITE).ok()?, header)
}
#[cfg(not(target_os = "ios"))]
fn store(app: &AppHandle, header: &str) -> Option<()> {
    let mut cookie = tauri::webview::Cookie::parse(header.to_owned()).ok()?;
    cookie.set_domain("folio-campus.vercel.app");
    window(app)?.set_cookie(cookie).ok()
}

fn answer(status: u16, kind: &str, body: Vec<u8>) -> Response<Vec<u8>> {
    Response::builder()
        .status(status)
        .header("Content-Type", kind)
        .header("Cache-Control", "no-store")
        .header("Content-Security-Policy", POLICY)
        .body(body)
        .unwrap()
}
fn papers(query: &str) -> Option<Vec<u8>> {
    let mut response = agent().get(format!("{SITE}/api/papers?{query}")).call().ok()?;
    if response.status() != 200 {
        return None;
    }
    response.body_mut().read_to_vec().ok()
}
fn local(request: &Request<Vec<u8>>) -> Response<Vec<u8>> {
    macro_rules! file {
        ($kind:expr, $name:expr) => {
            answer(200, $kind, include_bytes!(concat!("../assets/", $name)).to_vec())
        };
    }
    match request.uri().path() {
        "/demo.html" => file!("text/html; charset=utf-8", "demo.html"),
        "/device.js" => file!("text/javascript; charset=utf-8", "device.js"),
        "/glass.js" => file!("text/javascript; charset=utf-8", "glass.js"),
        "/manifest.webmanifest" => file!("application/manifest+json", "manifest.webmanifest"),
        "/32.png" => file!("image/png", "32.png"),
        "/180.png" => file!("image/png", "180.png"),
        "/192.png" => file!("image/png", "192.png"),
        "/512.png" => file!("image/png", "512.png"),
        // Older versions kept posts here. The Windows app has none.
        "/legacy.json" => answer(200, "application/json", b"{}".to_vec()),
        "/api/papers" => match papers(request.uri().query().unwrap_or("")) {
            Some(body) => answer(200, "application/json", body),
            None => answer(503, "text/plain", Vec::new()),
        },
        _ => answer(404, "text/plain", Vec::new()),
    }
}

/// Decides whether the window may open an address. Some addresses are commands for the app.
fn allow(app: &AppHandle, url: &Url) -> bool {
    let place = page(url);
    if place == Page::Other {
        if url.as_str() == "about:blank" {
            return true;
        }
        external(app, url);
        return false;
    }
    let command: fn(&AppHandle, &Url) = match (url.path(), place) {
        ("/appearance", _) => appearance,
        ("/timetable", _) => timetable,
        #[cfg(target_os = "ios")]
        ("/reminders", _) => reminders,
        ("/online", Page::Local) => |app, _| login(app, false),
        ("/google", Page::Local) => |app, _| login(app, true),
        ("/demo.html", Page::Site) => |app, _| demo(app),
        _ => return true,
    };
    // Run after this event ends: WebView2 does not accept new work inside it.
    let (app, url) = (app.clone(), url.clone());
    thread::spawn(move || command(&app, &url));
    false
}
fn loaded(app: &AppHandle, url: &Url) {
    let shell = app.state::<Shell>();
    match (page(url), url.path()) {
        (Page::Other, _) => return,
        // The website's start page means that the user signed out.
        (Page::Site, "/") => return demo(app),
        (Page::Site, "/api/campus") => shell.set("online", json!(true)),
        (Page::Site, _) => {}
        (Page::Local, _) => shell.set("online", json!(false)),
    }
    style(app);
    #[cfg(target_os = "ios")]
    if page(url) == Page::Site {
        lessons(app, false);
    }
}

fn build(app: &AppHandle) -> tauri::Result<()> {
    let shell = app.state::<Shell>();
    let start = if shell.online() { format!("{SITE}/api/campus") } else { format!("{LOCAL}/demo.html") };
    let start = Url::parse(&start).unwrap();
    let start = if page(&start) == Page::Local { WebviewUrl::CustomProtocol(start) } else { WebviewUrl::External(start) };
    let (moving, opening, finished) = (app.clone(), app.clone(), app.clone());
    let builder = WebviewWindowBuilder::new(app, "main", start)
        .use_https_scheme(true)
        // The site offers a newer app if this version is too old.
        .initialization_script(format!("window.folioShell='{}'", app.package_info().version))
        // The app can load the calendar of SIS by itself.
        .initialization_script("window.folioSis=1")
        // The iPhone app can ring before a class.
        .initialization_script(if cfg!(target_os = "ios") { "window.folioBells=1" } else { "" })
        .on_navigation(move |url| allow(&moving, url))
        .on_new_window(move |url, _| {
            external(&opening, &url);
            NewWindowResponse::Deny
        })
        .on_document_title_changed(|window, title| {
            // mobile.js reports the chosen language through the page title.
            let code = title.strip_prefix("Folio Campus · ").unwrap_or("");
            if LANGUAGES.contains(&code) {
                window.state::<Shell>().set("language", json!(code));
            }
        })
        .on_page_load(move |_, load| {
            if load.event() == PageLoadEvent::Finished {
                let (app, url) = (finished.clone(), load.url().clone());
                thread::spawn(move || loaded(&app, &url));
            }
        });
    #[cfg(desktop)]
    let builder = builder
        .title("Folio Campus")
        .inner_size(1200.0, 820.0)
        .min_inner_size(380.0, 560.0)
        .center()
        .prevent_overflow() // Small screens get a smaller window.
        .theme(window_theme(shell.number("mode")));
    let window = builder.build()?;
    #[cfg(target_os = "ios")]
    system_theme(&window, shell.number("mode"));
    let _ = window;
    Ok(())
}

/// Checks on a real system that the web view accepts and keeps the session cookie.
#[cfg(feature = "selftest")]
fn selftest(app: AppHandle) {
    let output = PathBuf::from(std::env::var("FOLIO_SELFTEST").expect("FOLIO_SELFTEST"));
    thread::sleep(Duration::from_secs(8));
    #[cfg(target_os = "ios")]
    screens(&app, &output);
    let stored = store(&app, "__Host-folio=selftest.value; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600");
    #[cfg(target_os = "ios")]
    let kept = {
        let text = ios::cookies(&window(&app).unwrap());
        fs::write(output.join("cookies.log"), &text).unwrap();
        ["__Host-folio", "selftest.value", "folio-campus.vercel.app", "isSecure:TRUE", "isHTTPOnly: YES"].iter().all(|part| text.contains(part))
    };
    #[cfg(not(target_os = "ios"))]
    let kept = window(&app).unwrap().cookies_for_url(Url::parse(SITE).unwrap()).unwrap_or_default().iter().any(|c| {
        c.name() == "__Host-folio" && c.value() == "selftest.value" && c.secure() == Some(true) && c.http_only() == Some(true)
    });
    let result = format!("stored={} kept={kept}", stored.is_some());
    let file = if output.is_dir() { output.join("cookie.txt") } else { output };
    fs::write(file, result).unwrap();
    app.exit(0);
}
/// Walks through the iPhone screens. check-ios.sh takes a picture after every step.
#[cfg(all(feature = "selftest", target_os = "ios"))]
fn screens(app: &AppHandle, output: &std::path::Path) {
    let run = |script: &str| {
        let (send, receive) = std::sync::mpsc::channel();
        window(app).unwrap().eval_with_callback(script, move |x| drop(send.send(x))).unwrap();
        receive.recv_timeout(Duration::from_secs(10)).unwrap_or_else(|_| "no answer".into())
    };
    let step = |name: &str, script: &str, check: &str| {
        run(script);
        thread::sleep(Duration::from_secs(2));
        let mut result = run(check);
        for _ in 0..40 {
            // An empty value means that the page is still loading something.
            if !result.contains(r#"\"\""#) {
                break;
            }
            thread::sleep(Duration::from_millis(250));
            result = run(check);
        }
        fs::write(output.join(format!("{name}.txt")), result).unwrap();
        for _ in 0..100 {
            if output.join(format!("{name}.done")).exists() {
                break;
            }
            thread::sleep(Duration::from_millis(200));
        }
    };
    let (dark, wide) = ("document.documentElement.dataset.theme", "document.documentElement.scrollWidth<=innerWidth");
    step("1-feed", "0", &format!("JSON.stringify([location.href,isSecureContext,document.querySelector('main').innerText.length>200,{wide},document.querySelector('header img').getBoundingClientRect().top>=40])"));
    // Settings first: a system dialog of the web view would block the later steps.
    step("2-settings", "location.hash='settings';0", &format!("JSON.stringify([!!document.querySelector('#androidLook'),{wide}])"));
    step("3-appearance", "document.querySelector('#androidLook').click();0", "JSON.stringify([document.querySelectorAll('#folioDialog button').length])");
    step("4-dark", "document.querySelectorAll('#folioDialog button')[2].click();0", &format!("JSON.stringify([{dark},matchMedia('(prefers-color-scheme:dark)').matches])"));
    step("5-library", "document.querySelector('#nav [data-a=lib]').click();window.papers='';fetch('/api/papers?q=biology').then(r=>window.papers=r.status,e=>window.papers=String(e));0", &format!("JSON.stringify([window.papers,{wide}])"));
    step("6-reminders", "window.bell='';addEventListener('folioBells',e=>window.bell=String(e.detail));const at=Date.now()+4000;location.assign('/reminders?list='+encodeURIComponent(JSON.stringify([[at,at+1800000,'Nezapomeň: Etika','Za {n} min','10:30 · 5'],[at+86400000,at+87300000,'Zítra','Za {n} min','9:00']])));0", "JSON.stringify([window.bell,location.pathname])");
    thread::sleep(Duration::from_secs(6));
    fs::write(output.join("reminders.log"), ios::reminders()).unwrap();
    // A made-up key: SIS answers with an ordinary page, or with nothing when it does not like this computer.
    step("6b-timetable", "window.sis='';addEventListener('folioSis',e=>window.sis=e.detail===null?'nothing':typeof e.detail);location.assign('/timetable?link='+encodeURIComponent('https://is.cuni.cz/studium/rozvrhng/roz_externi.php?format=ical&auth_key=test'));0", "JSON.stringify([window.sis,location.pathname])");
    // The sign-in window covers the app, so this step comes last.
    step("7-google", "location.assign('/google');0", "JSON.stringify([location.pathname])");
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default()
        // The page must not call the plugin: allow() and external() decide what opens.
        .plugin(tauri_plugin_opener::Builder::new().open_js_links_on_click(false).build());
    #[cfg(target_os = "ios")]
    let builder = builder.plugin(tauri_plugin_web_auth::init());
    #[cfg(desktop)]
    let builder = builder.plugin(tauri_plugin_single_instance::init(|app, args, _| {
            if let Some(window) = window(app) {
                let _ = window.unminimize();
                let _ = window.set_focus();
            }
            if let Some(address) = args.get(1).filter(|arg| arg.starts_with(SCHEME)) {
                receive(app, address);
            }
        }));
    builder
        .register_asynchronous_uri_scheme_protocol("folio", |_, request, responder| {
            thread::spawn(move || responder.respond(local(&request)));
        })
        .setup(|app| {
            let file = app.path().app_config_dir()?.join("settings.json");
            let saved = fs::read(&file).ok().and_then(|text| serde_json::from_slice::<Value>(&text).ok());
            let settings = saved.filter(Value::is_object).unwrap_or_else(|| json!({}));
            app.manage(Shell { file, settings: Mutex::new(settings), attempt: Mutex::new(None) });
            #[cfg(target_os = "ios")]
            ios::listen(app.handle());
            build(app.handle())?;
            #[cfg(feature = "selftest")]
            {
                let app = app.handle().clone();
                thread::spawn(move || selftest(app));
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("Folio Campus could not start");
}

#[cfg(test)]
mod tests {
    use super::*;
    fn attempt() -> Attempt {
        Attempt { verifier: random(), state: random(), started: Instant::now() }
    }
    #[test]
    fn only_own_pages_stay_in_the_window() {
        let place = |address: &str| page(&Url::parse(address).unwrap());
        assert_eq!(place(&format!("{LOCAL}/demo.html")), Page::Local);
        assert_eq!(place("https://folio-campus.vercel.app/api/campus"), Page::Site);
        for address in [
            "https://folio-campus.vercel.app.example.com/",
            "https://folio-campus.vercel.app@example.com/",
            "https://user@folio-campus.vercel.app/",
            "https://folio-campus.vercel.app:444/",
            "http://folio-campus.vercel.app/",
        ] {
            assert_eq!(place(address), Page::Other, "{address}");
        }
    }
    #[test]
    fn only_the_calendar_page_of_sis_is_asked() {
        let good = "https://is.cuni.cz/studium/eng/rozvrhng/roz_externi.php?format=ical&auth_key=a";
        assert!(sis(good).is_some());
        assert!(sis(&good.replace("/eng", "")).is_some());
        for address in [
            good.replace("https", "http"),
            good.replace("is.cuni.cz", "is.cuni.cz.example.com"),
            good.replace("is.cuni.cz", "is.cuni.cz:444"),
            good.replace("is.cuni.cz", "user@is.cuni.cz"),
            good.replace("roz_externi", "index"),
            good.replace("auth_key=a", "auth_key="),
            String::new(),
        ] {
            assert!(sis(&address).is_none(), "{address}");
        }
    }
    #[test]
    fn reminders_say_how_much_time_is_left() {
        let list = bells("[[1000,1801000,\"Past\",\"In {n} min\",\"\"],[61000,961000,\"Statistika\",\"In {n} min\",\"10:30 · 5\"]]", 2.0).unwrap();
        assert_eq!(list, [(59.0, "Statistika".to_string(), "In 15 min · 10:30 · 5".to_string())]);
        assert_eq!(bells("[]", 0.0), Some(vec![]));
        for text in ["", "{}", "[[1]]", "[[\"a\",1,\"\",\"\",\"\"]]"] {
            assert_eq!(bells(text, 0.0), None, "{text}");
        }
    }
    #[test]
    fn small_windows_speak_all_ten_languages() {
        let all = words("Close", "Zavřít", "Закрыть");
        for language in LANGUAGES {
            assert!(all[language].as_str().is_some_and(|text| !text.is_empty()), "{language}");
        }
        assert_eq!((&all["en"], &all["cs"], &all["ru"]), (&json!("Close"), &json!("Zavřít"), &json!("Закрыть")));
        assert_eq!((&all["de"], &all["zh"]), (&json!("Schließen"), &json!("关闭")));
        assert_eq!(all.as_object().unwrap().len(), LANGUAGES.len());
    }
    #[test]
    fn code_is_accepted_only_for_the_current_attempt() {
        let attempt = attempt();
        let (code, other) = (random(), random());
        let link = |scheme: &str, code: &str, state: &str| format!("{scheme}://login/complete?code={code}&state={state}");
        assert_eq!(returned_code(&link(SCHEME, &code, &attempt.state), &attempt), Some(code.clone()));
        assert_eq!(returned_code(&link(SCHEME, &code, &other), &attempt), None);
        assert_eq!(returned_code(&link(SCHEME, "short", &attempt.state), &attempt), None);
        assert_eq!(returned_code(&link("https", &code, &attempt.state), &attempt), None);
    }
    #[test]
    fn challenge_matches_the_server() {
        // The same example as in RFC 7636.
        assert_eq!(challenge("dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"), "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM");
    }
}
