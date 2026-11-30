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

## La Forêt (`?decor=foret`, 29 novembre 2026)

Le même dojo au fond d'une forêt de montagne japonaise, avec un vrai ciel et une météo au choix. Demande du propriétaire :
le niveau de rendu de **Horizon Drive** (vuyp/horizon-drive). Ce jeu n'a **pas de licence** : aucune ligne n'est reprise,
seulement des techniques publiées (analyse : `docs/HORIZON_DRIVE_ANALYSIS.md` de GameStudioMaker). Tout est dans `src/env/` :

- `Atmosphere.js` — ciel physique (méthode de Hillaire 2020) : tables de transmittance (256×64), de diffusion multiple (32×32)
  et de vue du ciel (256×128, refaite quand le soleil, la lune ou la brume bougent) ; brouillard en hauteur éclairé par ce ciel,
  posé dans **toutes** les matières (les morceaux `fog_*` de three.js sont remplacés, `injectAtmosphere`) ; couleur du soleil
  et de la lune calculée sur le processeur avec le même modèle ; position du soleil et de la lune selon l'heure (35° N).
- `Clouds.js` — nuages en volume : bruit Perlin-Worley 64³ et carte météo 512² cuits une fois, marche de rayons dans la vraie
  couche sphérique, diffusion multiple par octaves, lumière ambiante mesurée ; le résultat est un **panorama** vu du dojo,
  refait par tuiles (quelques-unes par image).
- `Sky.js` — le dôme (ciel, nuages, soleil, lune avec sa phase, étoiles, éclairs), une sonde 4×1 lue sans bloquer
  (`readRenderTargetPixelsAsync` : lumière du ciel, nuages devant le soleil et la lune), la carte d'environnement (PMREM).
- `Weather.js` — six météos (`WEATHERS` : clair, nuageux, couvert, pluie, orage, brouillard) mêlées en 8 s (brouillard et
  brume en logarithme), l'heure, l'exposition automatique, la pluie (traits instanciés autour de la caméra), le sol qui se
  mouille et sèche, les éclairs (déplacement du point milieu) et l'événement `lightning` pour le tonnerre.
- `Forest.js`, `FoliageTex.js` — la forêt : cèdre du Japon, sapin, pin rouge, érable, hêtre (14 variantes poussées par des
  règles), feuillages et écorces peints sur canvas (couleurs « saignées » sous les feuilles pour des mipmaps propres), cartes
  croisées, normales tournées vers l'extérieur du houppier, ombre interne, lumière à travers les feuilles, vent dans le shader ;
  trois niveaux : arbre complet, arbre léger, **impostor** (chaque variante photographiée de 8 côtés en couleur + normale) jusqu'à
  1,4 km ; fougères et bambous nains près du panda.
  Chaque impostor est dessiné en **8 bandes ajustées** à l'arbre (idée d'un essai de forêt sous Godot inspiré des arbres de GTA 6, sans code
  repris) : pour chaque ligne, les bords gauche et droit couverts dans les 8 photos, puis les limites des 8 bandes choisies par programmation
  dynamique pour la plus petite surface. Mesuré (30 novembre 2026, rendu logiciel, qualité haute, 960×540, ~34 000 impostors) : pixels
  transparents calculés −49 % au sol, −50 % en vue aérienne ; pixels calculés au total −33 % ; image identique (3 à 5 pixels sur 518 400
  diffèrent de plus de 24/255). `?strips=0` revient à une seule carte. Règles de place : `forestDensity`, `forestEdge` de `World.js`
  (clairières, sentier, étang, plateau ; érables en lisière ; pins et sapins en altitude ; rien au-dessus de 330 m).
- `Pond.js` — l'étang : vrai miroir (`Reflector` de three.js, image réduite, seulement quand l'étang est à l'écran), vagues
  selon le vent, ronds de pluie, eau tourbée selon la profondeur.
- `Ambience.js` — le son de la forêt, synthétisé : vent, feuillage, pluie et gouttes, tonnerre retardé de distance/343 s,
  oiseaux le jour, grillons la nuit.
- Le terrain (`Terrain.js`, `FOREST_MODE`) : sous-bois (aiguilles, feuilles mortes, mousse) sous les arbres, couleurs calculées
  au loin (plus de rayures de texture), sol mouillé et flaques avec ronds de pluie ; anneaux lointains retournés vers le haut
  (ils étaient tournés vers le bas, donc invisibles). Le dallage du dojo brille sous la pluie.

Réglages : boutons « Météo » et « Heure » en bas de l'écran (à côté de « Style »), touches **B** (météo suivante), **N** (heure
suivante), **V** (le temps passe : une heure toutes les 30 s), dossier « Météo et heure » du panneau. Adresse : `?meteo=pluie`,
`?heure=18.4`, avec `?preset=low|medium|high` (qualité des nuages, du ciel, de la forêt et du miroir : `QUALITY` de `Weather.js`,
`FOREST_QUALITY` de `Forest.js`). Sans `?decor=foret`, le dojo est exactement l'ancien (vérifié au pixel près en `?test`).

## Réglages et film

- `?preset=low|medium|high` (tactile : `medium` par défaut ; sinon `high`) : pas du terrain, nombre de brins et de pins, ombres, netteté, brume (`PRESETS` de `main.js`).
- `?demo=1` : un vol fixe au-dessus de la vallée (30 s, en boucle) ; `window.renderAt(t)` dessine exactement l'instant `t`, pour une capture image par image.

## Essais

`?test` : la boucle ne tourne pas ; `window.lab.step(n, dt)` avance le jeu, `lab.input.virtual = { x, y, sprint, walk, jump }` remplace le clavier.
