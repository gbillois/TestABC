# Backlog : Le lac de mon père

On avance petit à petit, une étape vérifiée à la fois. Statuts : **Fait**, **En cours**, **À faire**, **À vérifier** (donnée ou choix à confirmer).

Règle de qualité : chaque étape visuelle se termine par une comparaison avec les photos de référence (`docs/REFERENCES.md`). Un agent vérificateur, exigeant, relève les écarts chiffrés. On corrige jusqu'à ce qu'il valide.

## Étape 1 : le lac réel (version 0.1)

| # | Action | Statut |
| --- | --- | --- |
| 1.1 | Collecter les données officielles : AERMC, LPO, INPN, IGN | Fait |
| 1.2 | Préparation reproductible des données (`tools/bake.py`) : MNT sur 3 niveaux, orthophotos, contour, bâtiments | Fait |
| 1.3 | Bathymétrie calée sur le volume et les profondeurs officiels | Fait (carte réelle À vérifier) |
| 1.4 | Moteur : Three.js r180, spectre de vagues et ciel de Sierra Water, niveau d'eau à 215,70 m | Fait (niveau À vérifier) |
| 1.5 | Eau : vagues JONSWAP limitées par le fetch, abri des rives, risées, reflets, turbidité Secchi | Fait, réglages en cours avec les photos |
| 1.6 | Soleil réel au-dessus de Vesoul (date, heure, heure d'été) | Fait |
| 1.7 | Arbres à leur hauteur mesurée (LiDAR HD), peupliers colonnaires | Fait, première version |
| 1.7 bis | Arbres réalistes, tout en code (« on dirait de l'aquarelle », « garde tous les assets en code », pas de modèle CC0 ; 16 décembre 2026). Méthode des érables des Voyageurs du temps : six espèces (feuillu rond, grand feuillu, aulne, saule blanc, deux peupliers) qui poussent selon des règles de botanique (Léonard, angle d'or, latéraux alternes, tropismes), feuilles dessinées par le programme (limbe denté, lancéolé ou deltoïde, nervures, relief plié), rameaux en 3D sur les rameaux du bois, écorce procédurale, saisons, quatre niveaux de détail. Banc d'essai : `tools/banc-arbres/` | En cours |
| 1.8 | La Motte de Vesoul en 4 m, chapelle (BD TOPO), jet d'eau, bouée, cygnes | Fait, première version |
| 1.9 | Point de vue de la photo n° 1 et boucle avec l'agent vérificateur (passe 1 : 3/10 ; passes 2 à 5 : 6/10 ; point de vue recalé sur l'angle chapelle-jet d'eau). Passe 5 (16 décembre 2026), sur quatre photos : photo n° 1 6/10, roseaux 2/10, base de voile 3/10, ponton 2/10. Corrigé tout de suite : cadrages (roseaux 8 m plus près de l'eau et champ 37° ; base de voile 7 m plus près et horizon relevé ; ponton ramené sur la berge, cap 87°). Reste, par ordre d'effet : herbe tondue (brins de 5 à 8 cm, plus denses, couchés, taches de lumière), nuages plus gros à base grise (30 % du ciel au moins), ciel moins bleu, rive lointaine plus claire et bleutée (brume), arbres ronds plutôt qu'en colonnes, toits moins continus, ciel voilé pour la vue des roseaux, lumière de contre-jour en novembre. Passe 6 (même jour) : photo n° 1 6,5/10, roseaux 3/10, base de voile 4/10, ponton 3/10 ; pelouse de la photo n° 1 conforme (luminance 79 pour 81, verticalité des brins 1,41 pour 1,35). Fait ensuite : nuages plus gros et plus nombreux (couverture réglable, base grise, bords doux), préréglage « Gros cumulus » pour le ponton, ciel désaturé au zénith, Caravelle cachée tant qu'on n'est pas monté à bord. Reste : rive de la photo n° 1 à incliner de 3°, galets plus jaunes avec une ligne mouillée, vue des roseaux au format 16:9, roseaux au premier plan, berge herbeuse et ponton flottant, saison de novembre (arbres nus, feuilles mortes), exposition propre à chaque photo, brume sur la rive lointaine | En cours |

## Étape 2 : la rive et la vie du lac

| # | Action | Statut |
| --- | --- | --- |
| 2.1 | Roselières (phragmites) aux endroits relevés par la LPO et sur l'orthophoto (nord-est, île, anses) : touffes animées par le vent | À faire |
| 2.2 | Herbe en 3D près de la caméra (brins posés sur le relief, vent, brins secs, pâquerettes), grève de galets en relief, feuilles mortes en automne | En cours |
| 2.6 | Se promener sur le chemin qui fait le tour du lac : tracé des chemins et sentiers de la BD TOPO (IGN), marche guidée le long du chemin, bancs et pontons (demande du 16 décembre 2026) | À faire |
| 2.3 | Faune et flore d'après le document de la LPO (2008), tout en code : cygnes, colverts, poules d'eau, hérons (colonie et nids sur l'île, pêche au bord, vol cou replié), hirondelles, martinets, milans noirs, sternes, martin-pêcheur, corneilles, pigeons, étourneaux, libellules, selon la saison et l'heure (`src/lac/fauna.js`) ; butome, reine-des-prés, salicaire, laîches, tulipes sauvages, fleurs des prés fauchées en juillet (`src/lac/flora.js`). Reste : foulques, cygneaux au printemps, mouettes l'hiver, emplacements des plantes à vérifier | En cours |
| 2.4 | Sons, tout en code (synthèse de Sierra Water, `src/lac/audio.js`) : clapotis sur la rive, vent, feuillage, peupliers, roseaux, drisses de la base de voile, Caravelle (étrave, bulles, clapot, voile qui faseye), pluie d'orage ; gallinule, colvert, héron (île), pinson, fauvette, merle, rossignol, martinets, grenouilles, grillons selon la saison et l'heure. Foulques, cygnes et tonnerre : à faire | Fait, à vérifier à l'oreille |
| 2.5 | Ponton de cubes flottants de la base de voile (photo n° 2), catamarans sur la grève (photo n° 3) | En cours |
| 2.7 | Louisette, le petit canot vert du père (photo du 26 mai 2022), pédalos, ponton d'amarrage en bois, feuilles mortes | En cours |
| 2.8 | Huit nouvelles vues calées sur les photos du 16 décembre 2026 (cygne, roseaux du sud, chemin, Louisette, pédalo, en hauteur, amarrage, nuit) | Fait, à vérifier par l'agent |

## Étape 3 : les abords (vues satellites)

| # | Action | Statut |
| --- | --- | --- |
| 3.1 | Base de voile : bâtiment, ponton, cale de mise à l'eau, bateaux sur la pelouse | À faire |
| 3.2 | Plage, Ludolac, camping, chemin du tour du lac (3,5 km), bancs | À faire |
| 3.3 | Le barrage : l'ouvrage de la BD TOPO sur la dérivation du Durgeon, à l'est du lac (confirmé le 16 décembre 2026) | À faire |
| 3.4 | Le Durgeon et la Vaugine avec leur propre niveau d'eau | À faire |
| 3.5 | Toits et façades plus fidèles (pentes, tuiles), d'après l'orthophoto | À faire |
| 3.6 | Les maisons en face de l'aire de camping-cars et l'avenue (vidéo de référence fournie le 16 décembre 2026, regardée seulement, rien n'en est copié) : maisons à pignon, enduit clair (l'une bleu pâle : laquelle, À vérifier), muret blanc et clôture de bois, haies ; chaussée, passage piéton, zigzag jaune et poteau d'arrêt de bus, bordures, bornes, bacs à fleurs, lampadaires | En cours |
| 3.7 | Abords d'après Google Maps : non (pas d'accès et conditions d'utilisation qui interdisent d'en extraire des données) ; les données IGN, officielles et libres, sont plus précises. Photos des maisons attendues | Décidé |

## Étape 4 : la météo (comme dans un voyage dans le temps)

| # | Action | Statut |
| --- | --- | --- |
| 4.0 | Ciel « Beau, cumulus » : cumulus en volume vus du sol (base plate, sommets éclairés), reflétés dans le lac | Fait, première version |
| 4.1 | Saisons : feuillage (vert, jaune, nu), herbe, transparence de l'eau (efflorescences d'été) | À faire |
| 4.2 | Pluie sur l'eau (module de pluie de Sierra Water), orage, brume du matin, givre | À faire |
| 4.3 | Nuit : lune calculée (position et phase), clair de lune, lumières de Vaivre et de Vesoul, chapelle de la Motte éclairée ; vue « La nuit » | En cours |
| 4.3 bis | Barre de boutons ronds en haut à droite, comme dans Les Voyageurs du temps : saison (printemps, été, automne, hiver), temps qu'il fait (les huit ciels), moment (matin, midi, soir, nuit), son ; chaque appui passe au suivant et règle le panneau | Fait |
| 4.4 | Météo réelle d'une date passée (archives publiques de Météo-France), pour revivre un jour précis | À faire |
| 4.5 | Lac gelé (hivers froids) | À faire |

## Étape 5 : les vues lointaines

| # | Action | Statut |
| --- | --- | --- |
| 5.1 | Relief lointain étendu à 60 km (plateaux de Haute-Saône, ballons des Vosges par temps clair) | À faire |
| 5.2 | Perspective atmosphérique réaliste selon la visibilité | À faire |
| 5.3 | Arbres et bâtiments simplifiés au loin (Vesoul, Pusey, Frotey) | À faire |

## Étape 6 : naviguer

| # | Action | Statut |
| --- | --- | --- |
| 6.1 | Premier dériveur : la Caravelle (vue « À la barre de la Caravelle »). Vent apparent avec risées, portance et traînée de la voile, bôme sous le vent retenue par l'écoute (réglage automatique ou à la main), faseyement, dérive, gîte, ardent, échouage sur les rives, virements et empannages. Vue à la barre ou de poursuite (V), tableau de bord (vitesse, allure, amures, gîte). Essai à force 3 : 4 nœuds vent de travers, meilleur près vers 50° du vent réel. Dimensions publiques à vérifier (4,60 m, 1,70 à 1,80 m, 210 kg, 12 m²) ; répartition des voiles et hauteur du mât estimées | Fait |
| 6.1 bis | Caravelle : vérifier les dimensions sur une fiche de jauge (AS Caravelle), couleur et numéro de voile des bateaux de la base de Vesoul, foc et spi, équipier | À vérifier |
| 6.2 | Bateaux dont l'usage à Vesoul est attesté (liste fournie le 16 décembre 2026) : 420, 470, Laser Standard, Laser Radial, Optimist (attesté en 2007), Vaurien, Caravelle. S'y ajoute le catamaran Dart 16 de la photo n° 3. | Fait |
| 6.2 bis | Ordre de modélisation : lequel ton père menait-il en premier ? Proposition : Vaurien ou Caravelle (dériveurs d'école de club), puis 420 et 470, puis Laser | À vérifier avec toi |
| 6.3 | Respect des zones du plan du lac (voile en D1/D2, zones écologiques interdites) | À faire |
| 6.4 | Sillage et vagues de proue (modules de Sierra Water) | À faire |
| 6.5 | Commandes simples pour ton père : tablette, gros boutons | À faire |

## Étape 7 : publier et partager

| # | Action | Statut |
| --- | --- | --- |
| 7.1 | Créer une version du jeu dans une repo à part, publiée chez Cloudflare à l'adresse lac.billois.net (demande du 19 décembre 2026) | À faire |
| 7.2 | Visiter avec ses amis : multijoueur à 6 sur le modèle du Domaine des Pins (ABCDemo), messages fixes entre joueurs, joueurs visibles sur la carte, choix d'un nom et d'un personnage parmi 8, Créer / Rejoindre une partie (demande du 19 décembre 2026). Relais : `serveur/lac-relais/` (voir son `DEPLOIEMENT.md`) ; jeu : `src/lac/amis.js` | Fait, relais à mettre en ligne |

## Questions ouvertes

- Date et heure de la photo n° 1. La vidéo n° IMG_1649 date du 30 mai 2019.
- Position exacte du ponton de la photo n° 2.
- Quel bateau ton père menait, à quelle époque, sur quelle partie du lac (tu cherches).
- Cote normale officielle du lac (m NGF) : à demander à Vesoul Agglomération ou à la mairie de Vaivre-et-Montoille.
