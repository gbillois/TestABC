# Sources

Toutes les mesures du jeu viennent de sources publiques officielles. Ce qui n'en vient pas est marqué **À vérifier**.

## Le plan d'eau

| Donnée | Valeur retenue | Source |
| --- | --- | --- |
| Nom officiel | Lac de Vaivre, « plan d'eau de gravière » | IGN, BD TOPO V3, couche `plan_d_eau` |
| Contour, île | Polygone BD TOPO (85,9 ha, île de 0,23 ha) | IGN, BD TOPO V3 |
| Superficie | 86 ha | Agence de l'eau Rhône Méditerranée Corse (AERMC), [suivi 2023](https://rhone-mediterranee.eaufrance.fr/sites/sierm/files/lake_waterbody/43047/2023/rapport_vesoul_2023.pdf) |
| Volume | ~1,7 million de m³ | AERMC, suivi 2023 |
| Profondeur maximale | ~2 m (2,2 m mesurés en 2011) | AERMC, suivi 2023 et [synthèse 2011](https://www.rhone-mediterranee.eaufrance.fr/sites/sierm/files/lake_waterbody/43047/2011/Synthese_plansdeau_Vesoul_2011.pdf) |
| Niveau de l'eau | 215,70 m NGF, À vérifier. Le LiDAR voit l'eau à 214,00 m mais les rives à 216,45 m (médiane) : le survol a eu lieu lac abaissé. Niveau calé sur la photo n° 1 (grève de galets juste sous l'herbe). | IGN, RGE ALTI ; AERMC 2011 : « 215 m ». Aucune cote de retenue officielle publiée trouvée |
| Transparence (disque de Secchi) | 0,3 à 1,2 m selon la saison | AERMC, suivi 2023 |
| Température de l'eau | 10,4 °C au printemps, 21 à 25 °C l'été | AERMC, suivi 2023 |
| Création | 1976 à 1978 (déblais pour l'usine PSA) | AERMC, suivi 2023 |
| Alimentation | Infiltrations, sources, pluie. Trop-plein (moine) côté base de voile | AERMC, suivi 2023 |
| Orientation | Nord-ouest / sud-est, exposé aux vents | AERMC, suivi 2023 |
| Zones d'usage (voile, pêche, zones écologiques) | Plan « zone du lac » (Vesoul Agglo) reproduit dans le rapport | AERMC, suivi 2023, figure 4 |

**Bathymétrie : À vérifier.** Aucune carte de profondeur publique trouvée. Le fond est modélisé en gravière : talus de 14 m depuis la rive puis fond presque plat. Ce profil est calé pour retrouver exactement le volume (1,70 Mm³), la profondeur moyenne (1,97 m) et la profondeur maximale (2,14 m) officiels. Une carte bathymétrique de l'Agglo ou de la fédération de pêche permettrait de l'affiner.

## Relief, images, bâtiments, arbres

Toutes ces données viennent de l'IGN, via la Géoplateforme (data.geopf.fr), sous Licence Ouverte Etalab 2.0.

- **Relief :** RGE ALTI, avec un pas de 2 m autour du lac, 4 m jusqu'à la Motte de Vesoul et 30 m sur 24 km pour les vues lointaines.
- **Images du sol :** orthophotographie BD ORTHO.
- **Bâtiments :** emprise et hauteur réelles, d'après la BD TOPO V3 (couche `batiment`). La chapelle de la Motte y figure : 12,8 m de haut, sol à 376 m.
- **Arbres :** modèle numérique de hauteur du LiDAR HD (MNH). Chaque sommet de houppier devient un arbre à sa hauteur mesurée.
- **Tout est fait en code** (demande du 16 décembre 2026) : feuilles, écorce, branches, maisons, bateaux. Aucune image ni aucun modèle 3D téléchargé, même libre (CC0). Les vidéos et photos fournies par le propriétaire servent seulement de référence à regarder ; elles ne sont pas dans le dépôt.
- **Ouvrages :** BD TOPO (`construction_lineaire`). Un barrage de 25 m est relevé sur la dérivation du Durgeon, à l'est du lac.

## Faune et flore

| Donnée | Source |
| --- | --- |
| Roselières (phragmitaies) en massifs isolés, au nord-est et le long de la Vaugine. Saules blancs, frênes, aulnes | LPO Franche-Comté, [cahier des charges du refuge LPO du lac](https://cdnfiles2.biolovision.net/franche-comte.lpo.fr/userfiles/publications/CahierdeschargesRefugeLPOduLacdeVesoul-Vaivre.doc.pdf) (2008) |
| Essences d'arbres des rives : forêts galeries de saules blancs (Corine Biotopes 44.13), forêts de frênes et d'aulnes (44.3), saussaie de plaine (44.12), alignements, haies, parcs (84), plantations de feuillus (83.32). Ripisylve du barrage à la base de voile « dans un état médiocre avec une présence forte de l'Érable negundo » ; le long du Durgeon, « de gros spécimens ». Arboretum près de l'observatoire. Arbres de remplacement conseillés : érable (sauf negundo), frêne, orme. Le jeu en tire ses espèces : saule blanc, aulne, frêne, érable negundo au bord de l'eau ; érables, frênes, grands feuillus ailleurs. Peupliers (houppiers étroits du LiDAR) : À vérifier | LPO, même document (pages 4, 16 et 17) |
| Colonie de hérons cendrés sur l'île. Espèces les plus fréquentes : héron cendré, canard colvert, gallinule poule-d'eau | LPO, même document |
| Cygne tuberculé, foulque macroule et gallinule poule-d'eau nicheurs | INPN, fiche ZNIEFF « lac et plaine de Vesoul-Vaivre » |
| ZNIEFF 430002355, arrêté de protection de biotope (rives nord et est) | AERMC, suivi 2023 |
| Oiseaux du jeu (`src/lac/fauna.js`) d'après les IPA d'avril et mai 2008 : espèces présentes sur tous les points (étourneau, gallinule poule-d'eau, héron cendré, pigeon ramier) ou sur 75 % (colvert, corneille noire) ; les plus abondantes : héron cendré (62), hirondelle rustique (49), colvert (49), corneille noire (43), martinet noir (41), étourneau (37). Milan noir et sterne pierregarin parmi les nicheurs de la liste rouge, martin-pêcheur cité. Le nombre d'oiseaux affichés n'est pas un comptage | LPO, cahier des charges (2008), inventaire des oiseaux |
| Libellules : 37 espèces d'odonates, dont l'agrion de mercure (annexe I de la directive Habitats), l'agrion gracieux, l'agrion mignon et l'aeschne isocèle. Le jeu montre des agrions et des aeschnes près des rives, de mai à septembre, le jour | LPO, même document, insectes |
| Tailles et saisons des oiseaux (héron 90 à 100 cm, 1,80 m d'envergure ; colvert 58 cm ; poule-d'eau 33 cm ; hirondelle 18 cm ; milan noir 1,50 m d'envergure ; sterne 0,80 m) et dates de présence (hirondelles d'avril à septembre, martinets de mai à début août, milan noir de mars à août, sterne de mai à août, étourneaux en bandes l'hiver) : valeurs générales des guides d'oiseaux d'Europe, pas mesurées au lac. **À vérifier** | Guides d'identification ; à confirmer par la LPO Franche-Comté |
| Flore remarquable : butome en ombelle (protégé en Franche-Comté, NT), tulipe sauvage (protégée en France, VU, « plusieurs stations de plusieurs centaines de plantes […] en bordure de l'ancien cours du Durgeon »), pâturin des marais (NT, non montré). Mégaphorbiaies eutrophes (Corine 37.71) et mésotrophes (37.1), magnocariçaies, prairies de fauche inondables (80 % du site ; fauche à partir de mi-juillet) | LPO, même document, habitats, flore et plan de gestion |
| Emplacements des plantes dans le jeu (`src/lac/flora.js`) : touffes de butome dans 10 à 60 cm d'eau près des rives, taches de reine-des-prés, salicaire et laîches à la lisière de la ripisylve et le long du Durgeon, laîches autour du marais, cinq stations de tulipes le long du Durgeon actuel (l'ancien cours n'est pas tracé), fleurs des prés hors de la pelouse tondue de la base de voile. Choisis par le calcul, pas relevés. **À vérifier** | Déduits du document LPO ; pas de relevé de terrain |

## Lieux

- **Base de voile Jean-Marie Savet :** rive ouest. Fondée en 1981, gérée par le Club Nautique Haut-Saônois. Source : [Haute-Saône Tourisme](https://en.hautesaonetourisme.com/offers/base-de-voile-jean-marie-savet-vaivre-et-montoille-en-4910751/).
- **Plage, Ludolac, camping :** au sud-est, d'après la BD TOPO (toponymie) et l'orthophoto.
- **Jet d'eau :** visible sur l'orthophoto IGN (panache et ombre), au milieu du lac. Sa position est confirmée par deux photos de référence. Sa hauteur (18 m) est **À vérifier**.
- **Bouée jaune :** relevée sur la photo de référence n° 1. **À vérifier.**

## Moteur

L'eau (spectre de vagues FFT) et le ciel (atmosphère, nuages) viennent des modules de [Sierra Water](https://patch.gg/rehan/sierra-water) par Rehan : code sous licence MIT, contenus sous CC BY 4.0. Ils sont copiés dans `src/sierra/`, avec la licence, les crédits et le commit d'origine. Modifications :

- `sky.js` : l'observateur est placé à 214 m (lac de Vesoul) au lieu de 1,9 km ;
- `world.js` : réduit aux utilitaires génériques, sans la vallée fictive.

## Bateaux

- **Caravelle** (Jean-Jacques Herbulot, 1953, prame d'école en contreplaqué puis polyester) : 4,60 m de long, 1,80 m de large et 210 kg lège selon [techno-science.net](https://www.techno-science.net/fr/definitions/caravelle-deriveur) ; un autre article donne 1,70 m et 150 à 180 kg en polyester ([bateaux.com](https://www.bateaux.com/article/32455/la-caravelle-une-prame-ideale-pour-apprendre-la-voile)). Voilure : 12 m² en gréement bermudien. La répartition grand-voile 8,7 m² et foc 3,3 m², la hauteur du mât (6,4 m) et la bôme (2,9 m) sont **estimées**, faute de fiche de jauge. **À vérifier** (AS Caravelle).
- **Physique de la voile** (`src/lac/boat.js`) : modèle simplifié de jeu, coefficients de portance et de traînée d'une voile souple, traînée de coque calée pour plafonner vers la vitesse de carène (environ 5 nœuds pour 4,6 m). Ce n'est pas une polaire mesurée.
