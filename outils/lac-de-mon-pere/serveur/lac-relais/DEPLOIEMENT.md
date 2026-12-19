# Relais du lac (« Visiter avec ses amis ») : déploiement

Le relais est un Cloudflare Worker avec un Durable Object (`Salle`). Une partie = un code
de 8 caractères = une salle en mémoire. Il transmet seulement des positions, des numéros
de phrases, les profils (surnom court filtré + numéro de personnage) et le monde de l'hôte
(date, heure, ciel, vent) entre 6 joueurs au maximum, n'écrit rien sur disque et n'a pas
de journaux. Aucun vrai prénom n'est demandé. Règles du protocole : plus bas.

## Prompt à donner à une IA qui gère Cloudflare

> Déploie un Cloudflare Worker sur mon compte, sans rien ajouter d'autre.
>
> **Source** : le dossier `outils/lac-de-mon-pere/serveur/lac-relais/` du dépôt TestABC.
> Il contient `wrangler.toml` et `src/index.js`. Ne modifie pas le code, sauf pour me
> signaler un problème.
>
> **Ce qu'il faut faire**
> 1. Lancer les tests : `npm test` dans ce dossier (Node 22 ou plus, aucune dépendance).
> 2. Déployer le Worker `lac-relais` avec `npx wrangler deploy` (dernière version de
>    wrangler), depuis le dossier `outils/lac-de-mon-pere/serveur/lac-relais/`. Garder exactement :
>    - le Durable Object `Salle` lié sous le nom `SALLES`, avec la migration
>      `new_sqlite_classes` (classe SQLite, compatible avec l'offre gratuite) ;
>    - la variable `ORIGINES = "https://gbillois.github.io,https://lac.billois.net"` ;
>    - `[observability] enabled = false`.
> 3. Rester sur l'offre gratuite **Workers Free**. Ne rien activer de payant.
> 4. Ne créer **aucun** autre service : pas de KV, D1, R2, Queues, Analytics Engine,
>    Logpush, Tail Workers, domaine personnalisé, route ni secret.
> 5. Vérifier dans le tableau de bord que les journaux du Worker (Workers Logs /
>    Observability) sont **désactivés**. Ne pas ouvrir de session `wrangler tail`.
> 6. Garder l'adresse publique `workers.dev` (pas de route sur un domaine).
>
> **Tests à faire après le déploiement**
> - `curl https://lac-relais.<sous-domaine>.workers.dev/` doit répondre « Relais du lac : OK ».
> - Une connexion WebSocket vers `wss://…/salle/ABCDEFGH?creer=1` avec l'en-tête
>   `Origin: https://gbillois.github.io` doit recevoir un message JSON
>   `{"t":"bienvenue","s":0,"hote":true,"joueurs":[]}`.
> - La même connexion avec `Origin: https://exemple.com` doit être refusée (HTTP 403).
>
> **À me rendre** : l'adresse exacte du Worker, sous la forme
> `wss://lac-relais.<sous-domaine>.workers.dev`, le résultat des trois tests, et la
> confirmation que les journaux sont désactivés et que rien de payant n'est activé.

Tests à la main (Node 22 ou plus a `WebSocket`, qui envoie l'en-tête `Origin` donné ici) :

```sh
curl https://lac-relais.gerome-billois.workers.dev/
node -e 'const w=new WebSocket("wss://lac-relais.gerome-billois.workers.dev/salle/ABCDEFGH?creer=1",{headers:{Origin:"https://gbillois.github.io"}});w.onmessage=e=>{console.log(e.data);w.close()};w.onerror=e=>console.log("erreur",e.message)'
curl -i -H "Upgrade: websocket" -H "Connection: Upgrade" -H "Sec-WebSocket-Version: 13" -H "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==" \
  -H "Origin: https://exemple.com" https://lac-relais.gerome-billois.workers.dev/salle/ABCDEFGH   # 403
```

## Ensuite, dans le jeu

L'adresse rendue doit être celle de `RELAIS_PROD` dans `src/lac/amis.js` :

```js
const RELAIS_PROD = "wss://lac-relais.gerome-billois.workers.dev";
```

Puis `bash outils/lac-de-mon-pere/fabriquer.sh` pour réécrire le jeu compilé.

## Tester en local

```sh
cd outils/lac-de-mon-pere/serveur/lac-relais
npx wrangler dev --ip 127.0.0.1 --port 8787 --var ORIGINES:http://127.0.0.1:8765
# dans un autre terminal, à la racine de TestABC (le jeu compilé est dans lac-de-mon-pere/) :
python3 -m http.server 8765 --bind 127.0.0.1
# puis ouvrir http://127.0.0.1:8765/lac-de-mon-pere/?relais=ws://127.0.0.1:8787
```

Le paramètre `?relais=` n'est accepté que sur `localhost` / `127.0.0.1`. Ouvrir deux onglets
pour jouer à deux : le premier crée la partie, le second tape le code affiché.

## Règles du relais (dans `src/index.js`)

- Connexions acceptées seulement depuis les sites listés dans `ORIGINES` ; `GET /` répond
  « Relais du lac : OK » ; 426 sans WebSocket, 403 origine refusée, 400 code invalide, 404 sinon.
- Code de salle : 8 caractères parmi `ABCDEFGHJKMNPQRSTUVWXYZ23456789`, `?creer=1` pour la créer.
  Une salle n'existe que tant qu'un joueur y est : sinon `{"t":"refus","c":4004}` puis fermeture 4004.
- 6 joueurs au plus (places 0..5, la plus petite libre) ; le septième reçoit `{"t":"refus","c":4001}`
  puis fermeture 4001. Le créateur est l'hôte ; pas de migration d'hôte.
  Un refus reste un WebSocket ordinaire (`accept()`, hors de la salle) : avec l'hibernation, la fermeture
  n'arrivait au client qu'après ~10 s (essai avec `wrangler dev`) ; ainsi elle arrive tout de suite.
- À l'arrivée : `{"t":"bienvenue","s":2,"hote":false,"joueurs":[0,1]}`, puis le profil de chaque joueur
  présent, puis le dernier monde de l'hôte ; les autres reçoivent `{"t":"arrive","s":2}`, puis
  `{"t":"part","s":2}` au départ.
- Profil : `{ "t": "profil", "pseudo": "Petit Panda", "perso": 3 }`, fixé au premier envoi valide.
  Surnom facultatif (vide : le jeu affiche le nom de la place), 2 à 16 caractères autorisés, filtre
  d'insultes identique à celui des Pins et du jeu (vérifié par les tests). Ce filtre ne garantit pas
  de bloquer toutes les insultes. `perso` : entier 0..7. Invalide : `{ "t": "profil_refuse" }`.
- Position : `{ "t": "p", x, y, z, r, m, b }`, 15 par seconde au plus, ramenée dans les bornes du lac
  (x −2600..4000, y −40..450, z −2200..2400, r −7..7) et arrondie à 0,01 ; `m` 0..5, `b` 0..31, sinon 0.
- Phrase : `{ "t": "m", "i": 0…63 }`, une toutes les 1,5 s, numéro de la liste du jeu. Jamais de texte libre.
- Monde (hôte seulement, une fois par 900 ms) : `{ "t": "monde", mo, j, h, c, vd, vf }` (mois 0..11,
  jour 1..31, heure 0..24 arrondie à 0,01, ciel 0..31, direction du vent 0..359 et force 0..12 arrondies
  à l'entier). Le dernier est donné aux arrivants, même après le départ de l'hôte, jusqu'à ce que la salle se vide.
- Tout message de plus de 220 caractères ferme la connexion (1009), du JSON illisible ou binaire
  aussi (1003) ; les types inconnus sont ignorés ; chaque message renvoyé est reconstruit
  uniquement à partir des champs validés.
- État : uniquement dans les pièces jointes des WebSockets (`serializeAttachment`) — place, profil,
  limites de débit et dernier monde (chez l'hôte, puis confié au joueur restant de plus petite place
  quand l'hôte part). Rien dans les champs de l'objet ni dans son stockage : tout survit à
  l'hibernation et disparaît avec le dernier joueur.
