#!/usr/bin/env bash
# Nahraje na FTP nový gtfs.zip a SEO stránky, jen když se liší. Volá .github/workflows/deploy-feed.yml.
# Použití: FTP_HOST= FTP_USER= FTP_PASS= FTP_DIR= bash tools/deploy-feed.sh <gtfs.zip>
set -euo pipefail
: "${FTP_HOST:?}" "${FTP_USER:?}" "${FTP_PASS:?}" "${FTP_DIR:?}"
NEW=$(realpath "$1")
cd "$(dirname "$0")/.."
T=$(mktemp -d)
trap 'rm -rf "$T"' EXIT
BASE="ftp://$FTP_HOST${FTP_DIR%/}"
STATE=.seo-feed.sha256

ftp() { curl -sS --ftp-ssl-control --connect-timeout 30 --retry 2 -u "$FTP_USER:$FTP_PASS" "$@"; }
get() { ftp -o "$2" "$BASE/$1"; }
same() { rm -f "$T/chk"; get gtfs.zip "$T/chk" && cmp -s "$1" "$T/chk"; }

get index.html "$T/live.html" || { echo "::error::FTP není dostupné nebo chybí index.html"; exit 1; }
V=$(grep -oE '\?v=[0-9a-f]{8}' "$T/live.html" | head -1 | cut -c4- || true)

rc=0; get gtfs.zip "$T/old.zip" || rc=$?
[ $rc -eq 0 ] || [ $rc -eq 78 ] || { echo "::error::gtfs.zip z FTP nejde přečíst (curl $rc)"; exit 1; }

if [ $rc -eq 0 ] && cmp -s "$NEW" "$T/old.zip"; then
  echo "gtfs.zip je aktuální"
else
  if ftp -T "$NEW" -Q '-RNFR gtfs.zip.new' -Q '-RNTO gtfs.zip' "$BASE/gtfs.zip.new" && same "$NEW"; then
    echo "gtfs.zip nahrán"
  else
    echo "Nahrání přes dočasný soubor nevyšlo (kvóta?), zkouším přímý přepis"
    ftp -Q "*DELE ${FTP_DIR%/}/gtfs.zip.new" -l "$BASE/" >/dev/null || true
    if ftp -T "$NEW" "$BASE/gtfs.zip" && same "$NEW"; then
      echo "gtfs.zip nahrán přímým přepisem"
    else
      if [ $rc -eq 0 ]; then
        ftp -T "$T/old.zip" "$BASE/gtfs.zip" || true
        same "$T/old.zip" && echo "Původní gtfs.zip obnoven" || echo "::error::Původní gtfs.zip se nepodařilo obnovit, web je bez jízdních řádů"
      fi
      echo "::error::Nový gtfs.zip ($(stat -c %s "$NEW") B) se na FTP nevešel nebo ho server odmítl"
      exit 1
    fi
  fi
fi

if [ -z "$V" ] || ! git diff --quiet "$V" HEAD -- index.html js css 2>/dev/null; then
  echo "::warning::Na tiranabus.al běží jiný kód (${V:-?}) než v main, SEO stránky přeskočeny. Obnoví je deploy-ftp.sh."
  exit 0
fi

S="$T/site"
mkdir "$S"
cp -r index.html js css "$S/"
cp "$NEW" "$S/gtfs.zip"
V=$V node tools/build-pages.js "$S"
sed -i -E "s#((src|href)=\"(css|js)/[^\"?]+\.(js|css))\"#\1?v=$V\"#g" "$S"/??/index.html
cd "$S"
H=$(find ?? -type f | LC_ALL=C sort | xargs -d '\n' sha256sum | sha256sum | cut -d' ' -f1)
if [ "$(get "$STATE" - 2>/dev/null || true)" = "$H" ]; then echo "SEO stránky jsou aktuální"; exit 0; fi

n=0
while IFS= read -r f; do printf 'upload-file = "%s"\nurl = "%s/%s"\n' "$f" "$BASE" "$f"; n=$((n + 1)); done < <(find ?? sitemap.xml -type f | LC_ALL=C sort) > "$T/files"
ftp --fail-early --ftp-create-dirs -K "$T/files" || { echo "::error::Nahrání SEO stránek selhalo"; exit 1; }
printf %s "$H" | ftp -T - "$BASE/$STATE"
echo "SEO stránky nahrány ($n souborů)"
