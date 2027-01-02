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

for i in 1 2 3; do
  rc=0
  echo | timeout 20 openssl s_client -starttls ftp -connect "$FTP_HOST:21" -servername "$FTP_HOST" >"$T/s.txt" 2>"$T/err.txt" || rc=$?
  if openssl x509 -in "$T/s.txt" -out "$T/0.pem" 2>/dev/null; then break; fi
  [ $rc -ne 124 ] || echo "vypršel limit 20 s" >> "$T/err.txt"
  echo "FTP server neposlal certifikát (pokus $i/3, kód $rc): $(grep -v '^Connecting to' "$T/err.txt" | tail -3 | tr '\n' ' ')" >&2
  [ $i -lt 3 ] || { echo "::error::K FTP serveru se nejde připojit"; exit 1; }
  sleep 10
done

: > "$T/chain.pem"
n=0
while [ $n -lt 4 ]; do
  url=$(openssl x509 -in "$T/$n.pem" -noout -ext authorityInfoAccess 2>/dev/null | sed -n 's/.*CA Issuers - URI://p' | head -1)
  [ -n "$url" ] || break
  # kořen už v systému je, jeho stažení smí selhat; úplnost řetězce hlídá verify níže
  curl -fsS --retry 3 --max-time 30 -o "$T/next.der" "$url" || break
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
