# Le lac de mon père

Le lac de Vesoul-Vaivre (Haute-Saône), reconstitué à partir des données publiques officielles. On peut s'y promener, s'asseoir sur l'eau ou le survoler, et changer la date, l'heure, le ciel et le vent.

- Relief, orthophoto, bâtiments, arbres : IGN (RGE ALTI, BD ORTHO, BD TOPO, LiDAR HD)
- Superficie, volume, profondeur, transparence : Agence de l'eau Rhône Méditerranée Corse
- Faune et flore : LPO Franche-Comté, INPN
- Eau et ciel : modules de [Sierra Water](https://patch.gg/rehan/sierra-water) par Rehan (MIT, CC BY 4.0), adaptés

Détail : [docs/SOURCES.md](docs/SOURCES.md). Feuille de route : [docs/BACKLOG.md](docs/BACKLOG.md). Photos de référence : [docs/REFERENCES.md](docs/REFERENCES.md).

## Lancer le jeu

Prérequis : Node 22 ou plus récent.

```sh
npm ci
npm run dev        # puis ouvrir l'adresse affichée
npm run build      # version de production dans dist/
```

L'adresse accepte des réglages, par exemple `?view=photo1&date=2019-05-30&h=20.2&sky=voile&wind=1`.
Vues disponibles : `photo1`, `roseaux`, `basevoile`, `ponton`, `eau`, `ile`, `plage`, `barrage`, `survol`, `motte`.

## Refaire les données

```sh
pip install numpy pillow pyproj scipy
npm run bake       # télécharge auprès de l'IGN puis écrit public/data/
```

## Captures de contrôle

```sh
npm run build && npx vite preview --port 4173 &
VP=768x1024 NOUI=1 node tools/shot.mjs http://localhost:4173/ captures "photo1?h=11&wind=1"
```
