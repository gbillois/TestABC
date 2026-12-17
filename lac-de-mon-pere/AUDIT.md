# Audit : Le lac de mon père

Audit du code externe intégré au jeu, fait le 16 décembre 2026 selon la règle du `CLAUDE.md` du dépôt.
Sources du jeu : `outils/lac-de-mon-pere/`. Jeu compilé : ce dossier.

**Verdict : OK avec réserves** (deux fichiers de Sierra Water modifiés, voir le point 9).

## 1. Ce qui est intégré

| Élément | Origine | Licence | Comment |
| --- | --- | --- | --- |
| Sierra Water (spectre de vagues FFT, ciel, rides) | `patch.gg/rehan/sierra-water`, un seul auteur (Rehan) | Code MIT, illustrations et textures de données CC BY 4.0 | 8 fichiers copiés dans `outils/lac-de-mon-pere/src/sierra/` |
| three.js 0.180.0 | registre npm (`three-0.180.0.tgz`) | MIT | dépendance npm, compilée dans `assets/` par Vite |
| Vite 7.3.8 | registre npm | MIT | outil de compilation, pas livré |
| Données IGN (RGE ALTI, BD ORTHO, BD TOPO, LiDAR HD) | Géoplateforme IGN | Licence Ouverte Etalab 2.0 | téléchargées et préparées par `tools/bake.py`, dans `data/` |

Pas de GPL ni d'AGPL. Les crédits demandés par la licence CC BY 4.0 sont dans le panneau du jeu (« Sierra Water by Rehan », lien, licence) et dans `outils/lac-de-mon-pere/src/sierra/CREDITS.md`.

## 2. Version figée et empreintes

Commit amont : `f154e614c21097bb628c3a3f6ab4616e44db8ed8` (fichier `UPSTREAM_COMMIT`).

| Fichier copié | SHA-256 de la copie | Par rapport à l'amont |
| --- | --- | --- |
| `capillary.js` | `77cc2d22f96608ba7c06c5e12280da8f90311c6bafe3613353adca86e9d72665` | identique |
| `cloud-light.js` | `134543c5ce83a818f928d686da564d4400613d37cc3d7abf8b366806b6bbdeeb` | identique |
| `lake-optics.js` | `b61d5f3a9bf4a63c90a8596316766054089f1e7f65502f47d83a6877ba7ef7f5` | identique |
| `portable-spectrum.js` | `cc8a6a569cf9690c809e9f5bf3576031a3fd87ef48373479b59f4fdd7f968e06` | identique |
| `spectrum.js` | `348a5ac3c956773cfcf4482fcc7b4034178b4e29c8fda61df3d6aa9390db5697` | identique |
| `targets.js` | `1411218e1a7424175fcec7547235f6ae6a0ced45a0b328a904aa76c7de1fab98` | identique |
| `sky.js` | `ce2829bcb3864288e3aa995246b0f82574ab04d78de377f22b44a5fd25560351` | modifié (amont : `4554111243def12618f9f4d9a0385c3292141e798d83dd3ec3322c571f425995`) |
| `world.js` | `70a0b233e3e3b5cb39f27c90ba26ee7430c34c8174f4abc71f6170be4e708dc7` | réduit (amont : `5e2c7632877b9e9a01e781e43828999128fb8fe9bf4353e9e3f46e83b95ba0d6`) |
| `LICENSE` | `7da2c02aefa9cad4a193a96314fdc03f719382e5ecf9a7687d25d7d7cc2d859a` | identique |
| `licenses/cc-by-4.0.txt` | `4f5ef9a7d5edcf894bdd7f7c5330b0e8107ee4350cad294ae7581e9bebd3aa35` | identique |
| `licenses/three.txt` | `bfe119ea4fd413f5f7ca3fcd63adb0c4a073ed39daa2fe7d3e6b769e21272601` | identique |

## 3. Fichiers compilés

`assets/` est produit par Vite à partir des sources (`bash outils/lac-de-mon-pere/fabriquer.sh`). Aucun fichier compilé de Sierra Water n'est repris : seules ses sources JavaScript le sont.

## 4. Dépendances

three.js vient du registre npm officiel. Empreinte vérifiée par `npm ci` à partir de `package-lock.json` : `sha512-o+qycAMZrh+TsE01GqWUxUIKR1AL0S8pq7zDkYOQw8GqfX8b8VoCKYUoHbhiX5j+7hr8XsuHDVU6+gkQJQKg9w==`.

## 5. Réseau

Aucun `fetch`, XHR, WebSocket ou beacon dans les fichiers de Sierra Water. Le jeu ne lit que ses propres fichiers (`data/*.bin`, `data/*.json`, `data/*.jpg`), sur le même site. Le seul lien externe est le lien de crédit vers patch.gg, qui n'est pas chargé.

## 6. Code dynamique

Ni `eval`, ni `new Function`, ni `import()` dynamique, ni Worker, ni Service Worker, ni chaîne encodée dans les fichiers copiés. Les shaders GLSL sont du texte en clair.

## 7. Contenu non fiable

Le jeu n'importe aucun contenu fourni par un utilisateur. Pas d'`innerHTML` dans les fichiers copiés.

## 8. Test dans Chromium

Le 16 décembre 2026, le jeu compilé a été ouvert dans Chromium (Playwright), servi en local. Toute requête vers un autre hôte était interceptée et annulée. Résultat : **0 requête externe** pendant le chargement et le rendu de la vue `photo1`.

## 9. Réserves

- `sky.js` est modifié. L'observateur est placé à 215,7 m (niveau du lac) au lieu de 1,9 km d'altitude. Ajouts : gain, voile d'altitude, épaisseur, couverture et taille des nuages réglables. Ces modifications sont listées en tête du fichier.
- `world.js` est réduit à ses utilitaires génériques (`clamp`, `smooth`, `rand`, `noise` et leurs aides), sans changement de leur code. La vallée fictive de Sierra Water n'est pas reprise.
- La CC BY 4.0 demande de décrire les changements : c'est l'objet de ces deux points.

## 10. Sons (ajout du 16 décembre 2026)

Demande du propriétaire : reprendre les sons de Sierra Water, **tout en code** (aucun enregistrement, aucun fichier son). Même version figée (commit `f154e614c21097bb628c3a3f6ab4616e44db8ed8`), même auteur, mêmes licences : code MIT, conception sonore CC BY 4.0 (« Sierra Water by Rehan »). Crédit en tête de chaque fichier.

| Fichier du jeu | SHA-256 | Origine |
| --- | --- | --- |
| `src/lac/audio/paddle-sound.js` | `569bcef8eb76d6ad63be017a684f40aff317799c539758073413e0cd8072233c` | `src/paddle-sound.js` de Sierra, **identique** (même empreinte que l'amont) |
| `src/lac/audio/sierra-synth.js` | `1968f7b27e2749a3e2bf033ce047699d1ef2ad0fc3ed0824671f14da192fee9d` | extrait de `src/audio.js` (amont : `975fa46637393a2f3e11ec640827f237d7c449990bbf16489aedc9d0ee6e0723`), lignes 13-43 et 103-207 : `makeBuffer`, `ring`, `impact`, `rain`, `band`, `bubbles`. Corps identiques (vérifié par `diff`) ; seuls changent : `export`, l'import de `rand`, l'en-tête et un commentaire qui parlait des enregistrements CC0 |
| `src/lac/audio.js` | `3fe2e33bc47d8426d6e541a09f5a5d3a803f28571851b8a09e595e3beb85ea02` | moteur adapté de `createAudio` de Sierra : `output` (limiteur, réflexions retardées à 0,19 et 0,31 s, gain relevé de 6,8 dB), `layer`, `wake`, `mix`, `hit` (devenu `shot` : retard du son, air qui absorbe les aigus), `locate` (identique), `environment` (feuillage), `ripples` (clapotis sur la rive). Écrit pour le lac : rive IGN, roselières, arbres du LiDAR, drisses, Caravelle, bêtes |
| `src/lac/audio/voices.js` | `1a0d67fe7134b73f54a4da41ef72139b33bb18d8cd6b0c063268f9e6b49c1f44` | écrit pour le lac, sur la méthode de `sing()` de Sierra : voix des espèces du rapport LPO, grillons, drisses, voile qui faseye, roseaux |

Non repris : `src/lake-audio.js` et `public/lake-sounds.mp3` (enregistrements CC0 de Freesound, refusés par le propriétaire), le moteur du canot (`motor`), la chute, le tourbillon (`vortex-audio.js`), le chant d'oiseau générique `sing()` (remplacé par les espèces du lac).

- **Réseau** : un seul `fetch`, vers `data/trees.json` du même site (déjà lu par les arbres, servi par le cache). Rien d'autre.
- **Code dynamique** : ni `eval`, ni `new Function`, ni `import()`, ni Worker, ni AudioWorklet. Le mot « evaluating » est dans un commentaire de l'amont.
- **Test** (Chromium, 16 décembre 2026) : sept scènes rendues hors ligne (`OfflineAudioContext`, 14 s, 48 kHz), chaque couche aussi seule : 0 NaN, 0 échantillon écrêté, 0 erreur de page. Le jeu compilé ouvert dans Chromium : son créé au premier clic, coupé et remis par M, 0 requête externe.
- **Réserve** : les chants sont des imitations simplifiées (durées et hauteurs d'après les guides d'ornithologie), À vérifier à l'oreille par le propriétaire.

## 11. Bord de l'eau (ajout du 17 décembre 2026)

Formules reprises de Sierra Water (Rehan, code MIT, même commit `f154e614` que le reste ; copie lue dans le dépôt
Les Voyageurs du temps, `jeux/lac/`), **réécrites** dans nos shaders (aucun fichier copié) :

| Source | SHA-256 (début) | Repris | Où |
| --- | --- | --- | --- |
| `runup.js` (`shoreWaves`) | `d0f19fc620104da9` | trois trains de vaguelettes de bord, longueur d'onde qui raccourcit vers la rive, force selon l'incidence du vent | `src/lac/water.js` |
| `water.js` (`swashLine`, ombre de contact) | `6c1af4be77bc252e` | frange d'écume sur la crête dans moins de 14 cm d'eau, ménisque sombre | `src/lac/water.js` |
| `optics.js` (Fresnel en eau mince) | `51566e47ad57cb8c` | le reflet s'efface sur les 13 derniers centimètres | `src/lac/water.js` |
| `landscape.js` (film d'eau) | `9f793d0fa64bb742` | grève mouillée sombre et brillante au ras de l'eau | `src/lac/terrain.js` |

Changements : la distance à la rive et la direction de la terre viennent de notre carte du fond (2 m) au lieu de la
coordonnée de chenal de Sierra ; axe fixe le long de la rive ; vaguelettes atténuées au-delà de 14 à 48 m ; un minimum
de vaguelettes même par calme. Crédit : « Sierra Water by Rehan » (CC BY 4.0 pour la part non logicielle).

## 12. Personnages en modèles 3D (ajout du 17 décembre 2026, à la demande du propriétaire)

Les deux héros des Voyageurs du temps (dépôt privé du propriétaire, commit `087bef3`), modèles 3D générés pour lui
(Tripo/Meshy, squelette Mixamo) et préparés par `outils/humain/tripo/preparer.mjs` de ce dépôt. Ce sont les premiers
fichiers du jeu qui ne sont pas faits en code ; le propriétaire l'a demandé explicitement.

| Fichier | SHA-256 | Rôle |
| --- | --- | --- |
| `personnages/aventurier.bin` | `c2faa707fe7108b7…` | l'aventurier roux (maillage, squelette, mouvements repos, marche, course) |
| `personnages/aventurier.jpg` | `dd2ee491f83ccbaf…` | sa peinture |
| `personnages/arlen.bin` | `58f2f8e348bd0e4a…` | Arlen (maillage, squelette, course) |
| `personnages/arlen.jpg` | `738c7db91b274c0a…` | sa peinture |
| `outils/lac-de-mon-pere/src/lac/voyageurs/heros.js` | `394a720aa1dfb586…` | lecture des fichiers, poses assises et debout, allure (copie exacte) |

Pas de réseau, pas de code dynamique : `heros.js` lit les deux fichiers par `fetch` sur le même site.
