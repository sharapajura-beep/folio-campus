<div align="center">
  <img src="public/192.png" width="84" height="84" alt="Folio Campus icon" />
  <h1>Folio Campus</h1>
  <p><strong>Independent student campus app for Charles University · Univerzita Karlova</strong></p>

  <p>
    <a href="https://folio-campus.vercel.app/"><img src="https://img.shields.io/badge/Live-folio--campus.vercel.app-003657?style=flat-square" alt="Live Site" /></a>
    <a href="https://folio-campus.vercel.app/demo.html"><img src="https://img.shields.io/badge/Demo-Try%20without%20account-bd1030?style=flat-square" alt="Demo" /></a>
    <img src="https://img.shields.io/badge/Release-v7.10.1%20Beta-003657?style=flat-square" alt="Version" />
    <img src="https://img.shields.io/badge/Platform-Web%20%7C%20Android%20%7C%20macOS%20%7C%20Windows%20(trial)-5f6670?style=flat-square" alt="Platforms" />
    <img src="https://img.shields.io/badge/Languages-10-5f6670?style=flat-square" alt="Languages" />
  </p>

  <p>
    <a href="#english">English</a> ·
    <a href="#roadmap">Roadmap</a> ·
    <a href="#česky">Česky</a> ·
    <a href="#plán-rozvoje">Plán rozvoje</a> ·
    <a href="packaging/README.md">Native Builds</a>
  </p>
</div>

---

- **Live feed & stories** across Charles University faculties
- **Private & group chats** — message requests, groups of up to 50 people, small files, reports and blocking
- **Study board & polls** — organise events, study groups and faculty discussions; invite friends with a link, talk in the event’s own chat and change the plan later
- **Exams** — plan your own sitting and revision, with an optional study group for everyone taking the same course on the same day
- **Timetable** — your classes from SIS on one screen, and from each of them a way to its exam and study group
- **Credits** — the study plan of your field, module requirements for PPE 2026/27 specialisations, and how many credits you have, are taking now and still need
- **Semester plan** — two versions of the coming semester with overlaps, gaps and spare courses, and what each of them adds to your study plan
- **My courses** — one page for each course with the next class, exam, your links, groups and classmates looking for a study partner
- **My week** — classes, exams, meetings and your own tasks for the next seven days, with free time suggested for each task
- **Changes and reminders** — see what moved in your timetable and meetings, and choose what each device reminds you of
- **Canteen menus** — dishes, prices and allergens of the university canteens; events can be added to a calendar
- **UKAŽ research & personal shelf** — search academic papers and save bookmarks
- **Security** — Passkeys (WebAuthn), Google Sign-In, optional 2FA (TOTP), remote session revocation
- **10 languages** — Czech, English, Russian, Ukrainian, Slovak, German, Spanish, French, Polish, Chinese

## English

Folio Campus is an independent student project for Charles University. Share study notes, organise events, run polls and discuss posts across faculties. The feed starts with the whole university; choose **My faculties** in it to see only the ones you follow.

### Roadmap

The first six updates are part of 7.10.1 Beta, apart from the Moodle import. The rest are proposals in priority order. Students continue to register for courses and exams through the university.

1. **[My exams](#my-exams)** — keep your own exam time, room and preparation plan while sharing a study chat with others taking the exam that day.
2. **[Study requirements](#credits)** — see how many credits you still need in each subject group, starting with the three PPE specialisations at FSV.
3. **[Semester planner](#semester-plan)** — compare two timetables, spot clashes and keep a backup course in case your first choice fills up.
4. **[My courses](#my-courses)** — open a course from your timetable or study plan, keep useful links and choose whether to look for study partners.
5. **[My week](#my-week)** — put classes, exams, meetings and personal tasks in one calendar. Still to come: preview deadlines from a Moodle calendar file before adding them.
6. **[Changes and reminders](#changes-and-reminders)** — see what moved after an import and choose which deadlines and changes should reach you.
7. **Group scheduling** — vote on meeting times without sharing your timetable and find a study room, starting in Jinonice.
8. **Group revision** — build a shared reading list from UKAŽ and practise questions together.
9. **Offline agenda** — save the next seven days on a trusted device and see when the copy was last updated, starting on Android.
10. **iPhone beta** — test sign-in, reminders and the offline agenda on real devices, then invite testers through TestFlight.

[Research and release criteria (in Russian)](docs/roadmap.ru.md) · [iPhone and App Store checklist](#roadmap-iphone-and-app-store)

### Live updates and account security

The feed and the chat list check for changes every 15 seconds. An open conversation checks every 4 seconds. An open conversation slows to 8 seconds after a quiet minute and to 16 after three. The feed and the chat list slow to 60 seconds after 5 minutes without interaction. Checks stop while the tab is hidden or offline. Returning to the tab refreshes its content.

New sign-ins last up to 30 days. Existing sessions keep their original expiry. A two-factor unlock lasts up to 8 hours. Under **Profile → Settings → Security**, you can end all other sessions. The current session keeps its original expiry time. **Backup passkey** in the same place adds up to five passkeys to one account, so a lost phone does not mean a lost account.

### Invitations and moderation

The moderator is the account whose code is in `FOLIO_ADMIN_ID`. While there is no moderator, only the owner's secret link (`/#moderator/…`) shows the code of the signed-in account; the server knows just the SHA-256 of that secret (`FOLIO_SEAT`). In settings the moderator can take a copy of the two server keys, encrypted for the key in `lib/key-copy.js`. In settings the moderator can close the pilot: new people then need a link or a code, and those already inside stay. The moderator can also close an account. Everything its owner wrote disappears, and opening it again brings everything back. Closing an account through an anonymous post does not show who wrote it.

Reports appear as a number on the moderator’s profile button. If `FOLIO_ALERT_URL` is set, the server also sends a short note without names to that address, at most every 10 minutes.

### Feedback

**Settings → Something wrong, or an idea?** sends up to 1,000 characters to the moderator, together with the device, the browser and the size of the window, which the person sees before sending. The moderator reads them under **Settings → Feedback**. Marking a note as done or deleting the account removes it. Feedback expires after 90 days. When the list reaches 200 notes, the next one replaces the oldest.

### Data retention and account deletion

Dated events leave the board 24 hours after they start. Their chats continue as ordinary group chats. Groups without a start date stay on the board. The first feed read after expiry saves the cleanup of events and feedback. During a Redis outage the feed hides expired items and saves the cleanup when writes resume.

Posts are deleted after 60 days, or after 180 days if someone bookmarked them. When the shared feed is full (300 posts or 3 MB), the oldest posts go first, but never those from the last 24 hours. An author can publish 10 posts a day and keep 60. Limits are set in `POSTS` in `lib/app.js`. The demo keeps its posts.

**Profile → Settings → Delete account** permanently erases the user's content, library, 2FA data and passkey record, and ends all sessions. Only a random session marker remains.

### My exams

**Campus → My exams → Add to my plan** saves an exam privately. Add a date, an optional time and room, a study session and up to 24 topics to tick off. Times are in Prague. Folio flags overlapping exams with known times. The feed and planner show reminders at study time and in the 30 minutes before an exam while Folio is open. An exam without a time shows only its date and has no timed reminder or calendar export.

**I’m taking an exam** also offers to share the course and day. Clear the group checkbox to keep the entry private. People in an existing group can set their own time in **My exams**. Editing or removing a personal entry leaves the group and its chat unchanged. Register in [SIS](https://is.cuni.cz/studium/eng/) under **Exam dates**. The registration checkmark records your own confirmation.

The encrypted plan holds up to 60 exams and is erased with the account. In the demo it stays on the device.

### Timetable

**Campus → Timetable** takes the calendar link from SIS (Schedule NG → My schedule → Export) or the `.ics` file behind it. The Android, iPhone, Mac and Windows apps load the link themselves, like any calendar app, and check it for changes about twice a day. The link stays on that device; only the classes go to the account, so they also show on the website. Nobody is asked for a SIS password. The classes are kept encrypted like the library and only their owner gets them. Hours are always those of Prague.

On the website our server tries the link. SIS sometimes asks servers to prove that they are a person, and Folio does not go around that: the saved classes stay, and the window offers the same link as a download and takes the file. Both the apps and the server ask only `is.cuni.cz/studium/rozvrhng/roz_externi.php`, the page SIS made for calendars, and follow no redirects.

**Reminders 30 and 15 minutes before a class** are a switch in the same window. In a browser they come as web push, also when Folio is closed; on an iPhone Folio has to be on the Home Screen first. `lib/bells.js` encrypts every message for one device (RFC 8291), so Apple, Google, Mozilla or Microsoft only carry it. Redis keeps the time of everybody's next reminder. A Vercel schedule wakes `api/bells.js` every quarter of an hour, and a delayed Vercel Queues message brings the exact minute. Both fit in the free plan and need no new secret: the push key is derived from `FOLIO_TOTP_KEY`. The Android and iPhone apps get a list of the next reminders from the page and ring by themselves, even offline. The Mac and Windows apps cannot do it yet and say so. Exams, tasks and meetings have [reminders of their own](#changes-and-reminders).

### Credits

**Campus → Credits** counts a student's credits against the study plan of their field. The plans of Politics, Philosophy and Economics from 2024 to 2026 come with Folio (`lib/plans.js`). For PPE 2026/27 (`J26BPPPE1843`), Folio checks module minimums for all three specialisations (*Politics & Philosophy*, *Economics & Politics*, *Philosophy & Economics*) against [FSV Karolinka](https://karolinka.fsv.cuni.cz/KFSV-1843.html), separating earned credits from courses in progress, counting surplus credits into Student’s choice and flagging incompatible pairs. Earlier years and pasted plans keep working with a note that module and specialisation rules are not verified in Folio. Any other plan the student opens in the public course catalogue of SIS, copies as a whole page and pastes into Folio. `planOf` in `lib/app.js` reads the courses, the groups and the credits right in the browser; the rest of the page never leaves the device. Folio's server does not ask SIS for plans.

Which courses are done or running now is marked by the student: SIS shows results only after signing in, and Folio never asks for that password. Courses found in the student's timetable are marked as running. The marks, the specialisation, the goal and added courses are kept encrypted like the library, only their owner gets them, and they are deleted with the account.

### Semester plan

**Campus → Semester plan** is a private draft of the coming semester in two versions, A and B. Courses come from the study plan chosen in **Credits** or are typed in. Folio does not get times from SIS for courses the student has not registered for, so the student enters them by hand. A course without a time is marked and never counted as free of overlaps.

Each version shows its credits, overlaps, gaps of 30 minutes and more, and days with classes. Under the week stand the spare courses, each with an answer whether it fits the open version, and busy hours, which count in both versions. **Replace** lists courses of the same module first. Those that fit the known times come before those without a time, and overlapping ones go last. The forecast uses the same rules as **Credits** and counts planned courses as running, never as passed.

Every part is saved separately (`semesterApi` in `lib/app.js`), so a change in B cannot touch A. Credits and the SIS timetable are only read. Once the student has registered and loaded the timetable, Folio lists what is as planned, what has another time, what is missing and what is only in SIS. Free places are shown only in SIS.

Registration dates are copied by hand into `enrolments`, each with its faculty, kind of student, semester, source and the day it was checked. For now that is FSV, summer semester 2026/27. Each list holds up to 20 courses. The plan is encrypted and erased with the account.

### My courses

**Campus → My courses** lists the courses of a semester from the timetable, running credits, plan A, exams and saved links. The timetable, **Credits** and the semester plan all lead to the same page, `#course/2026-1/JPB031`: the semester and the code in SIS. Courses with the same name and different codes never share a page. If a course has no code, the student enters it, and Folio remembers the choice for that name until it is undone.

The page shows the next class, the student's own exam, links, groups and requests for a study partner. **Find in Moodle** and **Open in SIS** are plain links that the student opens; Folio does not ask either site for anything. Saved links and confirmed codes are private (`coursesApi` in `lib/app.js`), encrypted and erased with the account: up to 20 links for a course, `https` only.

A request for a partner is the only public part, and only the student can publish it. It carries a topic, a language, a format and a time of 3, 7, 14 or 30 days, then it is deleted. There is one request per course and semester, 10 per person and 400 in total. People answer through message requests, and blocking, reports and bans work as for posts.

### My week

**Campus → My week** shows seven days at a time: classes from the timetable, the student's own exams and preparation, meetings they joined and their tasks. A task has a deadline, and optionally a course, a source (Moodle, Teams, email, SIS or other) and a length in minutes. Folio suggests free times before the deadline, and the student picks one or sets another. Clashes are marked.

Tasks are private (`tasksApi` in `lib/app.js`), up to 200 per person, encrypted and erased with the account. If a task has changed on another device, Folio shows the new version instead of overwriting it. Tasks are typed by hand for now. Import from a Moodle calendar file waits until real exports from both university Moodle sites have been checked.

### Changes and reminders

**Campus → Changes and reminders** keeps a journal with the old and the new value, the source and the time. After every timetable import `lessonChanges` in `lib/alerts.js` compares the classes still ahead: another room or time, a class that is gone or extra, a new or dropped course. The same change every week is one line, and importing the same file again adds nothing. Meetings appear there when the host moves or cancels them. Entries stay for 30 days.

Each device chooses its own reminders: classes (30 and 15 minutes before), exams (a day and an hour before, and before the study time), open tasks (a day before the deadline and before the time set aside) and meetings (an hour before, and when the host changes them). Nothing rings in the quiet hours, 22:00–7:00 unless changed: a reminder comes before they begin, news of a change after they end. All of it is Prague time, also when the clock changes.

`alertPlan` works out the times from the current data, on the server for browsers and on the page for the phone apps. So a new time replaces the old one by itself, and a closed task or a cancelled meeting rings no more. The phone apps learn about a moved meeting when they are opened.

### Liquid glass

**Settings → Liquid glass** makes the menus of real glass that bends the page behind it. WebGL2 draws it in `public/glass.js`, which is loaded only when the setting is on; without WebGL2 a plain blurred panel stays. The engine is the MIT [liquid-glass](https://github.com/bilalgursen/liquid-glass) kit of Bilal Abdullah Gürşen, kept unchanged in `packaging/glass/kit`. The light on its edge and the pull of the buttons towards the pointer (`packaging/glass/edge.ts`) follow the MIT [liquid-glass-react](https://github.com/rdev/liquid-glass-react) of Max Rovensky. After a change in `packaging/glass` run the command at the top of `packaging/glass/build.mjs`.

The grouped lists, segments, steps, choice tiles and the week strip follow [Ant Design Mobile](https://github.com/ant-design/ant-design-mobile) (MIT) and Apple's guidelines as collected in [apple-design-skill](https://github.com/dickwu/apple-design-skill). They are written anew in `lib/style.js`; no code of either is included.

The drawings on empty screens (`lib/art.js`) are [Open Doodles](https://www.opendoodles.com/) by Pablo Stanley (CC0). Colours, text sizes, parts and the checklist for every screen are described in [DESIGN.md](DESIGN.md).

### Friends, usernames and QR codes

Everybody has a unique username (`@name`): the server makes one from the name, and the person can change it. **Profile → QR** shows a personal code. A phone camera opens `/#u/username/KEY`, which leads through the sign-in to the profile with an “Add friend” button. The key means the owner showed the code, so the friendship starts at once; without it the other person has to accept. The key can be changed at any time. Friends write to each other without a request. The part after `#` never reaches the server logs. `qrCode` in `lib/app.js` draws the code; `public/jsqr.js` reads it on phones whose browser cannot.

### Chats

People find each other by name. A stranger can send one message, and the chat starts once the other person accepts it. Groups are joined by accepting an invitation. Blocking closes a chat for both people. The moderator sees only reported messages.

Chats are stored in Upstash Redis, encrypted with a server key (AES-256-GCM). This is not end-to-end encryption. A chat keeps about its last 500 messages and is deleted after 180 days without activity. Limits are set in `CHAT` in `lib/chats.js`.

An open chat takes one PDF, JPEG or PNG up to 1 MB per message. A file is encrypted like the messages, is kept for 7 days and is never part of a backup. A person can send 6 files and download 60 a day. All files together stop at 12 MB a day, so they cannot fill the free 250 MB database. The apps show pictures and hand a PDF to the phone's share sheet where it exists, otherwise they ask to open the chat in a browser.

Notifications about new messages are off until a person turns them on in Settings. They carry no message text and arrive only while Folio is open in a tab or window; there is no push service.

### Groups, meetings and reports

An exam belongs to nobody. Whoever adds the same course on the same day joins the exam that is already there. Everyone sees how many people take it, but only those who take it see the names, and not even the moderator does. It stays when the person who added it leaves, and disappears with the last one.

The owner of a study group can plan meetings inside it. Only its members see them, and every change is written to the group's chat with the old and the new value. A post can announce a meeting and carries a sign-up button. If an author edits or deletes something that was reported, the moderator keeps the reported version for up to 30 days, without the author's name if the post was hidden.

### Feed storage and recovery

When Redis is configured, the first feed read imports the private Blob file `pilot-v1.json`. Redis then holds the encrypted feed without an expiry. Session markers and 2FA records stay in Blob with short-lived encrypted copies in Redis.

After a change the server updates the Blob snapshot at most once every two hours during normal use. Reads, writes and update checks trigger the copy. There is no background job. After a failed copy, the server retries on the next request after five minutes. Account deletion requires an immediate snapshot.

Chats and libraries also live in Redis. Twice a day all of them go into one encrypted Blob file, `redis-v1.json`. Account deletion removes this file at once, and the next visit makes a new one. If Redis loses its data, the next visit restores both copies without any manual step.

Snapshots record the absolute expiry of each chat record. Recovery skips expired records, keeps newer Redis values and leaves libraries and inboxes without an expiry. For older two-field snapshots, recovery estimates the deadline from the last recorded activity or, if missing, the file upload date. The next snapshot stores that deadline. A completed empty scan replaces a previous snapshot with an empty one. A failed scan keeps the previous copy.

The workflow [Site health](.github/workflows/health.yml) asks the live site every three hours. If the site, Redis or a backup fails, GitHub emails the owner.

### Protection against attacks

- Every page has a Content Security Policy. The browser runs only the scripts written in the page itself, which are listed by their SHA-256, and files of our own site. `node scripts/build-demo.mjs` writes the policies of the static pages into `vercel.json`. The app page and the sign-out page get theirs from `lib/csp.js`.
- Limits come in two layers. `lib/limit.js` counts in the memory of the server and stops floods before they cost anything. The daily limits per person and per address are in Redis.
- The common sign-in limit counts only passkeys that have never opened an account. Strangers therefore cannot use it up for people who come back.
- One-time codes for the apps carry a signature, so invented codes never reach the storage.
- Public profile references depend on `FOLIO_SESSION_KEY`. Nobody can work out a profile from a Google or university number.

### Free plan limits

Vercel Blob on the free plan allows 10,000 reads and 2,000 writes a month and then stops for 30 days. Photos are therefore cached by the browser and by Vercel. Photo uploads, sign-ins, new passkeys and library changes have limits, as do changes to the board, set in `api/campus.js` and `lib/app.js`. Functions run in Frankfurt, next to Redis and Blob.

If Redis is unreachable, the last snapshot is available for reading. Feed changes, chats, changes to 2FA, remote sign-out and deletion are unavailable. If Redis data is lost, changes since the last snapshot can be lost too. Before disconnecting Redis or rolling back to a Blob-only version, pause writes and verify that `feed:kept` matches `feed:tag` and that the Blob snapshot is current. Keep the same `FOLIO_TOTP_KEY` to read existing encrypted records. Versions before 6.3.1 do not read libraries from Redis, so after a rollback people would see their libraries as they were before this version.

### Canteen menus

The server reads menus from the public page of Koleje a menzy and keeps them for 20 minutes. The page has no official API, so the menus may stop working if it changes. No user data is sent there. The method comes from [troja-lunch](https://github.com/kasnerz/troja-lunch) (Apache-2.0). Limits are set in `MENZA` in `lib/app.js`.

### Run locally

Use Node.js 24 and npm. From the repository root, install the app and test dependencies and run the isolated tests.

```sh
npm ci
npm ci --prefix tests
node scripts/test.mjs
```

- To test the Redis scripts against a disposable local Redis 7+ instance, run `FOLIO_TEST_REDIS=6379 node scripts/test.mjs` with its port. Each file uses a separate random key prefix. Snapshot tests use `PEXPIRETIME` and `SET PXAT`.
- Run `node tests/live-browser.mjs` and open the [test feed](http://127.0.0.1:4197/api/campus). A simulated second user posts, likes and comments. Data stays in memory.
- Run `node scripts/serve.mjs` for the [local demo](http://127.0.0.1:4173/demo.html). The root URL redirects to the live sign-in page. Rebuild the demo with `node scripts/build-demo.mjs`.
- Test cover images with `node tests/covers.mjs example.jpg`. The separate `tests/storage.mjs` test requires a configured live storage account.

### Project and deployment

Server code lives in `api/` and `lib/`. Static files and the offline demo live in `public/`. See the [native build guide](packaging/README.md#english).

Configure `FOLIO_SESSION_KEY`, `FOLIO_TOTP_KEY` and the private Blob token `BLOB_READ_WRITE_TOKEN` in the Vercel project `folio-campus`. Google sign-in also requires `GOOGLE_CLIENT_ID`. Chats need an Upstash Redis database connected to the project (`KV_REST_API_URL`, `KV_REST_API_TOKEN`). Without it the site works, but chats are hidden. Keep environment files, tokens and signing keys out of Git.

Publishing a GitHub release runs the tests and moves the `production` branch to that release. Vercel deploys only this branch, so a push to `main` does not change the live site. The release must contain `Folio-Campus-Android.apk`, `Folio-Campus-Mac.dmg`, `Folio-Campus-Windows-Setup.exe` and `SHA256SUMS.txt`, because the site links to these names. When a new version of the site needs newer apps, raise `wanted` in `lib/app.js`. Do not commit to `production` directly.

[Test and release](.github/workflows/release.yml) runs the suite with both simulated and real Redis and checks the generated demo. Pull requests, pushes to `main`, releases and a weekly job run `npm audit` for the app, tests and Tauri CLI. They also run `cargo deny` against RustSec for the locked Windows and iOS dependencies, including the Windows installer.

Before moving `production`, the workflow checks the size and SHA-256 of all four files against GitHub metadata. It also checks each installer against exactly one entry in `SHA256SUMS.txt`. Generate this file in the release directory with `shasum -a 256 Folio-Campus-Android.apk Folio-Campus-Mac.dmg Folio-Campus-Windows-Setup.exe > SHA256SUMS.txt`. Any failed check stops deployment.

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

### Plán rozvoje

Prvních šest aktualizací je součástí verze 7.10.1 Beta, chybí jen import z Moodlu. Ostatní jsou návrhy seřazené podle priority. Zápis předmětů a přihlašování na zkoušky zůstávají v univerzitních systémech.

1. **[Moje zkoušky](#moje-zkoušky)** — uložte si vlastní čas, učebnu a plán přípravy. Se spolužáky, kteří jdou na zkoušku ve stejný den, můžete dál sdílet chat.
2. **[Studijní povinnosti](#kredity)** — zjistěte, kolik kreditů vám chybí v jednotlivých skupinách předmětů. Začali jsme třemi specializacemi programu PPE na FSV.
3. **[Plán semestru](#plán-semestru)** — porovnejte dvě varianty rozvrhu, odhalte kolize a připravte si náhradní předmět pro případ, že se kapacita naplní.
4. **[Moje předměty](#moje-předměty)** — otevřete si předmět z rozvrhu nebo studijního plánu, uložte si odkazy a podle zájmu najděte spolužáky ke společnému studiu.
5. **[Můj týden](#můj-týden)** — mějte výuku, zkoušky, schůzky i vlastní úkoly v jednom kalendáři. Teprve přijde: z kalendáře Moodle si vyberete termíny, které chcete importovat.
6. **[Změny a připomínky](#změny-a-připomínky)** — po importu uvidíte, co se změnilo. Sami si zvolíte, na které termíny a změny vás má Folio upozornit.
7. **Skupinové schůzky** — hlasujte o termínu bez sdílení vlastního rozvrhu a najděte vhodnou studovnu. Začneme v Jinonicích.
8. **Společná příprava** — sestavte si ve skupině seznam četby z UKAŽ a společně si procvičte otázky.
9. **Týden offline** — uložte si plán na sedm dní do důvěryhodného zařízení. Uvidíte i čas poslední aktualizace. Začneme na Androidu.
10. **Beta verze pro iPhone** — ověříme přihlášení, připomínky a plán bez připojení na skutečných telefonech a poté pozveme zájemce do TestFlightu.

[Podklady a kritéria pro vydání (rusky)](docs/roadmap.ru.md) · [Přehled úkolů pro iPhone a App Store](#plán-iphone-a-app-store)

### Živé aktualizace a zabezpečení účtu

Nástěnka a seznam chatů kontrolují změny každých 15 sekund, otevřený chat každé 4 sekundy. Otevřený chat po minutě klidu zpomalí na 8 sekund a po třech na 16. Nástěnka a seznam chatů po 5 minutách nečinnosti zpomalí na 60 sekund. Na skryté kartě nebo bez připojení se kontroly zastaví. Po návratu se obsah znovu načte.

Nové přihlášení platí nejvýše 30 dní. Původní relace si zachovají svou platnost. Odemknutí pomocí dvoufázového ověření platí nejvýše 8 hodin. V nabídce **Profil → Nastavení → Zabezpečení** můžete ukončit všechny ostatní relace. Platnost aktuální relace se tím nemění. **Záložní přístupový klíč** na stejném místě přidá k jednomu účtu až pět klíčů, takže ztráta telefonu neznamená ztrátu účtu.

### Pozvánky a moderování

Moderátorem je účet, jehož kód je v proměnné `FOLIO_ADMIN_ID`. Dokud žádný moderátor není, ukáže kód přihlášeného účtu jen tajný odkaz majitele (`/#moderator/…`); server zná pouze SHA-256 tohoto tajemství (`FOLIO_SEAT`). Moderátor v nastavení získá i kopii obou serverových klíčů, zašifrovanou pro klíč v `lib/key-copy.js`. V nastavení může moderátor vstup uzavřít: noví lidé pak potřebují odkaz nebo kód, ostatní zůstávají. Může také uzavřít účet. Vše, co jeho majitel napsal, se skryje a po otevření účtu se vrátí. Uzavření účtu přes anonymní příspěvek neprozradí autora.

Počet nahlášení je vidět na tlačítku profilu moderátora. Pokud je nastavena proměnná `FOLIO_ALERT_URL`, server na ni navíc pošle krátkou zprávu beze jmen, nejvýše jednou za 10 minut.

### Uchovávání dat a smazání účtu

Akce s datem zmizí z nástěnky 24 hodin po začátku. Jejich chaty pokračují jako běžné skupinové chaty. Skupiny bez data začátku zůstávají na nástěnce. Zprávy pro moderátora se mažou po vyřízení, při smazání účtu nebo po 90 dnech. Pokud seznam obsahuje 200 zpráv, nová nahradí nejstarší. Při prvním načtení nástěnky po uplynutí lhůty se změny uloží. Při výpadku Redisu se staré položky skryjí a smažou se po obnovení zápisu.

Příspěvky se mažou po 60 dnech, uložené po 180 dnech. Když je nástěnka plná (300 příspěvků nebo 3 MB), mažou se nejstarší, nikdy však příspěvky z posledních 24 hodin. Autor může zveřejnit 10 příspěvků denně a mít jich nejvýše 60. Limity jsou v konstantě `POSTS` v souboru `lib/app.js`. V ukázce se příspěvky nemažou.

Do otevřeného chatu lze ke každé zprávě přidat jeden soubor PDF, JPEG nebo PNG do 1 MB. Soubor je šifrovaný stejně jako zprávy, smaže se po 7 dnech a do záloh se neukládá. Jeden člověk může za den poslat 6 souborů a stáhnout 60. Všechny soubory dohromady mají limit 12 MB denně, aby nezaplnily bezplatnou databázi o velikosti 250 MB.

Oznámení o nových zprávách jsou vypnutá, dokud si je člověk nezapne v nastavení. Neobsahují text zprávy a chodí jen tehdy, když je Folio otevřené v panelu nebo okně.

Zakladatel studijní skupiny v ní může plánovat setkání. Vidí je jen členové a každá změna se zapíše do chatu skupiny. Když autor upraví nebo smaže nahlášený obsah, moderátor uvidí nahlášenou verzi nejvýše 30 dní. U skrytého příspěvku se jméno autora neukáže.

**Profil → Nastavení → Smazat účet** trvale odstraní obsah uživatele, knihovnu, údaje 2FA i záznam přístupového klíče a ukončí všechny relace. Zůstane jen náhodná značka relace.

### Moje zkoušky

V nabídce **Kampus → Moje zkoušky → Přidat do plánu** si můžete soukromě uložit datum zkoušky, případně i čas a učebnu, čas na přípravu a až 24 témat k odškrtnutí. Časy jsou pražské. Folio upozorní na překrývající se zkoušky se známým časem. Když je Folio otevřené, na nástěnce i v plánu se zobrazí připomínka v době přípravy a během 30 minut před zkouškou. Bez času se ukáže jen datum, bez připomínky zkoušky a exportu do kalendáře.

Volba **Jdu na zkoušku** nabízí také sdílení předmětu a dne. Pro soukromý záznam zrušte zaškrtnutí volby pro vstup do skupiny. Členové stávající skupiny si mohou v části **Moje zkoušky** doplnit vlastní čas. Úprava nebo smazání záznamu nezmění skupinu ani chat. Přihlaste se v [SIS](https://is.cuni.cz/studium/) v modulu **Termíny zkoušek**. Zaškrtnutím ve Foliu si pouze poznamenáte, že jste přihlášení ověřili.

Šifrovaný plán pojme až 60 zkoušek a smaže se spolu s účtem. V ukázce zůstává na zařízení.

### Rozvrh

**Kampus → Rozvrh** bere odkaz na kalendář ze SISu (Rozvrh NG → Můj rozvrh → Export) nebo soubor `.ics`, který se pod ním stáhne. Aplikace pro Android, iPhone, Mac a Windows si odkaz načtou samy jako každý kalendář a zhruba dvakrát denně zkontrolují změny. Odkaz zůstává v zařízení, k účtu se ukládají jen hodiny, takže je uvidíš i na webu. Heslo do SISu po nikom nechceme. Hodiny jsou uložené zašifrovaně jako knihovna a dostane je jen jejich majitel. Časy jsou vždy pražské.

Na webu odkaz zkouší náš server. SIS někdy po serverech chce důkaz, že jsou člověk, a Folio to neobchází: uložené hodiny zůstanou a okno nabídne stejný odkaz ke stažení a přijme soubor. Aplikace i server se ptají jen stránky `is.cuni.cz/studium/rozvrhng/roz_externi.php`, kterou SIS vytvořil pro kalendáře, a nesledují žádná přesměrování.

**Připomenutí 30 a 15 minut před hodinou** se zapíná ve stejném okně. V prohlížeči přijde jako web push, i když je Folio zavřené; na iPhonu musí být Folio nejdřív na ploše. `lib/bells.js` každou zprávu zašifruje pro jedno zařízení (RFC 8291), takže ji Apple, Google, Mozilla nebo Microsoft jen přenášejí. V Redisu je čas nejbližšího připomenutí každého člověka. Plán Vercelu budí `api/bells.js` každou čtvrthodinu a přesnou minutu zajistí zpožděná zpráva Vercel Queues. Obojí se vejde do bezplatného tarifu a nepotřebuje nový tajný klíč: klíč pro push se odvozuje z `FOLIO_TOTP_KEY`. Aplikace pro Android a iPhone dostanou od stránky seznam dalších připomenutí a zvoní samy, i bez připojení. Aplikace pro Mac a Windows to zatím neumí a řeknou to. Zkoušky, úkoly a schůzky mají [vlastní připomínky](#změny-a-připomínky).

### Kredity

**Kampus → Kredity** počítá kredity studenta podle studijního plánu jeho oboru. Plány oboru Politics, Philosophy and Economics z let 2024 až 2026 jsou přímo ve Foliu (`lib/plans.js`). U plánu PPE 2026/27 (`J26BPPPE1843`) Folio kontroluje minima modulů pro všechny tři specializace (*Politics & Philosophy*, *Economics & Politics*, *Philosophy & Economics*) podle [Karolinky FSV](https://karolinka.fsv.cuni.cz/KFSV-1843.html), odděluje splněné kredity od probíhajících kurzů, převádí přebytky do vlastní volby studenta a upozorňuje na nekompatibilní dvojice předmětů. U starších ročníků a vložených plánů zůstává výpočet dostupný s upozorněním, že pravidla modulů a specializací nejsou ve Foliu ověřená. Každý jiný plán si student otevře ve veřejném katalogu předmětů v SISu, zkopíruje celou stránku a vloží ji do Folia. `planOf` v `lib/app.js` přečte předměty, skupiny a kredity přímo v prohlížeči; zbytek stránky zařízení neopustí. Server Folia se SISu na plány neptá.

Které předměty jsou hotové nebo právě běží, označuje student: výsledky ukáže SIS až po přihlášení a o toto heslo Folio nikdy nežádá. Předměty nalezené v rozvrhu studenta se označí jako běžící. Značky, specializace, cíl i přidané předměty jsou uložené zašifrovaně jako knihovna, dostane je jen jejich majitel a smažou se s účtem.

### Plán semestru

**Kampus → Plán semestru** je soukromý náčrt příštího semestru ve dvou variantách, A a B. Předměty se berou ze studijního plánu vybraného v části **Kredity**, nebo se napíšou ručně. Časy předmětů, na které student ještě není zapsaný, Folio ze SISu nezíská, a proto je zadává student. Předmět bez času je označený a nikdy se nepočítá jako bez kolize.

Každá varianta ukazuje kredity, kolize, okna od 30 minut a dny s výukou. Pod týdnem jsou záložní předměty s odpovědí, zda se do otevřené varianty vejdou, a časy, kdy student nemůže. Ty platí pro obě varianty. **Vyměnit** nabídne nejdřív předměty stejného modulu: napřed ty, které se časově vejdou, pak ty bez času a nakonec kolidující. Předpověď používá stejná pravidla jako **Kredity** a plánované předměty počítá jako běžící, nikdy jako hotové.

Každá část se ukládá zvlášť (`semesterApi` v `lib/app.js`), takže změna v B nemůže zasáhnout A. Kredity a rozvrh ze SISu se jen čtou. Když student po zápisu načte rozvrh, Folio vypíše, co odpovídá plánu, co má jiný čas, co chybí a co je jen v SISu. Volná místa ukazuje jen SIS.

Termíny zápisu jsou ručně opsané v konstantě `enrolments`, vždy s fakultou, typem studenta, semestrem, zdrojem a dnem ověření. Zatím je tam FSV a letní semestr 2026/27. Každý seznam pojme až 20 předmětů. Plán je šifrovaný a smaže se spolu s účtem.

### Moje předměty

**Kampus → Moje předměty** ukazuje předměty semestru z rozvrhu, probíhajících kreditů, plánu A, zkoušek a uložených odkazů. Rozvrh, **Kredity** i plán semestru vedou na stejnou stránku, `#course/2026-1/JPB031`: semestr a kód v SISu. Předměty se stejným názvem a různými kódy nikdy stránku nesdílejí. Když předmět kód nemá, napíše ho student a Folio si volbu pro tento název pamatuje, dokud ji student nezruší.

Na stránce je příští hodina, vlastní zkouška, odkazy, skupiny a žádosti o parťáka. **Najít v Moodlu** a **Otevřít v SISu** jsou obyčejné odkazy, které otevírá student; Folio se ani jednoho webu na nic neptá. Uložené odkazy a potvrzené kódy jsou soukromé (`coursesApi` v `lib/app.js`), šifrované a smažou se s účtem: nejvýš 20 odkazů na předmět, jen `https`.

Veřejná je jen žádost o parťáka a zveřejnit ji může jen student. Má téma, jazyk, způsob a dobu 3, 7, 14 nebo 30 dní, potom se smaže. Na předmět a semestr je jedna, na osobu nejvýš 10 a celkem 400. Odpovídá se přes žádosti o zprávu a blokování, nahlášení i zákazy fungují stejně jako u příspěvků.

### Můj týden

**Kampus → Můj týden** ukazuje vždy sedm dní: hodiny z rozvrhu, vlastní zkoušky a přípravu, schůzky, na které student jde, a jeho úkoly. Úkol má termín a podle potřeby i předmět, zdroj (Moodle, Teams, e-mail, SIS nebo jiný) a délku v minutách. Folio navrhne volný čas před termínem a student si vybere, nebo si nastaví jiný. Kolize jsou označené.

Úkoly jsou soukromé (`tasksApi` v `lib/app.js`), nejvýš 200 na osobu, šifrované a smažou se s účtem. Když se úkol mezitím změnil na jiném zařízení, Folio ukáže novou verzi a nepřepíše ji. Zatím se úkoly píšou ručně. Import ze souboru kalendáře Moodle počká, až se ověří skutečné exporty z obou univerzitních Moodlů.

### Změny a připomínky

**Kampus → Změny a připomínky** vede přehled změn s původní a novou hodnotou, zdrojem a časem. Po každém importu rozvrhu porovná `lessonChanges` v `lib/alerts.js` hodiny, které teprve budou: jiná místnost nebo čas, hodina, která zmizela nebo přibyla, nový nebo vyřazený předmět. Stejná změna každý týden je jeden řádek a opakovaný import téhož souboru nic nepřidá. Schůzky se tu objeví, když je pořadatel přesune nebo zruší. Záznamy zůstávají 30 dní.

Každé zařízení má vlastní připomínky: hodiny (30 a 15 minut předem), zkoušky (den a hodinu předem a před časem na učení), otevřené úkoly (den před termínem a před vyhrazeným časem) a schůzky (hodinu předem a při změně). V tichých hodinách, bez úpravy od 22:00 do 7:00, nic nezvoní: připomínka přijde před jejich začátkem, zpráva o změně po jejich konci. Vše platí v pražském čase, i při změně času.

`alertPlan` počítá časy vždy z aktuálních dat, pro prohlížeče na serveru a pro aplikace v telefonu na stránce. Nový čas tak sám nahradí starý a uzavřený úkol nebo zrušená schůzka už nezazvoní. Aplikace v telefonu se o přesunuté schůzce dozvědí, až je otevřete.

### Tekuté sklo

**Nastavení → Tekuté sklo** udělá z nabídek opravdové sklo, které ohýbá stránku pod sebou. Kreslí ho WebGL2 v `public/glass.js`, soubor se načte jen se zapnutým nastavením. Bez WebGL2 zůstane obyčejný rozmazaný panel. Základem je sada [liquid-glass](https://github.com/bilalgursen/liquid-glass) (MIT, Bilal Abdullah Gürşen), beze změn uložená v `packaging/glass/kit`. Světlo na hraně a tah tlačítek k ukazateli vycházejí z [liquid-glass-react](https://github.com/rdev/liquid-glass-react) (MIT, Max Rovensky).

Seskupené seznamy, přepínače, kroky, výběrové dlaždice a pás týdne vycházejí z [Ant Design Mobile](https://github.com/ant-design/ant-design-mobile) (MIT) a z pravidel Applu podle [apple-design-skill](https://github.com/dickwu/apple-design-skill). V `lib/style.js` jsou napsané znovu, cizí kód v nich není.

Kresby na prázdných obrazovkách (`lib/art.js`) jsou [Open Doodles](https://www.opendoodles.com/) od Pabla Stanleyho (CC0). Barvy, velikosti písma, prvky a kontrolní seznam popisuje [DESIGN.md](DESIGN.md) (anglicky).

### Přátelé, uživatelská jména a QR kódy

Každý má vlastní uživatelské jméno (`@jméno`). Server ho vytvoří ze jména a dá se změnit. **Profil → QR** ukáže osobní kód. Fotoaparát telefonu otevře `/#u/jméno/KLÍČ` a po přihlášení se ukáže profil s tlačítkem „Přidat do přátel“. Klíč znamená, že kód ukázal jeho majitel, proto přátelství začne hned. Bez klíče musí druhý člověk žádost přijmout. Klíč lze kdykoli změnit. Přátelé si píšou bez žádosti. Část adresy za `#` se do záznamů serveru nedostane. Kód kreslí `qrCode` v souboru `lib/app.js`, v prohlížečích bez vlastní čtečky ho čte `public/jsqr.js`.

### Uložení a obnova nástěnky

Pokud je připojen Redis, při prvním načtení se do něj převede nástěnka ze soukromého souboru `pilot-v1.json` v úložišti Blob. Redis uchovává šifrovanou nástěnku bez časového omezení. Změny se při běžném provozu zálohují do úložiště Blob nejvýše jednou za dvě hodiny. Zálohu spouští čtení, zápis nebo kontrola změn. Bez návštěvníků se záloha odloží. Smazání účtu vyžaduje okamžitou zálohu.

V Redisu jsou i chaty a knihovny. Dvakrát denně se všechny uloží do jednoho šifrovaného souboru `redis-v1.json` v úložišti Blob. Smazání účtu tento soubor hned odstraní a další návštěva vytvoří nový. Pokud Redis přijde o data, další návštěva obě zálohy sama obnoví.

Záloha uchovává čas smazání každého záznamu chatu. Obnova přeskočí prošlé záznamy, zachová novější hodnoty v Redisu a knihovnám ani seznamům chatů nenastaví dobu platnosti. U starších záloh se lhůta odhaduje podle poslední aktivity nebo podle data uložení souboru. Další záloha už obsahuje tento termín. Úspěšná kontrola prázdné databáze nahradí starou zálohu prázdnou. Při chybě čtení zůstane původní záloha zachována.

Workflow [Site health](.github/workflows/health.yml) se ostré verze ptá každé tři hodiny. Když selže web, Redis nebo záloha, GitHub pošle majiteli e-mail.

### Ochrana před útoky

- Každá stránka má Content Security Policy. Prohlížeč spustí jen skripty napsané přímo ve stránce, uvedené svým SHA-256, a soubory z našeho webu. Příkaz `node scripts/build-demo.mjs` zapíše pravidla statických stránek do `vercel.json`. Stránka aplikace a stránka odhlášení je dostávají z `lib/csp.js`.
- Limity mají dvě vrstvy. `lib/limit.js` počítá v paměti serveru a zastaví záplavu požadavků dřív, než něco stojí. Denní limity na člověka a na adresu jsou v Redisu.
- Společný limit přihlášení počítá jen klíče, které ještě nikdy neotevřely účet. Cizí lidé ho proto nemohou vyčerpat těm, kdo se vracejí.
- Jednorázové kódy pro aplikace nesou podpis, takže vymyšlené kódy se do úložiště vůbec nedostanou.
- Veřejné odkazy na profily závisejí na `FOLIO_SESSION_KEY`. Z čísla účtu Google nebo univerzity nejde zjistit, čí je profil.

### Limity bezplatného tarifu

Vercel Blob v bezplatném tarifu dovolí 10 000 čtení a 2 000 zápisů za měsíc, pak se na 30 dní zastaví. Fotky proto ukládá do mezipaměti prohlížeč i Vercel. Nahrávání fotek, přihlášení, nové klíče, změny nástěnky a změny knihovny mají limity v souborech `api/campus.js` a `lib/app.js`. Funkce běží ve Frankfurtu, vedle Redisu a Blobu.

Při výpadku Redisu lze číst poslední zálohu. Změny nástěnky, chaty, úpravy dvoufázového ověření, vzdálené odhlášení a mazání účtu nejsou dostupné. Při ztrátě dat v Redisu mohou zmizet změny od poslední zálohy. Před odpojením Redisu nebo návratem ke starší verzi pozastavte zápis, ověřte shodu `feed:kept` a `feed:tag` a zkontrolujte aktuálnost zálohy v úložišti Blob.

### Jídelníčky menz

Server čte jídelníčky z veřejné stránky Kolejí a menz a uchovává je 20 minut. Stránka nemá oficiální API, takže po její změně mohou přestat fungovat. Žádné údaje uživatelů se tam neposílají. Postup vychází z projektu [troja-lunch](https://github.com/kasnerz/troja-lunch) (Apache-2.0). Limity jsou v konstantě `MENZA` v souboru `lib/app.js`.

### Místní spuštění

Použijte Node.js 24 a npm. V kořenovém adresáři repozitáře nainstalujte závislosti aplikace i testů a spusťte izolované testy.

```sh
npm ci
npm ci --prefix tests
node scripts/test.mjs
```

- Skripty pro Redis můžete ověřit na dočasné místní instanci Redisu 7 nebo novějšího příkazem `FOLIO_TEST_REDIS=6379 node scripts/test.mjs`. Číslo portu upravte podle své instance.
- Spusťte `node tests/live-browser.mjs` a otevřete [testovací nástěnku](http://127.0.0.1:4197/api/campus). Druhý testovací uživatel přidá příspěvek, označí ho jako oblíbený a připojí komentář. Data zůstávají v paměti.
- Příkaz `node scripts/serve.mjs` spustí [místní demo](http://127.0.0.1:4173/demo.html). Kořenová adresa přesměruje na přihlášení do ostré verze. Demo znovu sestavíte příkazem `node scripts/build-demo.mjs`.
- Úvodní obrázky otestujete příkazem `node tests/covers.mjs example.jpg`. Samostatný test `tests/storage.mjs` vyžaduje přístup ke skutečnému úložišti.

### Struktura projektu a nasazení

Serverový kód najdete v adresářích `api/` a `lib/`. Statické soubory a offline demo jsou v `public/`. Viz [návod k sestavení aplikací](packaging/README.md#česky).

V projektu `folio-campus` na Vercelu nastavte `FOLIO_SESSION_KEY`, `FOLIO_TOTP_KEY` a token pro soukromé úložiště Blob `BLOB_READ_WRITE_TOKEN`. Přihlášení přes Google vyžaduje také `GOOGLE_CLIENT_ID`. Soukromé a skupinové chaty potřebují databázi Upstash Redis připojenou k projektu (`KV_REST_API_URL`, `KV_REST_API_TOKEN`). Bez ní web funguje, ale chaty jsou skryté. Soubory s proměnnými prostředí, tokeny ani podpisové klíče neukládejte do Gitu.

Vydání verze na GitHubu spustí testy a posune větev `production` na danou verzi. Vercel nasazuje pouze tuto větev, takže push do `main` ostrou verzi nezmění. Vydání musí obsahovat soubory `Folio-Campus-Android.apk`, `Folio-Campus-Mac.dmg`, `Folio-Campus-Windows-Setup.exe` a `SHA256SUMS.txt`, protože na tyto názvy odkazuje web. Pokud nová verze webu vyžaduje novější aplikace, zvyšte hodnotu `wanted` v `lib/app.js`. Do větve `production` necommitujte přímo.

Workflow [Test and release](.github/workflows/release.yml) spouští testy se simulovaným i skutečným Redisem a ověřuje aktuálnost dema. Při každém pull requestu, zápisu do `main`, vydání verze a jednou týdně kontroluje závislosti aplikace, testů a nástrojů Tauri přes `npm audit`. Nástroj `cargo deny` porovnává závislosti pro Windows, instalátor a iOS s databází RustSec.

Před posunem větve `production` se velikost a SHA-256 všech čtyř souborů porovnají s údaji GitHubu. Každý instalační soubor musí mít v `SHA256SUMS.txt` právě jeden odpovídající záznam. Seznam vytvoříte ve složce s instalátory příkazem `shasum -a 256 Folio-Campus-Android.apk Folio-Campus-Mac.dmg Folio-Campus-Windows-Setup.exe > SHA256SUMS.txt`. Pokud některá kontrola selže, nasazení se zastaví.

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
