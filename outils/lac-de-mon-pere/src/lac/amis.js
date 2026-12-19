// « Visiter avec ses amis » : jusqu'à six joueurs sur le même lac, par le relais du lac (serveur/lac-relais, même squelette que
// le Domaine des Pins). Un code de huit signes, dit à voix haute ou envoyé par message ; chacun garde sa partie, l'invité voit
// la saison, l'heure, le ciel et le vent de celui qui a créé la partie (l'hôte) et retrouve les siens en partant.
// Rien de libre à part le nom (filtré, identique au relais) : des phrases fixes, envoyées par leur numéro, lues à voix haute.
// Les amis sont les héros du jeu (l'aventurier roux et Arlen, voyageurs/heros.js) habillés par le vestiaire : huit personnages
// fixes, adultes et enfants. À pied ils marchent avec les mouvements du fichier ; à la nage, la brasse de nage.js ; à vélo et en
// Rosalie, la pose et le pédalage des promeneurs ; en bateau, une copie du bateau et le barreur assis de l'équipage.
import * as T from 'three';
import {creerHeros} from './voyageurs/heros.js';
import {vestiaire} from './vestiaire.js';
import {brasse} from './voyageurs/brasse.js';
import {ajuster,pedaler,poseCycliste} from './voyageurs/pedalage.js';
import {cycleGare} from './promeneurs.js';
import {creerRosalie} from './rosalie.js';
import {craft,vessels} from './fleet.js';
import {createCrew} from './equipage.js';
import {SKIES} from './weather.js';

const $ = id => document.getElementById(id);
const RELAIS_PROD = 'wss://lac-relais.gerome-billois.workers.dev';
// (un relais local seulement pour les essais sur cet ordinateur)
const RELAIS = (['localhost', '127.0.0.1'].includes(location.hostname) && new URLSearchParams(location.search).get('relais')) || RELAIS_PROD;
const DOSSIER = './personnages/';
const deg = Math.PI / 180;
// Les six places de la partie : une couleur chacune (nom de repli : « Joueur rouge »).
const PLACES = [['rouge', '#d8432f'], ['bleu', '#2f6fd8'], ['vert', '#2f9e55'], ['jaune', '#e3b021'], ['violet', '#8a4fd0'], ['orange', '#e07a1f']];
// Huit personnages fixes (le numéro voyage ; ajouts seulement à la fin). Tenues du vestiaire : coupe, gabarit, coiffure,
// profil, lunettes, cheveux, teint, et les couleurs [haut, bas, liseré, panneaux, chaussures].
export const PERSONNAGES = [
  {nom: 'Homme', heros: 'aventurier', taille: 1, tenue: {modele: 'polo', gabarit: 1, coiffe: 'court', profil: 0, lunettes: false,
    cheveux: '#4b3023', teint: '#edbc99', couleurs: ['#54798c', '#313e58', '#d4e5e3', '#203748', '#654738']}},
  {nom: 'Femme', heros: 'arlen', taille: .97, tenue: {modele: 'pull', gabarit: 1, coiffe: 'queue', profil: 0, lunettes: false,
    cheveux: '#262120', teint: '#d19c7e', couleurs: ['#7a3847', '#4b4d52', '#c79668', '#d0bfa4', '#673e34']}},
  {nom: 'Garçon', heros: 'aventurier', taille: .7, enfant: true, tenue: {modele: 'sweat', gabarit: 0, coiffe: 'court', profil: 1, lunettes: false,
    cheveux: '#9b6a36', teint: '#e4ae92', couleurs: ['#d74a4a', '#202431', '#faf2d7', '#822135', '#df614a']}},
  {nom: 'Fille', heros: 'arlen', taille: .68, enfant: true, tenue: {modele: 'polo', gabarit: 0, coiffe: 'queue', profil: -1, lunettes: false,
    cheveux: '#ae532b', teint: '#edbc99', couleurs: ['#e7ce9d', '#4c6481', '#f5eede', '#334358', '#e9e3d8']}},
  {nom: 'Grand-père', heros: 'aventurier', taille: .96, age: true, tenue: {modele: 'pull', gabarit: 2, coiffe: 'barbe', profil: 0, lunettes: true,
    cheveux: '#d8cfc0', teint: '#c48a66', couleurs: ['#295853', '#b59e79', '#d7af57', '#1d3437', '#403127']}},
  {nom: 'Grand-mère', heros: 'arlen', taille: .94, age: true, tenue: {modele: 'polaire', gabarit: 1, coiffe: 'chignon', profil: 0, lunettes: true,
    cheveux: '#c5bdb3', teint: '#e4ae92', couleurs: ['#7d95bb', '#2f343d', '#e4e6ec', '#325078', '#34476b']}},
  {nom: 'Femme blonde', heros: 'arlen', taille: 1, tenue: {modele: 'balade', gabarit: 1, coiffe: 'volume', profil: 1, lunettes: false,
    cheveux: '#d1ac69', teint: '#edbc99', couleurs: ['#b26268', '#465673', '#ffe8d6', '#733f53', '#d8c7ad']}},
  {nom: 'Adolescent', heros: 'aventurier', taille: .88, tenue: {modele: 'sweat', gabarit: 0, coiffe: 'casquette', profil: -1, lunettes: false,
    cheveux: '#231c18', teint: '#bc8264', couleurs: ['#4359a6', '#202744', '#79ded1', '#213467', '#212d50']}},
];
// Phrases fixes (le relais n'accepte que leur numéro, 64 au plus ; ajouts seulement à la fin), puis les rendez-vous aux lieux
// du menu ALLER À (vue de camera.js où poser le repère, miniature).
const PHRASES = ['Bonjour !', 'Oui', 'Non', 'Suis-moi !', 'Attends-moi !', 'Viens voir !', 'On va naviguer ?', 'On fait le tour du lac ?',
  'On va se baigner ?', 'Regarde les cygnes !', 'Regarde le coucher du soleil !', 'Bravo !', 'Merci !', "J'arrive !", 'Au revoir !'];
const RDV = [['bord', 'devant la maison bleue', 'bord'], ['depart', 'au ponton de la base de voile', 'bateau-caravelle'], ['basevoile', 'à la base de voile', 'basevoile'],
  ['barrage', 'au barrage', 'barrage'], ['plage', 'à la plage', 'plage'], ['ludolac', 'au Ludolac', 'ludolac'],
  ['coucher', 'au ponton de la plage', 'coucher'], ['chapelle', 'à la chapelle de la Motte', 'motte']];
const RDV0 = PHRASES.length;
PHRASES.push(...RDV.map(r => 'Rendez-vous ' + r[1] + ' !'));
// Espace insécable avant « ? » et « ! » : jamais de ponctuation seule en début de ligne dans les boutons.
for (let i = 0; i < PHRASES.length; i++) PHRASES[i] = PHRASES[i].replace(/ ([?!])/g, '\u00a0$1');
const LETTRES = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';   // sans I, L, O, 0 ni 1 : on ne les confond pas
const CODE_OK = new RegExp(`^[${LETTRES}]{8}$`);
const montrerCode = c => c.slice(0, 4) + '-' + c.slice(4);
// pour la voix : chaque signe séparément, en deux groupes
const epeler = c => [...c.slice(0, 4)].join(', ') + ' ; puis ' + [...c.slice(4)].join(', ');
const r2 = v => Math.round(v * 100) / 100;
const angle = a => Math.atan2(Math.sin(a), Math.cos(a));
const lisse = T.MathUtils.smoothstep;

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
export {filtrerSurnom};

// ---- Dessins : un petit personnage en SVG (tuiles du choix), étiquettes et bulles en sprites (canvas, jamais de HTML)
// Le personnage vu de face : cheveux, teint, haut, bas ; plus petit pour un enfant ; lunettes, barbe, casquette.
export function silhouette(p) {
  const t = p.tenue, [haut, bas, , , chaussures] = t.couleurs, k = p.taille, h = 100 * k, y0 = 104 - h, s = v => y0 + v * k;
  const long = p.heros === 'arlen', c = t.cheveux;
  let svg = `<svg viewBox="0 0 64 108" aria-hidden="true"><ellipse cx="32" cy="105" rx="16" ry="2.5" fill="#0006"/>`;
  svg += `<rect x="${32 - 9 * k}" y="${s(56)}" width="${8 * k}" height="${42 * k}" rx="${3 * k}" fill="${bas}"/><rect x="${32 + k}" y="${s(56)}" width="${8 * k}" height="${42 * k}" rx="${3 * k}" fill="${bas}"/>`;
  svg += `<rect x="${32 - 10 * k}" y="${s(95)}" width="${9 * k}" height="${5 * k}" rx="2" fill="${chaussures}"/><rect x="${32 + k}" y="${s(95)}" width="${9 * k}" height="${5 * k}" rx="2" fill="${chaussures}"/>`;
  svg += `<rect x="${32 - 16 * k}" y="${s(26)}" width="${6 * k}" height="${30 * k}" rx="${3 * k}" fill="${haut}"/><rect x="${32 + 10 * k}" y="${s(26)}" width="${6 * k}" height="${30 * k}" rx="${3 * k}" fill="${haut}"/>`;
  svg += `<rect x="${32 - 11 * k}" y="${s(24)}" width="${22 * k}" height="${36 * k}" rx="${6 * k}" fill="${haut}"/>`;
  const r = (p.enfant ? 11 : 9.5) * k, cy = s(13);
  if (long) svg += `<rect x="${32 - r * 1.08}" y="${cy - r * .4}" width="${r * 2.16}" height="${r * (t.coiffe === 'volume' ? 2.3 : 1.7)}" rx="${r * .8}" fill="${c}"/>`;
  svg += `<circle cx="32" cy="${cy}" r="${r}" fill="${t.teint}"/>`;
  svg += `<path d="M${32 - r} ${cy - r * .05}a${r} ${r} 0 0 1 ${2 * r} 0q${-r * .9} ${-r * .55} ${-2 * r} 0z" fill="${c}"/>`;
  if (t.coiffe === 'chignon') svg += `<circle cx="32" cy="${cy - r * 1.05}" r="${r * .45}" fill="${c}"/>`;
  if (t.coiffe === 'queue') svg += `<path d="M${32 + r * .8} ${cy - r * .5}q${r * .9} ${r * .4} ${r * .45} ${r * 1.6}" stroke="${c}" stroke-width="${r * .45}" fill="none" stroke-linecap="round"/>`;
  if (t.coiffe === 'casquette') svg += `<path d="M${32 - r * 1.02} ${cy - r * .15}a${r} ${r} 0 0 1 ${2.04 * r} 0z" fill="${t.couleurs[3]}"/><rect x="${32 - r * .2}" y="${cy - r * .32}" width="${r * 1.5}" height="${r * .28}" rx="${r * .1}" fill="${t.couleurs[3]}"/>`;
  if (t.coiffe === 'barbe') svg += `<path d="M${32 - r * .78} ${cy + r * .15}q${r * .78} ${r * 1.4} ${r * 1.56} 0q${-r * .78} ${r * .45} ${-r * 1.56} 0z" fill="${c}"/>`;
  svg += `<circle cx="${32 - r * .36}" cy="${cy + r * .05}" r="${r * .11}" fill="#222"/><circle cx="${32 + r * .36}" cy="${cy + r * .05}" r="${r * .11}" fill="#222"/>`;
  if (t.lunettes) svg += `<g fill="none" stroke="#222" stroke-width="${r * .1}"><circle cx="${32 - r * .36}" cy="${cy + r * .05}" r="${r * .27}"/><circle cx="${32 + r * .36}" cy="${cy + r * .05}" r="${r * .27}"/></g>`;
  return svg + '</svg>';
}
function texte(t, fond, encre, {hauteur = 128, police = 64, bord = null} = {}) {
  const m = document.createElement('canvas').getContext('2d'); m.font = `700 ${police}px Georgia, "Times New Roman", serif`;
  const tw = Math.ceil(m.measureText(t).width) + 70, W = Math.min(2048, Math.max(256, tw + 16));
  const c = document.createElement('canvas'); c.width = W; c.height = hauteur; const x = c.getContext('2d');
  x.font = m.font; const w = Math.min(W - 12, tw);
  x.fillStyle = fond; x.beginPath(); x.roundRect((W - w) / 2, 10, w, hauteur - 20, (hauteur - 20) / 2.6); x.fill();
  if (bord) { x.lineWidth = 8; x.strokeStyle = bord; x.stroke(); }
  x.fillStyle = encre; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, W / 2, hauteur / 2 + 3, w - 40);
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
  // (sans test de profondeur : l'eau, dessinée après les sprites, effaçait le nom ; on voit aussi un ami derrière un mur)
  const sp = new T.Sprite(new T.SpriteMaterial({map: tex, depthWrite: false, depthTest: false, toneMapped: false, fog: false}));
  sp.userData.l = W / hauteur; sp.renderOrder = 9;
  sp.layers.set(1);   // (calque « détail » : ni dans le reflet du lac, ni dans les ombres)
  return sp;
}
function bulle(t) {
  const police = '800 70px Georgia, "Times New Roman", serif', m = document.createElement('canvas').getContext('2d'); m.font = police;
  const w = Math.min(1900, Math.ceil(m.measureText(t).width) + 90), W = w + 20, M = W / 2;
  const c = document.createElement('canvas'); c.width = W; c.height = 220; const x = c.getContext('2d'); x.font = police;
  x.fillStyle = '#ffffff'; x.strokeStyle = '#0b1d3a'; x.lineWidth = 9;
  x.beginPath(); x.roundRect(10, 8, w, 146, 56); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(M - 32, 150); x.lineTo(M, 208); x.lineTo(M + 32, 150); x.fill();
  x.beginPath(); x.moveTo(M - 32, 153); x.lineTo(M, 208); x.lineTo(M + 32, 153); x.stroke();
  x.fillStyle = '#0b1d3a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, M, 84, w - 60);
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace;
  const sp = new T.Sprite(new T.SpriteMaterial({map: tex, depthWrite: false, depthTest: false, toneMapped: false, fog: false}));
  sp.renderOrder = 10; sp.userData.l = W / 220; sp.layers.set(1);
  return sp;
}
const effacer = sp => { if (!sp) return; sp.removeFromParent(); sp.material.map.dispose(); sp.material.dispose(); };
// la taille d'un sprite à l'écran : h mètres de près, grandi au loin pour rester lisible (joueur malvoyant)
// (h : hauteur vue à 14 m et au-delà, la même à l'écran ; de près, la moitié de h en mètres)
function cadrer(sp, h, d) { const k = h * Math.max(.5, d / 14); sp.scale.set(k * sp.userData.l, k, 1); }

export function createAmis({scene, camera, renderer, controls, data, water, boat, autour, joueur, weather, simple, chart, views}) {
  const c = controls.state;
  const dire = (t, o) => simple.dire(t, o);
  let net = null;
  // nom et personnage, gardés sur l'appareil
  const moi = {nom: '', perso: 0};
  try { const v = JSON.parse(localStorage.getItem('lac:amis') || 'null'); if (v) { moi.nom = filtrerSurnom(v.nom ?? '') ?? ''; moi.perso = Number.isInteger(v.perso) && v.perso >= 0 && v.perso < PERSONNAGES.length ? v.perso : 0; moi.choisi = true; } } catch (e) {}
  const sauver = () => { try { localStorage.setItem('lac:amis', JSON.stringify({nom: moi.nom, perso: moi.perso})); } catch (e) {} };
  const codeAdresse = (new URLSearchParams(location.search).get('partie') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const nomDe = s => net?.profils.get(s)?.pseudo || 'Joueur ' + PLACES[s][0];
  const lieu = id => views.find(v => v.id === id);
  // (le sol refait là où il existe, sinon le relief ; jamais sous la surface du lac)
  const sol = (x, z) => { const h = data.surfaceAt?.(x, z); return Math.max(0, Number.isFinite(h) ? h : data.heightAt(x, z)); };

  // ================================================================ les amis dans le lac
  const groupe = new T.Group(); groupe.name = 'amis'; scene.add(groupe);
  const pedalier = () => ({ped: new T.Object3D(), patins: [new T.Object3D(), new T.Object3D()]});
  function avatar(s, perso) {
    const P = PERSONNAGES[perso] || PERSONNAGES[0];
    const o = {s, perso, P, racine: new T.Group(), rig: new T.Group(), H: null, tenue: null, bain: false, mode: -1, vit: 0, phase: Math.random() * 7, temps: 0,
      velo: null, rosalie: null, bateaux: {}, crew: null, lb: null, bub: null, bubT: 0, nage: brasse(), pret: false};
    o.racine.visible = false; o.racine.add(o.rig); o.rig.scale.setScalar(P.taille);
    groupe.add(o.racine);
    creerHeros(P.heros, {base: DOSSIER, mouvements: true}).then(async H => {
      if (!net || net.autres.get(s)?.o !== o) { H.dispose(); return; }   // (parti pendant le chargement)
      o.H = H; o.tenue = vestiaire(H); o.tenue.changer(P.tenue);
      // un enfant n'est pas un adulte réduit : la tête un peu plus grosse (comme les promeneurs)
      if (P.enfant) H.os[H.J.Head].scale.setScalar(1 + (1 - P.taille) * .6);
      H.pas.attitude = {elan: Math.sin(o.phase * 2.35), souplesse: Math.sin(o.phase * 1.72), age: !!P.age};
      H.mesh.frustumCulled = true; H.mesh.boundingSphere = new T.Sphere(new T.Vector3(0, .85, .15), 1.3);
      H.groupe.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      o.rig.add(H.groupe);
      H.demarrerPas(0, 0);
      // shaders compilés à part avant de le montrer (pas d'à-coup à l'arrivée d'un ami)
      try { await renderer.compileAsync(o.racine, camera, scene); } catch (e) {}
      o.pret = true;
    }).catch(e => console.warn('amis', e));
    return o;
  }
  function liberer(o) {
    o.racine.removeFromParent();
    o.H?.dispose(); effacer(o.lb); effacer(o.bub);
    for (const b of Object.values(o.bateaux)) b.group.removeFromParent();
  }
  function etiquette(o) {
    effacer(o.lb);
    o.lb = texte(nomDe(o.s), PLACES[o.s][1], '#ffffff', {bord: '#0b1d3a'});
    o.racine.add(o.lb);
  }
  // vélo (la monture des promeneurs garée : son cadre, ses roues et son pédalier), ou Rosalie autour de la pose du cycliste
  function monture(o, type) {
    const H = o.H;
    if (type === 'vtt' && !o.velo) {
      const f = ajuster(H, 'vtt'), g = cycleGare('vtt'); g.rotation.z = 0;
      o.velo = {f, g, pose: poseCycliste(f), manivelle: 0, phase: o.phase, H, velo: pedalier(), roues: g.children.filter(m => m.userData.roue), ped: g.children[0]};
      o.rig.add(g);
    }
    if (type === 'rosalie' && !o.rosalie) {
      const f = ajuster(H, 'ville'), g = creerRosalie(f);
      o.rosalie = {f, g, pose: poseCycliste(f, true), manivelle: 0, phase: o.phase, H, velo: pedalier()};
      o.rig.add(g);
    }
    return type === 'vtt' ? o.velo : o.rosalie;
  }
  // en bateau : une copie du bateau (fleet.js) et l'ami assis à la barre (equipage.js), à ses couleurs
  function bateau(o, b) {
    const spec = vessels[b] || vessels[0];
    let B = o.bateaux[spec.id];
    if (!B) {
      B = o.bateaux[spec.id] = craft(data, water, spec);
      B.launch(o.x, o.z, 0); B.spec = spec;
      B.group.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      groupe.add(B.group);
      if (!o.crew) { const t = o.P.tenue; o.crew = createCrew({nom: o.P.heros, taille: o.P.taille, tenue: {cheveux: t.cheveux, haut: t.couleurs[0], bas: t.couleurs[1]}, graine: o.s + 1}); }
    }
    return B;
  }
  const vue = new T.Vector3();
  function animer(o, dt, temps) {
    const e = o.e, H = o.H;
    // en douceur vers la dernière position reçue (comme les Pins) ; un grand saut (téléportation) est immédiat
    const k = Math.min(1, dt * 10), saut = Math.hypot(e.tx - o.x, e.tz - o.z) > 30;
    const px = o.x, pz = o.z;
    if (saut) { o.x = e.tx; o.y = e.ty; o.z = e.tz; o.r = e.tr; }
    else { o.x += (e.tx - o.x) * k; o.y += (e.ty - o.y) * k; o.z += (e.tz - o.z) * k; o.r += angle(e.tr - o.r) * k; }
    if (dt > 0 && !saut) o.vit += (Math.hypot(o.x - px, o.z - pz) / dt - o.vit) * Math.min(1, dt * 4);
    o.racine.position.set(o.x, o.y, o.z);
    o.rig.rotation.set(0, o.r, 0);
    const d = vue.set(o.x, o.y, o.z).distanceTo(camera.position);
    const m = e.m, proche = d < 140;
    if (m !== o.mode) {
      if (H && o.mode >= 0) H.changer(0);
      if (o.velo) o.velo.g.visible = m === 3;
      if (o.rosalie) o.rosalie.g.visible = m === 4;
      if (m !== 5) { for (const B of Object.values(o.bateaux)) B.group.visible = false; o.crew?.hide(); }
      o.mode = m;
    }
    // maillot de bain dans l'eau (comme le joueur)
    if (H && (m === 2) !== o.bain) {
      o.bain = m === 2;
      const t = {...o.P.tenue};
      if (o.bain) { t.modele = o.P.heros === 'arlen' ? 'nage' : 'bain'; t.coiffe = ['court', 'barbe', 'volume'].includes(t.coiffe) ? t.coiffe : 'aucune'; t.lunettes = false; }
      o.tenue.changer(t); H.finirFondu();
    }
    let haut = 1.85 * o.P.taille;
    if (m === 5) {
      // le bateau suit la position reçue ; son cap vient du lacet de l'ami (bateaux : avant vers +x, fleet.js)
      const B = bateau(o, e.b), s = B.state;
      for (const autre of Object.values(o.bateaux)) autre.group.visible = autre === B;
      s.x = o.x; s.z = o.z; s.heading = ((Math.PI - o.r) / deg % 360 + 360) % 360;
      s.y = water.heightAt(o.x, o.z) + (s.planing || 0) * .1; s.heel *= .9; s.pitch *= .9;
      s.u = o.vit; s.phase = (s.phase + dt * Math.min(5, o.vit * 2)) % (Math.PI * 2); s.stroke = Math.min(1, o.vit);
      B.presenter(dt);
      if (o.crew && o.crew.root.parent !== B.deck) o.crew.mount(B.deck, s);
      o.crew?.pose(B.spec, s, dt, true, proche);
      o.rig.visible = false; haut = 1.9;
      o.racine.position.y = s.y;
    } else if (H) {
      o.rig.visible = true;
      if (m === 2) {
        // la brasse de nage.js : allongé si l'ami avance, presque debout au repos
        const effort = lisse(o.vit, .05, 1.21);
        o.effort = (o.effort || 0) + (effort - (o.effort || 0)) * Math.min(1, dt * 4.5);
        o.phase += dt * (.436 + .232 * o.effort);
        if (proche) o.nage(H, dt, {phase: o.phase, effort: o.effort, profondeur: 2, immersion: 0, pente: 0, temps});
        haut = .55;
      } else if (m === 3 || m === 4) {
        const A = monture(o, m === 3 ? 'vtt' : 'rosalie'), v = o.vit;
        A.manivelle += v * dt / (m === 4 ? 3.7 : 5.2) * Math.PI * 2;
        if (m === 3) { for (const r of A.roues) r.rotation.x += v * dt / A.f.R; A.ped.rotation.x = A.manivelle % (Math.PI * 2); }
        else A.g.entrainer(A.manivelle, 0);
        if (proche) pedaler(A, dt, v, temps);
        haut = (m === 4 ? 2.35 : 1.85) * o.P.taille;
      } else {
        // à pied : repos ou marche (la course au-delà de 2,4 m/s), les pas suivent la vitesse réelle
        const v = o.vit < .15 ? 0 : Math.min(o.vit, 4.8);
        H.allure(dt, v / o.P.taille, 1, v < 2.4, proche);
      }
    }
    // nom au-dessus de la tête, bulle au-dessus du nom
    cadrer(o.lb, .9, d); o.lb.position.y = haut + .3 + o.lb.scale.y * .5;
    if (o.bub) { if ((o.bubT -= dt) <= 0) { effacer(o.bub); o.bub = null; } else { cadrer(o.bub, 1.6, d); o.bub.position.y = o.lb.position.y + o.lb.scale.y * .5 + o.bub.scale.y * .55; } }
  }
  function moiBulle(t) {
    effacer(net.bub); net.bub = bulle(t); net.bubT = 4.5; groupe.add(net.bub);
  }

  // ---- rendez-vous : un repère au lieu choisi (colonne dorée et panneau), 90 s ; aussi sur la carte
  function poserRdv(i) {
    const [id] = RDV[i], v = lieu(id); if (!v) return;
    oterRdv();
    const y = sol(v.x, v.z), g = new T.Group();
    const colonne = new T.Mesh(new T.CylinderGeometry(.35, .35, 60, 16, 1, true).translate(0, 30, 0),
      new T.MeshBasicMaterial({color: '#ffd84a', transparent: true, opacity: .55, depthWrite: false, side: T.DoubleSide, toneMapped: false, fog: false}));
    colonne.layers.set(1);
    const sp = texte('Rendez-vous', '#c62f1f', '#ffffff', {bord: '#ffffff'}); sp.material.depthTest = false; sp.renderOrder = 11;
    g.add(colonne, sp); g.position.set(v.x, y, v.z); groupe.add(g);
    net.rdv = {x: v.x, z: v.z, g, sp, colonne, t: 90};
  }
  function oterRdv(n = net) {
    const r = n?.rdv; if (!r) return;
    r.g.removeFromParent(); effacer(r.sp); r.colonne.geometry.dispose(); r.colonne.material.dispose(); n.rdv = null;
  }

  // ---- la carte du lac (chart.js) : les amis en gros points à leur couleur, avec leur nom ; le rendez-vous
  chart.dessins?.push((g, ecran) => {
    if (!net || net.s < 0) return;
    g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    if (net.rdv) {
      const [x, y] = ecran([net.rdv.x, net.rdv.z]), p = 26 + 6 * Math.sin(performance.now() / 160);
      g.strokeStyle = '#ff3b30'; g.lineWidth = 7; g.beginPath(); g.arc(x, y, p, 0, 7); g.stroke();
      // (le mot reste dans le cadre, même près d'un bord)
      const lx = Math.min(g.canvas.width - 110, Math.max(110, x)), ly = y + 52 > g.canvas.height - 24 ? y - 50 : y + 52;
      g.font = 'bold 30px Georgia, serif'; g.lineWidth = 7; g.strokeStyle = '#08201f'; g.strokeText('Rendez-vous', lx, ly); g.fillStyle = '#ffd84a'; g.fillText('Rendez-vous', lx, ly);
    }
    for (const [s, e] of net.autres) {
      if (!e.vu) continue;
      const [x, y] = ecran([e.o?.x ?? e.tx, e.o?.z ?? e.tz]);
      g.fillStyle = PLACES[s][1]; g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 17, 0, 7); g.fill(); g.stroke();
      const nom = nomDe(s); g.font = 'bold 30px Georgia, serif'; const w = g.measureText(nom).width + 26;
      g.beginPath(); g.roundRect(x - w / 2, y - 64, w, 42, 21); g.fillStyle = PLACES[s][1]; g.fill(); g.lineWidth = 3; g.strokeStyle = '#ffffff'; g.stroke();
      g.fillStyle = '#ffffff'; g.fillText(nom, x, y - 42);
    }
    g.restore();
  });

  // ================================================================ le réseau
  function connecter(code, creer) {
    if (net) quitter(true);
    let ws;
    try { ws = new WebSocket(`${RELAIS}/salle/${code}${creer ? '?creer=1' : ''}`); }
    catch (e) { erreur('Impossible de joindre le serveur.'); return; }
    net = {ws, code, s: -1, hote: !!creer, creer: !!creer, profils: new Map(), autres: new Map(), envoiT: 0, battement: 0, dernier: null, mondeT: 0, invite: null, bub: null, bubT: 0, rdv: null, phraseT: 0, carteT: 0};
    ecran('attente');
    net.attente = setTimeout(() => { if (net && net.ws === ws && net.s < 0) fin(0); }, 8000);
    ws.onmessage = e => { if (net && net.ws === ws) recevoir(e.data); };
    ws.onclose = e => { if (net && net.ws === ws) fin(e.code); };
  }
  function fin(code) {
    const etait = net && net.s >= 0, retour = etait ? null : net?.creer ? 'choix' : 'code';
    quitter(true);
    erreur(code === 4004 ? 'Ce code ne marche pas. Vérifiez-le : la partie est peut-être finie.' : code === 4001 ? 'La partie est pleine : six joueurs au maximum.'
      : etait ? 'La connexion est perdue. La partie avec vos amis est terminée.' : 'Impossible de joindre le serveur.', retour);
  }
  function quitter(silence) {
    if (!net) return;
    const n = net; net = null; clearTimeout(n.attente);
    try { n.ws.close(1000); } catch (e) {}
    for (const e of n.autres.values()) if (e.o) liberer(e.o);
    effacer(n.bub);
    oterRdv(n);
    // l'invité retrouve sa saison, son heure, son ciel et son vent
    if (n.invite) { const v = n.invite; for (const [id, x] of Object.entries(v.champs)) regler(id, x); weather.tempsReel = v.tempsReel; }
    majUI();
    if (!silence) dire('Vous avez quitté la partie. Vous êtes seul au lac.');
  }
  const envoyer = m => { if (net?.ws.readyState === 1) net.ws.send(JSON.stringify(m)); };
  const place = v => Number.isInteger(v) && v >= 0 && v < PLACES.length;
  function entree(s) {
    if (s === net.s) return null;
    let e = net.autres.get(s);
    if (!e) { e = {s, tx: 0, ty: 0, tz: 0, tr: 0, m: 0, b: 0, vu: false, o: null, depuis: 0}; net.autres.set(s, e); majUI(); }
    return e;
  }
  function incarner(e) {
    if (e.o) return;
    const p = net.profils.get(e.s);
    e.o = avatar(e.s, p ? p.perso : e.s % PERSONNAGES.length); e.o.e = e;
    Object.assign(e.o, {x: e.tx, y: e.ty, z: e.tz, r: e.tr});
    etiquette(e.o);
  }
  function recevoir(texteRecu) {
    let d; try { d = JSON.parse(texteRecu); } catch (e) { return; }
    if (!d || typeof d !== 'object') return;
    // (refus : on n'attend pas la fermeture, qui peut arriver tard)
    if (d.t === 'refus') { fin(d.c === 4001 ? 4001 : 4004); return; }
    if (d.t === 'profil_refuse') { quitter(true); erreur('Ce nom est refusé. Choisissez un autre nom.', 'qui'); return; }
    if (!place(d.s)) return;
    if (d.t === 'bienvenue') {
      clearTimeout(net.attente);
      net.s = d.s; net.hote = !!d.hote;
      (Array.isArray(d.joueurs) ? d.joueurs : []).filter(place).forEach(entree);
      envoyer({t: 'profil', pseudo: moi.nom, perso: moi.perso});
      majUI(); ecran('partie');
      dire(net.hote ? `Partie créée. Le code est : ${epeler(net.code)}. Donnez-le à vos amis.`
        : `Vous avez rejoint la partie. Vous êtes le joueur ${PLACES[d.s][0]}.`);
      return;
    }
    if (net.s < 0) return;
    if (d.t === 'profil') {
      const pseudo = filtrerSurnom(d.pseudo), perso = Number.isInteger(d.perso) && d.perso >= 0 && d.perso < PERSONNAGES.length ? d.perso : 0;
      if (pseudo === null) return;
      net.profils.set(d.s, {pseudo, perso});
      const e = d.s !== net.s && entree(d.s);
      if (e) { if (e.o && e.o.perso !== perso) { liberer(e.o); e.o = null; } if (e.o) etiquette(e.o); if (e.annonce) { e.annonce = false; dire(nomDe(d.s) + ' arrive au lac.'); } }
      majUI();
    } else if (d.t === 'arrive') { const e = entree(d.s); if (e) e.annonce = true; }
    else if (d.t === 'part') {
      const e = net.autres.get(d.s); if (!e) return;
      const nom = nomDe(d.s); if (e.o) liberer(e.o);
      net.autres.delete(d.s); net.profils.delete(d.s); majUI();
      dire(nom + ' a quitté le lac.');
    } else if (d.t === 'p') {
      const e = entree(d.s); if (!e || ![d.x, d.y, d.z, d.r].every(Number.isFinite)) return;
      Object.assign(e, {tx: d.x, ty: d.y, tz: d.z, tr: d.r, m: Number.isInteger(d.m) && d.m >= 0 && d.m <= 5 ? d.m : 0, b: Number.isInteger(d.b) && d.b >= 0 && d.b < 32 ? d.b : 0});
      if (!e.vu) { e.vu = true; if (e.o) Object.assign(e.o, {x: d.x, y: d.y, z: d.z, r: d.r}); }
    } else if (d.t === 'm' && Number.isInteger(d.i) && d.i >= 0 && d.i < PHRASES.length) parole(d.s, d.i);
    else if (d.t === 'monde' && !net.hote && d.s !== net.s) monde(d);
  }
  // une phrase : bulle au-dessus de celui qui parle, lue à voix haute et écrite en haut de l'écran
  function parole(s, i) {
    const t = PHRASES[i];
    if (i >= RDV0) poserRdv(i - RDV0);
    if (s === net.s) { moiBulle(t); dire('Vous dites : ' + t); return; }
    const e = entree(s); if (!e) return;
    if (e.o) { effacer(e.o.bub); e.o.bub = bulle(t); e.o.bubT = 4.5; e.o.racine.add(e.o.bub); }
    dire(nomDe(s) + ' : ' + t);
  }

  // ---- le monde de l'hôte : saison, heure, ciel, vent (champs du panneau de réglages, qui restent la seule source)
  const CIELS = Object.keys(SKIES);
  function regler(id, v) { const el = $(id); if (!el || el.value === String(v)) return; el.value = v; el.dispatchEvent(new Event('input')); el.dispatchEvent(new Event('change')); }
  function monde(d) {
    const ok = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
    if (!ok(d.mo, 0, 11) || !ok(d.j, 1, 31) || !ok(d.h, 0, 24) || !ok(d.c, 0, 31) || !ok(d.vd, 0, 359) || !ok(d.vf, 0, 12)) return;
    if (!net.invite) {
      // en arrivant chez l'hôte : on garde de côté son propre monde, rendu en partant
      net.invite = {champs: Object.fromEntries(['date', 'hour', 'sky', 'wind', 'windFrom'].map(id => [id, $(id)?.value])), tempsReel: weather.tempsReel};
      weather.tempsReel = false;   // (l'heure est celle de l'hôte)
      dire("Vous êtes chez votre ami : la saison, l'heure et la météo sont les siennes.", {bulle: false});
    }
    const an = weather.state.year, jour = Math.min(d.j, new Date(Date.UTC(an, d.mo + 1, 0)).getUTCDate());
    regler('date', `${an}-${String(d.mo + 1).padStart(2, '0')}-${String(jour).padStart(2, '0')}`);
    if (Math.abs(angle((d.h - weather.state.hours) / 24 * 2 * Math.PI)) * 24 / (2 * Math.PI) > 1 / 60) regler('hour', d.h);
    if (CIELS[d.c]) regler('sky', CIELS[d.c]);
    regler('wind', Math.round(d.vf));
    const dir = $('windFrom'); if (dir) { const proche = [...dir.options].reduce((a, o) => Math.abs(angle((+o.value - d.vd) * deg)) < Math.abs(angle((+a.value - d.vd) * deg)) ? o : a, dir.options[0]); regler('windFrom', proche.value); }
  }

  // ---- envoi : sa position 10 fois par seconde si elle change (sinon toutes les 2 s), le monde de l'hôte chaque seconde
  const lacet = h => angle(Math.PI - h * deg);
  function etatLocal() {
    if (boat.current) {
      const s = boat.state;
      return {x: s.x, y: s.y ?? 0, z: s.z, r: lacet(s.heading), m: 5, b: Math.max(0, vessels.findIndex(v => v.id === boat.current.id))};
    }
    if (c.mode === 'autour' && autour.actif) {
      const A = autour.etat.A, t = autour.etat.type; if (!A) return null;
      const p = A.rig.position;
      return {x: p.x, y: p.y, z: p.z, r: angle(A.yaw || 0), m: t === 'vtt' ? 3 : t === 'rosalie' ? 4 : -1, b: 0};
    }
    if (c.mode === 'nage') return {x: c.x, y: c.y ?? 0, z: c.z, r: lacet(c.heading), m: 2, b: 0};
    if (c.mode === 'pied') {
      const H = joueur.heros, y = H?.groupe.visible ? H.groupe.position.y : camera.position.y - (c.eye ?? 1.65);
      return {x: c.x, y, z: c.z, r: lacet(c.heading), m: -1, b: 0};
    }
    return null;   // vue aérienne, fenêtre, photos : on reste là où les amis nous ont vu en dernier
  }
  function envoyerPosition(dt) {
    net.battement -= dt;
    if ((net.envoiT -= dt) > 0) return; net.envoiT = .1;
    const e = etatLocal(), L = net.dernier; if (!e) { if (L && net.battement <= 0) { net.battement = 2; envoyer({t: 'p', ...L}); } return; }
    const cur = {x: r2(e.x), y: r2(Math.max(-40, Math.min(450, e.y))), z: r2(e.z), r: r2(e.r), m: e.m, b: e.b};
    if (cur.m < 0) cur.m = L && Math.hypot(cur.x - L.x, cur.z - L.z) > .02 ? 1 : 0;
    if (L && L.x === cur.x && L.y === cur.y && L.z === cur.z && L.r === cur.r && L.m === cur.m && L.b === cur.b && net.battement > 0) return;
    net.dernier = cur; net.battement = 2;
    envoyer({t: 'p', ...cur});
  }
  function envoyerMonde(dt) {
    if (!net.hote || (net.mondeT -= dt) > 0) return;
    net.mondeT = 1;
    const s = weather.state;
    envoyer({t: 'monde', mo: s.month, j: s.day, h: r2(Math.min(24, s.hours)), c: Math.max(0, CIELS.indexOf(s.sky)),
      vd: Math.round(+($('windFrom')?.value ?? 225)) % 360, vf: Math.round(+($('wind')?.value ?? 2))});
  }

  // À chaque image (même carte ouverte, jeu en pause) : les amis avancent en douceur, sa position part 10 fois par seconde.
  let temps = 0;
  function update(dt) {
    if (!net) return;
    temps += dt;
    for (const e of net.autres.values()) {
      if (!e.vu) continue;
      if (!e.o) { if (net.profils.has(e.s) || (e.depuis += dt) > 3) incarner(e); else continue; }
      const o = e.o;
      if (!o.pret) continue;
      o.racine.visible = true;
      animer(o, dt, temps);
    }
    if (net.bub) {
      // sa propre bulle, au-dessus de son personnage quand on le voit (pas dans la vue « dans les yeux »)
      const H = joueur.heros, p = H?.groupe.visible ? H.groupe.position : autour.actif && autour.etat.A && autour.etat.vue !== 'yeux' ? autour.etat.A.rig.position : boat.current && c.chase ? boat.state : null;
      net.bub.visible = !!p;
      if (p) { net.bub.position.set(p.x, (p.y || 0) + 2.5, p.z); cadrer(net.bub, 1.6, net.bub.position.distanceTo(camera.position)); }
      if ((net.bubT -= dt) <= 0) { effacer(net.bub); net.bub = null; }
    }
    if (net.rdv) {
      const r = net.rdv, d = camera.position.distanceTo(r.g.position);
      r.sp.position.y = 5 + Math.sin(temps * 3) * .5 + Math.max(0, d / 16 - 1) * .6; cadrer(r.sp, .9, d);
      if ((r.t -= dt) <= 0) oterRdv();
    }
    // la carte ouverte se redessine deux fois par seconde (les amis bougent)
    if (chart.paused && (net.carteT -= dt) <= 0) { net.carteT = .5; chart.dessiner?.(); }
    if (net.s < 0 || net.ws.readyState !== 1) return;
    envoyerMonde(dt);
    envoyerPosition(dt);
  }

  // ================================================================ l'interface (gros boutons, une question à la fois)
  const ec = document.createElement('div');
  ec.id = 'amisEcran'; ec.hidden = true; ec.setAttribute('role', 'dialog'); ec.setAttribute('aria-label', 'Visiter avec ses amis');
  document.body.append(ec);
  let page = null, message = '', saisi = '';
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  function bouton(txt, cls, action, voix) {
    const b = el('button', cls, txt); b.type = 'button'; b.dataset.dire = voix || txt;
    b.onclick = () => { b.blur(); action(); };
    return b;
  }
  function bas(retour, principal) {
    const d = el('div', 'basEcran');
    if (retour) d.append(bouton('Retour', 'retour', retour));
    if (principal) d.append(principal);
    d.append(bouton('Fermer', 'fermerE', fermer));
    return d;
  }
  function tuilePerso(i, actif, action) {
    const P = PERSONNAGES[i], b = el('button', 'tuile perso' + (actif ? ' actif' : ''));
    b.type = 'button'; b.innerHTML = silhouette(P);   // (dessin fixe, aucun texte saisi)
    b.append(el('span', 'mot', P.nom)); b.dataset.dire = P.nom + (actif ? ', choisi' : ''); b.setAttribute('aria-pressed', String(actif));
    b.onclick = () => { b.blur(); action(); };
    return b;
  }
  const msgEl = () => { const p = el('p', 'msg', message); p.setAttribute('role', 'status'); return p; };
  const PAGES = {
    // QUI ÊTES-VOUS : le nom (facultatif) et le personnage, gardés sur l'appareil
    qui() {
      ec.append(el('h2', null, 'Qui êtes-vous ?'));
      const l = el('label', 'champ'); l.append(el('span', 'titreL', 'Votre nom'));
      const inp = el('input'); inp.id = 'amisNom'; inp.maxLength = 20; inp.autocomplete = 'off'; inp.spellcheck = false; inp.value = moi.nom;
      inp.placeholder = 'Par exemple : Papi Jean'; inp.dataset.dire = 'Votre nom';
      l.append(inp); ec.append(l);
      const m = msgEl(); ec.append(m);
      const valider = () => { const v = filtrerSurnom(inp.value); m.textContent = v === null ? 'Ce nom ne convient pas : de 2 à 16 lettres, sans gros mot.' : ''; return v; };
      inp.addEventListener('input', valider);
      inp.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') suite(); if (e.key === 'Escape') fermer(); });
      ec.append(el('div', 'titreL', 'Votre personnage'));
      const g = el('div', 'persos');
      PERSONNAGES.forEach((P, i) => g.append(tuilePerso(i, i === moi.perso, () => {
        moi.perso = i; for (const [k, t] of [...g.children].entries()) { t.classList.toggle('actif', k === i); t.setAttribute('aria-pressed', String(k === i)); t.dataset.dire = PERSONNAGES[k].nom + (k === i ? ', choisi' : ''); }
        dire(P.nom + '.');
      })));
      ec.append(g);
      function suite() {
        const v = valider();
        if (v === null) { dire(m.textContent); inp.focus(); return; }
        moi.nom = v; moi.choisi = true; sauver(); message = '';
        if (net && net.s >= 0) { ecran('partie'); return; }
        ecran(codeAdresse && CODE_OK.test(codeAdresse) ? 'code' : 'choix');
        dire((v ? v + ', ' : 'Vous serez ') + PERSONNAGES[moi.perso].nom.toLowerCase() + '. Créer une partie, ou rejoindre celle d\'un ami ?');
      }
      ec.append(bas(null, bouton('Continuer', 'principal', suite)));
    },
    // CRÉER ou REJOINDRE
    choix() {
      ec.append(el('h2', null, 'Visiter avec ses amis'));
      const qui = el('div', 'qui'), P = PERSONNAGES[moi.perso];
      const ic = el('span', 'ic'); ic.innerHTML = silhouette(P); qui.append(ic);
      qui.append(el('span', 'nom', (moi.nom || 'Sans nom') + ' · ' + P.nom));
      qui.append(bouton('Changer', 'petitB', () => ecran('qui'), 'Changer de nom ou de personnage'));
      ec.append(qui);
      if (message) ec.append(msgEl());
      const g = el('div', 'deux');
      const t1 = bouton('', 'tuile', () => { message = ''; connecter(nouveauCode(), true); }, 'Créer une partie. Vos amis vous rejoignent avec un code.');
      t1.append(el('span', 'mot', 'Créer une partie'), el('span', 'sous', 'Vos amis vous rejoignent'));
      const t2 = bouton('', 'tuile', () => { message = ''; ecran('code'); dire('Tapez le code que votre ami vous a donné.'); }, "Rejoindre une partie, avec le code d'un ami.");
      t2.append(el('span', 'mot', 'Rejoindre une partie'), el('span', 'sous', "Avec le code d'un ami"));
      g.append(t1, t2); ec.append(g);
      ec.append(bas(null));
    },
    // REJOINDRE : le code de l'ami, ABCD-EFGH
    code() {
      ec.append(el('h2', null, 'Rejoindre une partie'));
      ec.append(el('p', 'aide', 'Le code que votre ami vous a donné : 8 lettres ou chiffres.'));
      const inp = el('input', 'code'); inp.id = 'amisCode'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.maxLength = 9;
      inp.setAttribute('autocapitalize', 'characters'); inp.placeholder = 'ABCD-EFGH'; inp.dataset.dire = 'Le code de la partie';
      const former = v => { v = v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8); return v.length > 4 ? v.slice(0, 4) + '-' + v.slice(4) : v; };
      inp.value = former(saisi || codeAdresse || '');
      inp.addEventListener('input', () => { inp.value = former(inp.value); });
      inp.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') go(); if (e.key === 'Escape') fermer(); });
      ec.append(inp);
      const m = msgEl(); ec.append(m);
      function go() {
        const v = inp.value.replace(/-/g, '');
        if (!CODE_OK.test(v)) { m.textContent = message = 'Le code a 8 lettres ou chiffres, par exemple ABCD-EFGH. Il n\'y a jamais de I, L, O, 0 ni 1.'; dire(m.textContent); inp.focus(); return; }
        saisi = v; message = ''; connecter(v, false);
      }
      ec.append(bouton('Rejoindre', 'principal', go, 'Rejoindre la partie'));
      ec.append(bas(() => { message = ''; ecran('choix'); }));
      setTimeout(() => inp.focus(), 50);
    },
    attente() {
      ec.append(el('h2', null, 'Connexion…'));
      ec.append(el('p', 'aide', 'Un instant, on rejoint le lac de vos amis.'));
      ec.append(bouton('Annuler', 'rouge', () => { quitter(true); ecran('choix'); dire('Annulé.'); }));
    },
    // EN PARTIE : le code en très grand, les joueurs et leur couleur, quitter
    partie() {
      ec.append(el('h2', null, 'Partie avec vos amis'));
      ec.append(el('div', 'titreL', 'Le code de la partie'));
      const code = el('div', 'grandCode', montrerCode(net.code)); code.setAttribute('aria-label', 'Code : ' + epeler(net.code)); ec.append(code);
      ec.append(bouton('Dire le code', 'petitB', () => dire('Le code est : ' + epeler(net.code) + '.'), 'Dire le code à voix haute'));
      const liste = el('ul', 'joueurs'); liste.id = 'amisJoueurs'; ec.append(liste); listeJoueurs();
      const g = el('div', 'deux');
      g.append(bouton('Retour au lac', 'principal', fermer, 'Retour au lac avec vos amis'), bouton('Quitter la partie', 'rouge', () => { quitter(); ecran('choix'); }));
      ec.append(g);
    },
    // PARLER : les phrases, puis « Rendez-vous… »
    parler() {
      ec.append(el('h2', null, 'Parler'));
      const g = el('div', 'tuiles phrases');
      PHRASES.slice(0, RDV0).forEach((t, i) => { const b = bouton('', 'tuile', () => phrase(i), t); b.append(el('span', 'mot', t)); g.append(b); });
      const r = bouton('', 'tuile autres', () => { ecran('rdv'); dire('Se donner rendez-vous : où ?'); }, 'Se donner rendez-vous');
      r.append(el('span', 'mot', 'Rendez-vous…')); g.append(r);
      ec.append(g); ec.append(bas(null));
    },
    rdv() {
      ec.append(el('h2', null, 'Rendez-vous'));
      const g = el('div', 'tuiles images');
      RDV.forEach(([, t, im], k) => {
        const b = bouton('', 'tuile', () => phrase(RDV0 + k), 'Rendez-vous ' + t);
        const img = el('img'); img.src = 'miniatures/' + im + '.jpg'; img.alt = ''; b.append(img, el('span', 'mot', t[0].toUpperCase() + t.slice(1)));
        g.append(b);
      });
      ec.append(g); ec.append(bas(() => ecran('parler')));
    },
  };
  function ecran(p) {
    page = p; ec.innerHTML = ''; ec.className = p; ec.hidden = false;
    PAGES[p]();
  }
  function erreur(t, p) {
    message = t; dire(t);
    if (!ec.hidden || p) ecran(p || (page === 'code' ? 'code' : 'choix'));
    majUI();
  }
  function fermer() { if (ec.hidden) return; ec.hidden = true; ec.innerHTML = ''; page = null; }
  function ouvrir() {
    simple.fermer?.();
    message = '';
    if (net && net.s >= 0) { ecran('partie'); dire('Partie avec vos amis. Le code est : ' + epeler(net.code) + '.'); return; }
    if (!moi.choisi) { ecran('qui'); dire('Visiter avec ses amis. Qui êtes-vous ? Votre nom, puis votre personnage.'); return; }
    if (codeAdresse && CODE_OK.test(codeAdresse)) { ecran('code'); dire('Rejoindre la partie ' + epeler(codeAdresse) + ' ? Appuyez sur Rejoindre.'); return; }
    ecran('choix'); dire('Visiter avec ses amis : créer une partie, ou rejoindre celle d\'un ami ?');
  }
  function nouveauCode() { return [...crypto.getRandomValues(new Uint32Array(8))].map(n => LETTRES[n % LETTRES.length]).join(''); }
  function phrase(i) {
    fermer();
    if (!net || net.s < 0) return;
    // (le relais accepte une phrase toutes les 1,5 s : la suivante attend son tour)
    const attente = Math.max(0, net.phraseT + 1550 - performance.now());
    net.phraseT = performance.now() + attente;
    setTimeout(() => envoyer({t: 'm', i}), attente);
  }
  function listeJoueurs() {
    const l = $('amisJoueurs'); if (!l || !net) return;
    l.textContent = '';
    for (const s of [net.s, ...[...net.autres.keys()].sort((a, b) => a - b)]) {
      if (s < 0) continue;
      const li = el('li'), p = net.profils.get(s), P = PERSONNAGES[p?.perso ?? (s === net.s ? moi.perso : 0)];
      li.style.setProperty('--c', PLACES[s][1]);
      const ic = el('span', 'ic'); ic.innerHTML = silhouette(P);
      li.append(ic, el('span', 'nom', (s === net.s ? (moi.nom || 'Joueur ' + PLACES[s][0]) + ' (vous)' : nomDe(s))), el('span', 'sous', 'Joueur ' + PLACES[s][0] + ' · ' + P.nom));
      l.append(li);
    }
  }

  // PARLER dans la colonne de gauche (seulement en partie) et la pastille « joueurs · code » en haut
  const bParler = document.createElement('button');
  bParler.id = 'sParler'; bParler.className = 'gros'; bParler.hidden = true;
  bParler.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v10H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/></svg><span>Parler</span>';
  bParler.onclick = e => { e.currentTarget.blur(); if (page === 'parler') { fermer(); return; } simple.fermer?.(); ecran('parler'); dire('Parler. Que voulez-vous dire ?'); };
  $('simple')?.insertBefore(bParler, $('sReglages'));
  const pastille = document.createElement('button');
  pastille.id = 'amisPastille'; pastille.hidden = true;
  pastille.onclick = () => { pastille.blur(); ouvrir(); };
  document.body.append(pastille);
  function majUI() {
    const on = !!net && net.s >= 0;
    bParler.hidden = !on; pastille.hidden = !on;
    if (on) {
      const n = 1 + net.autres.size;
      pastille.textContent = '';
      pastille.append(el('b', null, String(n)), el('span', null, (n > 1 ? ' joueurs · ' : ' joueur · ') + montrerCode(net.code)));
      pastille.dataset.dire = `${n} joueur${n > 1 ? 's' : ''} au lac. Code ${epeler(net.code)}.`;
    }
    if (page === 'partie') { if (on) listeJoueurs(); else ecran('choix'); }
  }

  const api = {update, ouvrir, fermer, quitter: () => quitter(), get partie() { return net && net.s >= 0 ? {code: net.code, s: net.s, hote: net.hote, joueurs: 1 + net.autres.size} : null; },
    get ouvert() { return !ec.hidden; }, PHRASES, PERSONNAGES,
    // (essais : les amis vus d'ici)
    etat: () => net ? [...net.autres.values()].map(e => ({s: e.s, nom: nomDe(e.s), m: e.m, x: e.o?.x, y: e.o?.y, z: e.o?.z, vu: e.vu, pret: !!e.o?.pret, visible: !!e.o?.racine.visible})) : []};
  simple.amis = api;
  return api;
}
