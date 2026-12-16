# Reprise du travail (état au 16 décembre 2026)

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

## À faire ensuite
1. Relire les diffs de ces fichiers (`git diff 843e76b -- outils/lac-de-mon-pere/src`), finir chaque reprise, refabriquer (`bash outils/lac-de-mon-pere/fabriquer.sh`).
2. Rendre toutes les vues (`NOUI=1 node tools/shot.mjs http://localhost:<port>/lac-de-mon-pere/ <dossier> <vues…>`) et repasser le vérificateur exigeant contre les photos de référence (gardées hors du dépôt).
3. Ses dix priorités (scores actuels 2 à 6 sur 10) : roseaux ; cadrages et champs de vision ; herbe ; eau ; ciel et ombres ; pontons ; bateaux et camping-cars ; bâtiments et base de voile ; arbres de novembre et peupliers des rives ; cygnes visibles et lumières de nuit.
4. Puis mettre à jour main.

Conseil : les rendus sont bien plus rapides sur une machine avec carte graphique (ici, rendu logiciel : plusieurs minutes par vue).

Rappels : tout en code (aucune texture, modèle ni son téléchargé, même CC0) ; aucune photo de référence, adresse ni donnée personnelle dans le dépôt ; libellés neutres pour la rue.
