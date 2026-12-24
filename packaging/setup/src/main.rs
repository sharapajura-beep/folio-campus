//! The installer window. The usual installer (NSIS, made by Tauri) is packed inside and does the work
//! silently; this program only shows the page from page.html and starts it.
//! When the window cannot be shown (no WebView2 on an old Windows), the usual installer opens instead.
//! Any arguments, such as /S, go straight to the usual installer.
#![cfg_attr(windows, windows_subsystem = "windows")]

#[cfg(not(windows))]
fn main() {}

#[cfg(windows)]
fn main() {
    setup::main()
}

#[cfg(windows)]
mod setup {
    use std::os::windows::process::CommandExt;
    use std::path::{Path, PathBuf};
    use std::process::Command;
    use std::sync::atomic::{AtomicU8, Ordering};
    use std::time::Duration;
    use tao::dpi::{LogicalSize, PhysicalPosition};
    use tao::event::{Event, WindowEvent};
    use tao::event_loop::{ControlFlow, EventLoopBuilder};
    use tao::platform::windows::{WindowBuilderExtWindows, WindowExtWindows};
    use tao::window::WindowBuilder;
    use winreg::{enums::HKEY_CURRENT_USER, RegKey};
    use wry::{WebContext, WebViewBuilder, WebViewBuilderExtWindows};

    static INSTALLER: &[u8] = include_bytes!(env!("FOLIO_SETUP"));
    static PAGE: &str = include_str!("../assets/page.html");
    const VERSION: &str = env!("FOLIO_VERSION");
    const KEY: &str = r"Software\Microsoft\Windows\CurrentVersion\Uninstall\Folio Campus";

    /// The page is either shown in time or given up, whichever comes first.
    static PAGE_STATE: AtomicU8 = AtomicU8::new(WAITING);
    const WAITING: u8 = 0;
    const SHOWN: u8 = 1;
    const GIVEN_UP: u8 = 2;
    fn settle(state: u8) -> bool {
        PAGE_STATE.compare_exchange(WAITING, state, Ordering::SeqCst, Ordering::SeqCst).is_ok()
    }

    fn settled() -> bool {
        PAGE_STATE.load(Ordering::SeqCst) != GIVEN_UP
    }

    enum Message {
        Page(String),
        Finished(bool),
    }

    fn installed(value: &str) -> Option<String> {
        let key = RegKey::predef(HKEY_CURRENT_USER).open_subkey(KEY).ok()?;
        key.get_value::<String, _>(value).ok().filter(|v| !v.is_empty())
    }
    fn app() -> Option<PathBuf> {
        let folder = installed("InstallLocation")?;
        Some(Path::new(folder.trim_matches('"')).join("folio-campus.exe")).filter(|p| p.is_file())
    }
    fn numbers(version: &str) -> Vec<u32> {
        version.split('.').map(|n| n.parse().unwrap_or(0)).collect()
    }
    fn state() -> &'static str {
        match installed("DisplayVersion").filter(|_| app().is_some()) {
            None => "fresh",
            Some(old) => match numbers(&old).cmp(&numbers(VERSION)) {
                std::cmp::Ordering::Less => "update",
                std::cmp::Ordering::Equal => "same",
                std::cmp::Ordering::Greater => "newer",
            },
        }
    }
    fn shortcut() -> Option<PathBuf> {
        // The desktop can be moved, for example into OneDrive.
        let key = RegKey::predef(HKEY_CURRENT_USER)
            .open_subkey(r"Software\Microsoft\Windows\CurrentVersion\Explorer\User Shell Folders")
            .ok()?;
        let mut desktop: String = key.get_value("Desktop").ok()?;
        for name in ["USERPROFILE", "OneDrive"] {
            if let Ok(value) = std::env::var(name) {
                desktop = desktop.replace(&format!("%{name}%"), &value);
            }
        }
        Some(Path::new(&desktop).join("Folio Campus.lnk"))
    }
    /// Copies the files silently. A desktop shortcut that was not there and is not wanted is taken away.
    fn install(installer: &Path, new_shortcut: bool) -> bool {
        let link = shortcut();
        let had = link.as_ref().is_some_and(|l| l.exists());
        let ok = Command::new(installer).arg("/S").status().is_ok_and(|s| s.success())
            && app().is_some()
            && installed("DisplayVersion").as_deref() == Some(VERSION);
        if let Some(link) = link.filter(|_| !had && !new_shortcut) {
            let _ = std::fs::remove_file(link);
        }
        ok
    }

    pub fn main() {
        // There is no console here: the reason of a crash goes into a file.
        std::panic::set_hook(Box::new(|reason| {
            let _ = std::fs::write(std::env::temp_dir().join("folio-setup-error.txt"), format!("{VERSION} {reason}"));
        }));
        // A folder with a random name: nobody can put a file of their own there in advance.
        let temp = tempfile::Builder::new().prefix("folio-campus-").tempdir().expect("temporary folder");
        let installer = temp.path().join("installer.exe");
        std::fs::write(&installer, INSTALLER).expect("installer file");
        let finish = |temp: tempfile::TempDir, code: i32| -> ! {
            // The web view needs a moment to let its files go.
            let path = temp.keep();
            for _ in 0..20 {
                if std::fs::remove_dir_all(&path).is_ok() {
                    break;
                }
                std::thread::sleep(Duration::from_millis(150));
            }
            std::process::exit(code)
        };

        let mut lang = None;
        let mut rest = Vec::new();
        for argument in std::env::args_os().skip(1) {
            match argument.to_str().and_then(|a| a.strip_prefix("--lang=")) {
                Some(l) => lang = Some(l.chars().filter(char::is_ascii_alphabetic).collect::<String>()),
                None => rest.push(argument),
            }
        }
        if !rest.is_empty() {
            let mut command = Command::new(&installer);
            // Unquoted, as the installer wants its /D=folder.
            for argument in rest {
                command.raw_arg(argument);
            }
            let code = command.status().ok().and_then(|s| s.code()).unwrap_or(1);
            finish(temp, code);
        }
        let classic = |installer: &Path| Command::new(installer).status().ok().and_then(|s| s.code()).unwrap_or(1);

        let events = EventLoopBuilder::<Message>::with_user_event().build();
        let size = LogicalSize::new(800.0, 520.0);
        let window = WindowBuilder::new()
            .with_title("Folio Campus")
            .with_inner_size(size)
            .with_resizable(false)
            .with_maximizable(false)
            .with_decorations(false)
            .with_undecorated_shadow(true)
            .with_background_color((11, 26, 48, 255))
            .with_visible(false)
            .build(&events);
        let Ok(window) = window else {
            let code = classic(&installer);
            finish(temp, code)
        };
        if let Some(monitor) = window.current_monitor().or_else(|| window.primary_monitor()) {
            let (screen, own, corner) = (monitor.size(), window.outer_size(), monitor.position());
            window.set_outer_position(PhysicalPosition::new(
                corner.x + (screen.width as i32 - own.width as i32) / 2,
                corner.y + (screen.height as i32 - own.height as i32) / 2,
            ));
        }
        // Round corners on Windows 11. Older systems do not know this and keep square ones.
        unsafe {
            use windows_sys::Win32::Graphics::Dwm::{DwmSetWindowAttribute, DWMWA_WINDOW_CORNER_PREFERENCE, DWMWCP_ROUND};
            let round = DWMWCP_ROUND;
            DwmSetWindowAttribute(
                window.hwnd() as _,
                DWMWA_WINDOW_CORNER_PREFERENCE as u32,
                &round as *const _ as *const _,
                std::mem::size_of_val(&round) as u32,
            );
        }

        // The first start of the web view can take seconds: the window is there at once, and if the page
        // does not come at all, the usual installer takes over.
        window.set_visible(true);
        window.set_focus();
        {
            let (installer, handle) = (installer.clone(), window.hwnd());
            std::thread::spawn(move || {
                std::thread::sleep(Duration::from_secs(30));
                if settle(GIVEN_UP) {
                    use windows_sys::Win32::UI::WindowsAndMessaging::{ShowWindowAsync, SW_HIDE};
                    unsafe { ShowWindowAsync(handle as _, SW_HIDE) };
                    std::process::exit(classic(&installer));
                }
            });
        }

        let mut context = WebContext::new(Some(temp.path().join("view")));
        let proxy = events.create_proxy();
        let data = format!(
            "window.SETUP={{version:'{VERSION}',state:'{}',lang:'{}'}}",
            state(),
            lang.unwrap_or_default()
        );
        let view = WebViewBuilder::new_with_web_context(&mut context)
            .with_initialization_script(data)
            .with_background_color((11, 26, 48, 255))
            .with_browser_accelerator_keys(false)
            .with_devtools(false)
            .with_html(PAGE)
            .with_ipc_handler(move |request| {
                let _ = proxy.send_event(Message::Page(request.body().clone()));
            })
            .build(&window);
        let Ok(view) = view else {
            drop(window);
            if !settle(GIVEN_UP) {
                // The usual installer is already open.
                loop {
                    std::thread::park();
                }
            }
            let code = classic(&installer);
            finish(temp, code)
        };

        let proxy = events.create_proxy();
        let (mut temp, mut view) = (Some(temp), Some(view));
        let mut working = false;
        events.run(move |event, _, flow| {
            let mut close: Option<bool> = None; // Some(true): continue with the usual installer
            *flow = ControlFlow::Wait;
            match event {
                Event::WindowEvent { event: WindowEvent::CloseRequested, .. } if !working && settled() => close = Some(false),
                Event::UserEvent(Message::Finished(ok)) => {
                    working = false;
                    if let Some(view) = &view {
                        let _ = view.evaluate_script(&format!("finished({ok})"));
                    }
                }
                Event::UserEvent(Message::Page(message)) => match message.as_str() {
                    "ready" => {
                        settle(SHOWN);
                        if let Some(view) = &view {
                            let _ = view.focus();
                        }
                    }
                    "drag" => {
                        let _ = window.drag_window();
                    }
                    "min" => window.set_minimized(true),
                    "close" if !working => close = Some(false),
                    "classic" if !working => close = Some(true),
                    "open" if !working => {
                        if let Some(app) = app() {
                            let _ = Command::new(app).spawn();
                        }
                        close = Some(false);
                    }
                    "install" | "install-without-shortcut" if !working => {
                        working = true;
                        let (proxy, installer) = (proxy.clone(), installer.clone());
                        std::thread::spawn(move || {
                            let _ = proxy.send_event(Message::Finished(install(&installer, message == "install")));
                        });
                    }
                    _ => {}
                },
                _ => {}
            }
            if let Some(usual) = close {
                window.set_visible(false);
                view.take();
                let code = if usual { classic(&installer) } else { 0 };
                if let Some(temp) = temp.take() {
                    finish(temp, code);
                }
            }
        });
    }
}
