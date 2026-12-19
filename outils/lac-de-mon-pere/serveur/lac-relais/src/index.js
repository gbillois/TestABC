// Relais multijoueur du lac de mon père : « Visiter avec ses amis ».
//
// Une partie = un code (8 caractères) = une « salle » en mémoire (Durable Object).
// Le relais ne fait que transmettre des positions, des numéros de phrases, les profils
// (surnom court filtré + numéro de personnage) et le monde de l'hôte (date, heure, ciel, vent)
// entre les joueurs d'une même salle. Il n'écrit rien sur disque, n'a pas de journaux
// et ne connaît aucun prénom. Les phrases sont une liste fermée ; seul le surnom est du texte.
//
// Tout l'état d'un joueur (place, profil, limites de débit) et le dernier monde de l'hôte vivent
// dans les pièces jointes des WebSockets (serializeAttachment) : rien dans les champs de l'instance,
// pour survivre à l'hibernation (l'objet peut être vidé de la mémoire entre deux messages).

const MAX_JOUEURS = 6;        // places 0..5 : rouge, bleu, vert, jaune, violet, orange
const NB_PHRASES = 64;        // au plus 64 phrases dans la liste du jeu (phrases + rendez-vous)
const NB_PERSOS = 8;          // personnages fixes du jeu (indices 0..7)
const NB_MODES = 6;           // 0 immobile, 1 marche, 2 nage, 3 vélo, 4 Rosalie, 5 bateau
const NB_ENGINS = 32;         // type de bateau ou de monture selon le mode (0..31)
const TAILLE_MAX = 220;       // caractères par message reçu
const POS_PAR_SECONDE = 15;   // positions acceptées par joueur et par seconde
const PHRASE_DELAI_MS = 1500; // délai minimal entre deux phrases d'un même joueur
const MONDE_DELAI_MS = 900;   // délai minimal entre deux mondes de l'hôte
const CODE = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{8}$/;
// bornes des positions (m) : tout le terrain du jeu autour du lac
const BORNES = { x: [-2600, 4000], y: [-40, 450], z: [-2200, 2400], r: [-7, 7] };

// Filtre simple, identique dans le jeu et le relais (accents et substitutions courantes).
function filtrerSurnom(v) {
  if (typeof v !== "string") return null;
  const p = v.normalize("NFC").trim().replace(/\s+/g, " ");
  if (!p) return ""; // sans surnom, on garde le nom de l'animal
  if (p.length < 2 || p.length > 16 || !/^[A-Za-zÀ-ÖØ-öø-ÿ0-9 _'-]+$/.test(p) || !/[A-Za-zÀ-ÖØ-öø-ÿ0-9]/.test(p)) return null;
  const simple = p.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[01345789]/g, c => ({ 0: "o", 1: "i", 3: "e", 4: "a", 5: "s", 7: "t", 8: "b", 9: "g" })[c]);
  const compact = simple.replace(/[^a-z]/g, "");
  if (/(connard|connasse|salope|salopard|encul|putain|pute|merde|batard|abruti|debile|idiot|ta?gueule|fuck|shit|bitch|nazi|negro|negre|bougnoule|salejuif)/.test(compact)
      || /(?:^|[^a-z])(con|cons|pd|fdp|ntm)(?:$|[^a-z])/.test(simple) || /^(con|cons|pd|fdp|ntm)$/.test(compact)) return null;
  return p;
}

// nombre fini ramené dans [min, max] et arrondi à 0,01 ; sinon null
const borne = (v, [min, max]) => typeof v === "number" && Number.isFinite(v) ? Math.round(Math.min(max, Math.max(min, v)) * 100) / 100 : null;
// entier dans [min, max] ; sinon null
const entier = (v, min, max) => Number.isInteger(v) && v >= min && v <= max ? v : null;
// nombre fini dans [min, max] (sans le ramener) ; sinon null
const dans = (v, min, max) => typeof v === "number" && Number.isFinite(v) && v >= min && v <= max ? v : null;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origines = (env.ORIGINES || "").split(",").map(s => s.trim()).filter(Boolean);
    const origine = request.headers.get("Origin") || "";

    if (url.pathname === "/") return new Response("Relais du lac : OK\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
    const m = url.pathname.match(/^\/salle\/([^/]+)$/);
    if (!m) return new Response("Introuvable", { status: 404 });
    if (request.headers.get("Upgrade") !== "websocket") return new Response("WebSocket attendu", { status: 426 });
    if (!origines.includes(origine)) return new Response("Origine refusée", { status: 403 });
    const code = m[1].toUpperCase();
    if (!CODE.test(code)) return new Response("Code invalide", { status: 400 });
    return env.SALLES.get(env.SALLES.idFromName(code)).fetch(request);
  },
};

// Pièce jointe d'un joueur : { s, hote, pseudo?, perso?, t0, n, ph, tm, monde? }
//   s place 0..5, hote créateur de la salle, pseudo/perso son profil (fixé au premier envoi),
//   t0/n fenêtre des positions, ph dernière phrase, tm dernier monde envoyé (hôte),
//   monde dernier monde de l'hôte, gardé pour les arrivants (passe à un autre joueur si l'hôte part).
export class Salle {
  constructor(ctx) { this.ctx = ctx; }

  async fetch(request) {
    const creer = new URL(request.url).searchParams.get("creer") === "1";
    const presents = this.presents();
    const [client, serveur] = Object.values(new WebSocketPair());

    // Une salle n'existe que tant qu'il y a quelqu'un dedans : un code ne sert plus une fois que tout le monde est parti.
    // Un refus n'entre pas dans la salle (WebSocket ordinaire, sans hibernation) : message, puis fermeture.
    const refuser = c => { serveur.accept(); serveur.send(JSON.stringify({ t: "refus", c })); serveur.close(c, c === 4004 ? "inconnu" : "pleine"); return new Response(null, { status: 101, webSocket: client }); };
    if (!presents.length && !creer) return refuser(4004);
    if (presents.length >= MAX_JOUEURS) return refuser(4001);
    this.ctx.acceptWebSocket(serveur);

    const pris = presents.map(([, a]) => a.s).sort((a, b) => a - b);
    let s = 0; while (pris.includes(s)) s++;
    const hote = creer && !presents.length; // celui qui crée la salle est l'hôte : son monde (date, heure, ciel, vent) est celui de tous
    serveur.serializeAttachment({ s, hote, t0: 0, n: 0, ph: 0, tm: 0 });
    serveur.send(JSON.stringify({ t: "bienvenue", s, hote, joueurs: pris }));
    for (const [, a] of presents) if (a.perso !== undefined) serveur.send(JSON.stringify({ t: "profil", s: a.s, pseudo: a.pseudo, perso: a.perso }));
    const monde = presents.find(([, a]) => a.monde)?.[1].monde;
    if (monde) serveur.send(JSON.stringify(monde));
    this.diffuser({ t: "arrive", s }, serveur);
    return new Response(null, { status: 101, webSocket: client });
  }

  lire(ws) { const a = ws.deserializeAttachment(); return a && Number.isInteger(a.s) ? a : null; }
  // joueurs en place : [ws, pièce jointe]
  presents(sauf) { return this.ctx.getWebSockets().filter(ws => ws !== sauf).map(ws => [ws, this.lire(ws)]).filter(([, a]) => a); }

  diffuser(obj, sauf) {
    const txt = JSON.stringify(obj);
    for (const [ws] of this.presents(sauf)) { try { ws.send(txt); } catch (e) {} }
  }

  async webSocketMessage(ws, data) {
    const a = this.lire(ws);
    if (!a) return;
    if (typeof data !== "string") return ws.close(1003, "illisible");
    if (data.length > TAILLE_MAX) return ws.close(1009, "trop long");
    let msg; try { msg = JSON.parse(data); } catch (e) { return ws.close(1003, "illisible"); }
    if (!msg || typeof msg !== "object") return;
    const s = a.s, now = Date.now();

    if (msg.t === "profil") {
      // surnom (facultatif, filtré) et personnage (numéro de la liste fermée), fixés au premier envoi
      if (a.perso !== undefined) return;
      const pseudo = filtrerSurnom(msg.pseudo), perso = entier(msg.perso, 0, NB_PERSOS - 1);
      if (pseudo === null || perso === null) { ws.send(JSON.stringify({ t: "profil_refuse" })); return; }
      a.pseudo = pseudo; a.perso = perso;
      ws.serializeAttachment(a);
      this.diffuser({ t: "profil", s, pseudo, perso }, null);
    } else if (msg.t === "p") {
      if (now - a.t0 > 1000) { a.t0 = now; a.n = 0; }
      if (a.n >= POS_PAR_SECONDE) return;
      a.n++; ws.serializeAttachment(a);
      const x = borne(msg.x, BORNES.x), y = borne(msg.y, BORNES.y), z = borne(msg.z, BORNES.z), r = borne(msg.r, BORNES.r);
      if (x === null || y === null || z === null || r === null) return;
      const m = entier(msg.m, 0, NB_MODES - 1) ?? 0, b = entier(msg.b, 0, NB_ENGINS - 1) ?? 0;
      this.diffuser({ t: "p", s, x, y, z, r, m, b }, ws);
    } else if (msg.t === "m") {
      const i = entier(msg.i, 0, NB_PHRASES - 1);
      if (i === null || now - a.ph < PHRASE_DELAI_MS) return;
      a.ph = now; ws.serializeAttachment(a);
      this.diffuser({ t: "m", s, i }, null);
    } else if (msg.t === "monde") {
      // le monde de l'hôte : mois 0..11, jour 1..31, heure 0..24, ciel 0..31, vent (direction 0..359°, force Beaufort 0..12)
      if (!a.hote || now - a.tm < MONDE_DELAI_MS) return;
      const mo = entier(msg.mo, 0, 11), j = entier(msg.j, 1, 31), h = dans(msg.h, 0, 24), c = entier(msg.c, 0, 31);
      const vd = dans(msg.vd, 0, 359), vf = dans(msg.vf, 0, 12); // vent arrondi à l'entier (degré, force)
      if (mo === null || j === null || h === null || c === null || vd === null || vf === null) return;
      a.tm = now;
      a.monde = { t: "monde", s, mo, j, h: Math.round(h * 100) / 100, c, vd: Math.round(vd), vf: Math.round(vf) };
      ws.serializeAttachment(a);
      this.diffuser(a.monde, ws);
    }
  }

  async webSocketClose(ws, code) {
    this.quitter(ws);
    try { ws.close(code === 1000 || (code >= 3000 && code <= 4999) ? code : 1000, "au revoir"); } catch (e) {}
  }

  async webSocketError(ws) { this.quitter(ws); }

  quitter(ws) {
    const a = this.lire(ws);
    if (!a) return;
    ws.serializeAttachment(null);
    this.diffuser({ t: "part", s: a.s }, ws);
    // Pas de migration d'hôte : le dernier monde reste pour les arrivants, confié au joueur restant de plus petite place.
    // Salle vide : plus aucune pièce jointe, le monde est oublié.
    if (!a.monde) return;
    const [suivant] = this.presents(ws).sort(([, p], [, q]) => p.s - q.s);
    if (suivant) { const b = suivant[1]; b.monde = a.monde; suivant[0].serializeAttachment(b); }
  }
}
