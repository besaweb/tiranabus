# Chat handover – Tirana Bus

Jen **aktuálně rozpracované** úkoly. Po dokončení úkolu jeho sekci smaž (trvalé informace patří do `TASKS.md`, `ARCHITECTURE.md`, `DECISIONS.md`, `releases/`).

## Šablona

```markdown
## <ID> <název>
- Chat: 0X <oblast> · Větev / worktree: <větev> · Aktualizováno: RRRR-MM-DD
- Hotovo: …
- Změněné soubory: …
- Testy: … (výsledek)
- Platformy: web ☐/☑ · android ☐/☑ (SHARED)
- Problémy: …
- Další krok: …
```

## DATA-004 Automatické nasazení feedu na FTP
- Chat: 02 Web · Větev: `feat/DATA-004-deploy-feed` · Aktualizováno: 2026-12-29
- Feed 2027 nahrán na tiranabus.al 2026-12-29 ručně (`tools/deploy-feed.sh` z PC, údaje z `.ftp.env`); ověřeno: platnost do 31. 12. 2027, linka 11 po 6 min, `gtfs.zip` shodný s release. PR 72 sloučen.
- Hotovo: `deploy-feed.yml`, `tools/deploy-feed.sh`, statistiky linek podle sezóny v `tools/build-pages.js`, D-048.
- Testy: `node --test` 61 OK, 2 přeskočeno (feed 2026-12-21); `build-pages.js` 528 stránek, linka 11 „every 6 min“. 8 scénářů na lokálním FTP prošlo před předáním.
- Platformy: web ☑ (ruční běh) · android – (WEB ONLY)
- Problémy: GitHub secrets `FTP_HOST`, `FTP_USER`, `FTP_PASS`, `FTP_DIR` chybí, takže `deploy-feed.yml` po každém `gtfs-watch` selže a hlásí to v issue. Neověřeno, zda FTP pustí servery GitHubu. Na FTP je málo místa: `deploy-ftp.sh` nespouštět, dokud tam není aspoň 3 MB volných (lépe 5 MB).
- Další krok: uživatel zadá secrets, potom `deploy-feed` spustit ručně a po úspěchu DATA-004 → DONE. GTFS-001: ověřit v APK, že načte nový feed.
- Lokální spuštění na Windows: skript má v pracovní kopii CRLF, spouštět z kopie bez `\r` uložené v `tools/`.
- Navazující (po souhlasu): `deploy-ftp.sh` ukončit chybou při selhání nahrání; feed 2027 má 1. a 2. 1. u linek 4, 8A–C, 11, 15A/B (2. 1. i 10A–C) sečtený sváteční a víkendový řád.

## SEO-002 Přehled zastávek `/{jazyk}/stops/`
- Chat: web · Větev: `claude/happy-turing-y2ocby` · Aktualizováno: 2026-12-05
- Hotovo: stránka `/{jazyk}/stops/` (300 zastávek abecedně, čipy linek, 16 jazyků, klíče `seoStopsTitle/Desc/Intro`) v `tools/build-pages.js`, odkaz v patičce, na přehledu linek a v `noscript`, sitemap s hreflang. Starý generátor `pages-build.js` zahozen (main má `build-pages.js`).
- Změněné soubory: `tools/build-pages.js`, `js/i18n.js`, `js/footer.js`, `css/tickets.css`, dokumentace.
- Testy: `node --test` 61 OK, 2 přeskočeno (s `GTFS_ZIP`); `build-pages.js` 528 stránek, sitemap 531 URL; Playwright `/sq/stops/` 390 světlý/tmavý, 1280, bez přetečení.
- Platformy: web ☑ · android – (WEB ONLY, statické stránky)
- Problémy: překlady hu, uk, ro, pt psané ručně; `/stops/` zatím není v menu aplikace.
- Další krok: PR, po nasazení odeslat sitemap v Search Console (SEO-001); případně stránky jednotlivých zastávek.

## WEB-012 Reklamní pruh Green Garden
- Chat: web · Větev: `feat/WEB-012-banner-greengarden` · Aktualizováno: 2026-12-05
- Hotovo: `js/banner.js`, `#adbar` (mřížka, nízké stolní okno v toku stránky, telefon), tři kreativy `img/ads/gg-ny2027-*.webp`, `adLabel` v 16 jazycích, vyloučení `img/ads/**` z APK, `tests/banner.test.js`, D-046; pruh jen v albánštině (`langs` v kampani, D-047).
- Změněné soubory: `index.html`, `js/app.js`, `js/banner.js`, `js/i18n.js`, `css/style.css`, `android/build.gradle`, `img/ads/`, `tests/banner.test.js`, dokumentace.
- Testy: `node --test "tests/*.test.js"` 59 OK, 2 přeskočeno (s `GTFS_ZIP`); Playwright: 1440, 1366 × 650, 761, 768, 520, 390, 320, tmavý režim, APK, mimo okno kampaně, 404 obrázku, sq.
- Platformy: web ☑ · android ☐ (WEB ONLY, v APK nesmí být vidět; ověřit po buildu)
- Problémy: albánský text a odkaz potvrdí klient; zmínka v `privacy.html` zatím ne.
- Další krok: PR a zelené CI, sloučit, nasadit z čistého `main` (FTP, Pages), ověřit na produkci; po 2027-01-01 odstranit kampaň a `img/ads/gg-ny2027-*`, úkol uzavřít.

## CORE-007 Tirana BUS PRO
- Chat: 08 PRO funkce · Větev: `feat/CORE-007-pro-plany` · Aktualizováno: 2026-11-12
- Hotovo: `js/pro.js`, obrazovka PRO, zámky čtyř funkcí, texty ve 12 jazycích, příznak `PRO_ENFORCE` v Gradle, háček pro reklamy.
- Změněné soubory: `js/pro.js`, `js/app.js`, `js/i18n.js`, `css/style.css`, `index.html`, `android/menu.js`, `android/build.gradle`, `tests/pro.test.js`, dokumentace.
- Testy: `node --test "tests/*.test.js"` 44/44; prohlížeč v režimu aplikace (stavy FREE, Tourist, Annual, Lifetime, vypršení, 12 jazyků, tmavý režim).
- Platformy: web ☑ · android ☐ (Gradle build lokálně nešel, jen Java 8)
- Problémy: `pro.js` není v seznamech souborů mimo glob `js/**` (ověřit `deploy-ftp.sh` a `pages.yml` při nasazení).
- Další krok: PR, zelené CI včetně `android.yml`, APK v emulátoru a na telefonu; potom AND-005 (Play Billing) a MKT-001 (AdMob).

## AND-008 První vydání v Google Play
- Chat: 03 Android · Větev: `doc/CORE-006-uzavreni` · Aktualizováno: 2026-11-07
- Hotovo: podklady v `docs/play/` (grafika, 6 snímků, texty en/sq/cs, Data safety, IARC, postup).
- Testy: délky textů v limitech Play ověřeny skriptem; snímky 1080 × 1920 (9:16).
- Problémy: hlavní obrázek se starým logem; albánské texty strojové.
- Další krok: účet ověřen (2026-11-09). Po sloučení PR s BUG-001/002 a WEB-001 postavit AAB z čistého `main` (`./gradlew aab`, nová verze – `versionCode` ≥ 19), uživatel nahraje na interní testování a zahájí uzavřený test (12 testerů / 14 dní).
## MKT-001 Reklamy AdMob
- Chat: 08 PRO funkce · Větev: `and/MKT-001-admob` (navazuje na `feat/CORE-007-pro-plany`) · Aktualizováno: 2026-11-12
- Hotovo: `Ads.java` (banner pod WebView, UMP, most `TBAds`), konfigurace ID v `build.gradle`, `adsSync()` v `app.js`, položka „Soukromí reklam“ v `android/menu.js`.
- Změněné soubory: `android/src/com/besaweb/tiranabus/Ads.java`, `MainActivity.java`, `android/build.gradle`, `android/AndroidManifest.xml`, `android/menu.js`, `android/menu.css`, `android/ads.properties.example`, `.gitignore`, `js/app.js`, dokumentace.
- Testy: `node --test` 44/44; lokální debug build OK; emulátor: souhlas UMP proběhl, požadavek na testovací reklamu odeslán, načtení selhalo na certifikátech emulátoru (`Trust anchor for certification path not found`), aplikace běží dál.
- Zbývá: vidět testovací banner na telefonu nebo jiném emulátoru; dialog souhlasu s `ADS_TEST_EEA=1`; otočení displeje; po AND-005 ověřit zmizení banneru po nákupu a návrat po vypršení.
- Čeká na uživatele: účet AdMob, `ADMOB_APP_ID`, `ADMOB_BANNER_ID`, zpráva souhlasu v AdMob, `app-ads.txt`, Data safety a reklamní ID v Play Console, zásady soukromí.
- Lokální build: `JAVA_HOME` = `C:\Program Files\Android\Android Studio\jbr`, `ANDROID_HOME` = `%LOCALAPPDATA%\Android\Sdk`.
## AND-009 Testovací přepínač PRO
- Chat: 08 PRO funkce · Větev: `and/AND-009-pro-test` (navazuje na `and/MKT-001-admob`) · Aktualizováno: 2026-11-12
- Hotovo: Gradle `PRO_TEST=1`, přepínač „PRO test“ v `android/menu.js`, simulovaný nákup v `proRead()` (`js/app.js`).
- Zbývá: na telefonu ověřit zmizení a návrat banneru; po AND-005 přepínač odstranit.

## FB-001 Zpětná vazba v aplikaci
- Chat: 03 Android · Větev: `claude/feat-fb-001-zpetna-vazba-2ffa1c` · Aktualizováno: 2026-11-18
- Hotovo: karta, formulář, validace, koncept, výběr přílohy, `feedback.php`, 12 jazyků, testy (52 OK), APK v emulátoru.
- Změněné soubory: `js/feedback.js`, `feedback.php`, `tests/feedback.test.js`, `js/app.js`, `css/style.css`, `index.html`, `js/i18n.js`, `android/menu.js`, `MainActivity.java`, `deploy-ftp.sh`.
- Platformy: android ☑ (jen Android)
- Problémy: `feedback.php` zatím na hostingu není (404, aplikace hlásí chybu připojení); chybový text pro nedostupný server je zavádějící; překlady strojové (I18N-002).
- Další krok: PR do `main`, nasazení `feedback.php`, skutečné odeslání s přílohou z telefonu (uživatel), pak FB-001 → DONE.

## I18N-003 Nové jazyky hu, uk, ro, pt
- Chat: 09 JAZYKY · Větev: `feat/I18N-003-hu-uk-ro-pt` · Aktualizováno: 2026-11-19
- Hotovo: bloky hu, uk, ro, pt v `js/i18n.js`, plurály, patička, vlajky a `hreflang`, Android slovníky, letištní texty, kurzy a datum, testy 53/53, statické stránky 512 / sitemap 515.
- Změněné soubory: `js/i18n.js`, `js/app.js`, `js/tickets.js`, `js/footer.js`, `js/extra-airport.js`, `index.html`, `android/menu.js`, `android/validity.js`, `android/boot-extra.html`, `tools/build-pages.js`, `tools/poi-build.js`, `tests/i18n.test.js`, dokumentace.
- Testy: `node --test "tests/*.test.js"` 53/53; prohlížeč: výběr jazyka, telefon 375 px, stránka linek uk.
- Platformy: web ☑ · android ☐ (SHARED; APK v emulátoru neověřen)
- Problémy: překlady strojové; `data/poi.json` bez překladů názvů pro nové jazyky (přegenerovat `tools/poi-build.js`).
- Další krok: PR, tmavý režim a dlouhé texty, APK v emulátoru, přegenerování POI, korektura (I18N-002).
