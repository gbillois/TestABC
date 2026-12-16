# TestABC — règles du projet

Banc d'essai de tests rangés par catégorie. Page d'accueil « My little sandbox » : `index.html` (tableau `TOPICS`, une étagère de cartouches par sujet).

## Structure

- `index.html` — accueil « My little sandbox », une étagère par sujet (Games, 3D adventures, The Cyber Book, Video Lab, Slide Lab).
- `videos/` — catégorie « Vidéo création » (menu `videos/index.html`, un dossier `NN-nom/` par test).
- `slides/` — catégorie « Slides création / édition » (menu `slides/index.html`, un dossier `NN-nom/` par test).
- `breakout.html`, `last-page/` — sujet « Games » (`last-page/` : jeu de plateforme fait avec les peintures, dessins et sons du film « The Last Page » de ChetasLua ; voir `last-page/AUDIT.md`).
- `pics-dragon/`, `balade/`, `village/`, `lueurs/`, `panda-dojo/`, `jeux/` — sujet « 3D adventures » : jeux copiés depuis ABCDEMO (fichiers compilés ; origine, licences et outils de fabrication : `ABCDEMO-GAMES.md`). Les modifier dans ABCDEMO puis les recopier, **sauf les deux jeux du panda**.
- `outils/panda-dojo/`, `outils/panda/` — les sources des jeux du panda, déplacées ici depuis ABCDEMO le 29 novembre 2026 (demande du propriétaire). On les modifie ici :
  `bash outils/panda-dojo/fabriquer.sh` réécrit `panda-dojo/` ; `bash outils/panda/fabriquer.sh` réécrit `jeux/panda-fighter.html` avec le moteur du château, qui reste dans ABCDEMO
  (partagé avec Le Trône du Dragon : une copie d'ABCDEMO à côté de TestABC, ou `ABCDEMO=<chemin>`). Règles et accords de ces deux jeux : section « Les jeux du panda » plus bas.
- `lac-de-mon-pere/` — sujet « 3D adventures » : le lac de Vesoul-Vaivre d'après les données IGN, jeu **compilé** (ne pas le modifier à la main) avec ses données `data/`.
  Sources : `outils/lac-de-mon-pere/` (`bash outils/lac-de-mon-pere/fabriquer.sh` réécrit le jeu ; `python3 tools/bake.py` refait les données). Audit de Sierra Water : `lac-de-mon-pere/AUDIT.md`.
- `broken-sky/` — sujet « 3D adventures » : « The Broken Sky : Dawnglade », adaptation solo en three.js du chapitre 1 du MMO de Stefan Vaskevich
  (MIT + CC BY 4.0), jeu **compilé** avec ses données `data/`. Sources : `outils/broken-sky/` (`bash outils/broken-sky/fabriquer.sh` ;
  `node tools/prepare-data.mjs` refait les données depuis la repo figée dans `~/Downloads/BrokenSky/src`). Audit : `broken-sky/AUDIT.md`.
- Sujet « Les Voyageurs du temps » (accueil, `id: "voyageurs"`) : une cartouche par niveau, liens directs vers https://voyageurs.billois.net/jeux/… (le jeu vit dans le dépôt privé `gbillois/Les-Voyageurs-du-temps` ; le château et Miami s'ouvrent avec `?v=1` pour être en voyage). Affiches : `assets/posters/voyageurs/<clé>.jpg`, réduites depuis `jeux/mondes/ecran-<clé>.jpg` de ce dépôt. Nouveau niveau là-bas = une cartouche de plus ici.
- `cyber-book/`, `radar-rssi/`, `radar-concepts/` — sujet « The Cyber Book » (radar du RSSI ; `radar-rssi-concepts.html` est une copie de `radar-concepts/`).
- `assets/` — polices (OFL), `lab.css` (styles partagés), `cards.js` (cartes de tests).

Ajouter un test = un dossier + une entrée dans le menu de la catégorie **et** dans `TOPICS` de l'accueil.

## Règle : audit obligatoire de toute repo externe

Dès qu'une repo / bibliothèque externe est ajoutée (ou mise à jour), faire un audit du code source
**avant** de l'intégrer, et écrire `AUDIT.md` dans le dossier du test. Modèle :
`slides/01-html-presentation-editor/AUDIT.md`. Minimum à vérifier :

1. Licence compatible (pas de GPL/AGPL sans accord), maturité de la repo, nombre d'auteurs.
2. Figer un commit précis ; noter le SHA-256 de chaque fichier copié.
3. Fichiers livrés (dist, bundles, minifiés) : les reconstruire depuis les sources et comparer octet pour octet.
   Si le build exige d'exécuter du code tiers (npm install, vite…) et n'est pas autorisé ici : ne pas contourner ;
   vérifier à la place la signature / le hash publiés par le mainteneur, décompresser et analyser le binaire,
   et le noter comme réserve dans `AUDIT.md` (exemple : `slides/02-bento-slides/AUDIT.md`).
4. Dépendances vendorisées : comparer au paquet officiel du registre (npm, PyPI…).
5. Réseau : CSP, `fetch` / XHR / WebSocket / beacon, URLs distantes, télémétrie.
6. Code dynamique / obfusqué : `eval`, `new Function`, `import()`, Workers, Service Workers, chaînes encodées.
7. Contenu non fiable (XSS) : sandbox des iframes, nettoyage à l'import, `innerHTML`, schémas de liens.
8. Test dynamique dans Chromium (requêtes externes interceptées et annulées) : entrée piégée, aucun script exécuté,
   inventaire des requêtes sortantes par défaut. Si l'outil contacte Internet par défaut, la page de test l'ouvre en mode hors ligne.
9. Ne copier que le strict nécessaire, sans le modifier ; scripts de build/tests de la repo exécutés uniquement en isolation (`python3 -I`, dossier scratch).

Verdict explicite dans `AUDIT.md` : OK / OK avec réserves / refusé.

## Les jeux du panda (sources ici depuis le 29 novembre 2026)

- **Panda Fighter : le Dojo** (`panda-dojo/`, sources `outils/panda-dojo/`, explications dans son `README.md`) : jeu **compilé** par Vite, ne pas modifier
  `panda-dojo/` à la main. three.js et lil-gui sont dans `jeu.js` (pas de CDN). Modèles `panda-dojo/models/{panda,sword,fan}.glb` (Meshy, fournis par le
  propriétaire ; fichiers bruts hors dépôt, allégés par `tools/optimize-models.mjs`). Tout le décor et les sons sont faits en code.
  Idées reprises sans code : « Ultra-Realistic Blockworld » (vallée), aibrush manga (AGPL-3.0 : aucun code repris), Horizon Drive
  (vuyp/horizon-drive, **sans licence** : seulement les techniques, aucune ligne recopiée ; analyse dans `docs/HORIZON_DRIVE_ANALYSIS.md` de GameStudioMaker).
  **La Forêt** (`panda-dojo/?decor=foret`, carte à part) : ciel physique, nuages en volume, six météos, heure du jour, forêt générée, étang miroir,
  ambiance synthétisée ; code dans `outils/panda-dojo/src/env/` (voir son `README.md`). Sans `?decor=foret`, le dojo reste l'ancien.
- **Panda Fighter** (`jeux/panda-fighter.html`, sources `outils/panda/`) : un niveau du moteur du Château des Érables (film Crimson Loong de ChetasLua,
  accord de l'auteur selon le propriétaire), qui reste dans ABCDEMO. Modèles `jeux/panda-fighter/*.glb` faits par `outils/panda/preparer.mjs`.
- Les deux jeux ne lisent que des fichiers du même site ; pas de réseau à l'exécution hors Google Fonts.

## Approfondir une tâche (astuce du propriétaire, 30 novembre 2026)

Quand le propriétaire demande une version **plus profonde** d'une tâche (pas plus grosse), avant de la réécrire :
1. dire ce qu'un très bon professionnel du domaine ferait ici et qu'il ne demande pas ;
2. nommer le matériau le plus brut dont ce professionnel partirait, plutôt que ce qui a déjà été digéré ;
3. nommer les méthodes et les outils précis qu'il utiliserait ;
4. dire ce qui, en dehors de nous deux, montrerait que le résultat est juste (mesure, test, référence extérieure).
Puis réécrire la demande pour demander exactement cela, et la faire.
