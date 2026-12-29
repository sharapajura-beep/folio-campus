//! Session cookies on iPhone. Tauri's own functions wait on the main thread, which stops the app there.
//! Below them are the reminders before a class.
use block2::{Block, RcBlock};
use objc2::{class, define_class, msg_send, rc::Retained, runtime::{AnyObject, Bool, NSObject}, ClassType};
use objc2_foundation::{ns_string, NSDictionary, NSString};
use std::{sync::mpsc::channel, time::Duration};
use tauri::{AppHandle, Url, WebviewWindow};

unsafe fn jar(view: *mut std::ffi::c_void) -> *mut AnyObject {
    let view: *mut AnyObject = view.cast();
    let settings: *mut AnyObject = msg_send![view, configuration];
    let data: *mut AnyObject = msg_send![settings, websiteDataStore];
    msg_send![data, httpCookieStore]
}
/// Saves a Set-Cookie header. Returns after the web view has stored it. Must not run on the main thread.
pub fn store(window: &WebviewWindow, site: &Url, header: &str) -> Option<()> {
    let (site, header) = (site.to_string(), header.to_owned());
    let (send, receive) = channel();
    window
        .with_webview(move |view| unsafe {
            let address: *mut AnyObject = msg_send![class!(NSURL), URLWithString: &*NSString::from_str(&site)];
            let fields = NSDictionary::from_slices(&[ns_string!("Set-Cookie")], &[&*NSString::from_str(&header)]);
            let cookies: *mut AnyObject = msg_send![class!(NSHTTPCookie), cookiesWithResponseHeaderFields: &*fields, forURL: address];
            let cookie: *mut AnyObject = msg_send![cookies, firstObject];
            // Without a cookie the sender is dropped and the caller reports a failed sign-in.
            if !cookie.is_null() {
                let done = RcBlock::new(move || { let _ = send.send(()); });
                let _: () = msg_send![jar(view.inner()), setCookie: cookie, completionHandler: &*done];
            }
        })
        .ok()?;
    receive.recv_timeout(Duration::from_secs(10)).ok()
}
/// Describes all cookies of the web view, for the self-test only.
#[cfg(feature = "selftest")]
pub fn cookies(window: &WebviewWindow) -> String {
    let (send, receive) = channel();
    let _ = window.with_webview(move |view| unsafe {
        let done = RcBlock::new(move |cookies: *mut AnyObject| {
            let text: *mut NSString = msg_send![cookies, description];
            let _ = send.send((*text).to_string());
        });
        let _: () = msg_send![jar(view.inner()), getAllCookies: &*done];
    });
    receive.recv_timeout(Duration::from_secs(10)).unwrap_or_default()
}

#[link(name = "UserNotifications", kind = "framework")]
extern "C" {}
static APP: std::sync::OnceLock<AppHandle> = std::sync::OnceLock::new();
type Answer<A> = Block<dyn Fn(A)>;

define_class!(
    #[unsafe(super(NSObject))]
    #[name = "FolioReminders"]
    struct Reminders;
    impl Reminders {
        // Show the reminder over an open Folio too: sound, list and banner.
        #[unsafe(method(userNotificationCenter:willPresentNotification:withCompletionHandler:))]
        fn shown(&self, _center: *mut AnyObject, _notice: *mut AnyObject, done: &Answer<usize>) {
            done.call((2 | 8 | 16,));
        }
        #[unsafe(method(userNotificationCenter:didReceiveNotificationResponse:withCompletionHandler:))]
        fn tapped(&self, _center: *mut AnyObject, _answer: *mut AnyObject, done: &Block<dyn Fn()>) {
            if let Some(app) = APP.get() {
                crate::lessons(app, true);
            }
            done.call(());
        }
    }
);
fn center() -> Retained<AnyObject> {
    unsafe { msg_send![class!(UNUserNotificationCenter), currentNotificationCenter] }
}
/// Has to run while the app starts, otherwise a tap that started it would be lost.
pub fn listen(app: &AppHandle) {
    let _ = APP.set(app.clone());
    unsafe {
        let listener: Retained<Reminders> = msg_send![Reminders::class(), new];
        let _: () = msg_send![&center(), setDelegate: &*listener];
        // The system does not keep it, and it is needed as long as the app runs.
        std::mem::forget(listener);
    }
}
/// Replaces all waiting reminders: (seconds from now, title, text). They ring with Folio closed and without a connection.
/// Returns false if the person did not allow notifications. Must not run on the main thread.
pub fn remind(list: &[(f64, String, String)]) -> bool {
    let center = center();
    unsafe {
        let _: () = msg_send![&center, removeAllPendingNotificationRequests];
        if list.is_empty() {
            return true;
        }
        let (send, receive) = channel();
        let done = RcBlock::new(move |allowed: Bool, _: *mut AnyObject| { let _ = send.send(allowed.as_bool()); });
        // Sound and alert. The self-test cannot press the button, so it asks for quiet ones, which need no question.
        let options: usize = if cfg!(feature = "selftest") { 2 | 4 | 64 } else { 2 | 4 };
        let _: () = msg_send![&center, requestAuthorizationWithOptions: options, completionHandler: &*done];
        if !receive.recv().unwrap_or(false) {
            return false;
        }
        for (number, (wait, title, text)) in list.iter().enumerate() {
            let content: Retained<AnyObject> = msg_send![class!(UNMutableNotificationContent), new];
            let sound: Retained<AnyObject> = msg_send![class!(UNNotificationSound), defaultSound];
            let _: () = msg_send![&content, setTitle: &*NSString::from_str(title)];
            let _: () = msg_send![&content, setBody: &*NSString::from_str(text)];
            let _: () = msg_send![&content, setSound: &*sound];
            let trigger: Retained<AnyObject> = msg_send![class!(UNTimeIntervalNotificationTrigger), triggerWithTimeInterval: wait.max(1.0), repeats: false];
            let request: Retained<AnyObject> = msg_send![class!(UNNotificationRequest), requestWithIdentifier: &*NSString::from_str(&format!("lesson-{number}")), content: &*content, trigger: &*trigger];
            let _: () = msg_send![&center, addNotificationRequest: &*request, withCompletionHandler: None::<&Answer<*mut AnyObject>>];
        }
    }
    true
}
/// The titles and texts of the reminders that wait and of those that have rung, for the self-test only.
#[cfg(feature = "selftest")]
pub fn reminders() -> String {
    let (send, receive) = channel();
    let text = |name: &'static str, path: &'static str| {
        let send = send.clone();
        RcBlock::new(move |list: *mut AnyObject| {
            let part = |field: &str| unsafe {
                let found: Retained<AnyObject> = msg_send![list, valueForKeyPath: &*NSString::from_str(&format!("{path}.{field}"))];
                let line: Retained<NSString> = msg_send![&found, componentsJoinedByString: ns_string!(", ")];
                line.to_string()
            };
            let _ = send.send(format!("{name}: {} | {}\n", part("title"), part("body")));
        })
    };
    unsafe {
        let _: () = msg_send![&center(), getPendingNotificationRequestsWithCompletionHandler: &*text("waiting", "content")];
        let _: () = msg_send![&center(), getDeliveredNotificationsWithCompletionHandler: &*text("rung", "request.content")];
    }
    (0..2).map(|_| receive.recv_timeout(Duration::from_secs(10)).unwrap_or_default()).collect()
}
