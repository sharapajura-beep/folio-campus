# Folio Campus Native 0.2

Сборки запускаются из корня проекта и сохраняются в release/native. Общие демонстрационные записи лежат в packaging/catalog.txt. Пять полей разделены символом | и содержат раздел (0–2), постоянный ID, подпись, заголовок и текст. Веб-сайт на Vercel не использует эти данные.

- macOS с Xcode — `bash packaging/mac/build.sh`
- iOS с Xcode — `bash packaging/ios/build.sh` для симулятора и `bash packaging/ios/build.sh device` для неподписанного приложения. Общий код SwiftUI находится в packaging/mac/main.swift.
- Android 0.5 — нужны Node.js и зависимости проекта. Укажите JAVA_HOME (JDK 17), ANDROID_BUILD_TOOLS (папка Build Tools 35) и ANDROID_JAR (путь к android.jar платформы 35). Выполните `bash packaging/android/build.sh`. Ключ для тестовых обновлений хранится вне проекта.
- Windows — на Mac с .NET SDK 8 задайте DOTNET (полный путь к dotnet), CSC (путь к Roslyn/bincore/csc.dll) и REF (директория reference assemblies .NET Framework 4.8). Выполните `bash packaging/windows/build.sh`.

Не храните ключи в этом каталоге. Установочные пакеты не загружаются на Vercel.


## macOS 0.5

Сборка требует Xcode, Node.js и зависимости проекта. Команда `bash packaging/mac/build.sh` создаёт универсальное приложение и DMG. WKWebView загружает встроенную демоверсию с локальным хранилищем IndexedDB, а после входа открывает аккаунт на сайте. Серверный поиск статей доступен и в демо. Для проверки возврата после входа выполните `node tests/desktop-login.mjs` и `node tests/android.mjs`. Сборка подписана локально без нотариального заверения Apple.

## Android 0.5

CampusActivity загружает общий мобильный интерфейс через Android System WebView. Сборка запускает scripts/build-demo.mjs во временном каталоге и упаковывает страницу вместе с адаптером IndexedDB. Публикация демоверсии на сайт при этом не требуется. На первом запуске импортируются прежние локальные записи из presentation. Демо и аккаунт используют разные источники данных. Онлайн-поиск в демо обращается к /api/papers. Если на устройстве отсутствует WebView, доступна ограниченная версия MainActivity.

Для авторизации приложение открывает /android.html в системном браузере. После входа пользователь подтверждает передачу сессии, затем нажимает кнопку возврата. SignIn принимает только ожидаемое состояние, обменивает одноразовый код на сервере и устанавливает cookie для folio-campus.vercel.app. Полный интерфейс аккаунта получает данные через /api/campus. Проверка обмена выполняется командой node tests/android.mjs.
