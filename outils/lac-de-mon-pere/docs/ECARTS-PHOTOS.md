# Écarts entre le jeu et les photos de référence

Base de référence : photos du propriétaire rangées par thème dans `photos-reference/` (hors dépôt), points de vue dans
`photos-reference/POINTS-DE-VUE.json`. Pour chaque thème : un vérificateur superpose photo et rendu au même point de vue
et liste les écarts ; les corrections sont faites puis revérifiées (au plus 3 tours).

## Thème « maison bleue et rue » — tour 1 (17 décembre 2026, 23 h)

Corrigé après ce tour : la petite rue (enrobé de 5,5 m de l'avenue au carrefour de l'ouest, au lieu de pelouse) ; la
toiture de la maison bleue en brun-rouge éteint. Écarts du vérificateur contrôlés sur les images : le garage existe
(caché par le camping-car depuis le portail) ; le bleu et la cheminée seront repris au tour 2 ; restent les murs blancs
des voisins le long de la petite rue, les haies taillées continues, les piliers enduits, les volets roulants.

Rapport détaillé du vérificateur :

# Écarts photo / jeu — maison bleue, rue et voisins

Comparaison des rendus du jeu « Le lac de mon père » avec les photos de référence (Street View, mai 2025, matinée). Les éléments mobiles (personnes, véhicules de passage) et le camping-car sont volontairement ignorés, comme demandé.

### Méthodologie (étape 1 — recalage des points de vue)

Avant d'analyser les écarts de contenu, chaque paire a été vérifiée sur des repères fixes (angles de la maison, faîtage, ligne de mur/clôture, piliers de portail, bords de rue). Quatre vues avaient un point de vue réellement décalé et ont été re-rendues (voir `/tmp/cmp-maison/vues-calees.json` pour le détail des paramètres) :

- **00-maison-bleue** : le montage initial n'appliquait pas la rotation EXIF de la photo (portrait), ce qui comparait une photo pivotée à un rendu paysage. Rendu refait en portrait (960×1280, fov vertical recalculé à 75,2°) avec les mêmes x/z/cap/hauteur.
- **09-maison-bleue** : caméra bien trop loin (pignon est large de ~8,4 m occupant ~25 % de la largeur au lieu de ~55 % sur la photo). Rapprochée de x=-748,z=-249 à x=-760,z=-248 (2 passes, la 1ʳᵉ coupait le faîtage).
- **12-maison-bleue** : point de vue d'origine montrait la façade opposée (la maison voisine occupait le cadre, le portail n'était pas celui photographié). Repositionné à l'angle sud-ouest de la parcelle (x=-793, z=-219, cap 15°, repéré par une vue aérienne du jeu), ce qui recentre bien le portail du chemin d'accès comme sur la photo.
- **04-rue-et-voisins** : la caméra d'origine (x=-768,z=-222) était quasiment plaquée contre le pilier/mur du voisin (effet de « clipping »), écrasant toute perspective. Reculée de 4 m vers l'avenue (x=-764).

Les 8 autres vues (02, 03, 05, 06, 07, 08, 10, 11) étaient déjà correctement calées (vérifié par recouvrement des fondus) et ont été conservées telles quelles.

---

### Photo 00 — cour, cerisier et balançoire

1. **Végétation — feuillage de l'arbre trop bas et trop dense.** Photo : cerisier adulte à tronc multiple, houppier en forme de parasol qui démarre aux ~2/3 de la hauteur de l'image, laissant voir en dessous le mur blanc, la clôture à claire-voie brune et un bout de toiture tuile rouge du voisin. Jeu : feuillage dense qui descend presque jusqu'au sol et masque mur/clôture sur la quasi-totalité du cadre ; armature de la balançoire visible sans ramure réaliste autour. Fix : alléger/remonter le houppier (ou l'arbre) pour dégager la vue sur le mur et la clôture en dessous, comme en réalité. Coordonnées approx. : arbre proche de x=-781, z=-236.

---

### Photo 02 — rue, portail piéton et voisins (vue 1)

1. **Revêtement de la petite rue manquant.** Photo : chaussée bitumée claire avec nom de rue peint en grand sur la chaussée, ligne de rive blanche continue le long du mur. Jeu : la rue est remplacée par de la pelouse avec seulement une bande de terre/chemin au centre — pas d'enrobé, pas de marquage. Fix prioritaire : poser un revêtement route (asphalte gris clair + ligne de rive blanche) sur le tronçon longeant la façade sud de la parcelle, environ x=-793 à x=-760, z=-220 à -230.
2. **Piliers de clôture en brique au lieu d'un enduit blanc lisse.** Photo : piliers de portillon enduits blancs, lisses, simple chapeau. Jeu : pilier texturé en brique/pierre apparente beige. Fix : remplacer la texture par un enduit blanc lisse.
3. **Boîte aux lettres/interphone sur pilier absente.** Photo : boîtier sombre encastré sur le pilier, à côté du portillon. Jeu : pilier nu. Fix mineur : ajouter un boîtier sombre sur le pilier.
4. **Buisson de rosier/fleurs roses au pied du mur absent du jeu** (détail mineur de plantation).

---

### Photo 03 — rue, portail piéton et voisins (vue 2)

Même cadrage que la photo 02 (quasi identique), mêmes écarts : rue en herbe au lieu d'enrobé, pilier en brique au lieu d'enduit blanc lisse, absence de boîte aux lettres et de rosier.

---

### Photo 04 — mur du voisin et rue vers l'avenue

1. **Revêtement de rue toujours manquant** (même famille d'écart qu'en 02/03) : la rue reste en herbe dans le rendu alors qu'elle est bitumée (avec nom de rue peint) sur la photo.
2. **Volume du bâtiment voisin different.** Photo : long mur de clôture plat et bas (maison voisine en retrait, non visible depuis cet angle) avec un portillon métallique à motifs. Jeu : un bâtiment à pans coupés avec toit à 4 pans occupe tout le premier plan gauche — un volume de construction très différent de la réalité à cet endroit. Fix : vérifier le volume/la position du bâtiment voisin modélisé à l'angle nord-est de la parcelle (vers x=-768, z=-222) ; il devrait lire comme un mur bas continu, pas comme une façade de maison à cet endroit précis.
3. **Portillon métallique à verre dépoli absent**, remplacé par une simple clôture à claire-voie en bois.

---

### Photo 05 — façade sud-ouest depuis la rue

1. **Couleur de toiture trop sombre et trop saturée.** Photo : tuile terre cuite patinée, rosée/saumon, assez pâle sous le soleil (≈ #A68986). Jeu : tuile rouge-brun beaucoup plus sombre et saturée (≈ #4F281B). Fix : éclaircir et désaturer la texture de tuile (vers un ton terracotta pâle/rosé plutôt que brique sombre).
2. **Cheminée mal positionnée et de mauvaise nature.** Photo (confirmé aussi en vue 10) : deux fins conduits métalliques (tubage de poêle), en retrait du faîtage, pas à l'aplomb du pignon. Jeu : une seule souche de cheminée en brique, épaisse, positionnée au sommet du pignon. Fix : remplacer par deux conduits fins type tubage métallique, décalés du faîtage (vers x=-779, z=-246 environ, en retrait du pignon est).
3. **Couleur de façade un peu trop saturée.** Photo : bleu-gris très désaturé, presque poudré (≈ #4A6D85 au soleil). Jeu : bleu plus soutenu, plus « pur » (≈ #3E5C79). Fix : désaturer légèrement le bleu de façade.
4. **Petit abri/carport blanc à toit plat chez le voisin, à gauche**, non modélisé (repère secondaire, hors parcelle de la maison bleue — à vérifier si pertinent).

---

### Photo 06 — carrefour, angle de clôture

1. **Revêtement de rue manquant en arrière-plan** (même écart que 02/03/04) : au-delà de l'angle de clôture, la voie reste en pelouse au lieu d'un enrobé ; seule l'aire de stationnement/avenue à droite est bien goudronnée dans le jeu.
2. **Panneau de signalisation simplifié.** Photo : panneau rond bleu cerclé de rouge sur poteau métallique (type sens interdit/voie sans issue). Jeu : simple panonceau carré bleu uni sur poteau. Fix mineur : utiliser un panneau rond bleu/rouge.

---

### Photo 07 — abribus et pignon voisin

1. **Abribus trop générique.** Photo : mobilier « Moova » avec bandeau d'information et panneau d'horaires. Jeu : poteau jaune avec panneaux vierges. Fix mineur (habillage de texture uniquement).
2. La maison bleue elle-même est peu visible sur ce cadrage (masquée par l'arbre de premier plan), cohérent entre photo et jeu — pas d'écart notable à signaler ici au-delà des points généraux (toiture, végétation).

---

### Photo 08 — deux pignons blancs et portail voisin

1. **Piliers de clôture en brique au lieu d'enduit blanc lisse** (même écart que 02/03).
2. **Gros blocs rocheux décoratifs ajoutés en bordure de l'aire de stationnement**, absents de la photo. Fix mineur : les retirer ou les remplacer par une simple bordure.
3. Bon accord général sur la géométrie des deux pignons voisins et la haie.

---

### Photo 09 — pignon est (sur l'avenue)

1. **Volets roulants manquants.** Photo : les 3 ouvertures du pignon (petite baie haute + 2 fenêtres) ont des volets roulants gris anthracite, certains à mi-hauteur. Jeu : fenêtres nues, sans volet. Fix : ajouter des volets roulants gris anthracite, dont au moins un à mi-fermeture, sur toutes les fenêtres du pignon est.
2. **Cheminée trop massive et mal placée** (cf. détail photo 05/10) : souche brique au sommet du pignon dans le jeu vs conduits fins en retrait en réalité.
3. **Teinte de toiture** : même écart que 05 (trop sombre/saturée).
4. Bon accord par ailleurs : bicolore pignon blanc / retour de façade bleu bien respecté, haie taillée à droite de la porte cohérente, buisson à fleurs blanches cohérent.

---

### Photo 10 — pignon + façade avec véranda

1. **Haie continue remplacée par des arbustes épars.** Photo : haie taillée dense (~1,1–1,3 m) qui court le long de toute la clôture et masque le bas du mur/de la clôture. Jeu : clôture à claire-voie entièrement visible, avec seulement un arbre boule isolé et un buisson rond séparé — pas de haie continue. Fix : ajouter une haie taillée continue le long de ce linéaire de clôture (du portail jusqu'à l'angle, vers x=-752→-758, z=-255→-260).
2. **Portail plein remplacé par un portail à claire-voie.** Photo : portail à deux vantaux en planches de bois jointives (brun moyen), avec boîte aux lettres intégrée dans le pilier. Jeu : portail à lattes espacées (claire-voie), plus proche d'une clôture que d'un portail plein. Fix : portail à lames jointives.
3. **Pilier en brique au lieu d'enduit blanc lisse** (même écart que 02/03/08).
4. **Cheminée** : même écart que 05/09 (deux conduits fins en réalité vs une souche brique massive au faîtage dans le jeu).
5. **Caisse en bois/jardinière de premier plan** non présente sur la photo — probablement un élément de décor du jeu à cet endroit précis (purement cosmétique, à vérifier si voulu).

---

### Photo 11 — vue depuis le côté lac

1. **Toiture : velux et évents bien présents sur cette photo** (confirme que l'élément existe en réalité) — mais teinte de tuile toujours trop sombre/saturée dans le rendu (même écart que 05/09/10).
2. Bon accord général sur le volume du pignon, la position du velux et la couleur de façade bleue sur cette face.

---

### Photo 12 — portail d'accès véhicule et pignon ouest

1. **Garage/appentis manquant.** Photo : un appentis à toit en pente attenant au pignon ouest, avec une porte de garage basculante blanche, parabole satellite et quelques objets de rangement contre le mur. Jeu : rien à cet emplacement — mur nu et pelouse. C'est l'écart de volume le plus important relevé sur l'ensemble du jeu de photos. Fix prioritaire : ajouter ce volume de garage (toit à une pente, porte blanche) contre le pignon ouest, entre la maison et l'allée, vers x=-801 à -815, z=-231 à -254.
2. **Portail différent.** Photo : portail à deux vantaux pleins à motif diagonal (lattis apparent), ton brun-rouge, posé entre deux piliers blancs incurvés. Jeu : portail à claire-voie classique (lattes verticales espacées), même teinte brune mais style plus « clôture » que « portail plein ». Fix : vantaux pleins à croisillons diagonaux.
3. **Allée en gravier/terre battue remplacée par de la pelouse.** Photo : large allée carrossable en gravier beige/terre compactée entre le portail et le garage. Jeu : pelouse avec quelques pavés seulement au niveau du seuil du portail. Fix : matérialiser l'allée en gravier/stabilisé sur toute sa longueur.
4. **Massif de rosiers roses au pied du mur, côté gauche du portail**, absent du jeu (détail mineur de plantation).
5. **Cheminée** : même écart de style qu'ailleurs (conduit fin vs souche épaisse), un peu moins visible sur cette vue.

---

### Liste consolidée des corrections (dédupliquée, par impact visuel décroissant)

1. **Garage/appentis manquant contre le pignon ouest** (toit une pente + porte blanche basculante), vers x≈-801/-815, z≈-231/-254 — photo 12. Impact : fort (volume de construction entier absent).
2. **Revêtement de la petite rue manquant** (pelouse au lieu d'un enrobé avec marquage/nom de rue peint) sur le tronçon longeant la façade sud, environ x=-793 à x=-760, z=-220 à -230 — photos 02, 03, 04, 06. Impact : fort (grande surface, très visible sur 4 photos).
3. **Teinte de toiture trop sombre et trop saturée** (texture tuile à éclaircir/désaturer, viser un terracotta rosé-pâle façon #A68986 plutôt que le brun-rouge actuel façon #4F281B) — photos 05, 09, 10, 11, 12 (toutes les vues avec toiture visible). Impact : fort (concerne toute la toiture, sur toutes les vues).
4. **Cheminée à remodeler** : remplacer la souche en brique massive au sommet du pignon par deux fins conduits métalliques (tubage de poêle) décalés du faîtage, vers x≈-779, z≈-246 — photos 05, 09, 10, 12. Impact : moyen-fort (élément de silhouette très visible sur le faîtage).
5. **Haies taillées manquantes le long des clôtures** (remplacées par des arbustes isolés/arbres boule) — notamment le long de la clôture ouest/sud-ouest vers x=-752→-758, z=-255→-260 — photo 10 (et en partie 05, 09). Impact : moyen.
6. **Piliers de clôture/portail texturés en brique au lieu d'un enduit blanc lisse** — photos 02, 03, 08, 10. Impact : moyen (répété sur 4 vues, facile à corriger).
7. **Portails trop « ajourés » par rapport aux modèles réels** : portail piéton à verre dépoli (photo 04), portail double à planches jointives (photo 10), portail double à croisillons diagonaux (photo 12) — tous rendus actuellement avec le même portail à claire-voie générique. Impact : moyen.
8. **Volets roulants gris anthracite manquants** sur les fenêtres (au moins pignon est, certains à mi-fermeture) — photo 09 (probable sur les autres façades aussi). Impact : moyen.
9. **Couleur de façade légèrement trop saturée** (bleu à désaturer, viser un bleu-gris poudré façon #4A6D85 plutôt que #3E5C79) — toutes les vues avec façade bleue visible. Impact : moyen-faible.
10. **Allée d'accès en gravier/terre battue remplacée par de la pelouse** devant le garage manquant — photo 12. Impact : faible-moyen (lié au point 1).
11. **Feuillage d'arbre trop dense/trop bas**, masquant mur et clôture qui devraient rester visibles dessous — cour/balançoire, vers x=-781, z=-236 — photo 00. Impact : faible-moyen.
12. **Boîtes aux lettres/interphones sur piliers et massifs de rosiers/fleurs** absents à plusieurs emplacements de portails — photos 02, 03, 12. Impact : faible.
13. **Décor non conforme ajouté par le jeu** : blocs rocheux décoratifs en bordure de stationnement (photo 08) et caisse/jardinière en bois (photo 10) ne correspondant à rien sur les photos — à retirer ou déplacer si purement cosmétique. Impact : faible.
14. **Panneau de signalisation simplifié** (rond bleu/rouge réel vs panonceau générique) et habillage de l'abribus (bandeau d'information réel vs panneaux vierges) — photos 06, 07. Impact : faible (détails de mobilier urbain).
15. **Volume d'un bâtiment voisin à vérifier** à l'angle nord-est de la parcelle (vers x=-768, z=-222) : la photo y montre un mur bas continu, le jeu y montre une façade de maison à pans coupés — possible erreur de position/volume d'un bâtiment voisin. Impact : faible-moyen, à confirmer.

---

*Fichier des points de vue recalés : `/tmp/cmp-maison/vues-calees.json`. Aucun fichier source du jeu n'a été modifié ; seules des captures de comparaison ont été (re)générées dans `/tmp/cmp-maison/`.*
