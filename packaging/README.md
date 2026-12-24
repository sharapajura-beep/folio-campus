# Folio Campus · Native apps

[English](#english) · [Česky](#česky) · [Folio Campus](../README.md)

## English

Run builds from the repository root. Output goes to `release/native/`. Keep signing keys outside the repository. Installers are excluded from Vercel deployments. The apps take their version from `package.json`.

| Platform | Requirements | Build command |
| --- | --- | --- |
| macOS 0.5 | Xcode, Node.js and project dependencies | `bash packaging/mac/build.sh` |
| Old iOS demo | Xcode and shared SwiftUI code in `packaging/mac/main.swift` | `bash packaging/ios/build.sh` for the simulator, append `device` for an unsigned device build |
| Android 0.5 | Node.js, project dependencies, `JAVA_HOME` (JDK 17), `ANDROID_BUILD_TOOLS` (Build Tools 35 directory) and `ANDROID_JAR` (platform 35 android.jar) | `bash packaging/android/build.sh` |
| Windows (trial) | On Windows with Rust and Node.js. GitHub Actions builds and checks it in the `Windows app` workflow | `npm ci --prefix packaging/tauri` and `node packaging/tauri/prepare.mjs`, then `npm run tauri -- build` in `packaging/tauri` |
| iPhone (trial) | Xcode, Rust and Node.js. GitHub Actions builds it and checks it in a simulator in the `iPhone app` workflow, which lists all commands | `npm run tauri -- ios build` in `packaging/tauri` |
| Old Windows demo | On macOS with .NET SDK 8, set `DOTNET` to the dotnet executable, `CSC` to Roslyn/bincore/csc.dll and `REF` to the .NET Framework 4.8 reference assemblies directory | `bash packaging/windows/build.sh` |

### Demo and sign-in

The macOS build produces a universal app and a DMG. The app is locally signed without Apple notarisation. WKWebView loads the bundled IndexedDB demo and opens the online account after sign-in. Article search also works in the demo.

Android uses System WebView in `CampusActivity`. The build runs `scripts/build-demo.mjs` in a temporary directory and bundles the page and IndexedDB adapter without publishing them. On first launch it imports previous local records from `presentation`. Demo and account data stay separate. Demo search uses `/api/papers`. Devices without WebView fall back to a limited `MainActivity`.

Android opens `/android.html` in the system browser. After signing in, confirm the session transfer and return to the app. `SignIn` checks the expected state, exchanges a single-use code and sets the cookie for `folio-campus.vercel.app`. Account data comes from `/api/campus`. Run `node tests/desktop-login.mjs` and `node tests/android.mjs` to check the return flow.

The shared demo catalogue in `packaging/catalog.txt` contains five fields separated by `|` in this order — section (0–2), permanent ID, label, title and body. The Vercel website does not use this catalogue.

## Česky

Sestavení spouštějte z kořenového adresáře repozitáře. Výsledné soubory najdete v `release/native/`. Podpisové klíče uchovávejte mimo repozitář. Instalační balíčky se na Vercel nenahrávají. Aplikace přebírají verzi z `package.json`.

| Platforma | Požadavky | Příkaz pro sestavení |
| --- | --- | --- |
| macOS 0.5 | Xcode, Node.js a závislosti projektu | `bash packaging/mac/build.sh` |
| Staré demo pro iOS | Xcode a sdílený kód SwiftUI v `packaging/mac/main.swift` | `bash packaging/ios/build.sh` pro simulátor, pro nepodepsanou verzi na zařízení přidejte argument `device` |
| Android 0.5 | Node.js, závislosti projektu, `JAVA_HOME` (JDK 17), `ANDROID_BUILD_TOOLS` (adresář Build Tools 35) a `ANDROID_JAR` (soubor android.jar pro platformu 35) | `bash packaging/android/build.sh` |
| Windows (zkušební) | Ve Windows s Rustem a Node.js. GitHub Actions ji sestaví a ověří ve workflow `Windows app` | `npm ci --prefix packaging/tauri` a `node packaging/tauri/prepare.mjs`, potom `npm run tauri -- build` v adresáři `packaging/tauri` |
| iPhone (zkušební) | Xcode, Rust a Node.js. GitHub Actions ji sestaví a ověří v simulátoru ve workflow `iPhone app`, kde jsou všechny příkazy | `npm run tauri -- ios build` v adresáři `packaging/tauri` |
| Staré demo pro Windows | Na macOS s .NET SDK 8 nastavte `DOTNET` na cestu ke spustitelnému souboru dotnet, `CSC` na Roslyn/bincore/csc.dll a `REF` na adresář referenčních sestavení .NET Framework 4.8 | `bash packaging/windows/build.sh` |

### Demo a přihlášení

Pro macOS vznikne univerzální aplikace a obraz disku DMG. Aplikace má místní podpis bez notarizace od Applu. WKWebView načte přibalené demo s úložištěm IndexedDB a po přihlášení otevře účet na webu. Vyhledávání článků funguje i v demu.

Na Androidu používá `CampusActivity` komponentu System WebView. Při sestavení se v dočasném adresáři spustí `scripts/build-demo.mjs`. Stránka a adaptér IndexedDB se přibalí k aplikaci bez zveřejnění na webu. Při prvním spuštění se importují dřívější místní záznamy z `presentation`. Data dema a účtu zůstávají oddělená. Vyhledávání v demu používá `/api/papers`. Na zařízeních bez WebView se spustí omezená verze `MainActivity`.

Android otevře `/android.html` v systémovém prohlížeči. Po přihlášení potvrďte přenos relace a vraťte se do aplikace. `SignIn` ověří očekávaný stav, vymění jednorázový kód a nastaví cookie pro `folio-campus.vercel.app`. Data účtu se načítají přes `/api/campus`. Návrat do aplikace ověříte příkazy `node tests/desktop-login.mjs` a `node tests/android.mjs`.

Sdílený katalog dema v `packaging/catalog.txt` obsahuje pět polí oddělených znakem `|`. Následují po sobě v pořadí sekce (0–2), stálé ID, popisek, nadpis a text. Web na Vercelu tento katalog nepoužívá.
