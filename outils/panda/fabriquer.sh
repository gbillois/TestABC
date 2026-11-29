#!/usr/bin/env bash
# Fabrique « Panda Fighter » (jeux/panda-fighter.html de TestABC) avec le moteur du film « Crimson Loong » (comme le Château des Érables).
#
#   bash outils/panda/fabriquer.sh [dossier-de-travail]
#
# outils/panda/ est un NIVEAU du moteur du château. Ce moteur est partagé avec Le Trône du Dragon et reste dans le dépôt ABCDEMO
# (outils/chateau/, outils/humain/) : il faut une copie d'ABCDEMO à côté de TestABC (../ABCDEMO ou ../abcdemo), ou ABCDEMO=<chemin>.
# monde.js, terrain.js, chateau.js, decor.js, perso.js et coquille.html remplacent ceux du château. jeu.js est celui du château, auquel
# jeu-retouches.py ajoute quelques appels au panda (dans une copie : le moteur n'est jamais modifié). PANDA_CONTROLE=1 lance le contrôle
# par le calcul du château (voir README.md : il signale des défauts des temples du film).
# Les modèles du panda, du sabre et de l'éventail (jeux/panda-fighter/*.glb) sont faits par preparer.mjs (voir son en-tête).
set -euo pipefail
COMMIT=264b9d1c63f298a206f53d18ddc1e49d0b10c334
DEPOT="$(cd "$(dirname "$0")/../.." && pwd)"
if [ -z "${ABCDEMO:-}" ]; then
  for d in "$DEPOT/../ABCDEMO" "$DEPOT/../abcdemo"; do [ -d "$d/outils/chateau" ] && ABCDEMO="$d" && break; done
fi
[ -n "${ABCDEMO:-}" ] && [ -d "$ABCDEMO/outils/chateau" ] || { echo "Moteur introuvable : clonez ABCDEMO à côté de TestABC ou donnez ABCDEMO=<chemin>" >&2; exit 1; }
TRAVAIL="${1:-${TMPDIR:-/tmp}/crimson-loong}"
if [ ! -d "$TRAVAIL/.git" ]; then git clone https://github.com/ChetasLua/crimson-loong.git "$TRAVAIL"; fi
git -C "$TRAVAIL" fetch --quiet origin || true
git -C "$TRAVAIL" checkout --quiet --force "$COMMIT"
[ -d "$TRAVAIL/node_modules/three" ] || npm install --prefix "$TRAVAIL" --no-save --silent three@0.180.0
NIV="$(mktemp -d)"; trap 'rm -rf "$NIV"' EXIT
cp "$DEPOT"/outils/panda/*.js "$DEPOT"/outils/panda/*.html "$NIV"/
for f in "$DEPOT"/outils/panda/*.py "$DEPOT"/outils/panda/*.glsl; do [ -e "$f" ] && cp "$f" "$NIV"/; done
rm -f "$NIV/jeu-retouches.py" "$NIV/visionneuse.html"
python3 "$DEPOT/outils/panda/jeu-retouches.py" "$ABCDEMO/outils/chateau/jeu.js" "$NIV/jeu.js"
NIVEAU="$NIV" CHATEAU_SANS_CONTROLE="$([ "${PANDA_CONTROLE:-0}" = 1 ] && echo 0 || echo 1)" python3 "$ABCDEMO/outils/chateau/fabriquer.py" "$TRAVAIL" "$DEPOT/jeux/panda-fighter.html"
