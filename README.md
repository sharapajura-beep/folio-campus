<div align="center">
  <img src="public/192.png" width="84" height="84" alt="Folio Campus icon" />
  <h1>Folio Campus</h1>
  <p><strong>Independent student campus app for Charles University · Univerzita Karlova</strong></p>

  <p>
    <a href="https://folio-campus.vercel.app/"><img src="https://img.shields.io/badge/Live-folio--campus.vercel.app-003657?style=flat-square" alt="Live Site" /></a>
    <a href="https://folio-campus.vercel.app/demo.html"><img src="https://img.shields.io/badge/Demo-Try%20without%20account-bd1030?style=flat-square" alt="Demo" /></a>
    <img src="https://img.shields.io/badge/Release-v6.2.0-003657?style=flat-square" alt="Version" />
    <img src="https://img.shields.io/badge/Platform-Web%20%7C%20Android%20%7C%20macOS%20%7C%20Windows%20(trial)-5f6670?style=flat-square" alt="Platforms" />
    <img src="https://img.shields.io/badge/Lang-CS%20%7C%20EN%20%7C%20RU%20%7C%20UK-5f6670?style=flat-square" alt="Languages" />
  </p>

  <p>
    <a href="#english">English</a> ·
    <a href="#česky">Česky</a> ·
    <a href="packaging/README.md">Native Builds</a>
  </p>
</div>

---

- **Live feed & stories** across Charles University faculties (HTTP long polling, instant refresh)
- **Private & group chats** — message requests, groups of up to 50 people, reports and blocking
- **Study board & polls** — organise events, study groups and faculty discussions
- **Canteen menus** — dishes, prices and allergens of the university canteens; events can be added to a calendar
- **UKAŽ research & personal shelf** — search academic papers and save bookmarks
- **Security** — Passkeys (WebAuthn), Google Sign-In, optional 2FA (TOTP), remote session revocation
- **4 languages** — Czech, English, Russian, Ukrainian

## English

Folio Campus is an independent student project for Charles University. Share study notes, organise events, run polls and discuss posts across faculties. Choose **Univerzita Karlova** in the feed to see posts from all faculties.

### Live updates and account security

Active tabs receive new posts, comments and reactions through HTTP long polling. Server instances check for changes every three to four seconds. Returning to a tab refreshes the feed. Under **Profile → Settings → Security**, you can end all other sessions. The current session keeps its original expiry time.

### Data retention and account deletion

Posts are deleted after 60 days, or after 180 days if someone bookmarked them. When the shared feed is full (300 posts or 3 MB), the oldest posts go first, but never those from the last 24 hours. An author can publish 10 posts a day and keep 60. Limits are set in `POSTS` in `lib/app.js`. The demo keeps its posts.

**Profile → Settings → Delete account** permanently erases the user's content, library, 2FA data and passkey record, and ends all sessions. Only a random session marker remains.

### Chats

People find each other by name. A stranger can send one message, and the chat starts once the other person accepts it. Groups are joined by accepting an invitation. Blocking closes a chat for both people. The moderator sees only reported messages.

Chats are stored in Upstash Redis, encrypted with a server key (AES-256-GCM). This is not end-to-end encryption. A chat keeps about its last 500 messages and is deleted after 180 days without activity. Limits are set in `CHAT` in `lib/chats.js`.

The same database keeps short-lived encrypted copies of session markers, 2FA records and the feed, so the site makes far fewer reads from Vercel Blob. If Redis fails, the site reads Blob directly. Until it returns, chats, ending other sessions and account deletion do not work.

### Canteen menus

The server reads menus from the public page of Koleje a menzy and keeps them for 20 minutes. The page has no official API, so the menus may stop working if it changes. No user data is sent there. The method comes from [troja-lunch](https://github.com/kasnerz/troja-lunch) (Apache-2.0). Limits are set in `MENZA` in `lib/app.js`.

### Run locally

Use Node.js 24 and npm. From the repository root, install the app and test dependencies and run the isolated tests.

```sh
npm ci
npm ci --prefix tests
node scripts/test.mjs
```

- Run `node tests/live-browser.mjs` and open the [test feed](http://127.0.0.1:4197/api/campus). A simulated second user posts, likes and comments. Data stays in memory.
- Run `node scripts/serve.mjs` for the [local demo](http://127.0.0.1:4173/demo.html). The root URL redirects to the live sign-in page. Rebuild the demo with `node scripts/build-demo.mjs`.
- Test cover images with `node tests/covers.mjs example.jpg`. The separate `tests/storage.mjs` test requires a configured live storage account.

### Project and deployment

Server code lives in `api/` and `lib/`. Static files and the offline demo live in `public/`. See the [native build guide](packaging/README.md#english).

Configure `FOLIO_SESSION_KEY`, `FOLIO_TOTP_KEY` and the private Blob token `BLOB_READ_WRITE_TOKEN` in the Vercel project `folio-campus`. Google sign-in also requires `GOOGLE_CLIENT_ID`. Chats need an Upstash Redis database connected to the project (`KV_REST_API_URL`, `KV_REST_API_TOKEN`). Without it the site works, but chats are hidden. Keep environment files, tokens and signing keys out of Git.

Publishing a GitHub release runs the tests and moves the `production` branch to that release. Vercel deploys only this branch, so a push to `main` does not change the live site. Do not commit to `production` directly.

### Roadmap: iPhone and App Store

The iPhone app shares its Rust (Tauri) code with the Windows app in [`packaging/tauri`](packaging/tauri).

- [x] Shared Rust base for Windows and iPhone
- [x] Trial build checked in the iPhone simulator
- [ ] Sign-in through the system window on a real iPhone
- [x] App Store rules for user posts: report posts, comments, stories, events and messages, block a user, public contact address, account deletion
- [x] Filter for slurs, threats and sexual spam in texts (photos are not checked)
- [x] [Privacy policy and community rules](public/privacy.html)
- [ ] A sign-in option that meets Apple's rule for apps with Google sign-in, for example Sign in with Apple
- [ ] Features beyond the website, for example notifications
- [ ] Apple Developer Program membership and a TestFlight beta
- [ ] App Store review and release

## Česky

Folio Campus je nezávislý studentský projekt pro studenty Univerzity Karlovy. Sdílejte poznámky, pořádejte akce, vytvářejte ankety a diskutujte se studenty z jiných fakult. Pokud chcete vidět příspěvky ze všech fakult, vyberte na nástěnce **Univerzita Karlova**.

### Živé aktualizace a zabezpečení účtu

Aktivní karty přijímají nové příspěvky, komentáře a reakce pomocí dlouhých HTTP požadavků. Jednotlivé instance serveru kontrolují změny každé tři sekundy. Po návratu na kartu se nástěnka znovu načte. V nabídce **Profil → Nastavení → Zabezpečení** můžete ukončit všechny ostatní relace. Platnost aktuální relace se tím nemění.

### Uchovávání dat a smazání účtu

Příspěvky se mažou po 60 dnech, uložené po 180 dnech. Když je nástěnka plná (300 příspěvků nebo 3 MB), mažou se nejstarší, nikdy však příspěvky z posledních 24 hodin. Autor může zveřejnit 10 příspěvků denně a mít jich nejvýše 60. Limity jsou v konstantě `POSTS` v souboru `lib/app.js`. V ukázce se příspěvky nemažou.

**Profil → Nastavení → Smazat účet** trvale odstraní obsah uživatele, knihovnu, údaje 2FA i záznam přístupového klíče a ukončí všechny relace. Zůstane jen náhodná značka relace.

### Jídelníčky menz

Server čte jídelníčky z veřejné stránky Kolejí a menz a uchovává je 20 minut. Stránka nemá oficiální API, takže po její změně mohou přestat fungovat. Žádné údaje uživatelů se tam neposílají. Postup vychází z projektu [troja-lunch](https://github.com/kasnerz/troja-lunch) (Apache-2.0). Limity jsou v konstantě `MENZA` v souboru `lib/app.js`.

### Místní spuštění

Použijte Node.js 24 a npm. V kořenovém adresáři repozitáře nainstalujte závislosti aplikace i testů a spusťte izolované testy.

```sh
npm ci
npm ci --prefix tests
node scripts/test.mjs
```

- Spusťte `node tests/live-browser.mjs` a otevřete [testovací nástěnku](http://127.0.0.1:4197/api/campus). Druhý testovací uživatel přidá příspěvek, označí ho jako oblíbený a připojí komentář. Data zůstávají v paměti.
- Příkaz `node scripts/serve.mjs` spustí [místní demo](http://127.0.0.1:4173/demo.html). Kořenová adresa přesměruje na přihlášení do ostré verze. Demo znovu sestavíte příkazem `node scripts/build-demo.mjs`.
- Úvodní obrázky otestujete příkazem `node tests/covers.mjs example.jpg`. Samostatný test `tests/storage.mjs` vyžaduje přístup ke skutečnému úložišti.

### Struktura projektu a nasazení

Serverový kód najdete v adresářích `api/` a `lib/`. Statické soubory a offline demo jsou v `public/`. Viz [návod k sestavení aplikací](packaging/README.md#česky).

V projektu `folio-campus` na Vercelu nastavte `FOLIO_SESSION_KEY`, `FOLIO_TOTP_KEY` a token pro soukromé úložiště Blob `BLOB_READ_WRITE_TOKEN`. Přihlášení přes Google vyžaduje také `GOOGLE_CLIENT_ID`. Soukromé a skupinové chaty potřebují databázi Upstash Redis připojenou k projektu (`KV_REST_API_URL`, `KV_REST_API_TOKEN`). Bez ní web funguje, ale chaty jsou skryté. Soubory s proměnnými prostředí, tokeny ani podpisové klíče neukládejte do Gitu.

Vydání verze na GitHubu spustí testy a posune větev `production` na danou verzi. Vercel nasazuje pouze tuto větev, takže push do `main` ostrou verzi nezmění. Do větve `production` necommitujte přímo.

### Plán: iPhone a App Store

Aplikace pro iPhone sdílí kód v Rustu (Tauri) s aplikací pro Windows v adresáři [`packaging/tauri`](packaging/tauri).

- [x] Společný základ v Rustu pro Windows a iPhone
- [x] Zkušební sestavení ověřené v simulátoru iPhonu
- [ ] Přihlášení přes systémové okno na skutečném iPhonu
- [x] Pravidla App Storu pro příspěvky uživatelů: nahlášení příspěvků, komentářů, příběhů a akcí, blokování uživatele, veřejný kontakt, smazání účtu
- [x] Filtr urážek, výhrůžek a sexuálního spamu v textech (fotky se nekontrolují)
- [x] [Zásady ochrany osobních údajů a pravidla komunity](public/privacy.html)
- [ ] Způsob přihlášení, který splňuje pravidlo Applu pro aplikace s přihlášením přes Google, například Sign in with Apple
- [ ] Funkce nad rámec webu, například oznámení
- [ ] Členství v Apple Developer Program a beta verze v TestFlightu
- [ ] Schválení a vydání v App Storu
