#!/usr/bin/env bash
# Copies every piece of artwork the site still pulls from Squarespace into public/img/art/,
# as <name>.webp, the name the site looks for first. Skips pieces already copied in.
# Run on your own computer (needs curl and python3), then set localArt: true in public/js/config.js.
set -euo pipefail
cd "$(dirname "$0")/.."
BASE='https://images.squarespace-cdn.com/content/v1/616f2871c498bc464cb4170d/'
mkdir -p public/img/art
grep -rhoE '[0-9a-zA-Z-]{20,}/[^"? ]+\.(png|PNG|jpe?g|JPE?G|webp)' public/data public/index.html public/*/index.html | sort -u | while read -r path; do
  name=$(python3 -c 'import sys,re,urllib.parse;b=urllib.parse.unquote(sys.argv[1].split("/")[-1].replace("+"," "));b=re.sub(r"\.[A-Za-z0-9]+$","",b).lower();print(re.sub(r"[^a-z0-9]+","-",b).strip("-"))' "$path")
  [ -f "public/img/art/$name.webp" ] && continue
  echo "Getting $name"
  curl -fsSL -H 'Accept: image/webp' "${BASE}${path}?format=1500w" -o "public/img/art/$name.webp" || echo "  failed: $path"
done
echo "Done. Check the site, then set localArt: true in public/js/config.js"
