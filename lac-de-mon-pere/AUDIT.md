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
