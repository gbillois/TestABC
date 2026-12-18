# Reprise du travail

Pour la promenade, les abords de la maison, les bâtiments et les bassins, suivre désormais [le contrôle du tour](CONTROLE-TOUR.md). Le tracé se lit dans le jeu compilé. Les anciens fichiers temporaires du 17 décembre ne sont plus nécessaires.

## Archives du 17 décembre 2026, cinquième séance

Branche : `claude/elegant-ride-mmfcx4` (tout est poussé). `main` n'est pas encore mis à jour avec ce travail.

## Comment reprendre

1. Se placer sur la branche : `git switch claude/elegant-ride-mmfcx4 && git pull`.
2. Fabriquer le jeu après chaque modification des sources : `bash outils/lac-de-mon-pere/fabriquer.sh`
   (réécrit `lac-de-mon-pere/index.html` et `lac-de-mon-pere/assets/` ; ne jamais les modifier à la main).
3. Servir le dépôt **sur la boucle locale seulement**, depuis la racine de TestABC :
   `python3 -m http.server 8765 --bind 127.0.0.1` (jamais sans `--bind` : par défaut il écoute sur toutes les interfaces).
4. Rendre des vues :
   `GPU=1 NOUI=1 VP=<l>x<h> node outils/lac-de-mon-pere/tools/shot.mjs http://127.0.0.1:8765/lac-de-mon-pere/ <dossier> <vue…>`
   - `GPU=1` : rendu par la carte graphique (Metal), environ 10 s par vue ; sans lui, rendu logiciel SwiftShader (plusieurs minutes).
   - `NOUI=1` : masque l'interface.
   - `NOUI=1` masque aussi l'interface simple. Pour tester l'interface simple, voir les scripts de test décrits plus bas.
   - Playwright n'est pas installé dans ce projet ; sur le Mac, on emprunte celui d'un autre dépôt :
     `NODE_PATH=~/Documents/GitHub/TDMultiRush/node_modules`.
   - Format : celui de la photo de la vue (tableau ci-dessous).
5. Comparer aux photos de référence (gardées **hors du dépôt**, sur l'iCloud du propriétaire ; les convertir en JPEG
   dans un dossier temporaire, par exemple avec `sips -s format jpeg -Z 1280`), puis faire passer le vérificateur exigeant.
   Le vérificateur se trompe parfois : contrôler chaque remarque sur les images avant de corriger.
6. Commiter et pousser par étapes.

### Vues de référence et format de rendu

| Vue | Photo | Format | Remarque |
| --- | --- | --- | --- |
| `louisette` | IMG_6501 | 960x1280 | canot vert sur la grève, 26 mai 2022 |
| `pedalo` | IMG_6511 | 960x1280 | depuis un pédalo blanc, ciel `sombre` |
| `amarrage` | IMG_8184 | 960x1280 | ponton d'amarrage, 9 novembre 2025 |
| `ponton` | photo n° 2 | 960x1280 | ponton flottant de la base de voile |
| `basevoile` | IMG_8212 | 960x1280 | catamaran sur la pelouse |
| `cygne` | IMG_3019 | 1280x960 | brume de novembre |
| `roseauxsud` | IMG_3092 | 1280x960 | rive sud, novembre |
| `chemin` | IMG_1673 | 1280x960 | chemin goudronné, plein soleil |
| `hauteur` | IMG_0957 | 1280x960 | depuis une fenêtre d'étage |
| `nuit` | IMG_5277 | 1280x960 | pleine lune sur la Motte |
| `photo1`, `roseaux`, `colvert`, `cygne-pres` | photo n° 1, IMG_1649, aucune | 1280x720 | vraisemblance |

Positions, dates et caps de chaque photo : `docs/REFERENCES.md`.

## Fait et intégré (avant ces séances)
- Arbres en code (croissance botanique, essences du document LPO 2008, saisons, LOD) : `src/lac/trees.js`, banc `tools/banc-arbres/`.
- Rue et maisons en face de l'aire de camping-cars (dont la maison bleu ciel) : `src/lac/street.js`.
- Faune et flore d'après la LPO : `src/lac/fauna.js`, `src/lac/fauna/`, `src/lac/flora.js` ; contrôle des tailles :
  `node tools/banc-faune/mesures.mjs` (toutes les espèces doivent rester « ok »).
- Sons synthétisés d'après Sierra Water : `src/lac/audio.js`, `src/lac/audio/` ; audit section 10 de `lac-de-mon-pere/AUDIT.md`.
- Barre de boutons ronds (saison, météo, moment, son) : `index.html`, `src/style.css`, `barre()` de `src/main.js`.
- Reflet du soleil noyé sous ciel couvert ou brume ; bateaux à terre avec ombre de contact.
- Les trois reprises A (accessoires), B (sol, eau, ciel, nuit) et C (cadrages, bâtiments) laissées en cours au
  début de la deuxième séance sont terminées et vérifiées en image.

## Fait pendant les deuxième et troisième séances (vérifié en image contre les photos)
- **Cadrages** : vue `ponton` recalée au pied du bras d'amarrage (-657 ; -348,5) ; vue `amarrage` recalée (seuil à 4,3 m) ;
  vue `pedalo` embarquée (pédalo blanc au premier plan, œil à 1,3 m : option `eye` en mode `eau` de `camera.js`).
- **Sol** (`terrain.js`, `grass.js`) :
  - enrobé et béton reconnus sur l'orthophoto (gris clair peu saturé), sans pelouse ni brins ;
  - `NOPAVE` exclut la rangée de pédalos blancs de l'orthophoto ;
  - galets de rive limités à la rive ouest et à la plage (`gravelAt`) ; ailleurs, berge de terre et herbe jusqu'à l'eau ;
  - plus de galets visibles sous 25 cm d'eau trouble ;
  - `GREVES` : grèves de terre (paramètre `p` : 0 terre seule, 1 plaques de galets, 2 gravier continu) ;
  - plus de carré sans brins pour un pixel isolé de l'orthophoto.
- **Eau** (`water.js`) : rides fines résolues, rugosité par calme plat abaissée, éventail du reflet plafonné ;
  eau grise hors efflorescence (Secchi > 0,5 m).
- **Ciel** (`weather.js`, `clouds.js`, `sierra/sky.js`) :
  - préréglages ajoutés : `sombre` (IMG_6511) et `epars` (IMG_0957) ;
  - `chemin` passe en `beau` et la brume en visibilité 3 km ;
  - relief irrégulier des stratus ;
  - Lune orangée non saturée.
- **Nuit** (`main.js`, `features.js`, `night.js`) : scintillement de la Lune réduit, jet d'eau coupé la nuit (il brillait en
  trait blanc dans le reflet), plus de fenêtres et de lampadaires allumés.
- **Végétation** :
  - rive sud ouverte sur le lac (massifs de roseaux latéraux, feuilles de peuplier) ;
  - panicules brun gris clairsemées ;
  - arbres nus dès début novembre, ramilles nues denses au loin ;
  - feuilles de platane brunes ;
  - haies des jardins en arbustes arrondis.
- **Objets** :
  - cubes du ponton à 108 triangles ;
  - tôle larmée mate ;
  - safrans du catamaran fixés et coque de Dart 16 ;
  - Louisette satinée ;
  - camping-cars de modèles différents (deux sur l'aire, comme sur IMG_0957) ;
  - bardage nervuré du club (motif 11 de `street.js`) ;
  - cou du cygne épaissi.

## Fait pendant la quatrième séance (17 décembre 2026)
- **Travail de Codex repris** (mode navigation, flotte au ponton, carte et parcours, instruments, équipage, embruns,
  abords de l'aire, post-traitement optique) : il se fabrique et tourne sans erreur ; commité tel quel.
  Les copies iCloud `lac-de-mon-pere/assets 2/` et `lac-de-mon-pere/index 2.html` (doublons de synchronisation) ne sont
  pas suivies : à supprimer à la main.
- **Vues en bateau prises à bord** (à la barre) par défaut ; la caméra extérieure reste au bouton V.
- **Interface simple pour un joueur malvoyant** (`src/lac/simple.js`) : gros boutons MAISON, FENÊTRE, PONTON, BATEAUX ;
  à bord GAUCHE, AVANCER, DROITE (à maintenir) et RENTRER ; une voix annonce chaque action (bouton Voix pour la couper).
  PONTON depuis la maison = **marche guidée** le long du vrai trajet (jardin, portillon, passage piéton, trottoir,
  carrefour, promenade du club, passerelle) ; BATEAUX = grande liste, montée à bord, écoute réglée seule.
  Vues `papa` (devant la maison bleue) et `fenetre` (fenêtre de l'étage) sans ambiance imposée.
  Boutons du temps qu'il fait deux fois plus gros, avec leur valeur écrite dessous ; le bouton météo propose six temps.
- **Bord de l'eau d'après Sierra Water** (`water.js`, `terrain.js`, AUDIT.md section 11) : vaguelettes de bord, écume,
  eau transparente à la ligne de contact, grève mouillée brillante.
- **Autres navigateurs** (`src/lac/voisins.js`) : Dart 16, trois Optimist, une Caravelle et deux planches à voile
  naviguent seuls avec leur équipage (marques en eau libre, bords au près, évitement des hauts-fonds).
- **Pluie et neige** (`src/lac/precip.js`) : particules autour du regard, neige qui s'accumule sur toutes les faces
  tournées vers le ciel (sol, toits, pontons, bateaux, arbres, herbe), sol mouillé, ronds de pluie sur le lac ;
  arbres plus vivants au vent (rafales).
- **Abords de la base de voile** (`src/lac/base.js`, d'après OpenStreetMap et les photos du club) : enrochement de la
  pointe, plage de gravier et parc à catamarans, planches et dériveurs dans l'anse, tables de pique-nique, bouées.

## Fait pendant la cinquième séance (17 décembre 2026) — `main` est à jour
- **Personnages en modèles 3D** (demande du propriétaire, AUDIT.md section 12) : l'aventurier roux et Arlen des Voyageurs
  du temps (`personnages/`, `src/lac/voyageurs/heros.js`).
  - `joueur.js` : l'aventurier roux est le personnage jouable à pied, vu de dos dans les vues de promenade
    (`VUES_TIERS`), avec marche et course ; V passe à la première personne. Il est aussi le barreur visible à bord.
  - `equipage.js` remplace `crew.js` (même interface) : personnages assis par cinématique inverse, main sur le stick et
    sur l'écoute (corde de la poulie à la main), poignée du moteur sur la Louisette ; tenues tirées au sort (cheveux,
    haut, pantalon recolorés par zone du squelette) ; enfants dans les Optimist (taille 0,68 à 0,74, tête plus grosse).
  - Véliplanchistes en modèle 3D (`voisins.js`, pose debout).
- **Louisette et pédalo jouables depuis la grève** (`fleet.js`, entrées `lou` et `pedalo-greve`) : moteur électrique
  (1,9 m/s) et pédalo lent (1,45 m/s), l'objet posé disparaît pendant la sortie ; sons synthétisés
  (`audio/moteurs-doux.js`). Interface simple : BATEAUX > Louisette / Pédalo de la grève.
- **Saisons** sur les haies, arbustes et pelouses (`precip.js` : `setSaison`, `saisonGLSL`), arbres en fleurs au printemps.
- Vérification : trois passages du vérificateur sur des gros plans (`/tmp/crew-shots.cjs` : caméra qui suit chaque
  bateau voisin ; mettre `window.lac.joueur.tiers = false` pour que la caméra du joueur ne prenne pas la main).

## Contrôle par la vue aérienne (17 décembre 2026)
- `tools/tour-aerien.cjs` rend 30 tuiles de 200 m le long de la rive, vues du dessus ; on les compare à l'orthophoto IGN
  découpée sur la même emprise (le sol du jeu est drapé de la même orthophoto : il se superpose exactement).
- Constaté et corrigé : prés et bois derrière la digue nord noircis (fond du lac appliqué hors du lac), toits des
  maisons refaites trop rouges (couleur lue sur l'orthophoto), arbres LiDAR sur les toits et sur l'enrobé, platanes de
  la pointe de la base supprimés à tort (rétablis), ombre du soleil mal lue par l'eau depuis la profondeur inversée.
- Bâtiments, rive, chemins, plage, piscine : calés (écart de l'ordre du mètre).
- Reste : herbiers aquatiques au nord (taches brunes dans l'eau sur l'orthophoto), la Durgeon n'est pas de l'eau
  animée.

## Fait le 17 décembre 2026 (après-midi)
- Ludolac, plage, pontons de bois, pêcheurs (`loisirs.js`, contours OSM dans `loisirs-osm.js`).
- Peupliers d'Italie : rideau de la rive est (OSM) et grands arbres du haut du lac (`espece` dans main.js).
- Durgeon : eau et nénuphars le long du tracé IGN, barrage du déversoir (`durgeon.js`), vue `barrage` recalée.
- Vues `coucher` (ponton de la plage, équinoxe) et `lever` (ponton de la base, brume d'aube, préréglage `aube`).
- École de voile : voiles bleu ciel et blanches, alignement devant la base pendant 25 s puis départ sur le parcours.
- Qualité graphique réglable (panneau), automatique par défaut à 30 images/s au moins ; herbe sans scintillement ni
  brins qui surgissent ; empreintes de pas dans la neige ; arbres nus d'hiver ajourés.
- Contrôle par la vue aérienne : `tools/tour-aerien.cjs`.

## Fait le 17 décembre 2026 (soir)
- Résolution dynamique comme Sierra Water (`perf.js` : échelle 0,5 à 1 avant les niveaux de qualité), détection d'un
  ordinateur modeste (départ au niveau minimal, au plus 1 Mpx). Vérifié : sous charge, l'échelle descend à 0,5.
- Gros boutons en colonne à gauche (écran 16/9) avec RÉGLAGES qui ouvre le panneau ; départ au bout du ponton ;
  héros en polaire et jean ; équipages toujours en tenue moderne.
- Base de voile : hangars ouverts (portes, intérieurs, racks), buvette en bois et parasols rouges, dériveurs à voiles
  orange et vertes sur la pelouse, oriflammes FFV.
- Brume du lac à l'aube et mouettes au coucher (`ambiances.js`).
- Photos de référence copiées dans `outils/lac-de-mon-pere/photos-reference/` (hors git).

## Fait le 17 décembre 2026 (nuit)
- Du monde l'été (juin à août, 10 h à 19 h, beau temps) : allongés sur des serviettes, assis, debout, baigneurs, sur la
  plage et autour des bassins du Ludolac (`loisirs.js`, tenues de bain recolorées).
- Plage en sable clair jusqu'à l'eau (terrain.js : elle était prise pour de l'enrobé), sans herbe.
- Rochers calcaires ocre et coquelicots sur la rive sud (photo du héron).

## Fait le 18 décembre 2026 (demandes du propriétaire)
- Interface : boutons ronds du temps dans la colonne de gauche (bloc 2 × 2) ; gros bouton **CARTE** (ouvre la carte du lac,
  un second appui la referme).
- Héros : plus de jupette (`equipage.js`, `oterJupette` : triangles du pan sous l'aine retirés, haut du pan resserré sur les
  cuisses, le tout sous la ceinture recoloré comme le pantalon) ; toujours une démarche de marche, même vite
  (`heros.js`, `allure(..., marcheSeule)`) ; à reculons il marche à reculons, à 40 % de la vitesse (`camera.js`).
- Démarrage : shaders compilés d'avance (`renderer.compileAsync`), puis le jeu tourne caché derrière l'écran de chargement
  (« Mise en route ») avec une adaptation rapide (`perf.rapide`) jusqu'à 1,6 s de cadence stable (25 s au plus) : plus de
  saccades les 30 premières secondes (mesuré : 9 s de chargement, puis 31 à 40 i/s d'emblée sur le M4).
- École de voile : ligne de départ à 55 m au sud du ponton, parcours à 120-200 m vers le sud (caps 160-200°), bateaux libres
  à plus de 150 m : la vue de départ montre le lac et la Motte sans bateau devant.
- Enrochement de la pointe (près du ponton noir) : blocs de calcaire gris clair anguleux (enveloppes convexes), enfoncés,
  avec des vides (les boules sombres serrées passaient pour des buissons).
- Portillon de la maison bleue : la clôture s'arrête exactement aux piliers (un tronçon de 1 m débordait dans l'ouverture) ;
  ouverture à 85°, le long de la main courante.
- Abords de la maison bleue d'après l'orthophoto (WMS Lambert 93, `BBOX` en EPSG:2154, comparée à la vue de dessus du jeu) :
  allée de dalles du bas de l'escalier du portillon à la façade est, terrasse dallée le long de la façade sud (la haie qui y
  était n'existe pas), allée gravillonnée de 4 m le long du pignon ouest jusqu'à la rue du sud, deux arbustes ronds.
  Écarts notés et laissés : sur l'orthophoto, le mur du jardin côté avenue est oblique (13°) et le coin sud est en pan coupé.

- Maison bleue d'après les vues de la rue (mai 2025) et les photos du propriétaire (gardées hors dépôt) :
  bleu ciel un peu grisé, soubassement blanc, **pignon de l'avenue blanc** (petite fenêtre et porte du sous-sol au niveau
  du trottoir, applique) ; façade sud : deux fenêtres d'étage à encadrement de pierre, soupirail, velux ; souche double de
  cheminée sur le pan nord près de l'avenue ; porte d'entrée au bout est de la façade nord avec perron, escalier vers
  l'avenue, rambarde et auvent ; garage en appentis contre le pignon ouest (porte basculante blanche) ; allée en contrebas
  bordée d'un muret de pierres sèches ; mur blanc et palissade le long de la petite rue (la haie qui y était est retirée) ;
  **portail coulissant** de lattes brunes (`portes.js`, style `coulissant` : il glisse derrière le mur à moins de 5 m) ;
  camping-car dans l'allée ; le **cerisier** au milieu de la pelouse (`trees.js`, espèce `cerisier` : trois troncs gris,
  houppier large) avec sa balançoire (siège vert, arceau orange) ; jeunes fruitiers devant la façade, arbre taillé en boule.

- Rue et voisins (vues de la rue de mai 2025) : coin sud-est du mur en large pan coupé, portail coulissant qui glisse vers
  l'ouest, poteau d'arrêt de bus jaune, panneau « voie sans issue » (plaque de rue sans nom), bornes rondes, poteau
  électrique de bois ; voisin du nord : sous-sol (porte de garage, soupirail) au pied du pignon, piliers de pierre beige.
- Interface : plus de choix du bateau en bas de l'écran (`#dock` masqué) ; gros bouton **ALLER VERS** : 12 lieux en gros
  boutons au milieu (maison, jardin, fenêtre, ponton, base de voile, plage, barrage, coucher de soleil, la Motte, Ludolac,
  petit pont, vue aérienne) ; BATEAUX et ALLER VERS sur deux lignes ; la colonne de gauche reste la même à bord (PONTON
  devient RENTRER, à sa place) ; GAUCHE / AVANCER / DROITE en bas au milieu (`#simpleBarre`) ; RENTRER force le retour au
  ponton si le débarquement n'a pas pris. Vues `ludolac` et `pont` (camera.js).
- Le petit pont de bois du chemin de la rive est (coordonnées et photos du propriétaire : 47°37'53.9"N 6°07'38.8"E) :
  mélèze clair, garde-corps à lattes, tablier bombé (`loisirs.js`) ; le **bras d'eau** qu'il franchit, longeant le camping
  entre deux rangs d'arbres, est creusé dans le relief au chargement (`data.js`, `BRAS`, `creuserBras`) avec un ruban d'eau
  verte (`loisirs.js`) et des arbres sur ses berges (`trees.js`).
- Gilets de sauvetage pour tous les équipages (`equipage.js`, `gilet` : coque, col et sangles accrochés à l'os Spine1).

- Chapelle Notre-Dame de la Motte (`chapelle.js`, branchée dans main.js ; l'emprise BD TOPO est sautée dans buildings.js) :
  édicule néogothique de 1855-1857 ouvert sur quatre faces (piles d'angle sur soubassement de pierre, arcs brisés à
  voussures, pignons aigus à oculus, pinacles d'ardoise, flèche octogonale avec boule et croix, plafond à caissons ocre,
  Vierge blanche de 3,5 m derrière des grilles, emmarchement, parvis gravillonné) ; mesures relevées sur une élévation de
  Wikimedia Commons et calées sur l'emprise et la hauteur IGN ; mise en lumière de nuit refaite (night.js) ; vue
  `chapelle` sur le parvis. Arc-en-ciel et jet d'eau en gouttes (features.js), Durgeon jusqu'au barrage (data.js BRAS).

- Eau du lac d'après Sierra Water (water.js, precip.js : Fresnel exact, colonne d'eau sombre avec facteur 1/pi, disque
  solaire GGX, éclats, Cox et Munk au loin) : plus de lac laiteux à midi ; ~45-50 i/s au départ sur le M4.
- Promeneurs, joggeurs, chiens et cyclistes (promeneurs.js, boucle OpenStreetMap de 4,9 km dans promeneurs-osm.js, ODbL).
- Chemin du tour du lac dessiné en entier (chemin.js : ruban de gravillon clair de 3 m sur le relief ; data.surChemin
  écarte herbe, plantes et arbres).

- Bâtiments de la base de voile : maquette extérieure fournie par le propriétaire (dossier « Vaivre » : fiche, JSON, PDF et
  GLB, rangés hors dépôt dans photos-reference/base-de-voile/vaivre-modele/), GLB copié dans
  lac-de-mon-pere/modeles/base-de-voile.glb (SHA-256 60fde0972adca904e80c30b71a35e668d7dcc2f61e86828f8e5ba3347129b7f3 ;
  données seules, sans code). basevoile.js le place (rotation 52,4°, translation Lambert 93, altitude - 215,70), fusionne
  ses 178 pièces par matériau (10 appels de dessin), et dansBase() écarte les anciens bâtiments faits à la main (club.js,
  pavillon de street.js, emprises BD TOPO). Enseigne « Base de Voile / Jean-Marie Savet » sur le mur A01.
- Mode « Autour du lac » (autour.js, monture de promeneurs.js) ; écran d'accueil sur la vue de la fenêtre (accueil.jpg).

- Ludolac : maquette du propriétaire (dossier « Ludolac » : guide, JSON, PDF, GLB, nuage LiDAR IGN 2022, rangés hors dépôt
  dans photos-reference/ludolac/ludolac-modele/), GLB copié dans lac-de-mon-pere/modeles/ludolac.glb (SHA-256
  854625ecc238dcae182f5384eecc7e1fea98ebb4f2961f2595537df5dda1d39c, données seules). ludolac-modele.js : x = 576 + X,
  z = 603 - Y, posé sur la plage minérale ; sol et arbres de la maquette écartés ; fusion par matériau. Les contours des
  bassins (BASSINS) servent à la plage minérale, à l'aplanissement du relief et aux baigneurs ; dôme, bassins et tour faits
  à la main désactivés. Abords de la base de voile : appels de dessin de club.js filtrés hors des murs de la maquette.

- Plage : dossier de design du propriétaire (« Plage » : guide, JSON, PDF, GLB, calque 2026, nuage IGN, grille de terrain,
  rangés hors dépôt dans photos-reference/plage/plage-modele/) ; GLB copié dans lac-de-mon-pere/modeles/plage.glb (SHA-256
  7be6399e0671a9666947d9b2a9d37ccef2a0a2f292e589f56ca3a0d9e4a67cdd, données seules). plage-modele.js : rotation -17,6°,
  translation (836, 1,8, 513) ; sol, eau, arbres, pontons et flotteurs de la maquette écartés (ceux du jeu restent) ;
  emprises BD TOPO en doublon retirées ; murs solides (dansPlage). Indicateur du vent en bateau, panneau Météo complet.

## Reste à faire, par priorité
0. **Abords** : animer les baigneurs (nage), plus de monde au Ludolac ; vérifier sur le PC du papa la résolution dynamique.
0. **Personnages** : animer les jambes sur le pédalier du pédalo ; varier encore les gabarits (seulement deux modèles) ;
   le véliplanchiste vu de très près reste perfectible (gréement simplifié).
1. **Cygnes** (`cygne`, `cygne-pres`) : silhouette encore « bouée » à 13 m, poses identiques d'un cygne à l'autre,
   pas de sillage en V derrière un oiseau qui nage (IMG_3019 en montre un net).
2. **Rive d'en face** (`amarrage`, `cygne`, `roseauxsud`) : bande d'arbres basse et uniforme ; il manque les peupliers en
   flèche et le saule pleureur des photos de novembre.
3. **Pédalos de la grève** (`pedalo`, `photo1`, `louisette`) : capsules sans détail vues de loin ; mât à fanion rouge et blanc
   absent près de la Louisette.
4. **Arbres en feuilles** (`roseaux`, `chemin`) : bords de houppier trop nets, aspect découpé de près.
5. **Nuit** : horizon à 0,51 de la hauteur au lieu de 0,60 (prise plus en hauteur ?) ; lumières de rive encore peu nombreuses.
6. Puis mettre à jour `main` (avec l'accord du propriétaire).

## Rappels
- Tout en code : aucune texture, modèle ni son téléchargé, même CC0 — sauf les deux héros des Voyageurs du temps,
  modèles du propriétaire, ajoutés à sa demande (AUDIT.md section 12).
- Aucune photo de référence, adresse ni donnée personnelle dans le dépôt ; libellés neutres pour la rue.
- Ne pas ajouter de personnes : les photos en montrent, le jeu non.
- Serveur local toujours sur `127.0.0.1`.
