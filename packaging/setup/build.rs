fn main() {
    for name in ["FOLIO_SETUP", "FOLIO_VERSION"] {
        println!("cargo:rerun-if-env-changed={name}");
        if std::env::var_os(name).is_none() {
            panic!("{name} is not set: build with `node packaging/setup/build.mjs`");
        }
    }
    println!("cargo:rerun-if-changed=assets/page.html");
    println!("cargo:rerun-if-changed={}", std::env::var("FOLIO_SETUP").unwrap());
    #[cfg(windows)]
    {
        static_vcruntime::metabuild();
        let version = std::env::var("FOLIO_VERSION").unwrap();
        let mut resource = tauri_winres::WindowsResource::new();
        resource
            .set_icon("../tauri/icons/icon.ico")
            .set("ProductName", "Folio Campus")
            .set("FileDescription", "Folio Campus Setup")
            .set("LegalCopyright", "Folio Campus")
            .set("FileVersion", &version)
            .set("ProductVersion", &version)
            // asInvoker: without it Windows asks for administrator rights because of the word "Setup".
            .set_manifest(include_str!("setup.manifest"));
        resource.compile().expect("resources");
    }
}
