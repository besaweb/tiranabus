#!/usr/bin/env bash
# FTP server neposílá mezilehlé certifikáty (curl na Linuxu pak spojení odmítne). Stáhne je podle AIA, ověří proti
# systémovým kořenům a zapíše systémové CA + mezilehlé do jednoho souboru pro CURL_CA_BUNDLE.
# Použití: FTP_HOST= bash tools/ftp-ca.sh <výstup.pem>; SYS_CA= jiný soubor se systémovými CA.
set -euo pipefail
: "${FTP_HOST:?}"
OUT=$1
SYS=${SYS_CA:-/etc/ssl/certs/ca-certificates.crt}
T=$(mktemp -d)
trap 'rm -rf "$T"' EXIT

for try in 1 2 3 4; do
  if echo | timeout 30 openssl s_client -starttls ftp -connect "$FTP_HOST:21" -servername "$FTP_HOST" 2>"$T/err" | openssl x509 -out "$T/0.pem" 2>/dev/null; then break; fi
  [ $try -lt 4 ] || { tail -3 "$T/err" >&2; echo "::error::Certifikát FTP serveru se nepodařilo načíst ani na 4. pokus"; exit 1; }
  echo "Certifikát FTP serveru se nenačetl (pokus $try), zkouším znovu"
  sleep $((try * ${RETRY_WAIT:-10}))
done

: > "$T/chain.pem"
n=0
while [ $n -lt 4 ]; do
  url=$(openssl x509 -in "$T/$n.pem" -noout -ext authorityInfoAccess 2>/dev/null | sed -n 's/.*CA Issuers - URI://p' | head -1)
  [ -n "$url" ] || break
  # kořen už v systému je, jeho stažení smí selhat; úplnost řetězce hlídá verify níže
  curl -fsS --retry 3 --retry-all-errors --max-time 30 -o "$T/next.der" "$url" || break
  n=$((n + 1))
  openssl x509 -inform der -in "$T/next.der" -out "$T/$n.pem"
  cat "$T/$n.pem" >> "$T/chain.pem"
done

openssl verify -CAfile "$SYS" -untrusted "$T/chain.pem" "$T/0.pem" >/dev/null || { echo "::error::Certifikát FTP serveru nejde ověřit"; exit 1; }

# AIA jde přes HTTP, proto se přidá jen to, co samo vede ke kořeni ze systému
cp "$SYS" "$OUT"
for i in $(seq 1 $n); do
  if openssl verify -CAfile "$SYS" -untrusted "$T/chain.pem" "$T/$i.pem" >/dev/null 2>&1; then cat "$T/$i.pem" >> "$OUT"; fi
done
echo "Mezilehlé certifikáty doplněny ($n)"
