# Reprise du travail (état au 16 décembre 2026, troisième séance)

Branche : `claude/elegant-ride-mmfcx4`. Main n'est pas encore mis à jour avec ce qui suit.

## Fait et intégré
- Arbres en code (croissance botanique, essences du document LPO 2008, saisons, LOD) : `src/lac/trees.js`, banc `tools/banc-arbres/`.
- Rue et maisons en face de l'aire de camping-cars (dont la maison bleu ciel) : `src/lac/street.js`.
- Faune et flore d'après la LPO : `src/lac/fauna.js`, `src/lac/fauna/` (oiseaux en volume, bec du colvert refait, contrôle des tailles : `node tools/banc-faune/mesures.mjs`), `src/lac/flora.js`.
- Sons synthétisés d'après Sierra Water (aucun enregistrement) : `src/lac/audio.js`, `src/lac/audio/` ; audit section 10 de `lac-de-mon-pere/AUDIT.md`.
- Barre de boutons ronds (saison, météo, moment, son) comme dans Les Voyageurs du temps : `index.html`, `src/style.css`, `barre()` de `src/main.js`.
- Reflet du soleil noyé sous ciel couvert ou brume (`state.sunGlint`) ; bateaux à terre posés avec ombre de contact (`restOnGround` de `props.js`).

## En cours (arrêté au milieu, les sources compilent)
Trois reprises lancées d'après le vérificateur, interrompues avant la fin ; leurs modifications partielles sont dans les sources, non vérifiées en image :
- A, `props.js` et `src/lac/props/` : roseaux (feuilles en ruban, panicules, plus de tiges sèches en eau libre), pontons (flotteurs trop lourds : 157 000 triangles, à alléger), Louisette en canot rotomoulé, pédalos blancs, catamaran, Optimist.
- B, `grass.js`, `terrain.js`, `water.js`, `weather.js`, `clouds.js`, `sierra/sky.js`, `night.js`, `main.js` : herbe sans carrés pixelisés ni herbe sur l'asphalte, grève de galets sous la Louisette, rides de vent sur l'eau, chemin de lune brisé, ombres portées par beau temps, nuages structurés par temps couvert, lumières de nuit.
- C, `camera.js`, `buildings.js`, `street.js`, `fauna.js` : cadrage de chaque vue mesuré sur les repères des photos (la Motte, l'île, les pontons), vues rapprochées `colvert` et `cygne-pres`, fenêtres, base de voile, camping-cars.

## Fait pendant la deuxième séance (rendus par la carte graphique, comparés aux photos)
- Rendus : `GPU=1 VP=960x1280 NOUI=1 node tools/shot.mjs …` (10 s par vue au lieu de plusieurs minutes). Les vues prises en
  portrait (louisette, pedalo, amarrage, ponton, basevoile) se rendent en 960x1280, les autres en 1280x960, comme les photos.
- Vue `ponton` recalée sur la berge au pied du bras d'amarrage (-657 ; -348,5) : le ponton, reposé d'après l'orthophoto par
  la reprise A, était hors champ. Cubes du ponton à 108 triangles au lieu de 300.
- Enrobé et béton (gris clair peu saturé sur l'orthophoto) rendus comme tels au sol (`terrain.js`) et sans brins (`grass.js`) :
  le chemin du bord apparaît dans la vue `chemin`. `NOPAVE` (terrain.js) exclut la rangée de pédalos blancs de l'orthophoto.
- Herbe : un pixel isolé non vert de l'orthophoto ne fait plus de carré sans brins.
- Nuit : la Lune basse se reflète en disque avec quelques éclats (rugosité par calme plat abaissée, éventail du reflet
  plafonné, `water.js`) ; halo de la Lune resserré (`sierra/sky.js`).
- Camping-cars : trois modèles (longueurs, capucine, climatiseur).

## Reste du verdict du vérificateur (deuxième séance)
- `pedalo` (4/10) : vue embarquée à rendre (proue du pédalo au premier plan), pédalos colorés à l'eau, plus grands.
- `roseauxsud` (3/10) : mur de roseaux plein cadre ; la photo montre une ouverture sur le lac. Sol de galets trop régulier.
- `basevoile` : le catamaran Dart 16 n'a qu'une coque vue de côté, safrans relevés qui semblent flotter.
- `cygne` : rive d'en face trop nette et colorée pour la brume ; eau qui verdit en bas de l'image.
- `amarrage` : ponton petit dans le cadre ; rideau d'arbres plat au loin.
- `nuit` : horizon à 0,51 au lieu de 0,60 (prise plus en hauteur ?), camping-car au premier plan absent.
- Ne pas ajouter de personnes : les photos en montrent, le jeu non.

## Fait pendant la troisième séance (passe de réalisme, trois passages du vérificateur)
- Serveur de rendu : `python3 -m http.server 8765 --bind 127.0.0.1` depuis la racine de TestABC (boucle locale seulement),
  rendus `GPU=1 NOUI=1 VP=… node tools/shot.mjs http://127.0.0.1:8765/lac-de-mon-pere/ <dossier> <vue>`.
- Pédalo : vue embarquée (pédalo blanc au premier plan, œil à 1,3 m), préréglage de ciel « sombre », rides de vent ;
  bardage nervuré du club (motif 11 de street.js).
- Rive sud (IMG_3092) : ouverture sur le lac, berge de terre sèche, feuilles de peuplier ; panicules brun gris.
- Grèves de galets limitées à la rive ouest et à la plage (`gravelAt`, terrain.js) ; ailleurs herbe et terre jusqu'à l'eau.
- Brume de novembre (visibilité 3 km), arbres nus dès début novembre, ramilles nues denses au loin.
- Ponton d'amarrage recadré, tôle larmée mate, feuilles de platane brunes ; gravier continu sous la Louisette.
- Catamaran : safrans fixés (mèche, ferrures, barres), coque de Dart 16 ; Louisette satinée.
- Ciels : grand beau pour `chemin`, cumulus épars (`epars`) pour `hauteur` ; deux camping-cars sur l'aire.
- Nuit : Lune orangée non saturée, jet d'eau coupé la nuit, plus de fenêtres allumées.
- Haies des jardins : arbustes arrondis au lieu de blocs taillés ; cou du cygne épaissi.

## Reste (verdicts du vérificateur, à confirmer en image : il se trompe parfois)
- Cygnes : modèle encore « bouée » à 13 m et poses identiques ; pas de sillage en V derrière un oiseau qui nage.
- Rive opposée : bande d'arbres basse et uniforme (peupliers en flèche et saule pleureur absents des photos de novembre).
- Pédalos de la grève : capsules sans détail vues de loin.
- Arbres en feuilles : bords de houppier trop nets, aspect découpé de près (vue `roseaux`, `chemin`).

## À faire ensuite
1. Relire les diffs de ces fichiers (`git diff 843e76b -- outils/lac-de-mon-pere/src`), finir chaque reprise, refabriquer (`bash outils/lac-de-mon-pere/fabriquer.sh`).
2. Rendre toutes les vues (`NOUI=1 node tools/shot.mjs http://localhost:<port>/lac-de-mon-pere/ <dossier> <vues…>`) et repasser le vérificateur exigeant contre les photos de référence (gardées hors du dépôt).
3. Ses dix priorités (scores actuels 2 à 6 sur 10) : roseaux ; cadrages et champs de vision ; herbe ; eau ; ciel et ombres ; pontons ; bateaux et camping-cars ; bâtiments et base de voile ; arbres de novembre et peupliers des rives ; cygnes visibles et lumières de nuit.
4. Puis mettre à jour main.

Conseil : les rendus sont bien plus rapides sur une machine avec carte graphique (ici, rendu logiciel : plusieurs minutes par vue).

Rappels : tout en code (aucune texture, modèle ni son téléchargé, même CC0) ; aucune photo de référence, adresse ni donnée personnelle dans le dépôt ; libellés neutres pour la rue.
