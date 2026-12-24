#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
// Folio Campus for Windows: a small shell around the same pages as the website.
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
    webview::{Cookie, NewWindowResponse, PageLoadEvent},
    AppHandle, Manager, Theme, Url, WebviewUrl, WebviewWindow, WebviewWindowBuilder, WindowEvent,
};

const SITE: &str = "https://folio-campus.vercel.app";
const SCHEME: &str = "app.vercel.foliocampus.windows";
// WebView2 cannot open custom schemes directly, so Tauri maps them to a local https address.
#[cfg(windows)]
const LOCAL: &str = "https://folio.localhost";
#[cfg(not(windows))]
const LOCAL: &str = "folio://localhost";
// The first colour is empty: it keeps the palette of the website.
const ACCENTS: [&str; 6] = ["", "#6638c8", "#135cbe", "#00755e", "#a34406", "#be1035"];
const LANGUAGES: [&str; 10] = ["cs", "en", "ru", "uk", "de", "fr", "pl", "es", "sk", "zh"];
const POLICY: &str = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; media-src blob:; frame-src 'none'; object-src 'none'; base-uri 'none'";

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
    app.state::<Shell>().set("online", json!(false));
    open(app, &format!("{LOCAL}/demo.html"));
}
fn external(url: &Url) {
    if matches!(url.scheme(), "http" | "https") {
        let _ = tauri_plugin_opener::open_url(url.as_str(), None::<&str>);
    }
}
fn dialog(app: &AppHandle, title: Value, choices: Value) {
    if let Some(window) = window(app) {
        let script = include_str!("dialog.js");
        let _ = window.eval(format!("({script})({title},{choices})"));
    }
}
fn message(app: &AppHandle, en: &str, cs: &str, ru: &str, uk: &str) {
    dialog(app, json!({"en": en, "cs": cs, "ru": ru, "uk": uk}), json!([]));
}

fn style(app: &AppHandle) {
    let shell = app.state::<Shell>();
    let Some(window) = window(app) else { return };
    let dark = match shell.number("mode") {
        1 => false,
        2 => true,
        _ => window.theme().is_ok_and(|theme| theme == Theme::Dark),
    };
    if !window.url().is_ok_and(|url| page(&url) != Page::Other) {
        return;
    }
    let accent = ACCENTS.get(shell.number("tone")).unwrap_or(&"");
    let language = shell.get("language");
    let _ = window.eval(format!(
        "({})({dark},{},{})",
        include_str!("../assets/mobile.js"),
        json!(accent),
        json!(language.as_str().unwrap_or(""))
    ));
}
fn window_theme(mode: usize) -> Option<Theme> {
    [None, Some(Theme::Light), Some(Theme::Dark)][mode.min(2)]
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
            let _ = window.set_theme(window_theme(shell.number("mode")));
        }
        return style(app);
    }
    let names = [
        json!({"en": "System theme", "cs": "Systémový motiv", "ru": "Системная тема", "uk": "Системна тема"}),
        json!({"en": "Light theme", "cs": "Světlý motiv", "ru": "Светлая тема", "uk": "Світла тема"}),
        json!({"en": "Dark theme", "cs": "Tmavý motiv", "ru": "Тёмная тема", "uk": "Темна тема"}),
        json!("Folio"),
        json!({"en": "Indigo", "cs": "Indigová", "ru": "Индиго", "uk": "Індиго"}),
        json!({"en": "Ocean", "cs": "Oceánská", "ru": "Океан", "uk": "Океан"}),
        json!({"en": "Mint", "cs": "Mátová", "ru": "Мята", "uk": "М’ята"}),
        json!({"en": "Amber", "cs": "Jantarová", "ru": "Янтарь", "uk": "Бурштин"}),
        json!({"en": "Carmine", "cs": "Karmínová", "ru": "Кармин", "uk": "Кармін"}),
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
        json!({"en": "Appearance", "cs": "Vzhled", "ru": "Оформление", "uk": "Оформлення"}),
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
/// Sign-in runs in the normal browser, which returns a one-time code to this app.
fn login(app: &AppHandle, google: bool) {
    let shell = app.state::<Shell>();
    let (verifier, state) = (random(), random());
    let language = shell.get("language");
    let address = format!(
        "{SITE}/android.html?lang={}#{}.{state}.windows{}",
        language.as_str().unwrap_or("en"),
        challenge(&verifier),
        if google { ".google" } else { "" }
    );
    *shell.attempt.lock().unwrap() = Some(Attempt { verifier, state, started: Instant::now() });
    if tauri_plugin_opener::open_url(address, None::<&str>).is_err() {
        message(app, "A browser is required to sign in", "K přihlášení je potřeba prohlížeč", "Для входа нужен браузер", "Для входу потрібен браузер");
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
        return message(app, "Start sign-in again in the app", "Spusťte přihlášení znovu v aplikaci", "Начни вход заново из приложения", "Почніть вхід знову із застосунку");
    };
    let app = app.clone();
    // Cookies must not be changed on the window thread: WebView2 would lock up.
    thread::spawn(move || {
        let done = redeem(&code, &verifier).and_then(|cookie| store(&app, &cookie));
        if done.is_some() {
            open(&app, &format!("{SITE}/api/campus"));
        } else {
            message(&app, "Sign-in failed. Try again.", "Přihlášení se nezdařilo. Zkuste to znovu.", "Вход не завершён. Повтори попытку.", "Вхід не завершено. Спробуйте ще раз.");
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
fn store(app: &AppHandle, header: &str) -> Option<()> {
    let mut cookie = Cookie::parse(header.to_owned()).ok()?;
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
        external(url);
        return false;
    }
    let command: fn(&AppHandle, &Url) = match (url.path(), place) {
        ("/appearance", _) => appearance,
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
}

fn build(app: &AppHandle) -> tauri::Result<()> {
    let shell = app.state::<Shell>();
    let start = if shell.online() { format!("{SITE}/api/campus") } else { format!("{LOCAL}/demo.html") };
    let start = Url::parse(&start).unwrap();
    let start = if page(&start) == Page::Local { WebviewUrl::CustomProtocol(start) } else { WebviewUrl::External(start) };
    let (moving, finished) = (app.clone(), app.clone());
    let window = WebviewWindowBuilder::new(app, "main", start)
        .title("Folio Campus")
        .inner_size(1200.0, 820.0)
        .min_inner_size(380.0, 560.0)
        .center()
        .prevent_overflow() // Small screens get a smaller window.
        .theme(window_theme(shell.number("mode")))
        .use_https_scheme(true)
        .on_navigation(move |url| allow(&moving, url))
        .on_new_window(|url, _| {
            external(&url);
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
        })
        .build()?;
    let app = app.clone();
    window.on_window_event(move |event| {
        if let WindowEvent::ThemeChanged(_) = event {
            let app = app.clone();
            thread::spawn(move || style(&app));
        }
    });
    Ok(())
}

/// Checks on a real Windows computer that the web view accepts and keeps the session cookie.
#[cfg(feature = "selftest")]
fn selftest(app: AppHandle) {
    thread::sleep(Duration::from_secs(8));
    let stored = store(&app, "__Host-folio=selftest.value; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600");
    let cookies = window(&app).unwrap().cookies_for_url(Url::parse(SITE).unwrap()).unwrap_or_default();
    let kept = cookies.iter().any(|c| {
        c.name() == "__Host-folio" && c.value() == "selftest.value" && c.secure() == Some(true) && c.http_only() == Some(true)
    });
    let result = format!("stored={} kept={kept}", stored.is_some());
    fs::write(std::env::var("FOLIO_SELFTEST").expect("FOLIO_SELFTEST"), result).unwrap();
    app.exit(0);
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_single_instance::init(|app, args, _| {
            if let Some(window) = window(app) {
                let _ = window.unminimize();
                let _ = window.set_focus();
            }
            if let Some(address) = args.get(1).filter(|arg| arg.starts_with(SCHEME)) {
                receive(app, address);
            }
        }))
        .register_asynchronous_uri_scheme_protocol("folio", |_, request, responder| {
            thread::spawn(move || responder.respond(local(&request)));
        })
        .setup(|app| {
            let file = app.path().app_config_dir()?.join("settings.json");
            let saved = fs::read(&file).ok().and_then(|text| serde_json::from_slice::<Value>(&text).ok());
            let settings = saved.filter(Value::is_object).unwrap_or_else(|| json!({}));
            app.manage(Shell { file, settings: Mutex::new(settings), attempt: Mutex::new(None) });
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
