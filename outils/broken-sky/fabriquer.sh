#!/usr/bin/env bash
# Reconstruit le jeu compilé ../../broken-sky (index.html + assets/) à partir des sources.
# Les données (../../broken-sky/data) viennent de tools/prepare-data.mjs et ne sont pas touchées ici.
set -euo pipefail
cd "$(dirname "$0")"
[ -d node_modules ] || npm ci
rm -rf ../../broken-sky/assets ../../broken-sky/index.html
npx vite build
