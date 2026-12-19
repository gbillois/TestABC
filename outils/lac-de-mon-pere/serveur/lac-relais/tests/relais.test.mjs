// Tests du relais du lac : npm test (node --test tests/*.test.mjs), depuis serveur/lac-relais/
import { readFileSync, existsSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const source = readFileSync(new URL('../src/index.js', import.meta.url), 'utf8');
const { default: worker, Salle } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
const extraitFiltre = texte => texte.slice(texte.indexOf('function filtrerSurnom('), texte.indexOf('\n}', texte.indexOf('function filtrerSurnom(')) + 2);
const filtrer = vm.runInNewContext('(' + extraitFiltre(source) + ')');
// le client (écrit à part) : comparé seulement s'il existe et contient la fonction
const fichierClient = new URL('../../../src/lac/amis.js', import.meta.url);
const client = existsSync(fichierClient) ? readFileSync(fichierClient, 'utf8') : '';
const clientSansFiltre = !client ? 'src/lac/amis.js absent' : !client.includes('function filtrerSurnom(') ? 'filtrerSurnom absent de src/lac/amis.js' : false;

// horloge du relais, avancée à la main
let maintenant = 1e9;
Date.now = () => maintenant;
const attendre = ms => { maintenant += ms; };

class Socket {
  messages = []; attachment = null; closed = false; accepte = false;
  accept() { this.accepte = true; } // refus : WebSocket ordinaire, hors de la salle
  send(data) { this.messages.push(JSON.parse(data)); }
  serializeAttachment(data) { this.attachment = structuredClone(data); }
  deserializeAttachment() { return structuredClone(this.attachment); }
  close(code) { this.closed = true; this.code = code; }
}
function salleAvec(...sockets) {
  const ctx = { getWebSockets: () => sockets.filter(ws => !ws.closed), acceptWebSocket: ws => sockets.push(ws) };
  return { salle: new Salle(ctx), ctx };
}
function joueur(s, plus = {}) { const ws = new Socket(); ws.serializeAttachment({ s, hote: false, t0: 0, n: 0, ph: 0, tm: 0, ...plus }); return ws; }
const envoyer = (salle, ws, message) => salle.webSocketMessage(ws, JSON.stringify(message));
// Response et WebSocketPair des Workers, imités le temps d'un test
async function avecPaire(fn) {
  const R = globalThis.Response, P = globalThis.WebSocketPair;
  globalThis.Response = class { constructor(body, options) { Object.assign(this, options); } };
  globalThis.WebSocketPair = class { constructor() { const serveur = new Socket(); this[0] = { serveur }; this[1] = serveur; } };
  try { await fn(); } finally { globalThis.Response = R; globalThis.WebSocketPair = P; }
}
const entrer = async (salle, code = 'ABCDEFGH', creer = true) => (await salle.fetch(new Request(`https://test/salle/${code}${creer ? '?creer=1' : ''}`))).webSocket.serveur;
const MONDE = { t: 'monde', mo: 6, j: 14, h: 15.5, c: 3, vd: 270, vf: 4 };

test('filtre des surnoms : variantes et texte non autorisé refusés', () => {
  for (const nom of ['', 'Petit Panda', 'Dédé', 'Constance', 'Lucas', 'Léo-42', "L'ours"]) assert.equal(filtrer(nom), nom);
  assert.equal(filtrer('  Petit   Panda  '), 'Petit Panda');
  for (const nom of ['a', '--', 'a'.repeat(17), '<img src=x>', 'c0nn4rd', 'C O N N A R D', 'sàlope', 'p.d', 'P D', 'ta gueule', 'merde', 'FDP', null, 42]) assert.equal(filtrer(nom), null, String(nom));
});

test('filtre identique dans le jeu (src/lac/amis.js) et le relais', { skip: clientSansFiltre }, () => {
  assert.equal(extraitFiltre(client), extraitFiltre(source));
});

test('Worker : santé, 404, 426, origine refusée, code invalide, salle par code', async () => {
  const vus = [];
  const env = { ORIGINES: 'https://gbillois.github.io, https://lac.billois.net', SALLES: { idFromName: n => n, get: id => ({ fetch: () => { vus.push(id); return 'salle ' + id; } }) } };
  const ws = (chemin, origine = 'https://lac.billois.net') => new Request('https://relais' + chemin, { headers: { Upgrade: 'websocket', Origin: origine } });
  const sante = await worker.fetch(new Request('https://relais/'), env);
  assert.equal(sante.status, 200);
  assert.equal(await sante.text(), 'Relais du lac : OK\n');
  assert.equal((await worker.fetch(ws('/ailleurs'), env)).status, 404);
  assert.equal((await worker.fetch(new Request('https://relais/salle/ABCDEFGH', { headers: { Origin: 'https://lac.billois.net' } }), env)).status, 426);
  assert.equal((await worker.fetch(ws('/salle/ABCDEFGH', 'https://exemple.com'), env)).status, 403);
  assert.equal((await worker.fetch(ws('/salle/ABCDEFGH', ''), env)).status, 403);
  assert.equal((await worker.fetch(ws('/salle/ABCDEFGH'), { ...env, ORIGINES: '' })).status, 403);
  for (const code of ['ABCDEFG', 'ABCDEFGHJ', 'ABCDEFGI', 'ABCDEFG0', 'ABCD-EFG']) assert.equal((await worker.fetch(ws('/salle/' + code), env)).status, 400, code);
  assert.equal(await worker.fetch(ws('/salle/abcdefgh?creer=1', 'https://gbillois.github.io'), env), 'salle ABCDEFGH');
  assert.deepEqual(vus, ['ABCDEFGH']);
});

test('salle inconnue sans « creer » : refus 4004', () => avecPaire(async () => {
  const { salle } = salleAvec();
  const ws = await entrer(salle, 'ABCDEFGH', false);
  assert.deepEqual(ws.messages, [{ t: 'refus', c: 4004 }]);
  assert.equal(ws.code, 4004);
  assert.equal(ws.accepte, true);
  assert.equal(ws.attachment, null);
  assert.equal(salle.ctx.getWebSockets().length, 0, "le refusé n'entre pas dans la salle");
}));

test('bienvenue avec hôte, profils et arrivée ; septième joueur refusé (4001)', () => avecPaire(async () => {
  const { salle } = salleAvec(), joueurs = [];
  for (let i = 0; i < 6; i++) {
    const ws = await entrer(salle);
    assert.deepEqual(ws.messages[0], { t: 'bienvenue', s: i, hote: i === 0, joueurs: Array.from({ length: i }, (_, k) => k) });
    assert.deepEqual(ws.messages.slice(1), Array.from({ length: i }, (_, k) => ({ t: 'profil', s: k, pseudo: 'Ami ' + k, perso: k })));
    for (const autre of joueurs) assert.deepEqual(autre.messages.pop(), { t: 'arrive', s: i });
    joueurs.push(ws); ws.messages.length = 0;
    await envoyer(salle, ws, { t: 'profil', pseudo: 'Ami ' + i, perso: i });
    for (const j of joueurs) j.messages.length = 0;
  }
  const septieme = await entrer(salle);
  assert.deepEqual(septieme.messages, [{ t: 'refus', c: 4001 }]);
  assert.equal(septieme.code, 4001);
  assert.equal(joueurs[0].messages.length, 0, "personne n'est prévenu d'un refus");
}));

test('place libérée réutilisée (la plus petite), départ annoncé', () => avecPaire(async () => {
  const { salle } = salleAvec();
  const [a, b, c] = [await entrer(salle), await entrer(salle), await entrer(salle)];
  await salle.webSocketClose(b, 1000); b.closed = true;
  assert.equal(b.attachment, null);
  assert.deepEqual(a.messages.pop(), { t: 'part', s: 1 });
  assert.deepEqual(c.messages.pop(), { t: 'part', s: 1 });
  const d = await entrer(salle);
  assert.deepEqual(d.messages[0], { t: 'bienvenue', s: 1, hote: false, joueurs: [0, 2] });
  await salle.webSocketError(a); a.closed = true;
  assert.deepEqual(c.messages.pop(), { t: 'part', s: 0 });
  assert.deepEqual((await entrer(salle)).messages[0], { t: 'bienvenue', s: 0, hote: false, joueurs: [1, 2] }, "pas de nouvel hôte");
}));

test('profil : filtré, champs en trop retirés, diffusé à tous, puis fixe', async () => {
  const a = joueur(0), b = joueur(1), { salle } = salleAvec(a, b);
  await envoyer(salle, a, { t: 'profil', pseudo: ' Petit   Panda ', perso: 5, secret: 'non transmis', s: 4 });
  const profil = { t: 'profil', s: 0, pseudo: 'Petit Panda', perso: 5 };
  assert.deepEqual(a.messages.pop(), profil, "l'émetteur le reçoit aussi");
  assert.deepEqual(b.messages.pop(), profil);
  await envoyer(salle, a, { t: 'profil', pseudo: 'Autre nom', perso: 2 });
  await envoyer(salle, a, { t: 'profil', pseudo: 'Petit Panda', perso: 5 });
  await envoyer(salle, a, { t: 'profil', pseudo: 'merde', perso: 1 });
  assert.equal(a.messages.length + b.messages.length, 0, 'profil fixé au premier envoi');
  assert.equal(a.attachment.pseudo, 'Petit Panda');
  // surnom vide : le jeu affiche le nom de la place
  const c = joueur(2), { salle: s2 } = salleAvec(c);
  await envoyer(s2, c, { t: 'profil', pseudo: '   ', perso: 0 });
  assert.deepEqual(c.messages.pop(), { t: 'profil', s: 2, pseudo: '', perso: 0 });
});

test('profil invalide refusé sans diffusion ni stockage, puis nouvel essai possible', async () => {
  for (const modif of [{ pseudo: 'C0NN4RD' }, { pseudo: 'a'.repeat(17) }, { pseudo: '<b>x</b>' }, { pseudo: 42 }, { pseudo: undefined }, { perso: 8 }, { perso: -1 }, { perso: 1.5 }, { perso: '3' }, { perso: undefined }]) {
    const a = joueur(0), b = joueur(1), { salle } = salleAvec(a, b), avant = structuredClone(a.attachment);
    await envoyer(salle, a, { t: 'profil', pseudo: 'Lou', perso: 3, ...modif });
    assert.deepEqual(a.messages, [{ t: 'profil_refuse' }], JSON.stringify(modif));
    assert.deepEqual(b.messages, []);
    assert.deepEqual(a.attachment, avant);
    await envoyer(salle, a, { t: 'profil', pseudo: 'Lou', perso: 3 });
    assert.deepEqual(b.messages.pop(), { t: 'profil', s: 0, pseudo: 'Lou', perso: 3 });
  }
});

test('positions : bornes du lac, arrondi 0,01, m et b hors liste ramenés à 0, champs en trop retirés', async () => {
  const a = joueur(2), b = joueur(0), { salle } = salleAvec(a, b);
  await envoyer(salle, a, { t: 'p', x: 99999, y: -100, z: 2400.004, r: 1.23456, m: 5, b: 31, nom: 'x', s: 0 });
  assert.deepEqual(b.messages.pop(), { t: 'p', s: 2, x: 4000, y: -40, z: 2400, r: 1.23, m: 5, b: 31 });
  await envoyer(salle, a, { t: 'p', x: -99999, y: 999, z: -99999, r: -99, m: 6, b: 32 });
  assert.deepEqual(b.messages.pop(), { t: 'p', s: 2, x: -2600, y: 450, z: -2200, r: -7, m: 0, b: 0 });
  await envoyer(salle, a, { t: 'p', x: 1.005, y: 2, z: 3, r: 0, m: 1.5, b: '3' });
  assert.deepEqual(b.messages.pop(), { t: 'p', s: 2, x: 1, y: 2, z: 3, r: 0, m: 0, b: 0 });
  await envoyer(salle, a, { t: 'p', x: 1, y: 2, z: 3, r: 0 });
  assert.deepEqual(b.messages.pop(), { t: 'p', s: 2, x: 1, y: 2, z: 3, r: 0, m: 0, b: 0 }, 'm et b absents : 0');
  for (const faux of [{ x: 'a' }, { y: null }, { z: Infinity }, { r: undefined }]) await envoyer(salle, a, { t: 'p', x: 0, y: 0, z: 0, r: 0, ...faux });
  assert.equal(b.messages.length, 0, 'nombre manquant : message ignoré');
  assert.equal(a.messages.length, 0, "pas renvoyé à l'émetteur");
});

test('positions : 15 par seconde au plus, fenêtre d\'1 s', async () => {
  attendre(5000);
  const a = joueur(0), b = joueur(1), { salle } = salleAvec(a, b);
  for (let i = 0; i < 30; i++) await envoyer(salle, a, { t: 'p', x: i, y: 0, z: 0, r: 0 });
  assert.equal(b.messages.length, 15);
  attendre(1001);
  await envoyer(salle, a, { t: 'p', x: 0, y: 0, z: 0, r: 0 });
  assert.equal(b.messages.length, 16);
});

test('phrases : 0..63, à tous émetteur compris, une toutes les 1,5 s', async () => {
  attendre(5000);
  const a = joueur(0), b = joueur(1), { salle } = salleAvec(a, b);
  await envoyer(salle, a, { t: 'm', i: 64 }); await envoyer(salle, a, { t: 'm', i: -1 }); await envoyer(salle, a, { t: 'm', i: '2' });
  assert.equal(b.messages.length, 0);
  await envoyer(salle, a, { t: 'm', i: 63, texte: 'libre' });
  assert.deepEqual(b.messages.pop(), { t: 'm', s: 0, i: 63 });
  assert.deepEqual(a.messages.pop(), { t: 'm', s: 0, i: 63 });
  attendre(1400); await envoyer(salle, a, { t: 'm', i: 1 });
  assert.equal(b.messages.length, 0, 'trop tôt');
  attendre(100); await envoyer(salle, a, { t: 'm', i: 1 });
  assert.deepEqual(b.messages.pop(), { t: 'm', s: 0, i: 1 });
});

test("monde : hôte seulement, bornes, reconstruit, 1 / 900 ms, gardé pour l'arrivant", () => avecPaire(async () => {
  attendre(5000);
  const { salle } = salleAvec();
  const hote = await entrer(salle), invite = await entrer(salle);
  hote.messages.length = 0; invite.messages.length = 0;
  await envoyer(salle, invite, MONDE);
  assert.equal(hote.messages.length, 0, 'un invité ne change pas le monde');
  for (const faux of [{ mo: 12 }, { mo: 1.5 }, { j: 0 }, { j: 32 }, { h: 24.01 }, { h: -1 }, { h: '12' }, { c: 32 }, { c: 0.5 }, { vd: 360 }, { vd: -1 }, { vf: 13 }, { vf: NaN }, { vd: undefined }])
    await envoyer(salle, hote, { ...MONDE, ...faux });
  assert.equal(invite.messages.length, 0, 'valeurs hors bornes refusées');
  await envoyer(salle, hote, { ...MONDE, h: 15.4567, vd: 270.4, vf: 3.6, texte: 'non', s: 3 });
  const attendu = { t: 'monde', s: 0, mo: 6, j: 14, h: 15.46, c: 3, vd: 270, vf: 4 };
  assert.deepEqual(invite.messages.pop(), attendu);
  assert.equal(hote.messages.length, 0, "pas renvoyé à l'hôte");
  attendre(899); await envoyer(salle, hote, { ...MONDE, h: 16 });
  assert.equal(invite.messages.length, 0, 'trop tôt');
  attendre(1); await envoyer(salle, hote, MONDE);
  const dernier = invite.messages.pop();
  assert.deepEqual(dernier, { t: 'monde', s: 0, mo: 6, j: 14, h: 15.5, c: 3, vd: 270, vf: 4 });
  const arrivant = await entrer(salle);
  assert.deepEqual(arrivant.messages.at(-1), dernier, "dernier monde envoyé à l'arrivant");
  assert.equal(arrivant.messages[0].hote, false);
}));

test("l'hôte part : son monde reste pour les arrivants ; salle vide : tout est oublié", () => avecPaire(async () => {
  attendre(5000);
  const { salle } = salleAvec();
  const hote = await entrer(salle), b = await entrer(salle), c = await entrer(salle);
  await envoyer(salle, hote, MONDE);
  await salle.webSocketClose(hote, 1001); hote.closed = true;
  assert.equal(hote.code, 1000, 'code de fermeture ramené à 1000');
  const d = await entrer(salle);
  assert.deepEqual(d.messages.at(-1), { ...MONDE, s: 0 });
  assert.deepEqual(d.messages[0], { t: 'bienvenue', s: 0, hote: false, joueurs: [1, 2] });
  await envoyer(salle, d, { ...MONDE, mo: 1 });
  assert.equal(b.messages.filter(m => m.t === 'monde' && m.mo === 1).length, 0, "pas de nouvel hôte");
  await salle.webSocketClose(b, 1000); b.closed = true; // le monde passe encore d'un joueur à l'autre
  const e = await entrer(salle);
  assert.deepEqual(e.messages.at(-1), { ...MONDE, s: 0 });
  for (const ws of [c, d, e]) { await salle.webSocketClose(ws, 1000); ws.closed = true; }
  assert.equal((await entrer(salle, 'ABCDEFGH', false)).code, 4004, 'salle vide : code inconnu');
  const nouveau = await entrer(salle);
  assert.deepEqual(nouveau.messages, [{ t: 'bienvenue', s: 0, hote: true, joueurs: [] }], 'plus de monde en cache');
}));

test("hibernation : limites, profils et monde survivent à un nouvel objet Salle", () => avecPaire(async () => {
  attendre(5000);
  const premier = salleAvec(), salle = premier.salle;
  const hote = await entrer(salle), b = await entrer(salle);
  await envoyer(salle, hote, { t: 'profil', pseudo: 'Hôte', perso: 1 });
  await envoyer(salle, hote, MONDE);
  await envoyer(salle, hote, { t: 'm', i: 3 });
  for (let i = 0; i < 10; i++) await envoyer(salle, hote, { t: 'p', x: i, y: 0, z: 0, r: 0 });
  b.messages.length = 0;
  const reveillee = new Salle(premier.ctx); // l'objet a été vidé de la mémoire, les WebSockets restent
  for (let i = 0; i < 10; i++) await envoyer(reveillee, hote, { t: 'p', x: i, y: 0, z: 0, r: 0 });
  assert.equal(b.messages.length, 5, 'la fenêtre des positions continue');
  await envoyer(reveillee, hote, { t: 'm', i: 4 }); await envoyer(reveillee, hote, MONDE);
  assert.equal(b.messages.length, 5, 'délais des phrases et du monde conservés');
  const c = await entrer(reveillee);
  assert.deepEqual(c.messages, [
    { t: 'bienvenue', s: 2, hote: false, joueurs: [0, 1] },
    { t: 'profil', s: 0, pseudo: 'Hôte', perso: 1 },
    { ...MONDE, s: 0 },
  ]);
}));

test('messages : trop long 1009, illisible ou binaire 1003, types inconnus ignorés, fermés ignorés', async () => {
  const a = joueur(0), b = joueur(1), { salle } = salleAvec(a, b);
  await salle.webSocketMessage(a, JSON.stringify({ t: 'm', i: 1, x: 'x'.repeat(220) }));
  assert.equal(a.code, 1009);
  const c = joueur(0), { salle: s2 } = salleAvec(c);
  await s2.webSocketMessage(c, '{pas du json');
  assert.equal(c.code, 1003);
  const d = joueur(0), { salle: s3 } = salleAvec(d);
  await s3.webSocketMessage(d, new ArrayBuffer(4));
  assert.equal(d.code, 1003);
  const e = joueur(0), f = joueur(1), { salle: s4 } = salleAvec(e, f);
  for (const m of [{ t: 'don', a: 1, o: 3 }, { t: 'vagues', on: 1 }, { t: 'transfert' }, { t: 'arrive', s: 4 }, [1, 2], null, 'texte', 12])
    await s4.webSocketMessage(e, JSON.stringify(m));
  assert.equal(e.closed || f.messages.length > 0, false);
  const g = new Socket(), h = joueur(1), { salle: s5 } = salleAvec(g, h); // socket refusé : pas de place
  await envoyer(s5, g, { t: 'm', i: 1 });
  assert.equal(h.messages.length, 0);
});
