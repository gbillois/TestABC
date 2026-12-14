# The Last Observatory — audit du 14 décembre 2026

**Verdict — OK avec réserves** pour le lancement à la demande. Le jeu reste une dépendance externe. Le dépôt TestABC contient la page de lancement et les commandes tactiles. Aucun fichier de Proxian n’y est recopié.

## Origine et intégrité

- [Proxian/the-last-observatory, révision 4f4ca6d](https://github.com/Proxian/the-last-observatory/tree/4f4ca6d1a798784b69b019a5ec6990ecf7976777). Quatre commits du 13 décembre 2026, un auteur, 43 fichiers suivis. GitHub indique une signature vérifiée sur cette révision. Projet très récent.
- Le dépôt ne fournit aucune licence générale autorisant la redistribution du jeu. Les notices de Three.js (MIT) et des polices (OFL) sont dans [THIRD_PARTY.txt](https://github.com/Proxian/the-last-observatory/blob/4f4ca6d1a798784b69b019a5ec6990ecf7976777/THIRD_PARTY.txt). Une reprise des fichiers dans TestABC nécessiterait de clarifier les droits avec l’auteur.
- Seule la version compilée est publiée. Sans sources de construction ni manifeste, une reconstruction indépendante est impossible. Analyse statique des modules minifiés, avec remise en forme du module principal. Aucun script de construction amont exécuté.
- Le chemin jsDelivr contient le SHA Git complet. Les SHA-256 calculés sur la révision figurent dans la carte d’importation de `index.html` pour les neuf modules JS et dans `touch.js` pour la CSS. Les navigateurs anciens peuvent ignorer l’intégrité des modules. Les images, polices et données binaires dépendent de la fidélité du CDN à la révision.
- Comparaison aux paquets npm officiels, installés en répertoire temporaire avec scripts désactivés. Les 12 fichiers WOFF et WOFF2 concordent octet pour octet avec @fontsource/cinzel et cormorant-garamond 5.3.1, manrope et ibm-plex-mono 5.3.2. La révision r180 et les diagnostics du moteur correspondent à three@0.180.0. Comparaison partielle pour Three.js car le moteur est fractionné et minifié avec le jeu.

## Réseau et données

- Aucun appel distant au chargement du lanceur. « Jouer en ligne » charge le jeu depuis le chemin jsDelivr autorisé par la CSP. Les imports dynamiques ciblent les modules de la version figée. Les appels fetch observés servent au préchargement et aux données d’éclairage du bâtiment et du vaisseau. Aucun XHR, WebSocket, beacon, service worker ou service de télémétrie relevé dans les modules du jeu.
- Le jeu instancie un worker à partir d’un programme embarqué via une URL blob ou data. Aucun appel à eval ou new Function repéré. La CSP exclut les scripts arbitraires en ligne et limite les destinations réseau. Le jeu s’exécute dans l’origine de TestABC et a donc accès à son stockage. Il n’est pas isolé dans une iframe.
- L’interface construit du HTML avec des gabarits internes. Les sauvegardes locales utilisent localStorage et les photos IndexedDB. L’import de fichier contrôle la taille (80 Mo), la signature de format, les champs de progression et les images PNG/WebP encodées. La lecture directe du stockage local est moins stricte que l’import de fichier.
- Essai Chromium en installation locale avec interception et annulation de toute requête non locale. Aucune sortie détectée au lancement, en exploration, dans le journal ou en mode photo. Un fichier JSON invalide contenant une balise image avec gestionnaire d’événement a été rejeté dans Settings → Saves. Aucun déclenchement observé. Un test de stockage local contenant cette chaîne a affiché le menu sans exécuter le contenu.
- Essai en ligne sous Chromium avec émulation tactile et WebGL logiciel. Contrôles vérifiés au début du jeu en paysage et après rotation en portrait. Ni la campagne entière ni des téléphones physiques n’ont été testés.

## Reproduire le test hors ligne

Depuis la racine de TestABC, préparer une copie de travail privée de la révision amont avant de couper le réseau.

```sh
git clone https://github.com/Proxian/the-last-observatory.git observatory/upstream
git -C observatory/upstream checkout --detach 4f4ca6d1a798784b69b019a5ec6990ecf7976777
python3 -m http.server 3000 --bind 127.0.0.1
```

Ouvrir http://127.0.0.1:3000/observatory/?local puis « Jouer hors ligne » et « New expedition ». Toucher la main pour lire la lettre, fermer, avancer avec le joystick tout en balayant la scène avec un second doigt. Relâcher les deux doigts et vérifier l’arrêt. Tester le journal, la photo via •••, le zoom, la rotation de l’écran et la pause. Pour tester la version en ligne, retirer `?local`.
