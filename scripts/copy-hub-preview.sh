#!/usr/bin/env bash
# Copies the arcade hub into public/hub/ so the mockup's Arcade page works before the
# real hub exists. Run it after changing anything in arcade-hub/public/.
# Once the hub is live at its own address, delete public/hub/ and this script.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf public/hub
cp -R arcade-hub/public public/hub
rm -f public/hub/_headers
echo "Copied arcade-hub/public to public/hub"
