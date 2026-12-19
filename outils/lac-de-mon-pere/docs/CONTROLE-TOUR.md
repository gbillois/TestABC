# Contrôler le tour du lac

Les sources éditables sont dans `outils/lac-de-mon-pere`. Le jeu livré dans `lac-de-mon-pere` doit être reconstruit avec son propre script. Depuis la racine du dépôt, dans deux terminaux distincts, lancer d'abord

```sh
bash outils/lac-de-mon-pere/fabriquer.sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Puis lancer les vérifications dans le second terminal

```sh
cd outils/lac-de-mon-pere
node tools/controle-tour.cjs --geometrie
node tools/contacts.mjs
node tools/controle-mouvements.mjs
node tools/controle-vol.mjs
node tools/controle-chiens.mjs
node tools/controle-talus.mjs
node tools/controle-glissiere.mjs
node tools/controle-champ.mjs
node tools/controle-mailles.mjs
node tools/banc-faune/mesures.mjs
# Les étapes suivantes nécessitent Playwright avec Chromium disponible dans le chemin de modules de Node.
# LAC_URL peut désigner une autre instance locale du jeu compilé.
node tools/controle-tour.cjs
node tools/controle-tour.cjs --leger
node tools/controle-contacts.cjs
node tools/controle-contacts.cjs --leger
node tools/controle-lieux.cjs
node tools/controle-commandes.cjs
node tools/controle-commandes.cjs --tactile
node tools/controle-velo.cjs
node tools/controle-rosalie.cjs
node tools/controle-boucle.cjs
node tools/controle-boucle.cjs --leger
node tools/controle-demarrage.cjs
node tools/controle-zoom.cjs --leger
node tools/controle-horloge.cjs
node tools/controle-saisons.cjs
node tools/controle-vent.cjs
node tools/controle-vagues.cjs
node tools/controle-abords.cjs
node tools/controle-avenue.cjs
node tools/controle-embarquement.cjs
node tools/controle-embarquement.cjs --leger
node tools/controle-nage.cjs
node tools/controle-ludolac.cjs
node tools/controle-greve.cjs
node tools/controle-detail.cjs
node tools/controle-prairie.cjs
node tools/controle-motte.cjs
node tools/controle-miroir.cjs
node tools/controle-miroir.cjs --leger --classique
node tools/controle-charge.cjs --leger
node tools/controle-rendu.cjs --faible
node tools/controle-rendu.cjs --ancien-gpu --auto
export LAC_OUT=/tmp/lactour
node tools/tour-aerien.cjs --pied
python3 tools/comparer-tour.py
```

Le parcours à pied est accéléré dans une seule image du navigateur. Les passants en mouvement y sont écartés pour ne pas tester un coureur figé au milieu du chemin. Les portes, personnes au repos, obstacles et aménagements restent présents.

`controle-contacts.cjs` fait ensuite avancer les passants. Il teste les croisements dans les deux sens, y compris au sprint et à 10 images par seconde, les roues, la place du chien et les groupes. Les marches, vélos et rosalies guidés parcourent aussi les deux sens de la boucle entière devant les décors fixes. `contacts.mjs` isole les angles, les objets instanciés, les différences de niveau et le recul de la caméra.

Les deux derniers scripts partagent le même dossier de sortie. Le premier exporte les 981 stations du jeu chargé, 40 vues aériennes et, avec `--pied`, 99 vues au sol. Le second utilise les dépendances Python de `tools/bake.py`, conserve les tuiles dans `tools/.cache` et produit les planches de comparaison et `calage.csv`. Il ne réécrit aucune donnée du jeu. Le nord est en haut sur les vues aériennes. Le cadrage du rendu couvre **178 m** au niveau du lac. Les toits et les arbres, en perspective, peuvent paraître décalés vers les bords.

## Vérifier les balades

Choisir **Se promener → À vélo** ou prendre le vélo contre la rambarde devant la maison bleue. Au départ, les flèches dirigent le vélo. Maintenir **Freiner** après l'arrêt pour reculer doucement. **Automatique** rejoint le chemin, puis suit la boucle. La commande reste jaune pendant le guidage. Freiner met le guidage en pause et Avancer le relance. Appuyer à nouveau sur **Automatique** rend le guidon au joueur à la position courante. **Arrêter** fait descendre du vélo.

`controle-velo.cjs` essaie les commandes à la rambarde, sur trois tailles d'écran, et le retour sur la boucle depuis neuf lieux. `controle-boucle.cjs` intègre le déplacement du vélo et des promeneurs dans les deux sens par pas de 96 ms. Il relève les pertes de vitesse, les contacts, les plus grands déplacements et le nombre de passants actifs. Ces mesures portent sur la simulation. La cadence d'affichage se mesure séparément avec `controle-rendu.cjs`.

## Contrôle géométrique du 18 décembre 2026

Le repère métrique est celui de `tools/bake.py`, en Lambert 93. Le lac est à 215,70 m NGF. La trace d'origine a été établie dans [OpenStreetMap](https://www.openstreetmap.org/copyright) puis échantillonnée dans `promeneurs-osm.js`. Les déports et les largeurs de `chemin.js` viennent des vues de la [BD ORTHO de l'IGN](https://data.geopf.fr/wms-r?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetCapabilities) demandées à 20 cm par pixel. Les coupes utilisent la médiane de 13 profils transversaux sur 3,2 m de longueur. La mesure retient une bande claire de 2 à 4,9 m. La passerelle, la plage et le parvis de la base sont traités visuellement car plusieurs revêtements s'y confondent.

Sur **711 coupes retenues**, les écarts absolus entre la bande claire et les axes comparés sont les suivants.

| Grandeur | Moyenne | Médiane | 90e centile |
| --- | ---: | ---: | ---: |
| Axe initial issu d'OSM | 0,50 m | 0,30 m | 1,15 m |
| Axe recalé du jeu | 0,13 m | 0,10 m | 0,30 m |
| Largeur du jeu par rapport à la bande détectée | 0,20 m | 0,11 m | 0,47 m |

Ces chiffres mesurent le calage sur les images qui ont servi aux corrections. Une ombre, un tronc, un banc, un terre-plein clair et le choix du seuil de luminance influencent la mesure. Ils ne constituent pas une précision topographique. Les liaisons sous couvert sont interpolées. Les résultats peuvent changer avec le millésime des tuiles de l'IGN.

## Ce que vérifie le test

- Les arêtes des blocs calcaires, les normales des maisons, les marges et la surface nette du dallage découpé autour des quatre bassins.
- Le passage sur la boucle entière avec les commandes de marche, par petits pas. En parallèle, la hauteur, le masque du chemin et les obstacles à l'axe et à 80 cm de chaque côté, soit 58 860 points.
- L'impasse, le trajet du jardin au ponton, le barrage, les passerelles, la terrasse du snack et les approches du bord des quatre bassins. Le passage à la nage fait l'objet de contrôles séparés.
- Les troncs, la représentation des arbres au loin et de près, la position des fleurs et de l'herbe par rapport aux revêtements et la stabilité d'un échantillon de brins quand la caméra change de case. Les chiffres de végétation additionnent plusieurs observations des mêmes zones.

Ces contrôles complètent les vues en jeu. Ils ne détectent pas tous les contacts entre accessoires, les reflets ou une ombre instable.

## Version stabilisée du 18 décembre 2026

Essais réalisés dans Chromium sur le jeu compilé. Les déplacements et l'embarquement sont vérifiés en qualité haute et légère. Les captures de la revue visuelle ont été réalisées au fil des corrections, depuis 403 stations dans quatre directions.

| Parcours ou essai | Résultat observé |
| --- | --- |
| Boucle de 4 905,54 m | 34 300 pas simulés, 58 860 points contrôlés, 7 145 troncs vérifiés |
| Petit pont côté plage | 500 comparaisons entre le sol et le tablier, y compris au ras des deux garde-corps |
| Bouton Ponton depuis le jardin | 215,28 m parcourus, portail coulissé sur 6,11 m puis refermé |
| Passants | 10 scénarios de croisement à pied et 24 en balade guidée par niveau de qualité |
| Balades guidées | Boucle dans les deux sens à pied, à vélo et en rosalie |
| Départ en bateau | 9 embarcations testées, retour à pied et reprise de la Louisette |
| Fond de coque | Aucune fuite parmi les 12 842 pixels témoins de 18 vues par niveau de qualité |
| Démarrage en résolution variable | Aucun reflet vide sur 42 images avec 14 changements de résolution |

Le sens de refoulement du portail sur le côté sud est déduit de la place disponible le long du grillage. Les panneaux sont reconstitués. La validation des collisions porte sur les parcours et les configurations ci-dessus. La haie, les petits appentis en bois contre la maison, le pied des bâtiments, le parvis et les abords du barrage ont été repris depuis cette première campagne. L'emplacement précis des appentis sous la végétation reste une approximation.

## Autres données de référence

- [BD TOPO de l'IGN](https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetCapabilities) pour l'hydrographie, les routes et le bâti. Les petits bras sans polygone complet ont une largeur estimée.
- [LiDAR HD de l'IGN](https://geoservices.ign.fr/lidarhd) pour les hauteurs de couronnes et le relief des toitures. Voir `tools/cimes.py` et `tools/toitures.py`. Un sommet de houppier n'indique pas la position exacte du tronc. Pentes, ouvertures et couleurs non visibles sur les photos restent des interprétations.
- [Base de voile](https://www.vesoul.fr/sortir-bouger-se-divertir/espace-de-loisirs-du-lac/la-base-de-voile.html), [Ludolac](https://www.vesoul.fr/sortir-bouger-se-divertir/espace-de-loisirs-du-lac/le-ludolac.html), [tour du lac](https://www.vesoul.fr/sortir-bouger-se-divertir/espace-de-loisirs-du-lac/le-lac.html) et maquettes fournies avec les références. Les photographies privées restent hors du dépôt.

© IGN, Licence Ouverte 2.0. © contributeurs OpenStreetMap, ODbL.

## La Motte à pied

Dans **Aller à → La Motte**, la vue d'ensemble garde la chapelle et le lac dans le cadre. **Visiter le sommet à pied** place le joueur au débouché du belvédère. Les liens directs sont `?view=motte` et `?view=chapelle`.

La [fiche du site classé](https://www.donnees.franche-comte.developpement-durable.gouv.fr/infos_geo/fiches_cartes/sites/sites_fiches/Fiche_SC0190.pdf#page=2), la [vue aérienne IGN](https://data.geopf.fr/wms-r?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:2154&BBOX=936580,6730058,936780,6730258&WIDTH=1000&HEIGHT=1000&FORMAT=image%2Fjpeg), la [visite du sommet](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=47.6291867,6.1524444&heading=321&pitch=7) et les [photos de Haute-Saône Tourisme](https://en.hautesaonetourisme.com/offers/la-motte-vesoul-en-4912361/) servent de références visuelles. Les gravures, l'intérieur de la grotte, les hauteurs du mobilier et le dessin des grilles sont des interprétations. L'ouverture de la grotte et le dessous du belvédère sont modélisés séparément car le relief ne peut représenter un surplomb.

- `python3 tools/motte.py` produit `data/motte.bin` à partir des modèles de terrain et de hauteur du LiDAR HD IGN. Deux grilles emboîtées couvrent 288 m de côté au pas de 2 m et 120 m au pas de 50 cm. Le filtrage conserve 498 cimes, sans déduire une essence ou un nombre exact de troncs. Le relief fin et les matériaux de proximité ne sont activés qu'à l'approche du sommet.
- Les tracés de `src/lac/motte-traces.json` reprennent les chemins et la clôture [© contributeurs OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL, dont les objets [35234232](https://www.openstreetmap.org/way/35234232) et [1436387728](https://www.openstreetmap.org/way/1436387728). Les contours sont ajustés sur la BD ORTHO.
- `node tools/controle-motte.cjs` et sa variante `--leger` testent le trajet d'accès, les hauteurs de marche de la chapelle et de la grotte, les contacts de la terrasse et le raccord des 79 106 sommets de la géométrie rapprochée. Les mailles grossières masquées sous la grille centrale sont exclues de la comparaison.

## Du stade au square

La BD ORTHO de l'IGN donne les contours du skatepark, du city-stade et des stationnements. Les vues de rue permettent de distinguer les revêtements et le mobilier. Les gabarits des modules, la hauteur des panneaux, les teintes et l'occupation des places restent des estimations. Les images de rue servent de référence visuelle sans être intégrées aux textures du jeu.

- À l'extrémité de l'avenue du Lac, la [vue du carrefour](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=47.6338602,6.1064925&heading=157&pitch=-9) et la [vue vers l'abri](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=47.6335258,6.1067064&heading=89&pitch=-6) montrent des places perpendiculaires, un passage piéton, des conteneurs et un kiosque en bois.
- [Depuis le virage](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=47.6331101,6.1071921&heading=19&pitch=-6), on distingue la clôture du [terrain multisport](https://www.estrepublicain.fr/edition-de-vesoul-haute-saone/2019/03/21/football-handball-basket-ball-le-city-park-du-lac-inaugure-a-vaivre-et-montoille) à côté du [skatepark](https://www.estrepublicain.fr/culture-loisirs/2023/11/17/un-module-remplace-au-skate-park). Le [parking du stade](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=47.6330381,6.1077273&heading=184&pitch=-12) comprend des places bleues au niveau de la traversée. Une haie longe la courbe.
- Le square des immeubles a deux accès. Le [toboggan et les jeux à ressort](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=47.6321776,6.1128388&heading=171&pitch=-6) reposent sur une zone souple rouge. Les [balançoires et le filet](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=47.63189,6.1129279&heading=299&pitch=-7) sont sur la zone bleue.
- Au [Breuil](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=47.6322077,6.1146133&heading=313&pitch=-8), l'aire en grave sans cases visibles est délimitée par une lisse en bois. Elle se distingue de la chaussée, à laquelle les passages piétons sont réservés.

`node tools/controle-tour.cjs` et sa variante `--leger` éprouvent les deux portillons du square, l'accès au kiosque, la traversée du parking, l'enceinte des sports, les deux portes du city-stade et la table du skatepark à l'aller et au retour. `node tools/controle-avenue.cjs` vérifie également les appuis des véhicules.

## Depuis le sable et les pédalos

Dans « Aller à », choisir la plage. En s'approchant de l'eau sur le sable, « Nager » conduit en maillot jusqu'à une profondeur suffisante. Utiliser les flèches pour nager et tourner, Maj pour accélérer, E pour l'action proposée et Espace pour plonger ou remonter. Les commandes à l'écran offrent les mêmes actions. « Rejoindre la plage » apparaît près du sable. « Rentrer » reste disponible au large.

Avec chacun des deux pédalos, s'éloigner du quai jusqu'à avoir de l'eau libre et assez profonde à l'arrière. « Sauter du pédalo » laisse le bateau sur place. Pour remonter, revenir à la surface au milieu de la poupe. La direction du regard est libre.

L'essai `node tools/controle-nage.cjs` et sa variante `--leger` vérifient les trajets, la profondeur, les changements de tenue, les commandes tactiles et clavier ainsi que le retour par l'arrière sur huit caps par embarcation.

## Le Ludolac

« Aller à » dépose le promeneur face au panneau, sur le tour du lac. « Entrer dans le Ludolac » mène directement sur la dalle en maillot. Le bouton est disponible à moins de 5,40 m de la clôture ou du bâtiment principal, quelle que soit la direction du regard. À l'intérieur, longer la grille ou revenir près du pavillon ou de son annexe pour ressortir habillé au point de départ.

La limite sud-est suit la [clôture cartographiée par les contributeurs d’OpenStreetMap](https://www.openstreetmap.org/way/791456249) (ODbL). Le raccord côté chemin, la hauteur du grillage et les deux portails de service sont estimés d'après la BD ORTHO de l'IGN et les photos du parc. Il ne s'agit pas d'une limite cadastrale. Les quatre bassins, les jeux, leurs points d'implantation et les passerelles proviennent de la maquette fournie. Le modelé des petites sculptures reprend la description du guide.

On accède au grand bain par les quatre échelles. Les commandes de la nage et de la plongée sont celles de la plage. L'accès au bassin ludique et à la pataugeoire se fait par les margelles libres. Le personnage reste debout dans les 39 cm de la pataugeoire. En cours de baignade, « Rentrer » ramène sur la dalle en maillot.

`node tools/controle-ludolac.cjs` et sa variante `--leger` testent la séparation des allées, les collisions sur les deux faces de l'enceinte, les entrées, les tenues, les échelles, la profondeur et le retour. Les passerelles et la terrasse font également partie du parcours de `controle-tour.cjs`.

Depuis l'entrée en maillot, rejoindre la tour bleue et choisir « Monter au toboggan ». La montée se fait marche par marche. Maintenir ↑ pour accélérer. « Redescendre » permet de revenir par le même escalier en cours de montée ou après avoir profité de la vue. Au sommet, les flèches latérales servent à regarder le paysage. « Prendre le toboggan » mène à la glissière puis au bassin de réception. Nager vers son extrémité ou choisir « Sortir du bassin ».

La hauteur du plateau et l'axe du demi-tube reprennent la maquette. La partie immergée du toboggan, les fixations, les marches et les temps de glisse sont reconstitués. Le tracé de la coque, du filet d'eau, de l'assise et de la caméra est commun. `node tools/controle-glissiere.mjs` lit le modèle livré, contrôle l'emprise de la tour et rejoue les parcours jusqu'à la réception ou le retour au sol entre 20 et 120 Hz. Le test du Ludolac en navigateur vérifie en plus les commandes et la reprise de la nage.

## Le pré face au jet d’eau

Sur la [photographie aérienne de l’IGN](https://data.geopf.fr/wms-r?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:2154&BBOX=934019,6730258,934494,6730558&WIDTH=950&HEIGHT=600&FORMAT=image%2Fjpeg), le pré est ouvert entre le tour du lac et les jardins du Breuil. Le [cahier des charges du refuge LPO, secteur 8](https://cdnfiles2.biolovision.net/franche-comte.lpo.fr/userfiles/publications/CahierdeschargesRefugeLPOduLacdeVesoul-Vaivre.doc.pdf#page=16) décrit une strate herbacée et des arbustes. Il préconise des bandes tondues et une fauche en septembre. Ce document de 2008 donne une indication de gestion, sans garantir la date effective de coupe aujourd’hui.

Les limites des cinq bosquets ont été relevées sur la photo. `python3 tools/taillis.py` reprend le modèle de hauteur de l’IGN pour les compléter à partir de 282 points. Les positions des bouquets de graminées et le cycle de croissance sont simulés. Pour comparer le pré avant et après la fauche, suivre le chemin côté sud entre les points 474 et 580, en juin puis en octobre.

`node tools/controle-prairie.cjs` et sa variante `--leger` contrôlent l'altitude des racines, la bande laissée libre le long du chemin et la stabilité des tiges entre deux cellules et en rotation sur place. Les bouquets sont regroupés en un seul appel de dessin. Leur texture est calculée lors de la première approche du pré.

## Détails à distance et reflets

`node tools/controle-champ.mjs` balaie le tour du lac selon huit directions, avec trois vues dont une en plongée. Le moteur découpe les triangles du plan d'eau contre le champ de vision. Sur 23 520 vues, le lac seul est hors champ 6 133 fois. L'ancien contrôle par boîtes n'en éliminait que 567. Le test vérifie les cas écartés et les colonnes couvertes par les intersections de segments du plan d'eau et du volume visible.

Le Durgeon et les fossés proches peuvent demander le même miroir même si le lac est hors champ. Le second contrôle projette aussi les rives du cours d'eau à leur propre altitude, avant et après une rotation. À distance, le reflet des arbres utilise plus tôt les silhouettes de la même essence. La vue directe conserve ses portées.

`node tools/controle-miroir.cjs` compare le rendu recadré à celui d'un miroir entier au même instant, notamment avec un cours d'eau de chaque côté du chemin. L'option `--leger` sélectionne la qualité basse et `--classique` simule une carte sans `EXT_clip_control`. Les comparaisons portent sur le rendu de la scène avant le lissage temporel. Le test `controle-demarrage.cjs` vérifie séparément le renouvellement des reflets lors d'un changement de résolution.

Pour le stationnement, `node tools/controle-avenue.cjs` et sa variante `--leger` placent cinq camping-cars sur l'aire. Sur les huit vues de contrôle, le total des véhicules détaillés et simplifiés doit toujours être de 71. Le zoom depuis le lac doit rétablir les détails. Les contrôles de collision portent aussi sur les véhicules éloignés. L'emprise reste active quand les poignées, les feux et les jantes passent sous la taille d'un pixel.

## Le vol des mouettes

Pour les chercher, choisir la plage et regarder vers les pontons. Chaque [mouette rieuse](https://www.lpo.fr/decouvrir-la-nature/fiches-especes/fiches-especes/oiseaux/mouette-rieuse) a une envergure de 92 cm dans le modèle au repos. Deux articulations par aile permettent le vol battu et le plané. Les deux ailes et le corps partagent le même maillage. Le groupe entier se dessine en un seul appel par vue.

`node tools/controle-vol.mjs` examine 1 200 instants pour chacun des deux profils de rendu. Le contrôle porte sur l’envergure latérale, la course verticale des pointes, l’orientation du bec et le volume utilisé pour la visibilité du groupe. Les hérons, milans et sternes ont également un contrôle de symétrie des ailes et de séparation de la queue. Les trajectoires, les horaires de vol et les effectifs sont simulés.

## Talus et herbiers de la rive nord

Sur la [vue aérienne de l’anse nord (IGN)](https://data.geopf.fr/wms-r?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:2154&BBOX=934084,6731097,934401,6731256&WIDTH=1585&HEIGHT=795&FORMAT=image%2Fjpeg), une bande claire longe la pelouse par endroits. Le jeu y distingue les petits granulats, dont le contraste diminue à distance, des pierres en relief. Leurs positions individuelles sont simulées. L'image ne permet pas de reconnaître chaque bloc.

Les taches végétales en pleine eau sont localisées d’après la même image. Le [Conservatoire botanique national de Franche-Comté, p. 25](https://cbnfc-ori.org/sites/default/files/2024-01/Nappelachnille-N10_V6_WEB.pdf#page=25) signale *Vallisneria australis* dans le lac. En été, le jeu évoque ces herbiers avec de longs rubans verts visibles sous la surface. Les taches vues du ciel ne suffisent pas à déterminer l’espèce ni la densité de chaque peuplement. Pour les observer, approcher le virage nord-est en pédalo, s’arrêter en eau libre et utiliser **Sauter du pédalo**, puis **Plonger**.

`node tools/controle-talus.mjs` examine la ligne d’eau à partir du relief utilisé pour marcher. Le test relève **4 163 coupes** des berges hautes naturelles, tous les 50 cm, en cherchant le rivage par pas de 5 cm. L’écart absolu moyen au tracé BD TOPO vaut 17 cm, avec 95 % des coupes à 60 cm ou moins et un écart maximal de 1,60 m. Pour les 670 coupes de la grande courbe nord-est, la moyenne vaut 13 cm et le maximum 35 cm. Ces mesures décrivent la cohérence interne du jeu. Le niveau du lac réel varie et le contour IGN sert lui-même au calcul du relief.

Le même test isole l’effet du profilage sur le sentier, avant la pose des équipements. Les hauteurs des 60 471 points répartis sur l’axe et les bords restent inchangées. Les 782 pierres de la courbe sont réparties en 14 groupes. Leur contrôle sur grille est complété par `node tools/controle-greve.cjs` pour la marche sur les triangles dessinés et par `node tools/controle-nage.cjs` pour la vue immergée.

## Les haltes du sentier

Le premier coude de l’avenue du Lac retrouve [les deux](https://www.openstreetmap.org/node/6571232263) [bancs à dossier](https://www.openstreetmap.org/node/6571232269) orientés vers l’eau. La [banquette de l’aire de camping-cars](https://www.openstreetmap.org/node/6570429065) reste ouverte des deux côtés. Les deux tables en bois à la sortie de la passerelle côté plage reprennent les positions des nœuds OSM [9768567667](https://www.openstreetmap.org/node/9768567667) et [9768567668](https://www.openstreetmap.org/node/9768567668). Leur modèle, leur orientation et la largeur du sol stabilisé sont des estimations.

Sur la digue nord, deux élargissements visibles sur la [vue aérienne IGN](https://data.geopf.fr/wms-r?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:2154&BBOX=934084,6731097,934401,6731256&WIDTH=1585&HEIGHT=795&FORMAT=image%2Fjpeg) ont été interprétés comme des emplacements de bancs. La présence et le modèle exacts du mobilier restent à confirmer. Dix petits houppiers écartés par le filtre des grands arbres ont été replacés d’après les sommets du modèle numérique de hauteur à 50 cm. Le port étroit est une hypothèse. Deux autres jeunes arbres reprennent les positions relevées sur l’avenue.

Le contrôle du tour vérifie les quatre côtés de chaque meuble, soit 28 contacts, ainsi que l’alignement au nord et les deux arbres de l’avenue. Les pieds et les dalles laissent une empreinte sur le sol. Les collisions restent actives à toute distance.

## Éléments hors champ sur une petite carte graphique

Le relief utilise les limites en hauteur de chaque tuile, y compris les déformations des trottoirs et des rives. Le tri est recalculé dans la projection oblique du miroir. Une colline hors de la vue principale reste visible dans l’eau. Les brindilles et les gravillons se résorbent individuellement avant le retrait de leur groupe. La sélection des hautes herbes réserve une marge pour le vent, les mouvements de tête et le zoom.

`node tools/controle-miroir.cjs` examine les sommets indexés des boîtes, compare l’image filtrée à une référence sans ce tri et avec un miroir entier, puis vérifie la restitution de chaque état de visibilité. Tester aussi `--leger` et `--leger --classique` pour les cartes sans profondeur inversée.

## Raccords quand on change de niveau de détail

Ancien maillage du lac à quatre mètres, comparé aux points intermédiaires de la grille du jeu à deux mètres sur les limites intérieures des tuiles de 86 cases. Sur 7 011 échantillons, 234 écarts verticaux dépassaient 10 cm, dont 119 côté terre. Le plus grand écart atteignait 1,49 m. C’est une mesure des grilles avant les subdivisions locales des rives. Elle ne donne ni la hauteur apparente à l’écran, ni une erreur de levé IGN.

Les nouveaux maillages partagent leurs sommets et normales. Seuls changent les triangles intérieurs, selon la distance et la focale. Les cellules qui touchent un autre lot gardent chaque point de bord, jusqu’au pas de 12,5 cm des accotements. Le profil de marche et le fond des bassins restent indépendants de la distance à la caméra.

`node tools/controle-mailles.mjs` examine les deux profils, avec les accotements et cinq camping-cars. Le test exige les mêmes arêtes orientées en périphérie des trois niveaux, la même aire projetée pour les bassins ouverts, des normales unitaires et une erreur bornée sur les altitudes aux points de grille intérieurs. Il contrôle **32 112 segments** en mode léger et **38 064** en mode détaillé, comptés par côté de tuile. Entre les grilles, chaque côté doit coïncider exactement.

## Arbres au bord de l’écran

Pour chaque essence, le tri tient compte des extrémités des branches, du grossissement du feuillage à distance et de la flexion sous les rafales. Les arbres, les grandes herbes et la prairie partagent le même calcul du secteur visible. Il inclut la vue réfléchie, la rotation entre deux tris et le décalage d’un échantillon à l’autre du lissage temporel.

`node tools/controle-champ.mjs` déprojette **242 400 rayons** sur des écrans verticaux, carrés et panoramiques. Le test combine zoom, roulis et rotation à la limite du secteur déjà préparé. Il reproduit aussi un changement d’écran à diagonale constante. En jeu, `node tools/controle-tour.cjs` vérifie les limites des ramures sur huit orientations, dans le champ et dans le reflet.

## Lissage sur les cartes sans rendu flottant

Quand la cible 16 bits flottante avec anticrénelage 4× manque, le jeu conserve le rendu natif du navigateur et lit deux images successives en 8 bits par composante. Une seule passe plein écran les recale selon la rotation de la caméra. Le mélange diminue pendant les translations et rejette les couleurs disparues. Les images en mémoire restent celles du rendu brut. Un redimensionnement, un saut ou un fort changement de focale annule la reprise de l’image précédente.

Dans Chromium, simuler l’absence des extensions de couleur flottante et de profondeur inversée avec `node tools/controle-rendu.cjs --faible --ancien-gpu`. Ajouter `--direct` pour la référence. Les tests utilisent une fenêtre de 1 920 × 1 080 et un écran de rendu interne de 1 264 × 711 en profil minimal fixe. Ils mesurent séparément le débit et les écarts de luminance lors de rotations de ±0,12 pixel. Après deux déplacements de 26 m, le test vérifie la restitution de l’image brute sur une fenêtre de 128 × 64 pixels. La simulation ne mesure pas la vitesse d’un PC équipé d’une puce intégrée.

## Cygnes vus de loin

Les yeux et le lorum, entre le bec et l’œil, utilisent une partie distincte de la liste de triangles. La focale et la hauteur réelle du tampon déterminent si l’un des cygnes peut en montrer le détail. Sinon, le groupe conserve les formes du bec, du cou et des ailes avec **2 528 triangles** par oiseau. Le zoom rétablit les **6 099 triangles** du modèle intermédiaire. Les cygnes de près gardent **44 045 triangles** en qualité élevée. `node tools/controle-tour.cjs` vérifie le sillage, la séquence de zoom et le retour à la vue large.

## Charge mesurée sur le sentier et sur l’eau

`node tools/controle-charge.cjs --leger` utilise 25 cadrages de jour, cinq camping-cars, le profil léger fixe et une fenêtre large de 1 200 pixels. Chaque mesure comporte dix images de mise en place, puis six images avec les mises à jour et les réutilisations du miroir. Le test lit les compteurs WebGL du jeu, y compris les passes supplémentaires. Il ne capture pas l’écran pendant le relevé.

Sur ces mêmes cadrages, comparaison avec la révision `01ede84` du 19 décembre dans Chromium. Les personnages, le vent et les bateaux continuent de bouger. De petites variations restent possibles.

| Indicateur par image | 01ede84 | Avec les optimisations |
| --- | ---: | ---: |
| Appels de dessin, moyenne | 431 | 341 |
| Triangles, moyenne | 2 758 855 | 1 839 425 |
| Triangles, maximum | 7 894 800 | 3 964 893 |

Sur 24 des 25 vues, le nombre de triangles diminue. Le cadrage `midi` vers l’avenue du Lac conserve davantage de détail sur le relief à cette focale. Il passe de 2 831 571 à 2 853 114 triangles par image en moyenne (+0,8 %). Ces compteurs mesurent la charge géométrique. Le contrôle de débit en Full HD se lance séparément avec `node tools/controle-rendu.cjs --faible`.

Le miroir du lac adapte les détails des voitures à sa propre résolution. Les véhicules proches restent détaillés et la vue directe retrouve son état à la fin de chaque reflet. `node tools/controle-avenue.cjs` et sa variante `--leger` vérifient les 71 véhicules, leur visibilité dans les deux passes, le zoom et les collisions sur neuf cadrages.

Le mobilier de la plage et les deux montures garées conservent leurs détails à proximité et au zoom. À distance, les petites pièces du vélo et de la rosalie se regroupent. Les vitres et l’éclairage de la plage conservent leurs matériaux. `node tools/controle-detail.cjs` vérifie les bascules dans les deux sens et contrôle qu’une seule représentation est active.

## Chiens de promenade

La longueur de la foulée suit la distance réellement parcourue. À chaque appui, le pied garde ses coordonnées sur le sol pendant que le chien passe au-dessus. Le coude avant et le grasset arrière se plient en sens opposé. La laisse rejoint l’anneau du collier. Les cinq robes utilisent les mêmes 23 os et un seul maillage par chien.

`node tools/controle-chiens.mjs` vérifie les contacts, les flexions, les arrêts et le volume de visibilité sur une courbe en dévers à 20, 30, 60 et 120 images par seconde. `node tools/controle-contacts.cjs` vérifie aussi le croisement avec le maître et son chien dans le jeu.
