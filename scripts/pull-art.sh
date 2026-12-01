#!/usr/bin/env bash
# Copies every piece of artwork the site uses off Squarespace's image host into public/img/art/.
# Run on your own computer (needs curl and python3), then set localArt: true in public/js/config.js.
set -euo pipefail
cd "$(dirname "$0")/.."
BASE='https://images.squarespace-cdn.com/content/v1/616f2871c498bc464cb4170d/'
mkdir -p public/img/art
grep -rhoE '[0-9a-zA-Z-]{20,}/[^"? ]+\.(png|PNG|jpe?g|JPE?G|webp)' public/data public/*.html public/*/index.html | sort -u | while read -r path; do
  name=$(python3 -c 'import sys,urllib.parse;print(urllib.parse.unquote(sys.argv[1].split("/")[-1]).replace("+","-"))' "$path")
  [ -f "public/img/art/$name" ] && continue
  echo "Getting $name"
  curl -fsSL "${BASE}${path}?format=1500w" -o "public/img/art/$name" || echo "  failed: $path"
done
echo "Done. Now set localArt: true in public/js/config.js"
