# MHD Tirana

Prototyp mapy městské dopravy v Tiraně nad GTFS feedem: linky, zastávky, odjezdy a vyhledání spojení.

Vývojová dokumentace (architektura, úkoly, rozhodnutí, testování) je ve složce [`docs/`](docs/), pravidla pro Claude Code v `CLAUDE.md`.

## Spuštění

Otevři `index.html` v prohlížeči. Podklad OpenStreetMap funguje jen přes web server:

```
python -m http.server 8000
```

a pak http://localhost:8000/

## Data

- GTFS Tirany: https://pt.tirana.al/gtfs/gtfs.zip (CC BY-SA 4.0, Bashkia e Tiranës)
- Nahraj ho tlačítkem **Nahrát GTFS** nebo přetažením na mapu. Bez něj běží smyšlená ukázková síť.

## Soubory

| Soubor | Obsah |
|---|---|
| `index.html` | stránka a knihovny z CDN (Leaflet 1.9.4, JSZip 3.10.1, PapaParse 5.4.1) |
| `css/style.css` | vzhled, světlý a tmavý režim |
| `js/gtfs-core.js` | načtení GTFS, kalendář, odjezdy, plánovač spojení (Connection Scan, Pareto čas × přestupy) |
| `js/demo.js` | ukázková síť |
| `js/extra-airport.js` | doplňková linka na letiště, přidá se k nahranému feedu |
| `data/gtfs-extra.zip` | stejná linka jako samostatný GTFS (pro jiné nástroje nebo import do DB) |
| `js/app.js` | mapa a ovládání |
| `js/places.js`, `data/poi.json` | volitelné rozšířené vyhledávání míst a ulic (data © OpenStreetMap contributors, ODbL; přegenerovat `node tools/poi-build.js`) |
| `data/walk.json` | pěší síť ulic pro docházku k místům (© OpenStreetMap contributors, ODbL; přegenerovat `node tools/walk-build.js`) |
| `robots.txt`, `sitemap.xml`, `favicon.ico`, `img/og.jpg` | pro vyhledávače (hlavní doména tiranabus.al) |
| `contact.html`, `contact.php`, `js/contact.js` | kontaktní formulář (jméno, e-mail, předmět, zpráva, až 3 fotky); `contact.php` odešle zprávu na tiranabus@besaweb.al přes `mail()`; jen web na FTP hostingu, zatím bez odkazu v menu |
| `testers.html`, `js/testers.js` | přihláška testerů Androidu (jméno, příjmení, e-mail Google Play účtu, souhlas); en + sq, odesílá přes `contact.php`; jen web na FTP hostingu, mimo menu |
| `tools/build-pages.js` | generátor statických stránek linek, letiště a přehledů ve 12 jazycích (`/{jazyk}/line/{linka}/`) a `sitemap.xml` s hreflang; spouští se při nasazení: `node tools/build-pages.js site` |
| `.htaccess`, `404.html` | přesměrování www a chybová stránka, jen na FTP |

## Doplňkové linky na letiště (LU-NA)

Městský feed letiště neobsahuje, protože Rinas leží mimo území Tirany a linky provozuje soukromý dopravce LU-NA (Luna Travel). Aplikace proto ke každému nahranému feedu přidá dvě linky z `js/extra-airport.js`:

| Linka | Trasa | Odjezdy | Jízdné | Jízdní doba v datech |
|---|---|---|---|---|
| **RX** Rinas Express | Opera (Pallati i Kulturës) ⇄ letiště TIA | každou celou hodinu, 24/7, oba směry | 400 ALL | 45 min (údaj Luna) |
| **RT** | Terminál Jug–Sever ⇄ letiště TIA | z terminálu 7:00–18:00, z letiště 8:00–18:00 | 300 ALL | 30 min (odhad, Luna neuvádí) |

- Zdroj jízdního řádu a zastávek: https://luna.al/en/airport/timetable a https://luna.al/en/airport#stacionet (stav 29. 10. 2026).
- Polohy zastávek pocházejí z odkazů Luna na Google Maps.
- Trasy (`shapes`) jsou silniční trasy z OSRM nad OpenStreetMap, zjednodušené s odchylkou do 6 m. Skutečná trasa autobusu se může lišit.
- Jízdenka platí celý den do 23:59. Autobus může na požádání zastavit i po cestě.
- ID z doplňku dostávají prefix `rx:`, aby nekolidovala s městským feedem. Po úpravě `js/extra-airport.js` je potřeba znovu vygenerovat `data/gtfs-extra.zip`.

## Android aplikace (APK)

Web běží na https://tiranabus.al (nahrává se po merge do `main` přes `deploy-web.yml`, ručně `bash deploy-ftp.sh`, údaje v `.ftp.env` mimo git) a na GitHub Pages.

Ve složce `android/` je WebView obálka. `./gradlew apk` ve složce `android/` (potřebuje JDK 17+, např. JBR z Android Studia v `JAVA_HOME`, a Android SDK v `ANDROID_HOME`) vytvoří `android/out/TiranaBus.apk`, `./gradlew aab` pak `TiranaBus.aab`. APK obsahuje web, knihovny a lokální `gtfs.zip`, při startu zkusí stáhnout čerstvý feed z GitHub Pages. Obsahuje offline vektorovou mapu Tirany (`android/map/tirana.mbtiles`); ostatní podklady se při prohlížení ukládají do mezipaměti. Instalace: nahrát APK do telefonu a povolit instalaci z neznámých zdrojů. Klíč `android/tirana-bus.keystore` je mimo git, bez něj nejde aplikaci aktualizovat. Heslo se bere z `android/keystore.properties` (vzor `keystore.properties.example`) nebo z proměnné `TB_KS_PASS`.

## Parametry plánovače (`js/gtfs-core.js`)

- `WALK_R = 400` – max. chůze mezi zastávkami (m vzdušnou čarou; s načtenou sítí ulic `data/walk.json` max. 520 m po ulicích)
- `WALK_V = 1.25`, `DETOUR = 1.3` – rychlost chůze (m/s) a koeficient zajížďky
- `CHANGE = 60` – min. čas na přestup (s)
- `HORIZON = 6 * 3600` – jak daleko dopředu se hledá (s)
- `MAXR = 5` – max. počet jízd v jednom spojení

## Omezení

Jen plánovaný jízdní řád (bez zpoždění), linky zadané intervalem mají orientační časy, chůze se počítá vzdušnou čarou × 1,3.

## eTransport – meziměstské linky (jen interní analýza)

Ve složce `tools/etransport/` je skript pro denní stažení registru meziměstských linek z webu eTransport (DPSHTRR) do `data/etransport/`: surové snapshoty, CSV pro databázi, GTFS a přehled změn. Data jsou bez licence, proto jen pro neveřejnou analýzu. Návod je v `tools/etransport/README.md`.
