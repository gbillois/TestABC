# Panda Fighter : le Dojo

Un dojo d'entraînement pour le panda samouraï du propriétaire (modèles Meshy, squelette Mixamo, vingt mouvements),
écrit de zéro pour obtenir les plus beaux mouvements possibles. Le jeu compilé est dans `panda-dojo/` à la racine du dépôt.

## Fabriquer

```bash
bash outils/panda-dojo/fabriquer.sh
```

Écrit `panda-dojo/index.html`, `jeu.js` et `jeu.css`. Pour travailler : `npm ci` puis `npm run dev` (http://localhost:5183/),
les modèles sont lus dans `panda-dojo/models/`.

Refaire les modèles à partir des fichiers bruts de Meshy (hors dépôt) : `node tools/optimize-models.mjs <dossier>`.

## Le code

- `src/anim/` — le lecteur de mouvements : `ClipBank.js` (clips cuits à 60 images par seconde, déplacement de la racine extrait,
  appuis des pieds mesurés), `Inertializer.js` (transitions par inertie), `ik.js` (IK à deux os), `springs.js`.
- `src/game/` — `Character.js` (états, marche et course mêlées, attaques à fenêtres, couches par le calcul : inclinaison, regard,
  pieds verrouillés, armes hors du corps, tête rigide), `moves.js` (les réglages de chaque coup), `Input.js` (clavier, souris, manette),
  `CameraRig.js`, `World.js` (le dojo, les mannequins).
- `src/game/Terrain.js` — **la vallée autour du dojo** (26 novembre 2026, idées reprises de « Ultra-Realistic Blockworld » / ASHLAR) :
  une seule fonction de hauteur (`height`) lue par tout : plateau du dojo, sentier dallé qui descend du torii (`PATH`), étang (`POND`, `WATER_Y`),
  collines, montagnes, sommets lointains. Cartes cuites au chargement (hauteurs 1 m, `splat` : sentier, herbe, berge, forêt), disque détaillé
  de 190 m puis anneaux jusqu'à 2,6 km avec la même matière. Matière du sol : 5 couches peintes dans des **workers** (`TexGen.js`) en un seul
  **tableau de textures**, posées en **pavage hexagonal** (aucune répétition visible), relief par dérivées.
- `src/game/Grass.js` — l'herbe : une seule instance qui suit le panda (chaque brin garde sa place), rafales partagées, se couche sous ses pas.
- `src/game/Water.js` (l'étang : profondeur, ciel, reflet du soleil, rides), `src/game/Scatter.js` (pins, rochers, lanternes de pierre, pavillon et ponton ; un obstacle par objet).
- `src/fx/` — traînée de lame, particules, image (bloom, étalonnage), sons synthétisés.
- `src/ui/` — l'aide à l'écran (clavier selon la disposition, ou manette) et le style.
- `src/main.js` — l'assemblage, les étuis des armes, les touches, le panneau de réglages.

## Manette (disposition standard)

| Bouton | Action |
| --- | --- |
| Stick gauche | Se déplacer (analogique) ; clic : courir |
| Stick droit | Caméra ; clic : recentrer |
| A / X / Y / B | Sauter / combo léger / frappe lourde / attaque tournoyante |
| RB / LB | Saut vrillé / rengainer, dégainer |
| RT / LT | Courir / marcher |
| Croix | Haut, droite, bas : gestes ; gauche : changer d'arme |
| Start / Select | Pause / ralenti |

## Style manga (`?style=manga`, touche Y, case « Style manga » du panneau)

`src/fx/Manga.js` : une passe qui encre l'image en direct, d'après les **règles d'encreur** du mode manga d'aibrush
(github.com/mikemil828/aibrushmanga, AGPL-3.0 : aucun code repris, seulement ses principes, réécrits en shader) et son exemple
de la rizière : papier chaud et encre noire ; contours tirés de la profondeur (silhouettes, plus épaisses) et des normales
(plis intérieurs, en blanc sur les noirs) ; trame de points à 45° calée sur les pixels (sinon moiré) en quatre aplats nets ;
noir réservé aux silhouettes sombres proches ; brume qui éclaircit les lointains ; ciel en dégradé de points qui s'ouvre en
papier autour du soleil ; l'étang en trame de lignes horizontales (trouvé en lançant le rayon du pixel sur le plan de l'eau) ;
lignes de vitesse vers le panda quand il court ou frappe, éclair blanc à l'impact, onomatopées (police Dela Gothic One,
Google Fonts), case encadrée. Une passe de normales et de profondeur en plus (213 appels de dessin au lieu de 144).

## Réglages et film

- `?preset=low|medium|high` (tactile : `medium` par défaut ; sinon `high`) : pas du terrain, nombre de brins et de pins, ombres, netteté, brume (`PRESETS` de `main.js`).
- `?demo=1` : un vol fixe au-dessus de la vallée (30 s, en boucle) ; `window.renderAt(t)` dessine exactement l'instant `t`, pour une capture image par image.

## Essais

`?test` : la boucle ne tourne pas ; `window.lab.step(n, dt)` avance le jeu, `lab.input.virtual = { x, y, sprint, walk, jump }` remplace le clavier.
