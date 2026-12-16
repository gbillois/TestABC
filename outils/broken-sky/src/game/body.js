// Corps provisoires faits en code (en attendant les modèles exportés d'Unreal) :
// un personnage articulé (bassin, torse, tête, bras, jambes) animé à la main, et des bêtes à quatre pattes.
import * as THREE from 'three';

const SKIN = {
  human: '#d8a780', light_elf: '#f1d8c4', dark_elf: '#8c7f9e', orc: '#7d9a5a', draconid: '#b0743c', war_pig: '#d79a8f',
};
const HEIGHT = {human: 1.8, light_elf: 1.95, dark_elf: 1.85, orc: 2.0, draconid: 2.05, war_pig: 1.75};
const OUTFIT = {
  cl_knight: ['#8d96a3', '#40618e'], cl_archer: ['#5e6b3c', '#7b5a35'], cl_mage: ['#4c3f7a', '#c9a64b'],
  cl_mender: ['#e7dcc0', '#c38b3a'], cl_skirmisher: ['#3a3533', '#8c2f2f'], npc: ['#7a6a55', '#4f6a7a'],
};

const geoCache = new Map();
const capsule = (r, l) => {
  const k = `c${r},${l}`;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.CapsuleGeometry(r, l, 4, 10));
  return geoCache.get(k);
};
const sphere = (r) => {
  const k = `s${r}`;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.SphereGeometry(r, 16, 12));
  return geoCache.get(k);
};
const matCache = new Map();
const mat = (c, rough = 0.8) => {
  const k = c + rough;
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({color: c, roughness: rough}));
  return matCache.get(k);
};
const part = (geo, m, y = 0) => { const o = new THREE.Mesh(geo, m); o.position.y = y; o.castShadow = true; return o; };

// Personnage : race, classe (ou 'npc'), couleur de tenue choisie.
export function makeHumanoid({race = 'human', cls = 'npc', tint = null, scale = 1} = {}) {
  const H = (HEIGHT[race] || 1.8) * scale, k = H / 1.8;
  const skin = mat(SKIN[race] || SKIN.human, 0.7);
  const [main, trim] = OUTFIT[cls] || OUTFIT.npc;
  const cloth = mat(tint || main), cloth2 = mat(trim), boot = mat('#3b2c20');
  const root = new THREE.Group();
  const hips = new THREE.Group(); hips.position.y = 0.95 * k; root.add(hips);
  const torso = new THREE.Group(); hips.add(torso);
  torso.add(part(capsule(0.2 * k, 0.38 * k), cloth, 0.3 * k));
  torso.add(part(new THREE.CylinderGeometry(0.21 * k, 0.24 * k, 0.12 * k, 12), cloth2, 0.08 * k));
  const head = new THREE.Group(); head.position.y = 0.72 * k; torso.add(head);
  const skull = part(sphere(0.13 * k), skin, 0.02 * k);
  head.add(skull);
  if (race === 'orc' || race === 'war_pig') {
    const tusk = new THREE.ConeGeometry(0.018 * k, 0.07 * k, 6);
    for (const s of [-1, 1]) { const t = part(tusk, mat('#efe6d0'), -0.03 * k); t.position.set(0.05 * s * k, -0.03 * k, 0.11 * k); head.add(t); }
  }
  if (race === 'light_elf' || race === 'dark_elf') {
    const ear = new THREE.ConeGeometry(0.03 * k, 0.16 * k, 6);
    for (const s of [-1, 1]) { const e = part(ear, skin); e.position.set(0.13 * s * k, 0.04 * k, -0.01 * k); e.rotation.z = -s * 1.1; head.add(e); }
  }
  if (race === 'draconid') {
    const horn = new THREE.ConeGeometry(0.035 * k, 0.2 * k, 6);
    for (const s of [-1, 1]) { const h = part(horn, mat('#5a4130')); h.position.set(0.07 * s * k, 0.12 * k, -0.06 * k); h.rotation.x = -0.7; head.add(h); }
    const snout = part(new THREE.BoxGeometry(0.12 * k, 0.08 * k, 0.12 * k), skin); snout.position.set(0, -0.02 * k, 0.12 * k); head.add(snout);
  }
  if (race === 'war_pig') {
    const snout = part(new THREE.CylinderGeometry(0.05 * k, 0.06 * k, 0.07 * k, 10), mat('#c98579')); snout.rotation.x = Math.PI / 2; snout.position.set(0, -0.01 * k, 0.13 * k); head.add(snout);
  }
  // yeux, pour savoir où regarde le personnage
  for (const s of [-1, 1]) { const e = part(sphere(0.018 * k), mat('#1d1a18', 0.3)); e.position.set(0.045 * s * k, 0.04 * k, 0.115 * k); head.add(e); }
  const limb = (x, y, len, r, m, m2) => {
    const g = new THREE.Group(); g.position.set(x, y, 0);
    const upper = part(capsule(r, len * 0.45), m, -len * 0.27); g.add(upper);
    const lowerPivot = new THREE.Group(); lowerPivot.position.y = -len * 0.52; g.add(lowerPivot);
    lowerPivot.add(part(capsule(r * 0.9, len * 0.42), m2 || m, -len * 0.25));
    g.userData.lower = lowerPivot;
    return g;
  };
  const armL = limb(0.27 * k, 0.55 * k, 0.62 * k, 0.065 * k, cloth, skin);
  const armR = limb(-0.27 * k, 0.55 * k, 0.62 * k, 0.065 * k, cloth, skin);
  torso.add(armL, armR);
  const legL = limb(0.11 * k, 0, 0.9 * k, 0.085 * k, cloth2, boot);
  const legR = limb(-0.11 * k, 0, 0.9 * k, 0.085 * k, cloth2, boot);
  hips.add(legL, legR);
  // arme tenue dans la main droite selon la classe
  const hand = new THREE.Group(); hand.position.y = -0.55 * k; armR.userData.lower.add(hand);
  addWeapon(hand, cls, k, armL);
  root.userData.rig = {hips, torso, head, armL, armR, legL, legR, k, H};
  root.userData.phase = Math.random() * 6;
  return root;
}

function addWeapon(hand, cls, k, armL) {
  const steel = mat('#c9ccd2', 0.35), wood = mat('#6b4a2c');
  if (cls === 'cl_knight') {
    const blade = part(new THREE.BoxGeometry(0.05 * k, 0.8 * k, 0.015 * k), steel, -0.35 * k); hand.add(blade);
    const shield = part(new THREE.CylinderGeometry(0.28 * k, 0.28 * k, 0.04 * k, 16), mat('#40618e', 0.5));
    shield.rotation.z = Math.PI / 2; shield.position.set(0.08 * k, -0.45 * k, 0.05 * k); armL.userData.lower.add(shield);
  } else if (cls === 'cl_archer') {
    const bow = part(new THREE.TorusGeometry(0.5 * k, 0.015 * k, 6, 20, Math.PI * 0.9), wood);
    bow.rotation.y = Math.PI / 2; bow.position.set(0, -0.5 * k, 0); armL.userData.lower.add(bow);
  } else if (cls === 'cl_mage') {
    hand.add(part(new THREE.CylinderGeometry(0.02 * k, 0.025 * k, 1.6 * k, 6), wood, -0.1 * k));
    const gem = part(new THREE.OctahedronGeometry(0.06 * k), new THREE.MeshStandardMaterial({color: '#8fd3ff', emissive: '#2a77b8', emissiveIntensity: 1.5})); gem.position.y = 0.72 * k; hand.add(gem);
  } else if (cls === 'cl_mender') {
    hand.add(part(new THREE.CylinderGeometry(0.02 * k, 0.025 * k, 1.4 * k, 6), wood, 0));
    const lamp = part(sphere(0.05 * k), new THREE.MeshStandardMaterial({color: '#ffe7a8', emissive: '#ffb84a', emissiveIntensity: 1.2})); lamp.position.y = 0.72 * k; hand.add(lamp);
  } else if (cls === 'cl_skirmisher') {
    hand.add(part(new THREE.BoxGeometry(0.04 * k, 0.45 * k, 0.012 * k), steel, -0.2 * k));
    const h2 = new THREE.Group(); h2.position.y = -0.55 * k; armL.userData.lower.add(h2);
    h2.add(part(new THREE.BoxGeometry(0.04 * k, 0.45 * k, 0.012 * k), steel, -0.2 * k));
  }
}

// Pose du personnage : speed (m/s), et une action en cours (attaque, sort…) de 0 à 1.
export function poseHumanoid(body, dt, speed, action = null, sitting = false) {
  const r = body.userData.rig; if (!r) return;
  const run = Math.min(1, speed / 6.5);
  body.userData.phase += dt * (speed > 0.1 ? 1.6 + speed * 1.15 : 1.2);
  const p = body.userData.phase;
  const swing = speed > 0.1 ? Math.sin(p) * (0.35 + run * 0.5) : 0;
  if (sitting) {
    r.hips.position.y = 0.5 * r.k;
    r.legL.rotation.x = r.legR.rotation.x = -1.5;
    r.legL.userData.lower.rotation.x = r.legR.userData.lower.rotation.x = 1.5;
    r.armL.rotation.x = r.armR.rotation.x = -0.4;
    r.torso.rotation.x = 0.05 * Math.sin(p * 0.5);
    return;
  }
  r.hips.position.y = 0.95 * r.k + (speed > 0.1 ? Math.abs(Math.cos(p)) * 0.05 * run : Math.sin(p * 0.8) * 0.006);
  r.legL.rotation.x = swing; r.legR.rotation.x = -swing;
  r.legL.userData.lower.rotation.x = Math.max(0, -Math.sin(p - 0.6)) * (0.3 + run);
  r.legR.userData.lower.rotation.x = Math.max(0, Math.sin(p - 0.6)) * (0.3 + run);
  r.armL.rotation.x = -swing * 0.8; r.armR.rotation.x = swing * 0.8;
  r.armL.rotation.z = 0.08; r.armR.rotation.z = -0.08;
  r.armL.userData.lower.rotation.x = r.armR.userData.lower.rotation.x = -0.25 - run * 0.5;
  r.torso.rotation.x = run * 0.12; r.torso.rotation.y = 0;
  if (action) {
    const t = action.t;
    if (action.kind === 'swing') {          // coup d'épée ou de lames
      const a = t < 0.35 ? t / 0.35 : 1 - (t - 0.35) / 0.65;
      r.armR.rotation.x = -2.4 * a + 0.6 * (1 - a);
      r.armR.rotation.z = -0.5 * a;
      r.torso.rotation.y = -0.5 * a;
      if (action.both) { r.armL.rotation.x = -2.2 * a; r.armL.rotation.z = 0.5 * a; }
    } else if (action.kind === 'shoot') {   // arc
      r.armL.rotation.x = -1.55; r.armL.rotation.z = 0.0;
      r.armR.rotation.x = -1.5; r.armR.userData.lower.rotation.x = -1.6 * Math.min(1, t * 2);
      r.torso.rotation.y = 0.35;
    } else if (action.kind === 'cast') {    // bâton levé
      r.armR.rotation.x = -1.2 - Math.sin(t * Math.PI) * 0.9;
      r.armL.rotation.x = -0.9; r.armL.rotation.z = 0.4;
    } else if (action.kind === 'hit') {
      r.torso.rotation.x = -0.25 * (1 - t);
    } else if (action.kind === 'wave') {
      r.armR.rotation.z = -2.6; r.armR.userData.lower.rotation.z = Math.sin(t * 20) * 0.5;
    } else if (action.kind === 'gather') {
      r.torso.rotation.x = 0.7 * Math.sin(Math.min(1, t) * Math.PI);
      r.armR.rotation.x = r.armL.rotation.x = -0.9 * Math.sin(Math.min(1, t) * Math.PI);
    }
  }
}

// Bêtes : sanglier, mouton, cheval, cerf, loup… Un tronc, une tête, quatre pattes.
const BEASTS = {
  boar: {len: 1.3, h: 0.85, col: '#5d4636', head: 0.32, tusks: true, legs: 0.38},
  piglet: {len: 0.6, h: 0.4, col: '#8a6a4e', head: 0.18, legs: 0.18, stripes: true},
  sheep: {len: 1.0, h: 0.75, col: '#ece6d6', head: 0.2, legs: 0.35, face: '#2e2a26', wool: true},
  horse: {len: 1.9, h: 1.55, col: '#7a4a2a', head: 0.3, legs: 0.85, neck: true, mane: '#2a1d14'},
  stag: {len: 1.6, h: 1.3, col: '#a77c4e', head: 0.26, legs: 0.8, neck: true, antlers: true},
  wolf: {len: 1.2, h: 0.8, col: '#77736c', head: 0.25, legs: 0.45, tail: true},
  driftstone: {len: 0.9, h: 1.0, col: '#8c8578', head: 0, legs: 0, stone: true},
  wyrm: {len: 1.6, h: 0.9, col: '#a06a2e', head: 0.3, legs: 0.35, tail: true, wings: true},
  lizard: {len: 1.6, h: 0.6, col: '#3c4740', head: 0.25, legs: 0.25, tail: true},
};

export function makeBeast(kind, {scale = 1, col = null} = {}) {
  const b = BEASTS[kind] || BEASTS.boar;
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const coat = mat(col || b.col, b.wool ? 1 : 0.85);
  if (b.stone) {
    const rock = part(new THREE.DodecahedronGeometry(0.55 * scale, 1), mat('#8c8578', 0.95)); rock.position.y = 1.1 * scale; body.add(rock);
    const glow = part(new THREE.OctahedronGeometry(0.16 * scale), new THREE.MeshStandardMaterial({color: '#bfe7ff', emissive: '#5fb6ff', emissiveIntensity: 2})); glow.position.set(0, 1.1 * scale, 0.5 * scale); body.add(glow);
    root.userData.beast = {body, legs: [], kind, float: true, scale};
    return root;
  }
  const L = b.len * scale, H = b.h * scale, legH = b.legs * scale;
  const trunk = part(capsule(H * 0.28, L * 0.55), coat); trunk.rotation.x = Math.PI / 2; trunk.position.y = legH + H * 0.22; body.add(trunk);
  if (b.wool) trunk.scale.set(1.25, 1, 1.25);
  const headG = new THREE.Group(); headG.position.set(0, legH + H * (b.neck ? 0.62 : 0.3), L * (b.neck ? 0.5 : 0.48)); body.add(headG);
  if (b.neck) {
    const neck = part(capsule(H * 0.11, H * 0.35), coat); neck.position.set(0, -H * 0.15, -L * 0.07); neck.rotation.x = 0.6; headG.add(neck);
    if (b.mane) { const m = part(new THREE.BoxGeometry(0.06 * scale, H * 0.4, 0.3 * scale), mat(b.mane)); m.position.set(0, -H * 0.05, -L * 0.13); m.rotation.x = 0.6; headG.add(m); }
  }
  const head = part(capsule(b.head * scale * 0.55, b.head * scale), mat(b.face || col || b.col)); head.rotation.x = Math.PI / 2 - 0.5; head.position.z = b.head * scale * 0.4; headG.add(head);
  if (b.tusks) for (const s of [-1, 1]) { const t = part(new THREE.ConeGeometry(0.03 * scale, 0.16 * scale, 6), mat('#efe6d0')); t.position.set(0.09 * s * scale, -0.05 * scale, b.head * scale * 1.05); t.rotation.x = -1.0; headG.add(t); }
  if (b.antlers) for (const s of [-1, 1]) {
    const a = new THREE.Group(); a.position.set(0.08 * s * scale, 0.15 * scale, 0); a.rotation.z = -s * 0.5; headG.add(a);
    const am = mat('#d9c9a6');
    a.add(part(new THREE.CylinderGeometry(0.015 * scale, 0.025 * scale, 0.5 * scale, 5), am, 0.25 * scale));
    for (let i = 0; i < 3; i++) { const t = part(new THREE.CylinderGeometry(0.01 * scale, 0.015 * scale, 0.2 * scale, 5), am); t.position.set(0, (0.18 + i * 0.12) * scale, 0.05 * scale); t.rotation.x = 0.8; a.add(t); }
  }
  if (b.tail) { const t = part(new THREE.ConeGeometry(H * 0.08, L * 0.55, 6), coat); t.rotation.x = -Math.PI / 2 - 0.3; t.position.set(0, legH + H * 0.25, -L * 0.6); body.add(t); }
  if (b.wings) for (const s of [-1, 1]) { const w = part(new THREE.ConeGeometry(L * 0.35, 0.03, 3), mat('#c28a3e')); w.rotation.set(0, 0, s * 1.2); w.position.set(s * L * 0.25, legH + H * 0.5, 0); body.add(w); }
  const legs = [];
  for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const g = new THREE.Group(); g.position.set(x * H * 0.17, legH + H * 0.05, z * L * 0.32); body.add(g);
    g.add(part(capsule(0.045 * scale + H * 0.03, legH * 0.8), mat(b.face && !b.mane ? b.face : col || b.col), -legH * 0.5));
    legs.push(g);
  }
  if (b.stripes) trunk.material = mat('#7b5c42');
  root.userData.beast = {body, legs, head: headG, kind, scale};
  return root;
}

export function poseBeast(root, dt, speed, action = null) {
  const b = root.userData.beast; if (!b) return;
  root.userData.phase = (root.userData.phase || Math.random() * 6) + dt * (speed > 0.05 ? 2 + speed * 1.4 : 1);
  const p = root.userData.phase;
  if (b.float) { b.body.position.y = Math.sin(p * 1.3) * 0.12; b.body.rotation.y += dt * 0.4; return; }
  const a = speed > 0.05 ? Math.min(0.9, 0.25 + speed * 0.08) : 0;
  b.legs.forEach((g, i) => { g.rotation.x = Math.sin(p + (i === 0 || i === 3 ? 0 : Math.PI)) * a; });
  b.body.position.y = speed > 0.05 ? Math.abs(Math.sin(p)) * 0.04 * b.scale : 0;
  if (b.head) {
    b.head.rotation.x = action?.kind === 'graze' ? 0.9 : action?.kind === 'attack' ? -0.3 + Math.sin(action.t * Math.PI) * 0.8 : 0;
  }
}

// Monture (cheval par défaut) avec selle, pour le héros.
export function makeMount(kind = 'horse', col) {
  const m = makeBeast(kind, {scale: kind === 'boar' ? 1.6 : 1, col});
  const saddle = part(new THREE.BoxGeometry(0.45, 0.12, 0.6), mat('#5b3a22'));
  const b = BEASTS[kind] || BEASTS.horse;
  saddle.position.y = (b.legs + b.h * 0.5) * (kind === 'boar' ? 1.6 : 1);
  m.userData.beast.body.add(saddle);
  m.userData.seat = saddle.position.y + 0.1;
  return m;
}

// Étiquette de nom au-dessus d'une tête.
export function makeLabel(text, sub = '', colour = '#ffe9a8') {
  const cv = document.createElement('canvas');
  const s = 2;
  cv.width = 512 * s; cv.height = 96 * s;
  const g = cv.getContext('2d');
  g.scale(s, s);
  g.font = '600 30px "Alegreya Sans", system-ui, sans-serif';
  g.textAlign = 'center';
  g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,0.8)'; g.fillStyle = colour;
  g.strokeText(text, 256, 38); g.fillText(text, 256, 38);
  if (sub) { g.font = 'italic 22px "Alegreya Sans", system-ui, sans-serif'; g.fillStyle = '#d8d2c2'; g.strokeText(`<${sub}>`, 256, 72); g.fillText(`<${sub}>`, 256, 72); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: tex, depthWrite: false, transparent: true}));
  sp.scale.set(2.6, 0.49, 1);
  sp.renderOrder = 10;
  return sp;
}

// Marque au-dessus d'un donneur de quête : « ! » jaune (quête à prendre), « ? » (à rendre).
export function makeMark() {
  const make = (ch, col) => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128;
    const g = cv.getContext('2d');
    g.font = 'bold 110px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 10; g.strokeStyle = '#3a2400'; g.strokeText(ch, 64, 70); g.fillStyle = col; g.fillText(ch, 64, 70);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const tex = {'!': make('!', '#ffd23a'), '?': make('?', '#ffd23a'), '…': make('?', '#9a9a9a')};
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: tex['!'], depthWrite: false, transparent: true}));
  sp.scale.set(0.9, 0.9, 1); sp.renderOrder = 11; sp.visible = false;
  sp.userData.set = (ch) => { if (!ch) { sp.visible = false; return; } sp.visible = true; sp.material.map = tex[ch]; };
  return sp;
}
