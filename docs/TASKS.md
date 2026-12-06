# Tasks – Tirana Bus

Aktualizováno: 2026-12-05

**Pravidla:** ID `PREFIX-NNN` se nikdy nepoužije znovu (prefixy CORE, WEB, AND, GTFS, POI, MAP, DATA, I18N, UX, SEO, MKT, BUG, TEST, DOC, FB). Priority P0 kritická – P3 nízká. Stavy BACKLOG → READY → IN_PROGRESS → REVIEW → DONE; BLOCKED vždy s důvodem. Platforma SHARED / WEB / ANDROID (WEB/ANDROID se zdůvodněním). SHARED je DONE až s ☑ u obou platforem. DONE = splněná kritéria + testy + dokumentace; pak přesun do Archivu. Před založením hledat podobný úkol.

## Přehled

| ID | Název | Pl. | P | Stav | Závisí na | Akt. |
|---|---|---|---|---|---|---|
| GTFS-001 | Feed 2027 (současný končí 31. 12. 2026) | SHARED | P0 | BLOCKED | DATA-001 | 2026-11-07 |
| CORE-001 | Objekt `PLATFORM` místo `OFFLINE_MAP`/`APP_VERSION` | SHARED | P1 | BACKLOG | TEST-001 | 2026-11-07 |
| CORE-002 | Explicitní vkládací body pro Android místo přepisování `index.html` v Gradle | ANDROID | P1 | BACKLOG | – | 2026-11-07 |
| I18N-001 | Texty Android menu/platnosti/úvodu do `i18n.js` | SHARED | P2 | BACKLOG | TEST-002 | 2026-11-07 |
| SEO-001 | Google Search Console + Bing, odeslat sitemap | WEB | P1 | READY | – | 2026-11-07 |
| SEO-003 | Consent Mode v2 pro EU | SHARED | P1 | BACKLOG | – | 2026-11-07 |
| CORE-004 | Jeden seznam souborů pro Pages / FTP / Android | SHARED | P2 | BACKLOG | – | 2026-11-07 |
| CORE-005 | Sjednocená konfigurace jízdného, kurzů, verze a platnosti | SHARED | P2 | BACKLOG | – | 2026-11-07 |
| AND-008 | První vydání v Google Play (podklady, testovací stopa) | ANDROID | P0 | IN_PROGRESS | ověření účtu Play | 2026-11-07 |
| AND-005 | Pro: nákup tří plánů přes Google Play Billing (nativní most `TBPro`) | ANDROID | P2 | BACKLOG | CORE-007, první vydání v Play | 2026-11-12 |
| CORE-007 | Oprávnění Pro (`js/pro.js`), obrazovka Tirana BUS PRO, tři plány, zámky funkcí | SHARED | P2 | REVIEW | – | 2026-11-12 |
| AND-007 | Promo kódy z Play Console pro přispěvatele Ko-fi | ANDROID | P3 | BACKLOG | AND-005 | 2026-11-07 |
| MKT-001 | Reklamy pro neplatící uživatele aplikace (AdMob, nativní most `TBAds`) | ANDROID | P3 | REVIEW | účet AdMob | 2026-11-12 |
| AND-009 | Dočasný testovací přepínač PRO v menu (`PRO_TEST=1`) | ANDROID | P3 | REVIEW | CORE-007, MKT-001 | 2026-11-12 |
| AND-010 | `ADS_TEST=1`: podepsaný release s testovacími ID Google (build pro testery) | ANDROID | P3 | REVIEW | MKT-001 | 2026-11-12 |
| AND-011 | Play Console: optimalizace kódu DEX (obfuskace 0 %) → R8 v release | ANDROID | P1 | REVIEW | – | 2026-11-14 |
| AND-012 | Play: deklarace přesné polohy (`ACCESS_FINE_LOCATION`, Minimum Scope Location, termín 27. 1. 2027) | ANDROID | P2 | READY | AND-008, MAP-002 | 2026-12-06 |
| MAP-002 | Přísnější přesnost polohy (`MAX_ACC` 1500 m → cca 300 m) a postup při hrubé poloze | ANDROID ONLY | P2 | BACKLOG | – (blokuje AND-012) | 2026-12-06 |
| AND-006 | Barvy systémových lišt podle motivu stránky (přepínač v aplikaci vs. systém) | ANDROID | P3 | BACKLOG | – | 2026-11-07 |
| I18N-002 | Korektury překladů rodilými mluvčími (sq, en prioritně) | SHARED | P2 | BACKLOG | – | 2026-11-07 |
| GTFS-002 | Varianty tras linek (větve) | SHARED | P2 | BACKLOG | – | 2026-11-07 |
| GTFS-003 | Libovolné datum v plánovači | SHARED | P2 | BACKLOG | – | 2026-11-07 |
| GTFS-004 | `fare_*` a odkazy na PDF řády (`timetable_pages.txt`) | SHARED | P3 | BACKLOG | – | 2026-11-07 |
| DATA-002 | Skript pro přegenerování `data/gtfs-extra.zip` | SHARED | P3 | BACKLOG | – | 2026-11-07 |
| DATA-003 | Kontrola stránky Luna v hlídání feedu | SHARED | P3 | BACKLOG | DATA-001 | 2026-11-07 |
| WEB-002 | Odznak Google Play jako odkaz na aplikaci | WEB | P3 | BLOCKED | publikace v Play | 2026-11-07 |
| SEO-002 | Stránky jednotlivých zastávek, schema.org pro linky (abecední přehled `/{jazyk}/stops/` hotový, čeká na PR) | WEB | P3 | REVIEW | – | 2026-11-07 |
| UX-019 | Jen jedna karta (Oblíbené zastávky / trasy / Moje místa) naráz | ANDROID ONLY | P3 | REVIEW | – | 2026-11-10 |
| BUG-003 | Klepnutí na existující vlastní bod nevyvolá nabídku; sjednocení vzhledu nabídek bodů | ANDROID ONLY | P2 | REVIEW | POI-001 | 2026-11-10 |
| UX-024 | Obrazovka PRO na celou obrazovku bez mapy | SHARED | P3 | REVIEW | CORE-007 | 2026-11-13 |
| FB-002 | Zpětná vazba (menu) jako formulář na celou obrazovku bez mapy | ANDROID ONLY | P3 | REVIEW | FB-001, UX-024 | 2026-11-18 |
| UX-023 | Poloha uživatele na mapě hned po spuštění | ANDROID ONLY | P3 | REVIEW | MAP-001, UX-013 | 2026-11-12 |
| UX-025 | Posuvný panel mapa / vyhledávání (bottom sheet, 3 stavy) | ANDROID ONLY | P3 | REVIEW | – | 2026-11-13 |
| UX-026 | Testerský build: bez položky „Tirana BUS PRO“ v menu, přepínač PRO test ve výchozím stavu zapnutý | ANDROID ONLY | P3 | REVIEW | CORE-007 | 2026-11-13 |
| BUG-004 | Časy v trase spojení zasahují do názvů zastávek (tablet, zvětšené písmo) | SHARED | P2 | REVIEW | – | 2026-11-14 |
| BUG-005 | Veřejný build (bez `PRO_ENFORCE`): každé klepnutí otevře obrazovku PRO | ANDROID ONLY | P0 | REVIEW | – | 2026-11-18 |
| UX-027 | Písmo Roboto místo Inter | SHARED | P3 | REVIEW | BUG-004 | 2026-11-14 |
| UX-028 | Poloha při startu vyplní „Moje poloha“ do „Odkud“, klik na zastávku nebo pojmenované místo na mapě doplní „Kam“ | ANDROID ONLY | P3 | REVIEW | UX-023 | 2026-11-18 |
| BUG-006 | Popisky „Bod na mapě“ a „Moje poloha“ se po změně jazyka nepřekládají (pole, oblíbená místa, oblíbené trasy) | ANDROID ONLY | P2 | REVIEW | UX-028 | 2026-11-25 |
| UX-029 | Moje místa: zřetelná volba „Přidat místo“ (popisek nad tlačítky, tip o podržení prstu i při neprázdném seznamu) | ANDROID ONLY | P3 | REVIEW | – | 2026-11-28 |
| UX-030 | Moje místa: přidání místa vyhledáním v POI (`poi.json`) | ANDROID ONLY | P3 | REVIEW | UX-029 | 2026-11-28 |
| WEB-012 | Reklamní pruh Green Garden (Ndërrimi i Viteve 2027) pod aplikací, jen web, do 31. 12. 2026 | WEB | P2 | REVIEW | – | 2026-12-05 |
| WEB-011 | Výzva k testování místo „Tirana Bus brzy na Google Play“ (text, tlačítko na `testers.html`, obrázek) | WEB | P3 | REVIEW | WEB-010 | 2026-12-04 |
| WEB-010 | Stránka pro testery Androidu (`testers.html`, en + sq, odeslání přes `contact.php`) | WEB | P2 | REVIEW | WEB-003 | 2026-12-04 |
| WEB-008 | Bez hlášky „Jízdní řády brzy skončí“ (banner `#expiry`) | SHARED | P3 | REVIEW | – | 2026-12-01 |
| WEB-005 | Odkazy na sociální sítě v patičce (Instagram, Facebook, X, TikTok) | WEB | P3 | REVIEW | – | 2026-11-15 |
| WEB-004 | Nová patička webu (všechny stránky, na telefonu minimum) | WEB | P3 | REVIEW | – | 2026-11-15 |
| I18N-003 | Nové jazyky: maďarština, ukrajinština, rumunština, portugalština (pt-PT) | SHARED | P2 | REVIEW | I18N-002 | 2026-11-19 |
| FB-001 | Zpětná vazba v aplikaci (menu → formulář, `feedback.php`) | ANDROID ONLY | P2 | REVIEW | PHP na hostingu | 2026-11-18 |

## Detail

### I18N-003 Nové jazyky hu, uk, ro, pt
- Oblast: lokalizace · SHARED (texty ve sdíleném `js/i18n.js`; Android slovníky a úvodní obrazovka v `android/`; D-043) · P2 · REVIEW (zadání uživatele 2026-11-19)
- Popis: jazyky 13–16: maďarština (hu), ukrajinština (uk), rumunština (ro), portugalština pt-PT. Všechny klíče v `js/i18n.js` (bloky za `tr`), pluralizace (`uk` jako `ru`, `ro` nová větev), `LANGS`/`LOC`, patička, vlajky a `hreflang` v `index.html`, `OGLOC`, kurzy a formát data, slovníky `android/menu.js`, `validity.js`, `boot-extra.html`, letištní texty. Statické stránky: 16 × 32 = 512 + `sitemap.xml` (515 URL). **Všechny překlady jsou strojové, navrhnout korekturu rodilými mluvčími (I18N-002).** Kurzy HUF 4 a RON 0,055 za lek jsou odhad. `privacy.js` zobrazuje cs nebo en (beze změny).
- Kritéria:
  - [x] `node --test` 53/53 (16 jazyků, klíče, parametry, plurály, Android slovníky, letiště); `build-pages.js` 512 stránek, sitemap 515 URL, `hreflang` ve všech
  - [x] web: výběr jazyka (hu, uk, ro, pt) přepíná texty a URL `/{jazyk}/`, telefon 375 px bez vodorovného přetečení, statická stránka linek uk
  - [ ] světlý i tmavý režim a dlouhé texty (ro, hu, pt) v plánovači a výsledcích · [ ] APK v emulátoru (menu, platnost dat, úvodní obrazovka) · [ ] `data/poi.json` přegenerovat (`tools/poi-build.js`) · [ ] korektura rodilými mluvčími (I18N-002)

### FB-001 Zpětná vazba v aplikaci
- Oblast: UI, zpětná vazba · ANDROID ONLY (položka v menu APK `android/menu.js`, událost `tb-feedback`; odeslání přes PHP na FTP hostingu, D-042) · P2 · REVIEW
- Popis: menu → „Zpětná vazba“: kategorie (chyba / zlepšení / jiné), popis do 5000 znaků, volitelný screenshot (JPG/PNG/WebP do 4 MB, výběr souboru přes `onShowFileChooser` v `MainActivity`) a e-mail. Odesílá se verze aplikace, model zařízení, verze Androidu, jazyk a čas; poloha ne. Koncept zůstává v `localStorage`, dvojí odeslání blokuje `fbBusy`. Logika v `js/feedback.js`, server `feedback.php` (Origin allowlist + CORS, limit 5/h/IP, kontrola MIME, `mail()` na tiranabus@besaweb.al).
- Kritéria:
  - [x] formulář, validace, chyby, koncept, 12 jazyků, světlý režim, testy (`tests/feedback.test.js`), APK v emulátoru (karta, výběr souboru)
  - [ ] `feedback.php` nasazen a skutečné odeslání s přílohou doručeno · [ ] tmavý režim · [ ] telefon (uživatel)
- Poznámky: bez nasazeného `feedback.php` aplikace hlásí chybu připojení (404 bez CORS). Lokálně není PHP, serverová část je ověřena až po nasazení (`deploy-ftp.sh`; `pages.yml` a Gradle `include` ho nezahrnují). Celoobrazovkové zobrazení řeší FB-002.

### WEB-005 Sociální sítě v patičce

- Popis: čtyři kulaté ikony pod značkou v patičce (`js/footer.js` `SOC`, styly `.sfsoc`): instagram.com/tiranabus.al, facebook.com/tiranabus, x.com/TiranaBus, tiktok.com/@tirana_bus; `aria-label` + klíč `footFollow` ve 12 jazycích. Na telefonu (≤ 600 px) zůstávají jako jediný prvek značky nad výběrem jazyka. SHARED, ale patička v APK není (viz WEB-004). Rozložení B (kompaktní, ≈ 260 px místo ≈ 330 px): vlevo logo se sloganem, uprostřed Navigace a Užitečné odkazy, vpravo výběr jazyka (seznam se otevírá nahoru) a ikony sítí; popis a odznak „Tirana, Albánie“ zrušeny (klíče `footDesc`, `footLoc` odstraněny). Zbývá: ověřit na tiranabus.al po nasazení.

### WEB-004 Nová patička webu
- Oblast: web / UI · WEB (v APK se patička nevykreslí: `footer.js` na `appassets.androidplatform.net` prvek odstraní, odkazy na `/{jazyk}/lines/` tam neexistují) · P3 · REVIEW (zadání uživatele 2026-11-15; D-041)
- Popis: plná tmavá patička (`js/footer.js`, `css/footer.css`) na hlavní stránce, `tickets.html`, `privacy.html`, `contact.html`, `404.html` a 372 statických stránkách linek a letiště: značka s logem, sloganem a popisem, odznak „Tirana, Albánie“, Navigace (Mapa a plánovač, Linky, Autobus na letiště, Jízdenky a jízdné), Užitečné odkazy (pt.tirana.al GTFS, Rinas Express, eTransport), výběr jazyka (`<details>`, 12 jazyků), spodní lišta s copyrightem, atribucí dat CC BY-SA, Zásadami ochrany osobních údajů a BesaWeb. Hlavní stránka: aplikace zůstává na celou výšku okna, patička je pod ní (dorolovat; panel vlevo na desktopu po dojetí na konec roluje stránkou), jazyk se přepíná bez načtení stránky stejně jako v hlavičce (`setLang` v `app.js`), `/{jazyk}/` stránky ji mají předvykreslenou. Telefon (≤ 600 px) jen výběr jazyka a spodní lišta; na hlavní stránce na telefonu (≤ 760 px) je patička na konci panelu pod mapou (`placeFooter` v `app.js` ji při změně šířky přesouvá do `.side` a zpět pod `.app`). Dřívější lišta `.foot` zrušena. Odkazy na neexistující stránky (zastávky, Explore Tirana, Podmínky užití, Google Play) vynechány; Kontakt až po WEB-003. Akcent #C8102E.
- Kritéria:
  - [x] hlavní stránka: desktop 1366×800 a 1280×600, tablet 900 px, telefon 375 px (bez patičky, bez rolování); světlý i tmavý režim; přepnutí jazyka z patičky mění aplikaci i URL `/{jazyk}/`
  - [x] obsahové a SEO stránky: desktop, tablet 820 px, telefon 375 px (minimální varianta), světlý i tmavý režim, bez vodorovného přetečení; 12 jazyků bez přetečení
  - [x] klávesnice (Esc zavře výběr jazyka, fokus zpět), klik mimo zavře; v 372 vygenerovaných stránkách žádný rozbitý odkaz, externí 200
  - [ ] po nasazení: tiranabus.al a zrcadlo Pages (`404.html` jen FTP) · [ ] APK: hlavní stránka a `tickets.html` bez patičky (podmínka na hostiteli v emulátoru neověřena)

### AND-008 První vydání v Google Play
- Oblast: Android / vydání · ANDROID (Google Play) · P0 · IN_PROGRESS
- Popis: podklady pro Play Console a první nahrání AAB na testovací stopu. Podklady v `docs/play/`.
- Kritéria:
  - [x] ikona 512 × 512, hlavní obrázek 1024 × 500, 6 snímků 1080 × 1920 (emulátor API 36, 2026-11-07)
  - [x] texty listingu en, sq (strojově, ke kontrole), cs; odpovědi pro Data safety, IARC a ostatní formuláře; postup vydání
  - [x] typ účtu: osobní, veřejné jméno „BesaWeb“ (2026-11-07) · [x] uživatel založil účet a ověřil totožnost (2026-11-09) · [ ] uzavřený test 12 testerů / 14 dní · [x] záloha keystore provedena (uživatel, 2026-11-07)
  - [ ] AAB `1.8` / `versionCode 18` z čistého `main` nahrané na interní testování, Play App Signing zapnuté při prvním nahrání (D-022)
- Poznámky: hlavní obrázek je z obálky se starším modrým logem, doporučeno nahradit. Při snímcích nalezeno: našeptávač u pole Kam je na telefonu schovaný pod klávesnicí (navrhnout úkol pro Chat 02).

### AND-005 Pro: roční předplatné přes Google Play Billing
- Oblast: Android / platby · ANDROID (Google Play Billing existuje jen v aplikaci z Play; D-026) · P2 · BACKLOG
- Popis: tři produkty podle D-038: `pro_tourist_7d` (jednorázový, 1,99 €, 7 dní; po vypršení spotřebovat `consume`, aby šel koupit znovu), `pro_annual` (předplatné, 4,99 € / rok), `pro_lifetime` (jednorázový, 19,99 €). Play Billing Library (nová nativní závislost v Gradle, schváleno volbou modelu 2026-11-07), nativní most `window.TBPro` podle smlouvy v `ARCHITECTURE.md` › Pro (stav, nákup), potvrzení nákupu (acknowledge), stav uložený v zařízení pro offline. Webová část (obrazovka, zámky, výpočet platnosti) je hotová v CORE-007; build pro Play se staví s `PRO_ENFORCE=1`.
- Kritéria: [ ] tři produkty v Play Console s cenami z D-038 · [ ] nákup, zrušení a obnovení na testovací stopě s testery licencí · [ ] stav Pro platí offline do konce zaplaceného období, po vypršení se zamkne · [ ] most vystavený jen stránce z `appassets.androidplatform.net` · [ ] po nákupu most zavolá `window.tbProUpdate()` · [ ] zásady soukromí a Data safety aktualizované
- Poznámky: předplatné se dá testovat až s aplikací nahranou na testovací stopu v Play (první vydání). Ověření nákupu jen v zařízení (bez backendu, D-002). Kód je veřejný, proto žádná tajemství v aplikaci.

### CORE-007 Oprávnění Pro a zamykání funkcí
- Oblast: sdílený kód, platformní vrstva · SHARED (logika ve sdíleném kódu, zámky a obrazovka jen v aplikaci; D-038) · P2 · REVIEW
- Popis: čistý modul `js/pro.js` (plány, ceny, výpočet stavu z nákupů, `can`, `ads`) je jediný zdroj pravdy; `app.js` se ptá jen přes `proOk()`. Obrazovka „Tirana BUS PRO“ (karta `#procard`, položka v menu ☰): stav plánu, srovnání FREE / PRO včetně reklam, tři plány (TOURIST PASS 1,99 € / 7 dní, ANNUAL PREMIUM 4,99 € / 365 dní s označením BEST VALUE, LIFETIME PREMIUM 19,99 €). Zamčené funkce (Oblíbené trasy, Oblíbené zastávky, Moje místa, Rozšířené vyhledávání) jdou bez Pro otevřít a prohlédnout, ovládací prvky jsou neaktivní, nahoře výzva s tlačítkem „Odemknout PRO“; uložená data se nemažou, jen se nepoužívají (našeptávač, značky na mapě, ikony v polích). Poloha z GPS zůstává zdarma. Zámky se vynucují jen s `window.PRO_ENFORCE` (Gradle `PRO_ENFORCE=1`), do té doby je vše odemčené. Bez nativního mostu `TBPro` tlačítka plánů hlásí, že nákup bude dostupný po aktivaci platebního systému. Reklamy: `TBAds.set(bool)` podle stavu Pro (most zatím neexistuje, MKT-001). Odchylka od původního zadání: místo `PLATFORM.pro` samostatný modul `Pro`, CORE-001 ho může jen zabalit.
- Kritéria:
  - [x] jeden zdroj pravdy (`js/pro.js`, `proOk()`), testy `tests/pro.test.js` (platnost 7 / 365 dní, trvalý plán, vypršení, nepotvrzený nákup)
  - [x] web beze změny chování (bez `APP_VERSION` žádné zámky, položka PRO ani most)
  - [x] web v režimu aplikace (telefon 375 px, světlý i tmavý režim, 12 jazyků bez přetečení): FREE zamčeno, Tourist / Annual / Lifetime odemčeno, vypršení Tourist Pass za běhu zamkne a data zůstanou, nevynucený režim odemčen
  - [x] lokální build APK s `PRO_ENFORCE=1` (JDK 21 z Android Studia), v `index.html` v APK je `window.PRO_ENFORCE=1` · [ ] build v CI (`android.yml`)
  - [x] APK v emulátoru s `PRO_ENFORCE=1`, stav FREE: menu s odznaky PRO, obrazovka PRO, hláška u nákupu, zamčené Oblíbené trasy a Moje místa (2026-11-12) · [ ] bez `PRO_ENFORCE` · [ ] Oblíbené zastávky, Rozšířené vyhledávání, tmavý režim · [ ] telefon (uživatel)
- Poznámky: lokální build jde přes `JAVA_HOME` = JBR z Android Studia (systémová Java je 8). Akcent zůstal `var(--accent)` (#C8102E), zadaná #DC2626 by znamenala změnu barev celé aplikace.

### AND-007 Promo kódy pro přispěvatele Ko-fi
- ANDROID · P3 · BACKLOG
- Popis: přispěvatelé Ko-fi dostanou Pro zdarma přes promo kódy z Play Console.
- Kritéria: [ ] ověřit, že Play promo kódy fungují pro roční předplatné a jaké mají limity · [ ] postup vydání kódů a evidence (bez osobních údajů v gitu)

### MKT-001 Reklamy pro neplatící uživatele aplikace
- ANDROID ONLY (nativní SDK, web reklamy nemá; D-039) · P3 · REVIEW (zadání uživatele 2026-11-12)
- Popis: adaptivní banner Google AdMob pro uživatele bez aktivního Pro (Tourist, Annual i Lifetime jsou bez reklam). Jediná reklamní plocha: nativní pruh pod WebView (`Ads.java`), takže nikdy nepřekrývá mapu, jízdní řády ani ovládání; systémové okraje řeší kořenové rozvržení. O zobrazení rozhoduje jen web přes `TBAds.set(bool)`: `Pro.ads(stav)` a zároveň není otevřená obrazovka PRO ani zobrazené výsledky hledání spojení. Banner se nezobrazí ani při otevřené klávesnici. Souhlas: Google UMP před první reklamou (jen když jsou reklamy potřeba, tedy ne u Pro), bez souhlasu se nenačítá nic; položka menu „Soukromí reklam“ se ukáže, když UMP vyžaduje možnost změny. SDK se inicializuje jednou na pozadí, při chybě načtení se banner zruší a další pokus je nejdřív za 60 s. Konfigurace: `ADMOB_APP_ID` a `ADMOB_BANNER_ID` z prostředí nebo `android/ads.properties` (mimo git, šablona `ads.properties.example`); debug vždy testovací ID Google, release bez ID má reklamy vypnuté, testovací ID v release build odmítne. `ADS=0` reklamy v buildu vypne, `ADS_TEST_EEA=1` v debug buildu vynutí chování EHP. Interstitial ani rewarded nejsou.
- Kritéria:
  - [x] lokální build debug APK (play-services-ads 25.5.0, UMP 4.0.0), testy 44/44
  - [x] emulátor: souhlas UMP proběhl, požadavek na testovací reklamu odeslán, při chybě načtení aplikace běží dál a pokus se opakuje po 60 s
  - [x] web v režimu aplikace: `TBAds.set(true)` při startu FREE, `false` po otevření obrazovky PRO, `true` po zavření
  - [ ] viditelný testovací banner (v emulátoru nešlo: jeho WebView nedůvěřuje certifikátům, `Trust anchor for certification path not found`) · [ ] dialog souhlasu v EHP (`ADS_TEST_EEA=1`) · [ ] otočení displeje, tmavý režim
  - [ ] po nákupu banner ihned zmizí, po vypršení se vrátí (čeká na AND-005)
  - [ ] účet AdMob, ID aplikace a jednotky, zpráva souhlasu v AdMob (Privacy & messaging), `app-ads.txt` na tiranabus.al, Data safety a prohlášení o reklamním ID v Play Console, zásady soukromí (uživatel)
  - [ ] telefon (uživatel)
- Poznámky: debug APK narostlo z 9,6 na 16,6 MB (SDK a Kotlin runtime, který SDK potřebuje). Release se nezmenšuje (R8 vypnuto), případné zapnutí je samostatný úkol.

### AND-009 Dočasný testovací přepínač PRO v menu
- ANDROID ONLY (menu ☰ je jen v aplikaci) · P3 · REVIEW (návrh uživatele 2026-11-12)
- Popis: jen pro testování, než bude Play Billing (AND-005). Build s `PRO_TEST=1` (zapne i `PRO_ENFORCE`) vloží `window.PRO_TEST=1` a v menu pod „Tirana BUS PRO“ ukáže přepínač „PRO test“. Zapnuto: `proRead()` v `app.js` místo mostu `TBPro` použije simulovaný nákup LIFETIME, funkce PRO jsou odemčené a reklamy vypnuté. Vypnuto: stav FREE, zámky a reklamy. Volba se pamatuje v `localStorage['tirana-pro-test']`. Bez `PRO_TEST` přepínač neexistuje a klíč se nečte. Build pro veřejné vydání se s `PRO_TEST=1` stavět nesmí. Po AND-005 odstranit.
- Kritéria: [x] testy 44/44 · [x] emulátor: přepínač v menu, po zapnutí obrazovka PRO ukazuje LIFETIME PREMIUM · [ ] po zapnutí zmizí banner, po vypnutí se vrátí (v emulátoru se reklamy nenačítají) · [ ] telefon (uživatel)

### UX-019 Jen jedna karta naráz
- Oblast: UI · ANDROID ONLY (karty jsou jen v aplikaci) · P3 · REVIEW
- Popis: otevření karty z menu ☰ (Oblíbené zastávky, Oblíbené trasy, Moje místa) zavře ostatní otevřené karty (`plShow` volá `plClose` pro ostatní sekce); stav editace zavřené karty se zruší. Zadání uživatele.
- Kritéria:
  - [x] web (režim aplikace): střídání všech tří karet, vždy otevřená jediná, plánovač skrytý, Zpět ho vrátí
  - [ ] APK v emulátoru · [ ] telefon (uživatel)

### BUG-003 Nabídka existujícího bodu
- Oblast: mapa, UI · ANDROID ONLY (vlastní body a předvolby jsou jen v aplikaci) · P2 · REVIEW
- Popis: značka vlastního bodu je malá (poloměr 2–4 px), klepnutí prstem ji často netrefilo a nabídka (`poiPop`) se neotevřela. Oprava: viditelná značka je neinteraktivní a nad ní leží průhledný zásah o poloměru 16 px (`_hit` v `poiLayer`, tooltip i klik jsou na něm). V APK (emulátor, klepnutí `adb input tap`) ale klepnutí na značky v canvasu vůbec nevyvolalo `click` vrstvy (platí i pro zastávky), zatímco klepnutí na mapu ano; proto `map.on('click')` navíc hledá nejbližší vlastní bod do 24 px a otevře jeho nabídku (`poiPop`). Na webu klik na značku zastaví šíření, takže se nevolá dvakrát. Nabídka existujícího bodu (`poiPop`) a předvolby (`prePop`) mají nově stejný vzhled jako nabídka po podržení prstu na mapě: široké řádky s ikonami (`.gmenu`, `gmRow`; Odsud, Sem, Upravit), hlavička s ikonou a popisem.
- Kritéria:
  - [x] web (režim aplikace): klepnutí do 12 px od značky otevře nabídku, 40 px ne; nový vzhled
  - [x] APK v emulátoru: klepnutí na uložený bod otevře nabídku v novém vzhledu
  - [ ] telefon (uživatel)

### UX-024 Obrazovka PRO na celou obrazovku
- Oblast: PRO · SHARED (jen CSS; na webu se karta PRO neotevírá, protože PRO je jen v aplikaci) · P3 · REVIEW (zadání uživatele 2026-11-13)
- Popis: karta „Tirana BUS PRO“ se po otevření (tlačítko „Odemknout PRO“ u zamčené funkce, položka PRO v menu, klepnutí na zamčené „Rozšířené vyhledávání“) zobrazí přes celou obrazovku bez mapy (`position: fixed; inset: 0` na `#procard`, `css/style.css`); zavírá se křížkem nebo tlačítkem Zpět dole. Sbalení karty je v tomto režimu skryté. Respektuje okraje displeje (`safe-area`), na širokých displejích je obsah vystředěný (max. 640 px). Ostatní karty beze změny.
- Kritéria: [x] web 375×812: karta pokrývá celé okno, křížek i Zpět ji zavřou a mapa se vrátí · [x] APK v emulátoru: Odemknout PRO i Rozšířené vyhledávání (2026-11-13) · [ ] tmavý režim · [ ] telefon (uživatel)

### FB-002 Zpětná vazba na celou obrazovku
- Oblast: UI, zpětná vazba · ANDROID ONLY (položka „Zpětná vazba“ je jen v menu APK, `tb-feedback`; zadání uživatele 2026-11-18) · P3 · REVIEW
- Popis: po klepnutí na „Zpětná vazba“ v menu se karta `#fbcard` zobrazí přes celou obrazovku bez mapy stejně jako obrazovka PRO (UX-024): `position: fixed; inset: 0`, `safe-area`, na širokých displejích obsah max. 640 px, zavření křížkem nebo Zpět. Řešení je čistě v CSS a nezávisí na rozložení mřížky, takže funguje i s posuvným panelem (UX-025). Nahrazuje samostatný commit `176d729` z větve chatu 07 (ten přepisoval mřížku `.app` a nepočítal s UX-025).
- Kritéria:
  - [x] prohlížeč 1024×768 i 375×812: karta pokrývá celé okno (`fixed`, rozměr = okno)
  - [ ] APK v emulátoru (odeslání zpětné vazby, klávesnice, screenshot) · [ ] tmavý režim · [ ] telefon (uživatel)

### UX-023 Poloha při startu
- Oblast: mapa · ANDROID ONLY (`GEO` je jen v APK; na webu by to znamenalo dotaz prohlížeče při každé první návštěvě) · P3 · REVIEW
- Popis: po spuštění se jednou tiše zjistí poloha (`geoOnce`). V Tiraně se zobrazí smajlík s kruhem přesnosti (bez panelu zastávek, mapa zůstává na Tiraně, zoom 13); mimo Tiranu, při vypnuté poloze nebo chybě se nic nestane. Oprávnění uděleno → bez dotazu; neuděleno → systémový dotaz při startu. Po odmítnutí se `localStorage` `tirana-geo-no` nastaví a při dalších startech se už neptá; smaže se úspěšným zjištěním přes tlačítko „Moje poloha“ (změna oprávnění v nastavení systému se tedy projeví až po něm). Zadání uživatele.
- Kritéria:
  - [x] APK v emulátoru: první start → dotaz → povolit → smajlík v Tiraně; další start bez dotazu se smajlíkem; poloha v Praze → nic
  - [ ] odmítnutí a další start bez dotazu · [ ] telefon (uživatel)

### UX-025 Posuvný panel mapa / vyhledávání
- Oblast: UI, mapa · ANDROID ONLY (zadání uživatele; kód je v `js/app.js` pod `window.APP_VERSION`, na webu by šel zapnout stejně) · P3 · REVIEW
- Popis: na telefonu (šířka ≤ 760 px) lze tažením úchytu `#grab` nahoře v `.side` měnit výšku mapy plynule (řádek mřížky `--maph`) a po uvolnění se panel přichytí (animace 240 ms) na nejbližší ze tří stavů: panel ~30 % (mapa 70 %), výchozí (beze změny, mapa 44 % výšky aplikace) a panel ~78 %. Úchyt je `position: sticky`, takže zůstává vidět při rolování panelu; tažení začíná jen na něm, gesta mapy a rolování panelu se nemíchají (`touch-action: none` jen na úchytu). Přístupnost: `role=separator`, šipky nahoru/dolů přepínají stavy, `aria-label` z i18n (`sheetGrab`, 12 jazyků). Stav se drží za běhu a po otočení / změně velikosti se znovu spočítá. Karty, plánovač ani mapa se jinak nemění.
- Kritéria:
  - [x] APK v emulátoru: výchozí vzhled beze změny; tažení nahoru → panel velký, dolů → mapa velká, přichycení; tažení mapy ve spodní části mapy panel nemění
  - [ ] telefon (uživatel) · [ ] tmavý režim, otočení, rolování dlouhého panelu

### UX-026 Testerský build: PRO test výchozí zapnutý
- Oblast: menu, Pro · ANDROID ONLY (jen build s `PRO_TEST=1`) · P3 · REVIEW
- Popis: v buildu `PRO_TEST=1` se v menu ☰ nezobrazuje položka „Tirana BUS PRO“ (duplicitní s přepínačem „PRO test“; obrazovka PRO zůstává dostupná z Unlock PRO a zamčených funkcí) a přepínač „PRO test“ je při prvním spuštění zapnutý (`build.gradle` vloží do injektovaného skriptu `localStorage.tirana-pro-test = 1`, jen pokud není nastaven; ruční vypnutí se zachová). Běžné buildy beze změny.
- Kritéria:
  - [x] APK `PRO_TEST=1` v emulátoru (čistá instalace): v menu není „Tirana BUS PRO“, „PRO test“ zapnutý
  - [ ] telefon (uživatel) · [ ] vypnutý přepínač přežije restart

### AND-011 R8 / obfuskace (Play Console)
- Oblast: Android build · ANDROID · P1 · REVIEW
- Popis: Play Console hlásí „Optimalizace kódu DEX je pod naším limitem“, obfuskace 0 % (pod 25 % může snížit viditelnost a omezit publikování). V `release` je zapnuté `minifyEnabled` a `shrinkResources` s `android/proguard-rules.pro`: ponechány metody `@JavascriptInterface` (most `TBAds`) a Room databáze WorkManageru (`WorkDatabase_Impl`; bez ní spadla aplikace při startu přes `androidx.startup`, závislost z `play-services-ads`). Mapping soubor je v AAB, Play ho použije pro dešifrování pádů (`build/outputs/mapping/release/mapping.txt`, pro jistotu ho uchovat k vydání). APK menší (15,2 → 11,8 MB). Play Console dále hlásil zastaralý `androidx.fragment:fragment` 1.1.0 (tahá ho `play-services-basement` z reklam): v `build.gradle` je explicitně `androidx.fragment:fragment:1.8.5` (zvedne i `activity` na 1.8.1 a `lifecycle` na 2.6.1).
- Kritéria:
  - [x] APK `1.109` (`PRO_TEST`, `ADS_TEST`) v emulátoru: start, mapa, menu, Pro přepínač, bez pádu a výjimek v logcatu; `seeds.txt` obsahuje `Ads.set/privacy/options`
  - [ ] telefon: zpětná vazba (výběr souboru), poloha, banner s testovací reklamou, Pro po nákupu · [ ] po nahrání do Play: skóre obfuskace v Play Console, Pre-launch report
### AND-012 Play: deklarace přesné polohy
- Oblast: Play Console, `android/AndroidManifest.xml`, `MainActivity.java` · ANDROID ONLY (oprávnění a politika Play se týkají jen APK; web používá prohlížečový dotaz) · P2 · READY
- Popis: Google Play od 27. 1. 2027 vymáhá politiku Minimum Scope Location u aplikací s `ACCESS_FINE_LOCATION` bez deklarace v Play Console (e-mail Developer Update, 2026-12-06). Dnes manifest deklaruje FINE i COARSE (`AndroidManifest.xml:4-5`), `MainActivity` žádá obě najednou (řádek 119), web část volá `getCurrentPosition` s `enableHighAccuracy: true` (jednorázově, ne sledování). Přesnost je potřeba pro nejbližší zastávky a výchozí bod plánovače (UX-023, UX-028); hrubá poloha by v husté městské síti určila zastávku špatně.
- Varianty: (1) podat deklaraci s odůvodněním (doporučeno) · (2) 60denní automatický odklad v Play Console · (3) jen COARSE / tlačítko polohy (povinné až od SDK 37, zásah do WebView obálky). Rozhodnutí zapsat do `DECISIONS.md`.
- Kritéria:
  - [x] text odůvodnění (en) připraven v `docs/play/README.md` › Deklarace přesné polohy (2026-12-06)
  - [ ] MAP-002 (zpřísnění `MAX_ACC`, dnes 1500 m) hotovo, nebo rozhodnuto deklaraci odeslat bez něj
  - [ ] Play Console › App content › Location Permissions: deklarace odeslána k posouzení
  - [ ] stav schválení ověřen před 27. 1. 2027, jinak využít odklad
  - [ ] rozhodnutí (1/2/3) zapsáno do `DECISIONS.md`

### MAP-002 Přísnější přesnost polohy
- Oblast: `js/places.js` (`MAX_ACC`), `js/app.js` (`geoOnce`, `locate`, poloha při startu UX-023/UX-028), `js/i18n.js` (`geoInaccurate`), `tests/geo.test.js` · ANDROID ONLY (Moje poloha je podle D-028 jen v APK; logika je ve sdíleném `places.js`, web ji nezobrazuje) · P2 · BACKLOG
- Popis: `MAX_ACC` je 1500 m (D-028), aplikace tedy přijme i hrubou polohu (`ACCESS_COARSE_LOCATION`, cca 2 km se do limitu často vejde). To oslabuje odůvodnění `ACCESS_FINE_LOCATION` v deklaraci pro Google Play (AND-012). Zpřísnit limit a jasně řešit stav, kdy uživatel povolí jen přibližnou polohu.
- Varianty pro hrubou polohu (rozhodnout před implementací, zapsat do `DECISIONS.md` jako upřesnění D-028):
  1. odmítnout jako dnes (`geoInaccurate`) s nabídkou otevřít nastavení oprávnění (přesná poloha) nebo vybrat zastávku ručně
  2. zobrazit nejbližší zastávky s upozorněním „přibližná poloha“, do „Odkud“ nevyplňovat
- Kritéria:
  - [ ] nová hodnota `MAX_ACC` zdůvodněná (rozestup zastávek, běžná přesnost GPS venku/uvnitř), zapsaná do `DECISIONS.md`
  - [ ] `tests/geo.test.js` pokrývá novou hranici; `node --test "tests/*.test.js"` zelené
  - [ ] hláška pro hrubou / přibližnou polohu ve všech 12 jazycích (`js/i18n.js`)
  - [ ] APK v emulátoru: poloha s přesností 50 m → OK, 1000 m → hláška podle zvolené varianty; povolení jen „Přibližná“ → hláška; poloha při startu (UX-023, UX-028) se chová stejně
  - [ ] telefon (uživatel): uvnitř budovy i venku, tmavý režim
  - [ ] text deklarace v `docs/play/README.md` (AND-012) odpovídá výslednému chování

### BUG-004 Časy zasahují do názvů zastávek
- Oblast: UI, výsledky spojení · SHARED · P2 · REVIEW
- Popis: sloupec s časem u zastávek v rozbalené trase (`.ls time`, `.lm li time`) měl pevnou šířku 44 px, takže při větším písmu (nastavení velikosti písma v Androidu / tablet) text přetekl do názvu zastávky. Šířka je nově v `em` (minimum, `nowrap`) a odsazení seznamu mezilehlých zastávek (`.lm`) také, takže mezera a zarovnání názvů zůstávají při každé velikosti písma. Nahlášeno uživatelem na tabletu (foto 2026-11-14).
- Kritéria:
  - [x] web (820 px): časy 49–50 px široké, mezera k názvu 12 px; při zvětšeném písmu (19 px) 63 px a mezera 12 px
  - [ ] tablet / telefon s velkým písmem (uživatel) · [ ] APK · [ ] tmavý režim
### BUG-005 Klepnutí kamkoli otevře obrazovku PRO
- Oblast: PRO, UI · ANDROID ONLY (`PRO_APP` je jen pod `window.APP_VERSION`) · P0 · REVIEW
- Popis: v buildu bez `PRO_ENFORCE` (veřejný AAB) a bez zakoupeného plánu je stav `open`, takže `proMark()` nastaví `<html data-pro="open">`. Globální posluchač `click` hledal `closest('[data-pro="open"]')`, ten našel samotné `<html>` a obrazovku PRO otevřel při každém klepnutí v aplikaci (včetně mapy). V buildech s `PRO_TEST` (stav `pro`) a v `free` se to neprojevilo, proto to testy zámků nezachytily. Posluchač nově hledá jen `button[data-pro="open"]` (tlačítko „Odemknout“ v zámku funkce).
- Kritéria:
  - [x] prohlížeč s `APP_VERSION` bez `PRO_ENFORCE`: klepnutí na zastávku na mapě už PRO neotevře (před opravou ano)
  - [ ] tlačítko „Odemknout“ u zamčené funkce stále otevře PRO (build s `PRO_ENFORCE=1`) · [ ] APK bez `PRO_ENFORCE` v emulátoru · [ ] telefon (uživatel)
### UX-027 Písmo Roboto
- Oblast: UI · SHARED · P3 · REVIEW
- Popis: výběr uživatele z 8 ukázek (Inter, Roboto, Noto Sans, Open Sans, Source Sans 3, IBM Plex Sans, Fira Sans, Ubuntu; všechna pokrývají latinku, cyrilici i řečtinu). `--ui` v `css/style.css` a `css/tickets.css` začíná `Roboto`, Google Fonts odkaz (`index.html`, `tickets.html`, `privacy.html`, `404.html`, `contact.html`, `tools/build-pages.js` pro statické stránky) načítá `Roboto:wght@400;500;700`. Řezy 600 a 800 používané v CSS se zobrazí jako 700. Na Androidu je Roboto systémové písmo (offline funguje bez stahování), na webu se stahuje z Google Fonts a bez něj padá na Segoe UI / systémové.
- Kritéria:
  - [x] web: `font-family` = Roboto, řezy načteny, výsledky spojení bez přetečení
  - [ ] APK / tablet / telefon · [ ] tmavý režim · [ ] albánština, řečtina, ruština (diakritika) · [ ] statické stránky linek (`build-pages.js`)
### UX-028 Poloha při startu vyplní „Odkud“
- Oblast: plánovač, mapa · ANDROID ONLY (poloha při startu `GEO` je jen v APK, navazuje na UX-023; zadání uživatele 2026-11-18) · P3 · REVIEW
- Popis: po úspěšném zjištění polohy v Tiraně (start aplikace i tlačítko polohy) se do pole „Odkud“ doplní „Moje poloha“ (text `geoBtn`) jako bod s GPS souřadnicemi (`autoFrom()` v `js/app.js`, `ptEnd('@gps', …)`, příznak `plan.auto`); plánovač k němu hledá zastávky pěšky stejně jako u „Odkud z mapy“. Klepnutí na zastávku na mapě (plánovač) pak vyplní „Kam“ (původní logika `pickStop`, „Moje poloha“ zůstává). Klepnutí jinam na mapu (`mapPick()`, jen v aplikaci) vyplní „Kam“ (resp. prázdné „Odkud“) bodem s názvem v tomto pořadí: zastávka do 22 px od prstu (tolerance pro malé tečky) → název z offline vektorové mapy pod prstem (`nameAt()`, `queryRenderedFeatures`, `name:latin`/`name`; na malém přiblížení dlaždice názvy nemají) → nejbližší místo nebo ulice z `data/poi.json` do 60 m (`Places.nearPlace`, funguje s každou podkladovou mapou) → „Bod na mapě“. Ručně zadané či zvolené „Odkud“ se nikdy nepřepíše; mimo Tiranu, při odmítnutém oprávnění a při nepřesné poloze se nic nevyplní. Po načtení jiného zdroje dat a po načtení pěší sítě se bod „Moje poloha“ znovu napočítá (pokud ještě nebylo hledáno).
- Kritéria:
  - [x] prohlížeč s mockem polohy (APP_VERSION): Tirana → „Moje poloha“; hledání Moje poloha → Yzberisht najde 4 spojení; klik na zastávku (i 10 px vedle) vyplní Kam a Moje poloha zůstane; klik u POI → název z `poi.json`, klik mimo → „Bod na mapě“; test `nearPlace` (53/53); Praha a odmítnutí → pole prázdné; `node --test` 52/52
  - [ ] APK v emulátoru (poloha v Tiraně) · [ ] telefon (uživatel) · [ ] tmavý režim

### BUG-006 Popisky bodů se po změně jazyka nepřekládají
- Oblast: plánovač · ANDROID ONLY (bod na mapě a poloha jen v APK, navazuje na UX-028; hlášení uživatele 2026-11-25) · P2 · REVIEW
- Příčina: text `preMapPt` / `geoBtn` se uložil přeložený v okamžiku výběru (pole Odkud/Kam, položky `k: 'map'` / `'gps'` v oblíbených místech a trasách v `localStorage`) a po přepnutí jazyka zůstal v původním jazyce. Klíče existují ve všech 16 jazycích.
- Řešení: `I18N.same(klíč, text)` pozná text v kterémkoli jazyce; `plbl()` ho při zobrazení oblíbených míst a tras přeloží do aktuálního jazyka, `relabel()` v `applyLang()` přepíše popisek v polích a plánu na místě. Uložená data se nemění. Pojmenovaná místa (název z mapy, `poi.json`, zastávka) se nepřekládají. Druhá příčina: po přepnutí jazyka `applyLang()` při přestavbě dat (`setFeed`) končilo bez obnovení otevřených karet (Oblíbené zastávky, trasy, místa, PRO, zpětná vazba), takže jejich nadpis i řádky zůstaly ve starém jazyce; teď se otevřené karty po přestavbě překreslí.
- Kritéria:
  - [x] testy 54/54 (nový: `same` pro všech 16 jazyků)
  - [x] prohlížeč: otevřená karta Oblíbené zastávky cs → en → sq, nadpis i „Bod na mapě“ se přeloží; pole „Moje poloha“ se přeloží · [ ] APK · [ ] telefon (uživatel)
### UX-029 Moje místa: zřetelná volba „Přidat místo“
- Oblast: karta Moje místa · ANDROID ONLY (karta je jen v APK / PRO; hlášení uživatele 2026-11-28) · P3 · REVIEW
- Popis: tlačítka „Moje aktuální poloha“ a „Vybrat na mapě“ pod seznamem nebyla nijak popsaná a při existujícím místě působila jako součást jeho řádku; tip o podržení prstu na mapě se ukazoval jen u prázdného seznamu. Nově nad tlačítky nadpis `poiAddHdr` („Přidat místo“) a pod nimi tip `poiTip` i při neprázdném seznamu (ne při plném limitu 100 a ne při výběru na mapě). Texty v 16 jazycích.
- Kritéria:
  - [x] testy · [x] prohlížeč, šířka telefonu: nadpis i tip se zobrazí, přeloží se
  - [ ] APK · [ ] telefon (uživatel)

### UX-030 Moje místa: přidání místa vyhledáním v POI
- Oblast: karta Moje místa · ANDROID ONLY (navazuje na UX-029; zadání uživatele 2026-11-28) · P3 · REVIEW
- Popis: pod nadpisem „Přidat místo“ je vyhledávací pole `poiFind`; výsledky z `data/poi.json` (`Places.search`, index se načte při prvním hledání). Klepnutí na výsledek uloží místo s názvem z POI (ořez 40 znaků), popisem = název kategorie a souřadnicemi středu (`Places.poiFromPlace`). Hlídá se oblast Tirany, limit 100 a duplicita (`Places.poiDup`: stejný název a do 30 m) s hláškou `poiDup`. Kategorie se neukládá jako text, ale jako klíč `c` (`Places.pois` ho ověřuje), popis `d` zůstává prázdný a kategorie se zobrazuje v aktuálním jazyce (`poiDesc`); místa uložená v testovacích buildech s textem v `d` je třeba smazat a přidat znovu. Uložené místo se dál chová jako ostatní (přejmenovat, přesunout, smazat, použít v Odkud/Kam). Texty ve 16 jazycích. Větev je nad UX-029.
- Kritéria:
  - [x] testy 54/54 (nový: `poiFromPlace`, `poiDup`) · [x] prohlížeč, šířka telefonu: hledání „yamato“, uložení, druhé uložení ukáže hlášku o duplicitě
  - [ ] APK · [ ] telefon (uživatel) · [ ] hledání v albánštině a angličtině, ulice

### WEB-012 Reklamní pruh Green Garden (silvestr 2027)
- Oblast: `js/banner.js`, `#adbar` v `index.html`, `app.js` (`adPlace`, `adRender`), `style.css`, `img/ads/`, `android/build.gradle`, `tests/banner.test.js` · WEB ONLY (APK reklamy řeší AdMob a Pro, D-039, MKT-001; pruh se v APK odstraní podle `window.APP_VERSION` a `img/ads/**` je vyloučeno z Gradle `include`) · P2 · REVIEW (zadání uživatele 2026-12-05; D-046)
- Popis: statický reklamní pruh pod aplikací pro klienta BesaWeb (restaurace Green Garden, silvestrovská oslava). Tři kreativy WebP v 2× (728 × 90, 468 × 60, 320 × 50) podle šířky pruhu, odkaz na `greengarden.al` s UTM (`rel="sponsored noopener"`, nová karta), popisek „Reklama“ v 16 jazycích (`adLabel`). Kampaň v `Banner.CAMPAIGNS` s oknem `from` / `to` (2026-12-05 až 2026-12-31 včetně), po skončení se pruh sám skryje. Bez ceny v kreativě. Bez skriptů třetích stran, takže bez souhlasu.
- Rozložení: řádek mřížky `.app.hasad` pod mapou a postranním panelem; na stolním prohlížeči nižším než 700 px (`max-height: 699px`) mimo mřížku, v toku stránky před patičkou; na telefonu pod panelem; při psaní do polí (`body.sgpad`) skrytý; chyba načtení obrázku pruh skryje.
- Kritéria:
  - [x] testy 61 (59 OK, 2 přeskočeno), z toho `banner.test.js` 6
  - [x] prohlížeč (Playwright): 1440 × 900 světlý/tmavý, 1366 × 650, 761 a 768, telefon 390 (světlý/tmavý), 320, 520; APK (`APP_VERSION`) bez pruhu; po 2027-01-01 a před 2026-12-05 skrytý; 404 obrázku skryje pruh; jazyk sq; bez chyb v konzoli, bez horizontálního přetečení, posun rozložení (CLS) bez rozdílu proti stavu bez pruhu
  - [ ] ověření na produkci po nasazení (uživatel) · [ ] APK po buildu: pruh se nezobrazuje · [ ] reálný telefon, tmavý režim
  - [ ] albánský text kreativ a odkaz na `greengarden.al` potvrdí klient · [ ] zmínit reklamu v `privacy.html` (odkaz s UTM, žádné sledování)
  - [ ] po 2027-01-01 kampaň a soubory `img/ads/gg-ny2027-*` odstranit
- Jazyk (D-047): kampaň má `langs: ['sq']`, pruh se ukáže jen při albánském rozhraní a po přepnutí jazyka se hned přepočítá; testy `banner.test.js` 8, Playwright: en → sq → en → sq (světlý/tmavý 390, 1280).
- Poznámky: na nízkých stolních oknech je pruh pod okrajem obrazovky (kompromis proti zmenšení mapy). Telefon užší než 320 px pruh neukáže.

### WEB-011 Výzva k testování na hlavní stránce
- Oblast: karta `.gplay` pod nápovědou v záložce Spojení (`showPlan` v `app.js`, `i18n.js`, `style.css`) · WEB (v APK se `.gplay` skrývá v `menu.css`; zadání uživatele 2026-12-04) · P3 · REVIEW
- Popis: text `gplaySoon` („brzy na Google Play“) nahrazen klíči `testCall` a `testBtn` (16 jazyků), tlačítko vede na `https://tiranabus.al/testers.html`, pod ním obrázek `img/tester.png` (362 × 153, 100 kB, ukázky obrazovek aplikace; video 3,4 MB se do kvóty FTP nevešlo). Odznak „DONATION FOR App Store“, promo a Ko-fi zůstávají. Překlady jsou strojové (I18N-002).
- Kritéria: [x] testy 55/55 · [x] prohlížeč (web, česky, desktop) · [ ] telefon, tmavý režim, další jazyky (el, de) · [ ] po dokončení testování výzvu odstranit
- Poznámky: obrázek má 100 kB (místo na FTP je těsné); klíč `gplaySoon` smazán ze všech jazyků.

### WEB-010 Stránka pro testery Androidu
- Oblast: `testers.html`, `js/testers.js`, `privacy.html` · WEB (jen FTP, stejně jako `contact.html`; zadání uživatele 2026-12-04) · P2 · REVIEW
- Popis: samostatná stránka (`noindex`, mimo menu) pro zájemce o uzavřený test aplikace v Google Play: jméno, příjmení, e-mail spojený s Google Play účtem, souhlas se zpracováním; odeslání přes `contact.php` (zpráva dorazí na tiranabus@besaweb.al, předmět „Android tester: <jméno>“). Pod formulářem postup testu (14 dní, neodinstalovat), co zkoušet a tlačítko „Napište nám“ na `contact.html` pro zpětnou vazbu. Jen angličtina a albánština (texty ve `js/testers.js`, ne v `i18n.js`; D-045), přepínač EN/SQ, výchozí podle jazyka prohlížeče. `privacy.html` doplněna o odstavec Android testers (en, cs). `deploy-ftp.sh` nahrává `testers.html`.
- Kritéria:
  - [x] testy · [ ] prohlížeč (světlý/tmavý, telefon) · [ ] odeslání ověřeno na produkčním hostingu po nasazení (příchod e-mailu s poli)
  - [ ] albánský text zkontroluje rodilý mluvčí (I18N-002)
  - [ ] doplnit dobu uchování údajů (teď „po skončení testování“) a odkaz pro připojení k testu se na stránku nedává, posílá se e-mailem
- Poznámky: `contact.php` zůstává beze změny (pole `name`, `email`, `subject`, `message`); limit 5 odeslání za hodinu z jedné IP. Lokálně není PHP, serverová část se ověří až po nasazení.

### WEB-008 Bez hlášky „Jízdní řády brzy skončí“
- Oblast: banner `#expiry`, `renderExpiry()` v `app.js` · SHARED (společný kód, mizí na webu i v APK; zadání uživatele 2026-12-01) · P3 · REVIEW
- Popis: banner o brzkém konci platnosti jízdních řádů (posledních 30 dní, `GTFS.validity` stav `soon`) se nezobrazuje. Klíče `expSoon` a `expSoon0` smazané ze 16 jazyků. Zůstávají hlášky „Platnost jízdních řádů skončila“ (`expExpired`) a „Jízdní řády platí až od“ (`expFuture`) a `GTFS.validity` (stav `soon` se dál počítá, jen se nezobrazuje). Změna nenahrazuje GTFS-001 (feed 2027 zůstává BLOCKED, současný končí 31. 12. 2026). Rozhodnutí D-044.
- Kritéria:
  - [x] testy 55/55 · [x] prohlížeč (web, `python -m http.server`) s posunutými hodinami: 2026-12-01 bez banneru (před změnou ukazoval „zbývá 30 dní“), 2027-01-10 „skončila“, 2025-12-01 „platí až od“, 2026-06-15 bez banneru
  - [ ] APK · [ ] telefon (uživatel)

## Známé chyby a omezení

- Statické stránky linek: první/poslední odjezd a interval z kalendáře podle dnů v týdnu (bez `calendar_dates` a rozsahu platnosti); u frekvenčních spojů poslední odjezd z `end_time`. Směry a názvy linek albánsky. `/{jazyk}` bez lomítka spoléhá na přesměrování serveru.
- Rozšířené vyhledávání: kvalita a překlady podle OSM (většinou albánský název), ulice bez čísel domů, velké areály mají bod uprostřed. `data/poi.json` obnovovat zhruba měsíčně.
- Stejnojmenné vzdálené zastávky bez popisu se číslují; prahová vzdálenost 300 m je odhad.
- Jen plánovaný jízdní řád, žádná zpoždění (realtime neexistuje).
- Linka RT: jízdní doba 30 min je odhad; trasy letištních linek z OSRM. Kalendář letištních linek natvrdo 2026–2027.
- Našeptávač na desktopu se ořízne spodním okrajem levého sloupce při velmi nízkém okně.
- Roboto z Google Fonts; offline (APK bez cache) systémové písmo.
- Z `file://` nefunguje OSM podklad; v náhledu artefaktu se podklad nemusí načíst.
- Ukázková síť se s letištním doplňkem neslučuje.
- APK: ověřeno na emulátoru API 36 a Samsung Galaxy S21 (7. 11. 2026, výsledek od uživatele bez podrobností o verzi Androidu); build na Linuxu hlídá `android.yml`.
- Překlady všech jazyků strojové, bez korektury (I18N-002). Kurzy měn pevné (ručně aktualizovat).
- Jízdné 40 lekë dodal uživatel bez zdroje – ověřit (tirana.al).

## Archiv (DONE)

| ID | Název | Dokončeno | Release |
|---|---|---|---|
| DOC-001 | Dokumentační struktura `docs/`, nový CLAUDE.md | 2026-11-07 | PR #3 |
| TEST-001 | Testy v Node + CI na Pull Requestech (CI zelené) | 2026-11-07 | PR #4 |
| TEST-002 | Kontrola úplnosti překladů (12 jazyků, i Android slovníky) | 2026-11-07 | PR #4 |
| AND-001 | Target API 36, edge-to-edge a Zpět v obálce, AAB (`bundletool validate` OK; emulátor API 36 a Samsung S21) | 2026-11-07 | PR #8 |
| AND-003 | Offline režim ověřen na reálném telefonu (Samsung Galaxy S21, APK 1.8-test, checklist `testing/README.md`) | 2026-11-07 | – |
| CORE-003 | Android jako Gradle projekt (AGP 9.0.0, wrapper, `apk`/`aab`, bez `build.sh`; assets a certifikát shodné s dřívějším APK, telefon Samsung S21) | 2026-11-07 | PR #7 |
| CORE-006 | Android Gradle build v CI na Linuxu (`android.yml`: debug APK + AAB, kontrola obsahu APK, release bez hesla selže; běh na PR 68 s, na `main` s cache 52 s, Gradle krok 32 s, cache 322 MB) | 2026-11-07 | PR #11 |
| AND-002 | Heslo keystore mimo skript (`keystore.properties` / `TB_KS_PASS`), záloha keystore mimo počítač (uživatel, 2026-11-07), rozhodnutí o Play App Signing (D-022); heslo keystore změněno 2026-11-07 přes `keytool -storepasswd` (klíč i certifikát SHA-256 `0354…0d92` beze změny, ověřeno podpisem APK), staré heslo z historie gitu je tím k ničemu | 2026-11-07 | PR #6 |
| AND-004 | `DiskCache` (limit 100 MB, platnost 30 dní, SHA-256) a robustní kopie mbtiles | 2026-11-07 | PR #9 |
| – | Práce do 6. 11. 2026 | – | viz `releases/history-2026-11.md` |
| DATA-001 | Ověřit běh `gtfs-watch` a `pages.yml` | 2026-11-09 | – |
| MAP-001 | Moje poloha a nejbližší zastávky (Pro později) | 2026-11-09 | – |
| POI-001 | Vlastní místa na mapě, použitelná v Odkud a Kam (Pro později) | 2026-11-09 | – |
| UX-001 | Předvolby Domů / Práce / Škola pro Odkud a Kam (Pro později) | 2026-11-09 | – |
| UX-002 | Našeptávač u pole Kam je na telefonu schovaný pod klávesnicí | 2026-11-09 | – |
| UX-003 | Ikony předvoleb (20 ikon Lucide, výběr, zobrazení na mapě) | 2026-11-09 | – |
| UX-004 | Ikony předvoleb přímo v polích Odkud / Kam | 2026-11-09 | – |
| UX-005 | Tlačítko X pro vymazání polí Odkud / Kam | 2026-11-09 | – |
| UX-006 | Redesign karet Moje předvolby a Moje místa | 2026-11-09 | – |
| UX-007 | Ikony v hlavním menu aplikace | 2026-11-09 | – |
| UX-008 | Přepínač světlého / tmavého režimu a pořadí položek v menu aplikace | 2026-11-09 | – |
| UX-009 | Rozbalovací nápověda u Rozšířeného vyhledávání | 2026-11-09 | – |
| UX-010 | Zkrácená atribuce pod mapou (jedna řádka) | 2026-11-09 | PR #18 |
| UX-011 | Nabídka po podržení prstu na mapě jako menu s ikonami | 2026-11-09 | PR #18 |
| UX-012 | Ikona upozornění u hlášky „Lokalizace je dostupná pouze v oblasti Tirany“ | 2026-11-09 | PR #18 |
| UX-013 | Poloha uživatele na mapě jako malý smajlík | 2026-11-09 | PR #18 |
| UX-014 | Tlačítka v úpravě oblíbené zastávky | 2026-11-09 | PR #19 |
| UX-015 | Oblíbené trasy (menu ☰, hvězdička u výsledku) | 2026-11-09 | PR #19 |
| UX-016 | Přidání místa: Moje aktuální poloha / Vybrat na mapě | 2026-11-09 | PR #19 |
| UX-017 | Tlačítko Zpět v kartách a skrytí plánovače | 2026-11-09 | PR #19 |
| UX-018 | Úvodní pohled mapy: střed Tirany, přiblížení 13 | 2026-11-09 | PR #19 |
| BUG-001 | Cena RT na palubě sjednocena na 300 L / 3,50 € (data z luna.al, ověřeno 29. 10. 2026; `tkPriceB` ve 12 jazycích a `tickets.html`) | 2026-11-09 | – |
| BUG-002 | Plánovač vracel spojení s chůzí začínající před zadaným časem (příčina: `tidy` nehlídal čas začátku první chůze; oprava parametrem `tOrg`; test bez `todo`, snapshot přegenerován, nejlepší příjezd ve 160 dotazech nikdy horší) | 2026-11-09 | – |
| WEB-001 | `deploy-ftp.sh` odmítne běh mimo `main`, s necommitovanými změnami sledovaných souborů a při rozdílu proti `origin/main` (guardy ověřeny odděleně, skript samotný se nespouštěl) | 2026-11-09 | – |
| WEB-003 | Kontaktní formulář `contact.html` + `contact.php` (12 jazyků, až 3 přílohy), odkaz „Kontakt“ v menu, v hlavičce a v patičce, karta BesaWeb; odeslání ověřeno na tiranabus.al (jen web, v APK není, D-037) | 2026-11-16 | tiranabus.al 86ed03f |
