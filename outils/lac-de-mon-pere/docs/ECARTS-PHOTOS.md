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


## Thèmes « plage, base de voile, jet d'eau, Ludolac » — tour 1 (18 décembre 2026)

Corrigé après ce tour : eau des bassins du Ludolac plus turquoise, plate-forme du haut de la tour ajourée (lisses et
barreaux), jet d'eau en colonne fine avec bouquet en haut, un peu plus de monde l'été (plage, bassins, plage minérale).
Restent (contrôlés sur les images) : la base de voile vue de l'eau (façade claire, enseignes, catamarans sans voile, point
de vue à recaler), le toboggan plus ample avec bac de réception, la seconde structure de toboggan bleue et blanche, la
passerelle de bois du dôme, la teinte du lac dans les criques abritées.

Rapport détaillé du vérificateur :

# Écarts photo / rendu — « Le lac de mon père » (lot 2)

Méthode : comparaison photo (haut) / rendu du jeu (bas) pour chaque couple `-cote.jpg`, recoupée avec le fondu 50 % `-fondu.jpg`. Date/heure de rendu : 18/07/2026, 15h, ciel beau. Deux points de vue (21-plage, 31-plage) ont été recalés une fois ; le détail est en fin de document et dans `vues-calees.json`.

### Étape 1 — points de vue

- **21-plage** et **31-plage** : le rendu d'origine (x=792,z=460 et x=790,z=470, pitch=0) était à 95-100 % de l'eau jusqu'au bord inférieur de l'image — la caméra était posée au ras de la ligne de rive, donc aucun sable au premier plan contrairement aux photos (prises depuis l'intérieur de la plage, parmi les baigneurs). Corrigé en les reculant de ~15 m vers l'intérieur du polygone de plage (OSM `plage`) et en inclinant la vue vers le bas (pitch -8° et -18°). Après recalage, la ligne d'eau, la ligne de bouées et la rive opposée s'alignent bien avec les photos. Nouveaux paramètres enregistrés dans `/tmp/cmp-t2/vues-calees.json` ; nouveaux rendus dans `/tmp/cmp-t2-v2/`.
- **16/24/25/27/28-ludolac**, **30-jet-d-eau**, **32/33/34-base-de-voile** : alignement des fondus jugé correct (horizon, bâtiments, tour de toboggan, ponton bien superposés) — pas de second recalage nécessaire.
- Remarque : **16-ludolac** et **27-ludolac** utilisent exactement le même point de vue (x=632,z=552,cap=310) pour deux photos différentes — redondant mais sans conséquence sur l'analyse.

### Plage (21, 31 — rendus recalés)

1. **Foule quasi absente.** Photo 31 : plage pleine, >60 personnes (allongées, debout, enfants dans l'eau). Rendu : 4-6 silhouettes éparses sur toute la plage. Écart de densité le plus visible du lot.
2. **Parasols/serviettes = aplats géométriques sans texture.** Rendu : triangles et pentagones plats unis (jaune, rose, bleu, vert, orange) posés sur le sable, sans tissu, plis ni motif. Photo : parasols et serviettes texturés, couleurs variées réalistes. À habiller d'une texture tissu même simple.
3. **Couleur de l'eau du lac trop pâle/grisée à cet endroit.** Photo (zone large, hors reflets) : bleu-gris saturé type #52a4c7 (cf. mesure jet-d'eau, même plan d'eau). Rendu : #89a5b9, plus clair et désaturé. Donne un effet « laiteux » au lieu de l'eau du lac.
4. Ponton bois + pédalos (zone 759-772, 391-406) bien présents mais seulement en minuscule au loin dans 21 ; pas de quoi recadrer, juste à noter si des pédalos de premier plan sont voulus côté plage.
5. Ciel jeu uni sans nuages, alors que les deux photos montrent des cumulus épars (mineur, dépend du preset météo utilisé pour la capture).

### Ludolac (16, 24, 25, 27, 28)

1. **Toboggan hélicoïdal : volume/trajectoire faux.** Photo (16/24/27, même tour) : le tube vert part du sommet, s'écarte largement de la tour (grand rayon, on voit le jour entre tube et structure) et redescend en oblique sur ~15-20 m vers un bassin de réception séparé, avec un tapis bleu de sortie à côté de la tour. Rendu : double hélice serrée « ADN », rayon très petit, colle au mât, retombe directement dans le petit bassin rond au pied de la tour, aucun tronçon ne s'écarte vers une zone de réception distincte. Fix : élargir le rayon des boucles et ajouter un tronçon final excentré vers un bac de réception séparé, comme en photo.
2. **Sommet de la tour fermé au lieu d'ouvert.** Photo : plateforme circulaire à claire-voie avec garde-corps, mât et fanion flottant, utilisateurs visibles en haut. Rendu : cabine pleine noire/opaque, pas de garde-corps visible, pas de fanion. Fix : ajourer la plateforme sommitale et ajouter un fanion sur le mât.
3. **Seconde structure de toboggan manquante.** Photo 25 (zoom confirmé) : à gauche de la tour verte, une structure bleu/blanc distincte (toboggans raides, escalier, terrasse à parasols rouges) — absent du rendu, qui ne montre que des arbres à cet endroit.
4. **Eau des bassins trop pâle/délavée.** Mesure : bassin olympique photo ≈ #71c1d4 (turquoise saturé) vs rendu ≈ #91a4a6 (gris-bleu terne) ; bassin ludique photo ≈ #6c705c (zone mixte) vs rendu pataugeoire ≈ #bae0e8 (bleu pâle lacté). Il manque la saturation turquoise typique du carrelage/traitement de piscine.
5. **Densité de foule très insuffisante.** Photos 16/24/27 : dalle et bassins bondés (>100 personnes visibles). Rendu : 2-3 avatars. Écart le plus massif de la série Ludolac.
6. **Passerelle bois manquante (vue aérienne 28).** Photo : passerelle surélevée à garde-corps bleu reliant le dôme au parc, en arc de cercle. Rendu : absente, juste du dallage au sol.
7. **Anomalie de texture/ombre violette.** Vue aérienne 28, au sol près du chemin d'accès/parking (zone autour de x≈600-650, z≈600-650) : larges taches violet/magenta dans les zones d'ombre de la pelouse, nettement visibles au zoom, ne correspondant à aucun élément réel (devrait être vert sombre ombré). Bug de teinte d'ombre à corriger dans le matériau d'herbe/sol.
8. Bus et zone de stationnement (haut-droite de la photo 28) absents du rendu — mineur.

### Jet d'eau (30)

1. **Couleur de l'eau du lac trop grise.** Photo (zone calme, loin du jet) : #52a4c7. Rendu : #89a5b9. Moins saturé, moins bleu — cohérent avec l'écart constaté aussi côté plage/base de voile : l'eau du lac manque globalement de saturation turquoise sous ce ciel/heure.
2. **Forme du jet.** Photo : colonne fine et bien verticale sur presque toute la hauteur, bouquet d'embruns concentré uniquement en haut (+ arc-en-ciel). Rendu : nuage de particules large dès la base, moins net comme un jet unique et rectiligne. Fix : resserrer la dispersion des particules sur les 2/3 inférieurs du jet.
3. Hauteur et position du jet dans le cadre : bon accord avec la photo (le jet est bien centré, au-dessus de la ligne d'arbres, cohérent avec 19 m).
4. Pas de nuages dans le ciel du rendu (photo : quelques cumulus) — mineur.

### Base de voile (32, 33, 34)

1. **Couleur du bâtiment du club fausse.** Photo : bardage clair beige/crème (#a49c8c). Rendu : bardage gris foncé/ardoise (#444d56). Écart net et simple à corriger (teinte du matériau).
2. **Eau de la crique trop bleue et trop propre.** Photo (zone hors reflets) : brun-vert trouble (#979385), cohérent avec une crique peu brassée. Rendu : bleu saturé de piscine (#1f4462). Il faut une teinte d'eau spécifique pour cette zone abritée (plus trouble/verdâtre que le large du lac).
3. **Drapeau rouge géant hors d'échelle (photo 33).** Un aplat rouge uni occupe toute la hauteur du bord gauche du cadre — taille/position incohérentes avec un fanion de club normal ; ressemble à un prop (pavillon) mal dimensionné ou positionné à toucher la caméra. À vérifier et recaler.
4. **Catamarans sans voile.** Rendu : mâts, bômes et trampolines corrects, mais toile de voile absente (devrait être enroulée/visible sur la bôme comme en photo 32/34).
5. **Enseigne et signalétique du club absentes** (« Base de Voile Jean-Marie Savet », logos, banderoles « EF Voile ») — probablement un choix délibéré (pas de texte), à confirmer, sinon prévoir un panneau générique à la bonne échelle/couleur.
6. **Aucune foule / matériel au sol.** Photos 32/33 : des dizaines de kayaks, paddles, canoës colorés empilés au sol + groupe de personnes en gilet. Rendu : sol en pelouse nue, un seul voilier/quelques catamarans. Écart de densité d'objets/personnes, cohérent avec les autres sites.
7. Maisons du lotissement en arrière-plan (34) : modèle unique répété à l'identique plusieurs fois — manque de variété (mineur).

### Liste consolidée des corrections (par impact visuel décroissant)

1. **Densité de foule très insuffisante sur tous les sites d'été** (plage ≈(790,470), Ludolac ≈(600-650,490-590), base de voile ≈(-650,-320)) : photos bondées, rendu presque vide (quelques avatars). Augmenter fortement le nombre de personnages/objets au sol en préset « été plein ».
2. **Toboggan hélicoïdal du Ludolac (tour vers 618-650, 519-535) : rayon des boucles trop petit et trajectoire fausse.** Le tube doit s'écarter largement du mât et redescendre vers un bac de réception séparé avec tapis de sortie, au lieu de former une double hélice serrée retombant au pied de la tour.
3. **Eau des bassins du Ludolac trop pâle/délavée** (#91a4a6/#bae0e8 au lieu d'un turquoise saturé ~#6fb8cc) : resaturer le matériau d'eau de piscine.
4. **Eau du lac trop bleue/saturée dans les zones calmes et abritées** (crique base de voile ≈(-645,-310) : attendu brun-vert trouble #97938; jet d'eau ≈(154,112)/plage ≈(800,475) : attendu #52a4c7, rendu #89a5b9) : désaturer/réchauffer la teinte d'eau selon la zone (crique trouble vs plan d'eau ouvert).
5. **Bâtiment de la base de voile : couleur gris-ardoise (#444d56) au lieu de beige/crème (#a49c8c).**
6. **Parasols et serviettes de plage : aplats géométriques sans texture** — à remplacer par des meshes/texture tissu simples (plage ≈(790,470)).
7. **Sommet du mirador du toboggan fermé (cabine pleine, pas de garde-corps ni fanion)** au lieu d'une plateforme ajourée avec drapeau, comme en photo (≈(630,525)).
8. **Seconde structure de toboggan (bleu/blanc, escalier + terrasse à parasols) manquante** à l'ouest de la tour verte du Ludolac (≈(600-615,515-530)).
9. **Catamarans de la base de voile sans voile** (toile manquante sur la bôme) ≈(-655 à -700,-320 à -360).
10. **Drapeau rouge hors d'échelle/mal placé** dans la scène base de voile (vue ≈(-655,-330)) — prop à recaler ou redimensionner.
11. **Patch violet/magenta anormal dans les ombres au sol près de l'accès Ludolac** (≈(600-650,600-650)) : bug de teinte d'ombre sur le matériau herbe/sol.
12. **Passerelle bois surélevée manquante** reliant le dôme du Ludolac au parc (≈(595,570)).
13. **Jet d'eau : dispersion des embruns trop large dès la base** (≈(325,139)) ; resserrer en colonne fine avec bouquet concentré en haut.
14. Points de vue plage (21, 31) à utiliser avec les paramètres recalés de `vues-calees.json` pour toute vérification future depuis cet endroit (caméra d'origine posée dans l'eau).
15. Bus/zone de stationnement et files d'attente non représentés près du Ludolac (≈(650,650)) — mineur.
16. Enseignes/texte du club de voile absents (si voulu, prévoir panneau générique) — mineur, probablement volontaire.
17. Ciel sans nuages lors des rendus alors que les photos en montrent — dépend du préréglage météo utilisé, mineur.


## Tour 2 (18 décembre 2026) : corrections des deux rapports

Corrigé et revu en image : teinte de façade de la maison bleue moins saturée ; cerisier moins dense ; haie taillée
continue devant le voisin du nord côté avenue ; ombres violettes de l'orthophoto ramenées à un vert sombre de sous-bois
(terrain.js) ; toboggans du Ludolac en boucles amples ; second toboggan bleu et blanc (escalier, plate-forme, glissière
dans le bassin ludique). Affirmations du vérificateur écartées après contrôle : le garage existe (caché par le
camping-car), les volets de la maison bleue sont bien blancs, le pavillon du club de voile est déjà blanc crème (le point
de vue visait le hangar gris), le drapeau de plage proche de la caméra est à l'échelle, les piliers beiges du voisin sont
ceux de la photo. Restent : la foule de la plage en plein été (limitée pour la fluidité), la passerelle de bois complète
autour du dôme du Ludolac, la base de voile vue de l'eau (point de vue à recaler), la teinte de l'eau dans les criques.

## Tour 3 (18 décembre 2026) : écarts restants

Corrigé et revu en image : passerelle de bois sur pilotis tout autour du dôme du Ludolac (garde-corps, rampe vers
l'entrée) ; eau trouble vert brun dans les criques abritées et peu profondes (water.js : abri du vent × faible fond) ;
bâtiment de la base de voile vu de l'anse en bardage blanc crème (club.js), point de vue recalé depuis l'eau.
Gardé tel quel à la demande du propriétaire : la foule de la plage. Reste possible : l'aile rectangulaire du Ludolac
contre le dôme, les racks de kayaks et les Optimist à voiles de couleur alignés devant la base.
