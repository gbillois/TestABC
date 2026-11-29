#!/usr/bin/env bash
# Fabrique « Panda Fighter : le Dojo » (dossier panda-dojo/ du dépôt) avec Vite.
#   bash outils/panda-dojo/fabriquer.sh
# Écrit panda-dojo/index.html, jeu.js et jeu.css ; les modèles (panda-dojo/models/) ne sont pas touchés.
# Il faut Node.js 20.19+ et le registre npm (three, vite).
set -euo pipefail
cd "$(dirname "$0")"
[ -d node_modules ] || npm ci --no-audit --no-fund
node node_modules/vite/bin/vite.js build
