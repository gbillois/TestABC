# Panda Fighter

Un panda samouraï explore une vallée asiatique en 3D : il marche, court, saute, grimpe au mur du rocher, monte à l'échelle de la
tour de guet, retrouve son **sabre** (dans le pavillon, en haut du rocher) et son **éventail** (en haut de la tour), s'entraîne
sur l'épouvantail, danse, boit le thé au bord du lac et médite. Jouable au clavier et à la souris (Mac) et au doigt (iPhone, iPad :
joystick sous le pouce gauche, boutons ronds à droite).

Le jeu est le fichier `jeux/panda-fighter.html`. Il est **fabriqué** : ne pas le modifier à la main.

```bash
bash outils/panda/fabriquer.sh
```

## Le décor

Le rendu est celui du film **Crimson Loong** de ChetasLua (le moteur du Château des Érables, `outils/chateau/`, avec l'accord de
l'auteur selon le propriétaire) : ciel, lumière, roche karstique, aiguilles de roche, érables rouges, pins, lac et cascade du film,
et ses **temples** (la fonction `hall` du film : le grand temple à double toit au fond de la cour, le pavillon ouvert sur le rocher).
Le vallon est celui du château en plus petit ; le château fort est remplacé par la cour du dojo.

| Fichier | Rôle |
|---|---|
| `fabriquer.sh` | fabrique le jeu : `outils/panda/` est un « niveau » de `outils/chateau/fabriquer.py` |
| `monde.js` | le plan (copie de celui du château) ; à la fin, `Monde.PANDA` : la cour, les deux temples, le rocher, la tour, les échelles, les parois, les objets, l'épouvantail, les places où s'asseoir, les lieux et les trajets |
| `terrain.js` | le relief (celui du château) |
| `chateau.js`, `decor.js` | le décor : l'allée de lanternes, le portique rouge, la cour, les deux temples du film, le rocher et ses prises, la tour de guet et son échelle, les poteaux de frappe, la terrasse du thé |
| `perso.js` | le panda (`Panda`, `Perso`) et l'épouvantail (`Epouvantail`) |
| `jeu-retouches.py` | quelques appels au panda ajoutés au jeu commun `outils/chateau/jeu.js` (dans une copie : le château n'est pas touché) |
| `coquille.html` | la page (titre, crédits) |
| `preparer.mjs` | prépare les trois modèles Meshy (voir plus bas) |
| `visionneuse.html` | outil d'essai : les vingt mouvements du panda, la prise du sabre et de l'éventail (`?planche=Idle,Attack`) |

## Le panda et ses objets

Modèles **Meshy** fournis par le propriétaire (panda gréé Mixamo avec vingt mouvements, sabre, éventail). Les fichiers bruts
(160 Mo) ne sont pas dans le dépôt. `preparer.mjs` les réduit à 7 Mo (`jeux/panda-fighter/*.glb`) :

- peintures en WebP (2048 pour le panda, 1024 pour les objets) ;
- objets simplifiés (meshoptimizer, autant que les coutures de leur dépliage le permettent : 10 000 → 6 000 triangles), mis à leur
  vraie taille (sabre 1,05 m, éventail ouvert 52 cm), l'origine au milieu de la poignée, mesurée sur le maillage ;
- le squelette n'a pas de doigts : un os « doigts » est ajouté à chaque main (axe de la main, paume par analyse en composantes
  principales, jointure à 46 % de la main) ; le jeu le plie pour fermer la patte sur le manche.

Le bassin des mouvements est remis sur place ; l'avance des coups (enchaînement, toupie) est rejouée par la marche du jeu, qui bute
sur les murs. L'échelle et la paroi sont montées en code, le mouvement suit la vitesse.

## Commandes

ZQSD ou flèches : marcher · Maj : courir · Espace : sauter · F : frapper (rappuyer pour enchaîner) · E : grimper, descendre,
s'asseoir, se lever · R : danser · T ou 1 2 3 : mains vides, sabre, éventail · G : joie · H : oui de la tête.
Pousser vers une échelle ou la paroi en la regardant suffit pour s'y accrocher.

## Essais

`window.__ch` (le jeu commun) et `window.__panda` (l'état du panda : `E.etat`, `E.objets`, `E.coups` ; `agir()`, `attaquer()`…).
Les objets trouvés et le meilleur nombre de coups sont gardés dans `localStorage` (`panda-fighter:objets`, `panda-fighter:record`).

## Le contrôle par le calcul

Le contrôle du château (`outils/chateau/controle.mjs`) est fait pour des décors écrits avec les outils du château. Il signale ici
des défauts **dans les temples du film** (`hall` : faces confondues, bannières qui frôlent les piliers), qu'on n'a pas réécrits, et
demande des choses propres au château (vigne des murs, pièces du puzzle). Il n'est donc pas lancé par défaut :
`PANDA_CONTROLE=1 bash outils/panda/fabriquer.sh` le lance et s'arrête au premier défaut.
