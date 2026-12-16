#!/usr/bin/env bash
# Reconstruit le jeu compilé ../../lac-de-mon-pere (index.html + assets/) à partir des sources.
# Les données IGN (lac-de-mon-pere/data) viennent de tools/bake.py et ne sont pas touchées ici.
set -euo pipefail
cd "$(dirname "$0")"
[ -d node_modules ] || npm ci
rm -rf ../../lac-de-mon-pere/assets ../../lac-de-mon-pere/index.html
npx vite build
