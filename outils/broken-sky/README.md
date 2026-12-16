# The Broken Sky : Dawnglade — sources

Adaptation solo en three.js du chapitre 1 (le village de Dawnglade, 10 quêtes, niveaux 1 à 4) de
« World of Oldcraft: The Broken Sky » de Stefan Vaskevich (https://github.com/witnesstodark/broken-sky, commit `6d76844b`).
Le multijoueur est remplacé par les « aventuriers simulés » du jeu d'origine. Audit : `../../broken-sky/AUDIT.md`.

- `bash fabriquer.sh` : réécrit le jeu compilé `../../broken-sky/` (index.html + assets/).
- `node tools/prepare-data.mjs [repo]` : recopie leurs données dans `../../broken-sky/data/` et cuit le relief provisoire
  (~2 min ; `--sans-relief` pour ne recopier que les données). Repo par défaut : `~/Downloads/BrokenSky/src`.
- `npx vite --port 5191` puis `node tools/shot.mjs` : essai automatique (héros, première quête, combat), captures dans `/tmp/bs-shots`.

## Ce qui vient d'où

| Partie | Origine |
| --- | --- |
| Quêtes, PNJ, lieux, classes, compétences, créatures, aventuriers, répliques | leurs JSON, lus tels quels (`src/game/`) |
| Relief | provisoire, calculé depuis leur `zone_plan.json` ; à remplacer par le vrai relief exporté d'Unreal |
| Ciel, nuages, météo, heure, forêt | notre code du Panda Dojo (`src/env/`, copie ; `Forest.js` accepte un centre) |
| Personnages, bêtes, maisons | provisoires, faits en code (`src/game/body.js`, `src/world/village.js`) |
| Écrans de chargement, polices | les leurs (CC BY 4.0, OFL) |

## Commandes du jeu

ZQSD/WASD et flèches, souris pour regarder, 1-4 compétences, Tab cibler, F parler/agir, M monture, L quêtes, B sac, C héros, H aide.
Tactile : pouce gauche pour marcher, pouce droit pour regarder, toucher pour cibler ou parler. `?q=low` pour les petites machines,
`?heure=8&meteo=pluie` pour l'heure et la météo du départ. La partie est gardée dans le navigateur.
