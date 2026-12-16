# Audit — World of Oldcraft: The Broken Sky (pour « The Broken Sky : Dawnglade »)

| | |
| --- | --- |
| Repo | https://github.com/witnesstodark/broken-sky |
| Commit audité | `6d76844bbeaf478773c5150b855a810da20c7813` (2026-12-16, build 3.14) |
| Licences | code **MIT** (© 2026 Stefan Vaskevich) ; art, textes et sons du projet **CC BY 4.0** (`LICENSE-ART.md`) ; polices **SIL OFL 1.1** |
| Date de l'audit | 2026-12-16 |
| Verdict | ✅ **OK avec réserves** (aucune ligne de leur code n'est exécutée ni recopiée ; réserves sur les fichiers d'art plus bas) |

## Ce que c'est

Un MMO en Unreal Engine 5.9 (C++, Windows), fait avec des agents. Trois commits, un seul auteur. Le dépôt (~450 Mo)
contient le code C++, les données de jeu en JSON, un wiki, et des pointeurs Git LFS ; l'art (4,3 Go) se télécharge à part.

Notre jeu est une **adaptation**, écrite par nous en three.js : rien de leur C++ ni de leurs scripts n'est repris.
On ne lit que leurs **données** (fichiers JSON de quêtes, PNJ, lieux…), quelques **images** et deux **polices**.

## Ce qui est copié dans TestABC (`broken-sky/data/`)

Par `outils/broken-sky/tools/prepare-data.mjs`, depuis `game/Content/BrokenSky/Data/` et `game/SourceArt/UI/Fonts/`, sans modification
(sauf les images, réduites à 1920 px par `sips`) :

| Fichier | SHA-256 |
| --- | --- |
| `ai_players.json` | `95c84b6cf1a483bb2eb957dea84b6bcfa0385771fbc461115d8b8d2788a78894` |
| `classes.json` | `9312523c1df7696ce71d518f694eb6827e2fe1020377980d85c8fc4e5c406321` |
| `creatures.json` | `229288d8a15183aa5bd876e249636af319b823f46b1bb80d43b73c30a507a54a` |
| `items.json` | `3f655d08652c0e7fc3fdf0527b005095b405697428764c7f2ec5e89662b51ba7` |
| `lines.json` | `4914c26f2c4a3b3d196376cae1981b9e4e6bc5b7a3631228c9fa31292c1fe1d5` |
| `npc_spots.json` | `6c4ed55d6df6f1082cb368fc0bf5437b0e9074ad184dc09ed1fd3a66877e9dc1` |
| `npcs.json` | `fbea327cfe50ad02554d0e49a1eb07e190df5ea02260e086249adb69a52095a3` |
| `places.json` | `1e7dde15fd6f9aa63a17a5bc8ed5d2ddc65af7ea3000c0430cae40e69f575afa` |
| `quests.json` | `d2608ac53ff1bc070d3193e5e8d242602f1199c8aba4d296b2c62ec928abafcd` |
| `races.json` | `b4020d6678646f341b80e87e730d82957b64b7759106e31ed5420581a948adf1` |
| `zone_plan.json` | `010183c49654c79183f389a7bae1e6d95c1d3516ccbe7995782d63034d762afe` |
| `fonts/AlegreyaSans-Regular.ttf` | `8fab634196007afca839f1e5a6fb300976daff55d8528b590ef032f01b14ea10` |
| `fonts/AlegreyaSans-Bold.ttf` | `a3055a1893759bdbd7504bb22abc583769e7974c49353176eac0b03792c9fb8e` |
| `fonts/AlegreyaSans-Italic.ttf` | `f49f6f2bdd84df850b25b0f8185d8a051e1d1eb2dd08e2f91b8c7b86d9a9e1a6` |
| `fonts/AlegreyaSans-OFL.txt` | `0677891e6a143f297350d260ad766ad33bfc18ed5fa4f213acf648d6b597ec1a` |
| `fonts/Cinzel-Bold.ttf` | `c8644c67446c17c043eecb4e3509ced3fe8ee7cdd630dae3408f1820415cbd3a` |
| `fonts/Cinzel-OFL.txt` | `f2b3029aba64c378bf0963b62945eee15e564fe4330b934c8f2eb058282b5e83` |
| `pictures/view_0{2,4,5,6,9}_*.jpg`, `view_10_crownwater.jpg` | écrans de chargement peints (`Data/Loading/`), réduits : œuvres dérivées, voir crédits |

Faits par nous : `height.bin.gz`, `ground.bin.gz`, `water.json`, `terrain.json` (relief **provisoire** calculé depuis `zone_plan.json`).

## Vérifications

1. **Licence.** MIT pour le code, CC BY 4.0 pour l'art et les textes du projet : réutilisation permise, y compris modifiée, avec crédit
   « Stefan Vaskevich, World of Oldcraft: The Broken Sky, CC BY 4.0 » (affiché en bas de l'écran du jeu, lien vers la repo).
   Le nom et le logo ne sont pas couverts : notre titre est « The Broken Sky : Dawnglade », présenté comme adaptation, sans leur logo.
2. **Commit figé** : `6d76844b…`. Pas de mise à jour automatique.
3. **Fichiers livrés.** Aucun binaire ni bundle de leur part n'est exécuté. L'art (packs zip sur leur serveur R2) a été téléchargé par
   notre propre script (`~/Downloads/BrokenSky/fetch.py`, après lecture de leur `get_assets.py`) : chaque archive et chaque fichier
   déballé vérifiés contre les SHA-256 du manifeste `game/Tools/assets.json` (18 packs, 5 637 fichiers, aucune différence).
4. **Dépendances** : aucune reprise. Notre jeu n'utilise que three.js 0.180.0 et Vite 7.3.8 (versions déjà utilisées par « Le lac de mon père »).
5. **Réseau.** Le jeu ne lit que des fichiers du même site (`data/`). Pas de CDN, pas de Google Fonts, pas de télémétrie.
   Test Chromium (`tools/shot.mjs`, toutes les requêtes hors serveur local interceptées et annulées) : **aucune requête vers l'extérieur**.
6. **Code dynamique** : sans objet (aucun code de leur part). Leurs JSON sont lus avec `JSON.parse` (via `fetch().json()`).
7. **Contenu non fiable.** Tous leurs textes (répliques, quêtes, noms) passent par un échappement HTML (`esc()` de `src/ui/hud.js`)
   avant d'être affichés ; le seul texte saisi (nom du héros, nom de guilde) est filtré par expression régulière.
8. **Test dynamique** : création d'un héros, première quête prise et rendue, combat ; aucune erreur dans la console
   (hors une requête annulée par le rechargement de la page au début du test).
9. **Strict nécessaire** : 11 JSON, 6 images, 2 polices et leurs notices. Leurs scripts Python (`get_assets.py`, tests) n'ont pas été exécutés.

## Réserves

- **Images de chargement** : générées avec des services d'IA (Higgsfield…), peintes sur des captures du jeu. `CREDITS.md` prévient que
  les conditions de ces services peuvent limiter la redistribution d'un fichier seul. Ici elles servent dans le jeu, créditées : acceptable
  pour un banc d'essai privé ; à revoir avant toute publication commerciale.
- **Modèles 3D à venir** (export depuis Unreal) : mêmes réserves pour les sorties de Tripo / Hyper3D. **Ne pas reprendre les mouvements
  du héros venus de Mixamo** (exclus par leur `LICENSE-ART.md`) : nos héros garderont nos propres animations.
- Le fichier `CREDITS.md` liste aussi des enregistrements de terrain (domaine public / CC0) : non utilisés pour l'instant.
