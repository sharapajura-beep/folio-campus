//! Session cookies on iPhone. Tauri's own functions wait on the main thread, which stops the app there.
use block2::RcBlock;
use objc2::{class, msg_send, runtime::AnyObject};
use objc2_foundation::{ns_string, NSDictionary, NSString};
use std::{sync::mpsc::channel, time::Duration};
use tauri::{Url, WebviewWindow};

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
