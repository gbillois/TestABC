import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import GUI from 'three/addons/libs/lil-gui.module.min.js';
import { Character } from './game/Character.js';
import { World } from './game/World.js';
import { CameraRig } from './game/CameraRig.js';
import { Input, PAD } from './game/Input.js';
import { MOVES, EMOTES, TUNING } from './game/moves.js';
import { Trail } from './fx/Trail.js';
import { Particles } from './fx/Particles.js';
import { Post } from './fx/Post.js';
import { Sfx } from './fx/Audio.js';
import { Hud } from './ui/Hud.js';
import { saturate } from './anim/springs.js';
import { QUALITY as SKY_Q, WEATHERS, WEATHER_ORDER } from './env/Weather.js';
import { Ambience } from './env/Ambience.js';

const Q = new URLSearchParams(location.search);
const TEST = Q.has('test');
const DEMO = Q.has('demo');
const MANGA = Q.get('style') === 'manga';
// Quality presets with numbers (idea from "Ultra-Realistic Blockworld"): ?preset=low|medium|high. Touch devices start on medium.
const PRESETS = {
  low: { terrainStep: 2, grass: 9000, grassSize: 34, trees: 150, rocks: 60, shadow: 1024, pixelRatio: 1, texSize: 256, fog: 0.0024 },
  medium: { terrainStep: 1.5, grass: 22000, grassSize: 44, trees: 260, rocks: 100, shadow: 2048, pixelRatio: 1.5, texSize: 512, fog: 0.0019 },
  high: { terrainStep: 1, grass: 48000, grassSize: 54, trees: 380, rocks: 140, shadow: 2048, pixelRatio: 1.75, texSize: 512, fog: 0.0016 },
};
const presetName = PRESETS[Q.get('preset')] ? Q.get('preset') : (matchMedia('(pointer: coarse)').matches ? 'medium' : 'high');
const PRESET = { ...PRESETS[presetName] };
// The forest (?decor=foret): physical sky, volumetric clouds, weather and time of day, the forest (src/env/).
const FOREST = Q.get('decor') === 'foret';
if (FOREST) {
  PRESET.forest = true;
  PRESET.sky = SKY_Q[presetName];
  PRESET.hour = Q.has('heure') ? +Q.get('heure') : 16.9;
  PRESET.weather = WEATHERS[Q.get('meteo')] ? Q.get('meteo') : 'clair';
  PRESET.name = presetName;
}
const canvas = document.getElementById('view');
const loadingEl = document.getElementById('loading');

// ---------------------------------------------------------------- renderer
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: TEST });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = FOREST ? THREE.AgXToneMapping : THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 3200);

// ---------------------------------------------------------------- assets
const loader = new GLTFLoader();
const bar = loadingEl.querySelector('i');
const progress = [0, 0, 0];
const load = (name, i) => loader.loadAsync(`${import.meta.env.BASE_URL}models/${name}.glb`, (e) => {
  if (e.total) { progress[i] = e.loaded / e.total; bar.style.width = `${((progress[0] * 0.8 + progress[1] * 0.1 + progress[2] * 0.1) * 100).toFixed(0)}%`; }
});
const [pandaGltf, swordGltf, fanGltf] = await Promise.all([load('panda', 0), load('sword', 1), load('fan', 2)]);

const maxAniso = renderer.capabilities.getMaxAnisotropy();
for (const g of [pandaGltf, swordGltf, fanGltf]) {
  g.scene.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true;
    for (const k of ['map', 'normalMap', 'metalnessMap', 'roughnessMap']) if (o.material[k]) o.material[k].anisotropy = maxAniso;
  });
}

// ---------------------------------------------------------------- world + character
const world = await World.build(scene, renderer, PRESET);
world.camera = camera;
const player = new Character(pandaGltf);
player.ground = (x, z) => world.groundAt(x, z);
scene.add(player.root);
player.pos.set(0, 0, -1.5);

// weapons: built in the rest pose (T-pose, facing +Z), then parented to the hand bones
function socketFor(hand, model, { scale, grip, across = 0.1, drop = 0.035 }) {
  const fore = hand.parent;
  const w = new THREE.Vector3(), f = new THREE.Vector3();
  hand.getWorldPosition(w); fore.getWorldPosition(f);
  const X = w.clone().sub(f).setY(0).normalize();      // along the fingers
  const Y = new THREE.Vector3(0, 0, 1);                // thumb side: blade direction
  const Z = new THREE.Vector3().crossVectors(X, Y);
  const socket = new THREE.Group();
  const gripWorld = w.clone().addScaledVector(X, across).add(new THREE.Vector3(0, -drop, 0));
  const m = new THREE.Matrix4().makeBasis(X, Y, Z);
  socket.quaternion.setFromRotationMatrix(m);
  socket.scale.setScalar(scale);
  socket.position.copy(gripWorld).sub(new THREE.Vector3(0, grip, 0).multiplyScalar(scale).applyQuaternion(socket.quaternion));
  socket.add(model);
  scene.add(socket);
  socket.updateMatrixWorld(true);
  hand.attach(socket);
  return socket;
}
player.root.updateMatrixWorld(true);
const sword = socketFor(player.B.RightHand, swordGltf.scene, { scale: 0.8, grip: -0.74 });
const fan = socketFor(player.B.LeftHand, fanGltf.scene, { scale: 0.34, grip: -0.5 });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
player.addWeapon(player.B.RightHand, sword, [V(0, -0.2, 0), V(0, 0.15, 0), V(0, 0.5, 0), V(0.1, 0.8, 0), V(0, 0.94, 0)]);
player.addWeapon(player.B.LeftHand, fan, [V(0, 0.1, 0), V(0, 0.52, 0), V(-0.85, 0.2, 0), V(0.85, 0.2, 0), V(-0.55, 0.45, 0), V(0.55, 0.45, 0)]);
const BLADE = { sword: [new THREE.Vector3(0, -0.42, 0), new THREE.Vector3(0, 0.94, 0)], fan: [new THREE.Vector3(0, -0.35, 0), new THREE.Vector3(0, 0.55, 0)] };
let weaponMode = 0; // 0 sabre + éventail, 1 sabre, 2 éventail, 3 mains nues
function setWeapons(mode) { weaponMode = mode % 4; sword.visible = weaponMode < 2; fan.visible = weaponMode === 0 || weaponMode === 2; }

// Holsters: during emotes the props leave the hands (sabre across the back, fan at the belt),
// so bare-handed clips can't drag them through the body.
function addHolster(socket, parent, center, Y, Z, offset, worldScale) {
  socket.userData.grip = { parent: socket.parent, p: socket.position.clone(), q: socket.quaternion.clone(), s: socket.scale.clone() };
  const y = Y.clone().normalize(), z = Z.clone().normalize(), x = new THREE.Vector3().crossVectors(y, z);
  const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  const pos = center.clone().sub(offset.clone().multiplyScalar(worldScale).applyQuaternion(q));
  const world = new THREE.Matrix4().compose(pos, q, new THREE.Vector3(worldScale, worldScale, worldScale));
  parent.updateWorldMatrix(true, false);
  const local = new THREE.Matrix4().copy(parent.matrixWorld).invert().multiply(world);
  const h = { parent, p: new THREE.Vector3(), q: new THREE.Quaternion(), s: new THREE.Vector3() };
  local.decompose(h.p, h.q, h.s);
  socket.userData.holster = h;
  socket.userData.holstered = false;
}
/** Move a prop between hand and holster, blending from where it currently is (no pop). */
function setHolstered(socket, on) {
  if (socket.userData.holstered === on) return;
  const t = on ? socket.userData.holster : socket.userData.grip;
  socket.updateWorldMatrix(true, false); t.parent.updateWorldMatrix(true, false);
  const local = new THREE.Matrix4().copy(t.parent.matrixWorld).invert().multiply(socket.matrixWorld);
  const p0 = new THREE.Vector3(), q0 = new THREE.Quaternion();
  local.decompose(p0, q0, new THREE.Vector3());
  t.parent.add(socket); socket.position.copy(p0); socket.quaternion.copy(q0); socket.scale.copy(t.s);
  socket.userData.blend = { p0, q0, t, u: 0 };
  socket.userData.holstered = on;
}
function updateSocketBlend(socket, dt) {
  const b = socket.userData.blend;
  if (!b) return;
  b.u = Math.min(1, b.u + dt / 0.17);
  const e = b.u * b.u * (3 - 2 * b.u);
  socket.position.lerpVectors(b.p0, b.t.p, e);
  socket.quaternion.slerpQuaternions(b.q0, b.t.q, e);
  if (b.u >= 1) socket.userData.blend = null;
}
// measured on the idle stance (the T-pose spine is upright, the animated one is hunched)
player.bank.applyPose(player.carry);
player.root.updateMatrixWorld(true);
const sp2 = player.B.Spine2.getWorldPosition(new THREE.Vector3()), sp0 = player.B.Spine.getWorldPosition(new THREE.Vector3());
addHolster(sword, player.B.Spine2, V(sp2.x, sp2.y - 0.02, sp2.z - 0.42), V(0.84, -0.54, 0), V(0, 0, -1), V(0, 0, 0), 0.8);
addHolster(fan, player.B.Spine, V(sp0.x, sp0.y - 0.02, sp0.z - 0.37), V(-0.25, 1, 0), V(0, 0, -1), V(0, -0.5, 0), 0.34);
player.bank.applyPose(player.bank.rest);
const ARMED_CLIPS = new Set(Object.values(MOVES).map((m) => m.clip));

// Sheathe / draw: no clip exists for it, so the arms are driven by IK to the holsters,
// the props change hands at the top of the reach, then the arms relax back into the animation.
const SHEATH = { state: 'hand', t: 0, reachIn: 0.26, reachOut: 0.3, manual: false };
const mkReach = (sideName, sideSign, socket, gripLocal) => {
  const r = { upper: player.B[`${sideName}Arm`], lower: player.B[`${sideName}ForeArm`], hand: player.B[`${sideName}Hand`], target: new THREE.Vector3(), w: 0, side: sideSign, socket, gripLocal };
  player.reaches.push(r);
  return r;
};
const reaches = [mkReach('Right', -1, sword, V(0, -0.74, 0)), mkReach('Left', 1, fan, V(0, -0.5, 0))];
const _hm = new THREE.Matrix4();
function updateSheath(dt, want) {
  const S2 = SHEATH;
  if (player.state === 'action' && S2.state !== 'hand') { // attacking: the blade must be in hand now
    setHolstered(sword, false); setHolstered(fan, false); S2.state = 'hand'; S2.manual = false;
  } else if (S2.state === 'hand' && want) { S2.state = 'toBack'; S2.t = 0; S2.swapped = false; sfx.sheath(false); }
  else if (S2.state === 'back' && !want) { S2.state = 'toHand'; S2.t = 0; S2.swapped = false; sfx.sheath(true); }
  let w = 0;
  if (S2.state === 'toBack' || S2.state === 'toHand') {
    S2.t += dt;
    const u = S2.t / S2.reachIn, v = (S2.t - S2.reachIn) / S2.reachOut;
    w = u < 1 ? u * u * (3 - 2 * u) : 1 - Math.min(1, v) * Math.min(1, v) * (3 - 2 * Math.min(1, v));
    if (u >= 1 && !S2.swapped) { S2.swapped = true; const on = S2.state === 'toBack'; setHolstered(sword, on); setHolstered(fan, on); }
    if (v >= 1) S2.state = S2.state === 'toBack' ? 'back' : 'hand';
  }
  for (const r of reaches) {
    r.w = r.socket.visible ? w : 0;
    if (r.w <= 0) continue;
    const h = r.socket.userData.holster;
    h.parent.updateWorldMatrix(true, false);
    r.target.copy(r.gripLocal).applyMatrix4(_hm.compose(h.p, h.q, h.s)).applyMatrix4(h.parent.matrixWorld);
  }
  updateSocketBlend(sword, dt); updateSocketBlend(fan, dt);
}
const rig = new CameraRig(camera);
rig.ground = (x, z) => world.groundAt(x, z);
const input = new Input(canvas);
const trail = new Trail(scene);
const particles = new Particles(scene);
const post = new Post(renderer, scene, camera);
post.manga.hide = [world.grass.mesh, world.water.mesh];
post.petals = world.petals.mesh;
post.manga.sunDir = world.sunDir;
post.manga.pass.uniforms.uWaterY.value = world.waterY;
post.manga.pass.uniforms.uPond.value.set(world.pond.x, world.pond.z, world.pond.r + 6);
const sfx = new Sfx();
const hud = new Hud(document.getElementById('ui'));
input.onFirstGesture = () => sfx.unlock();
const skeleton = new THREE.SkeletonHelper(player.bank.armature);
skeleton.visible = false;
scene.add(skeleton);

// ---------------------------------------------------------------- lab panel
const S = { manga: MANGA, clip: '—', timeScale: 1, paused: false, slow: false, trail: true, post: true, skeleton: false, orbit: false, bloom: 0.38, exposure: 1.05 };
const gui = new GUI({ title: 'Labo d’animation' });
const fClips = gui.addFolder('Lecteur de clips');
const clipNames = Object.keys(player.bank.clips).sort();
fClips.add(S, 'clip', ['—', ...clipNames]).name('Clip brut').onChange((v) => player.viewClip(v === '—' ? null : v));
fClips.add({ stop: () => { S.clip = '—'; player.viewClip(null); gui.controllersRecursive().forEach((c) => c.updateDisplay()); } }, 'stop').name('Revenir au jeu');
const fTime = gui.addFolder('Temps');
fTime.add(S, 'timeScale', 0.05, 1.5, 0.05).name('Vitesse');
fTime.add(S, 'paused').name('Pause').listen();
fTime.add({ step: () => { S.paused = true; stepOnce = true; } }, 'step').name('Image suivante');
fTime.add(player, 'attackSpeed', 0.5, 1.6, 0.05).name('Vitesse d’attaque');
const fLayers = gui.addFolder('Couches procédurales');
fLayers.add(player.opts, 'inertialize').name('Inertialisation');
fLayers.add(player.opts, 'footIK').name('IK + verrouillage des pieds');
fLayers.add(player.opts, 'lean').name('Inclinaison (banking)');
fLayers.add(player.opts, 'lookAt').name('Regard (tête/buste)');
fLayers.add(player.opts, 'overlap').name('Overlap du buste');
fLayers.add(player.opts, 'squash').name('Squash & stretch');
fLayers.add(S, 'trail').name('Traînée de lame').onChange((v) => { trail.enabled = v; });
const fRender = gui.addFolder('Rendu');
fRender.add(S, 'post').name('Post-traitement').onChange((v) => { post.enabled = v; });
gui.add(S, 'manga').name('Style manga (Y)').onChange((v) => post.setManga(v));
// colour manga by default (the owner's reference is in colour); ?manga=nb for the black-and-white page
const mangaCol = { couleur: Q.get('manga') !== 'nb' };
post.manga.pass.uniforms.uColor.value = mangaCol.couleur ? 1 : 0;
gui.add(mangaCol, 'couleur').name('Manga en couleurs').onChange((v) => { post.manga.pass.uniforms.uColor.value = v ? 1 : 0; });
// one button on the game screen (big on phones and tablets): Normal → Manga couleur → Manga N&B, live
const styleBtn = document.createElement('button');
styleBtn.id = 'styleBtn'; styleBtn.type = 'button';
const styleName = () => (!S.manga ? 'Style : normal' : mangaCol.couleur ? 'Style : manga couleur' : 'Style : manga N&B');
const setStyle = (manga, couleur) => {
  S.manga = manga; mangaCol.couleur = couleur;
  post.manga.pass.uniforms.uColor.value = couleur ? 1 : 0; post.setManga(manga);
  styleBtn.textContent = styleName(); gui.controllersRecursive().forEach((c) => c.updateDisplay());
};
styleBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
styleBtn.addEventListener('click', (e) => {
  e.stopPropagation(); e.preventDefault();
  if (!S.manga) setStyle(true, true); else if (mangaCol.couleur) setStyle(true, false); else setStyle(false, true);
});
styleBtn.textContent = styleName();
document.body.appendChild(styleBtn);

// ---------------------------------------------------------------- the forest's weather and clock (?decor=foret)
const HOURS = [['Aube', 6.0], ['Matin', 9], ['Midi', 12.5], ['Après-midi', 15.3], ['Soir', 16.9], ['Crépuscule', 17.75], ['Nuit', 22]];
let ambience = null;
const W = world.weather;
const ENV = { meteo: W ? W.name : 'clair', heure: W ? W.hour : 17.4, defile: false };
const envBtns = {};
function hourName(h) { let best = HOURS[0], bd = 99; for (const k of HOURS) { const d = Math.min(Math.abs(h - k[1]), 24 - Math.abs(h - k[1])); if (d < bd) { bd = d; best = k; } } return best[0]; }
function refreshEnvButtons() {
  if (!W) return;
  envBtns.meteo.textContent = `Météo : ${WEATHERS[W.name].label}`;
  envBtns.heure.textContent = `Heure : ${hourName(W.hour)}`;
  ENV.meteo = W.name; ENV.heure = W.hour;
  gui.controllersRecursive().forEach((c) => c.updateDisplay());
}
const nextWeather = () => { W.next(); refreshEnvButtons(); };
const nextHour = () => {
  let i = HOURS.findIndex((k) => k[0] === hourName(W.hour));
  W.hour = HOURS[(i + 1) % HOURS.length][1]; refreshEnvButtons();
};
if (W) {
  ambience = new Ambience(sfx);
  W.on((e) => { if (e.type === 'lightning') ambience.thunder(e.distance); });
  const bar = document.createElement('div'); bar.id = 'envBar';
  for (const [key, fn] of [['meteo', nextWeather], ['heure', nextHour]]) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'envBtn';
    b.addEventListener('pointerdown', (e) => e.stopPropagation());
    b.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); fn(); });
    envBtns[key] = b; bar.appendChild(b);
  }
  bar.appendChild(styleBtn);
  document.body.appendChild(bar);
  const fEnv = gui.addFolder('Météo et heure');
  fEnv.add(ENV, 'meteo', Object.fromEntries(WEATHER_ORDER.map((k) => [WEATHERS[k].label, k]))).name('Météo (B)').onChange((v) => { W.set(v); refreshEnvButtons(); });
  fEnv.add(ENV, 'heure', 0, 24, 0.05).name('Heure (N)').onChange((v) => { W.hour = v; refreshEnvButtons(); });
  fEnv.add(ENV, 'defile').name('Le temps passe (V)').onChange((v) => { W.speed = v ? 1 / 30 : 0; });
  refreshEnvButtons();
}
fRender.add(S, 'bloom', 0, 1.2, 0.01).name('Bloom').onChange((v) => { post.bloom.strength = v; });
fRender.add(S, 'exposure', 0.5, 1.8, 0.01).name('Exposition').onChange((v) => { if (world.weather) world.exposureBias = v / 1.05; else renderer.toneMappingExposure = v; });
fRender.add(S, 'skeleton').name('Squelette').onChange((v) => { skeleton.visible = v; });
fRender.add(S, 'orbit').name('Caméra en orbite').onChange((v) => { rig.orbit = v; });
fRender.close();
if (innerWidth < 900) gui.close();

// ---------------------------------------------------------------- frame
let hitstop = 0, stepOnce = false, time = 0;
const base = new THREE.Vector3(), tip = new THREE.Vector3(), prevBase = new THREE.Vector3(), prevTip = new THREE.Vector3();
const _p = new THREE.Vector3(), _d = new THREE.Vector3(), _look = new THREE.Vector3();
const cmd = { move: new THREE.Vector2(), sprint: false, walk: false, jumpHeld: false, lookTarget: _look, aim: aimAssist };

function aimAssist(c, wantYaw) {
  let best = null, bestScore = 1e9;
  for (const d of world.dummies) {
    const dx = d.x - c.pos.x, dz = d.z - c.pos.z, dist = Math.hypot(dx, dz);
    if (dist > 6.5) continue;
    const yaw = Math.atan2(dx, dz);
    const da = Math.abs(Math.atan2(Math.sin(yaw - wantYaw), Math.cos(yaw - wantYaw)));
    if (da > 1.05) continue;
    const score = da * 3 + dist * 0.4;
    if (score < bestScore) { bestScore = score; best = { yaw, dist }; }
  }
  return best;
}

const KEYMAP = {
  Space: () => player.press('jump'),
  KeyJ: () => player.press('light'), Mouse0: () => player.press('light'),
  KeyK: () => player.press('heavy'), Mouse2: () => player.press('heavy'),
  KeyE: () => player.press('spin'), KeyL: () => player.press('spin'),
  KeyF: () => player.press('leap'),
  KeyR: () => player.knockDown(),
  KeyT: () => { S.slow = !S.slow; },
  KeyP: () => { S.paused = !S.paused; },
  KeyG: () => setWeapons(weaponMode + 1),
  KeyX: () => { SHEATH.manual = !SHEATH.manual; },
  KeyH: () => { const h = document.getElementById('ui').classList.toggle('hidden'); gui.domElement.style.display = h ? 'none' : ''; },
  KeyM: () => { sfx.muted = !sfx.muted; },
  KeyB: () => { if (W) nextWeather(); },
  KeyN: () => { if (W) nextHour(); },
  KeyV: () => { if (W) { ENV.defile = !ENV.defile; W.speed = ENV.defile ? 1 / 30 : 0; refreshEnvButtons(); } },
  KeyY: () => { S.manga = !S.manga; post.setManga(S.manga); styleBtn.textContent = styleName(); gui.controllersRecursive().forEach((c) => c.updateDisplay()); },
};
// gamepad (standard mapping): A jump · X light · Y heavy · B spin · RB leap · LB sheathe · RT/L3 sprint · LT walk
const emote = (name) => { if (S.clip !== '—') { S.clip = '—'; gui.controllersRecursive().forEach((c) => c.updateDisplay()); } player.playEmote(name); };
Object.assign(KEYMAP, {
  [`Pad${PAD.A}`]: KEYMAP.Space, [`Pad${PAD.X}`]: KEYMAP.KeyJ, [`Pad${PAD.Y}`]: KEYMAP.KeyK, [`Pad${PAD.B}`]: KEYMAP.KeyE,
  [`Pad${PAD.RB}`]: KEYMAP.KeyF, [`Pad${PAD.LB}`]: KEYMAP.KeyX,
  [`Pad${PAD.L3}`]: () => { input.pad.sprintLatch = !input.pad.sprintLatch; },
  [`Pad${PAD.R3}`]: () => rig.recenter(player.yaw),
  [`Pad${PAD.START}`]: KEYMAP.KeyP, [`Pad${PAD.SELECT}`]: KEYMAP.KeyT,
  [`Pad${PAD.UP}`]: () => emote('cheer'), [`Pad${PAD.RIGHT}`]: () => emote('dance'), [`Pad${PAD.DOWN}`]: () => emote('sit'),
  [`Pad${PAD.LEFT}`]: KEYMAP.KeyG,
});
input.onPadChange = (p) => hud.setPad(p.connected, p.id);
Object.keys(EMOTES).forEach((name, i) => { KEYMAP[`Digit${i + 1}`] = () => emote(name); });

function bladePoints() {
  const useSword = sword.visible || !fan.visible;
  const s = useSword ? sword : fan, b = useSword ? BLADE.sword : BLADE.fan;
  s.updateWorldMatrix(true, false);
  base.copy(b[0]).applyMatrix4(s.matrixWorld);
  tip.copy(b[1]).applyMatrix4(s.matrixWorld);
}

function registerHit(d, point, dir, power, shake) {
  d.lastHitId = player.hitId;
  d.hit(dir, power);
  particles.hitBurst(point, dir, power);
  hitstop = Math.min(0.15, 0.05 + 0.028 * power);
  rig.shake(0.22 + shake * 0.5); rig.kick(-14 * power);
  post.punch(0.16 * power);
  post.manga.word(power >= 2.5 ? 'slam' : power >= 1.6 ? 'heavy' : 'light', point, Math.min(1.5, power / 2));
  sfx.hit(power);
  input.rumble(0.35 + 0.22 * power, 70 + 45 * power);
  hud.hit(1);
}

function frame(realDt) {
  time += realDt;
  input.updatePad();
  for (const code of input.poll()) KEYMAP[code]?.();
  rig.rotate(input.mouseDX * 0.0026, input.mouseDY * 0.0021);
  const pl = input.pad.look;
  if (pl.x || pl.y) rig.rotate(pl.x * Math.abs(pl.x) * realDt * 3.4, pl.y * Math.abs(pl.y) * realDt * 2.0);
  input.mouseDX = input.mouseDY = 0;
  if (input.wheel) { rig.zoom(input.wheel * 0.1); input.wheel = 0; }
  const ar = (input.held('ArrowRight') ? 1 : 0) - (input.held('ArrowLeft') ? 1 : 0), au = (input.held('ArrowUp') ? 1 : 0) - (input.held('ArrowDown') ? 1 : 0);
  if (ar || au) rig.rotate(ar * realDt * 2.2, au * realDt * 1.2);

  let dt = realDt * S.timeScale * (S.slow ? 0.2 : 1);
  if (S.paused) { dt = stepOnce ? 1 / 60 : 0; stepOnce = false; }
  if (hitstop > 0) { hitstop -= realDt; dt *= 0.03; }

  // ---- player
  const v = input.virtual;
  cmd.move.copy(input.moveVector(rig.heading));
  cmd.sprint = v ? !!v.sprint : input.held('ShiftLeft') || input.held('ShiftRight') || input.padHeld(PAD.RT) || input.pad.sprintLatch;
  cmd.walk = v ? !!v.walk : input.held('KeyC') || input.padHeld(PAD.LT);
  cmd.jumpHeld = v ? !!v.jump : input.held('Space') || input.padHeld(PAD.A);
  let near = null, nd = 9;
  for (const d of world.dummies) { const l = Math.hypot(d.x - player.pos.x, d.z - player.pos.z); if (l < nd) { nd = l; near = d; } }
  if (near) _look.set(near.x, 1.9, near.z);
  else _look.set(player.pos.x + Math.sin(rig.heading) * 12, 1.7 - Math.sin(rig.pitch) * 6, player.pos.z + Math.cos(rig.heading) * 12);

  prevBase.copy(base); prevTip.copy(tip);
  updateSheath(dt, SHEATH.manual || player.state === 'emote' || (player.state === 'viewer' && !ARMED_CLIPS.has(player.viewer.clip.name)));
  player.update(dt, cmd);
  world.confine(player.pos);
  player.settle(dt);
  player.root.updateMatrixWorld(true);
  bladePoints();
  trail.update(dt, base, tip, player.hitActive && weaponMode !== 3);

  // ---- blade vs dummies (swept between frames)
  if (player.hitActive && dt > 0) {
    const m = player.move;
    for (const d of world.dummies) {
      if (d.lastHitId === player.hitId) continue;
      let hit = false;
      for (let k = 0; k < 2 && !hit; k++) {
        for (const s of [0.1, 0.4, 0.7, 1.0]) {
          _p.copy(prevBase).lerp(prevTip, s).lerp(_d.copy(base).lerp(tip, s), k === 0 ? 1 : 0.5);
          if (_p.y > 0.25 && _p.y < d.height + 0.2 && Math.hypot(_p.x - d.x, _p.z - d.z) < d.radius + 0.14) { hit = true; break; }
        }
      }
      if (!hit) continue;
      _d.copy(tip).sub(prevTip).setY(0);
      if (_d.lengthSq() < 1e-6) _d.set(d.x - player.pos.x, 0, d.z - player.pos.z);
      _d.normalize();
      const a = Math.atan2(_p.x - d.x, _p.z - d.z);
      _p.set(d.x + Math.sin(a) * 0.4, Math.min(Math.max(_p.y, 0.9), 2.3), d.z + Math.cos(a) * 0.4);
      registerHit(d, _p, _d, m.power, m.shake);
    }
  }

  // ---- animation events
  for (const e of player.events) {
    if (e.type === 'step') { sfx.step(e.speed); if (e.speed > 3.4) particles.dustPuff(e.pos, 0.5, 0.6); }
    else if (e.type === 'jump') { post.manga.word('jump', e.pos, 0.6); sfx.jump(); particles.dustPuff(e.pos, 1.2, 1); }
    else if (e.type === 'land') { if (e.power > 0.35) post.manga.word('land', e.pos, e.power); sfx.land(e.power); if (e.power > 0.35) input.rumble(e.power * 0.5, 90); particles.dustPuff(e.pos, 1.5 + e.power * 3, 1 + e.power); rig.shake(e.power * 0.3); }
    else if (e.type === 'swing') sfx.swing(e.power);
    else if (e.type === 'slam') {
      _p.copy(tip).setY(world.groundAt(tip.x, tip.z));
      particles.shockwave(_p, 2.2 + e.power * 0.7);
      particles.dustPuff(_p, 5, 2.6);
      rig.shake(0.3 + e.power * 0.15); rig.kick(-10 * e.power); sfx.slam(e.power); post.manga.word('slam', _p, 1.5); post.manga.impact(1); input.rumble(0.5 + e.power * 0.15, 160);
      for (const d of world.dummies) {
        if (d.lastHitId === player.hitId || Math.hypot(d.x - _p.x, d.z - _p.z) > 2.4) continue;
        _d.set(d.x - _p.x, 0, d.z - _p.z).normalize();
        registerHit(d, new THREE.Vector3(d.x, 1.2, d.z).addScaledVector(_d, -0.4), _d, e.power * 0.7, 0.6);
      }
    }
  }
  player.events.length = 0;

  world.update(dt, realDt, player.pos);
  if (ambience) {
    ambience.update(realDt, world.weather, 1);
    if (W.speed > 0 && Math.random() < realDt) refreshEnvButtons();
  }
  particles.update(dt);
  rig.update(realDt, player.pos, player.vel, saturate((player.speed - TUNING.runSpeed) / (TUNING.sprintSpeed - TUNING.runSpeed)));
  particles.setViewport(renderer.domElement.height, camera.fov);
  hud.update(realDt, player, S.slow || S.timeScale < 0.5, input.locked || input.pad.connected);
  post.manga.update(realDt, time, _p.copy(player.pos).setY(player.pos.y + 1.2), saturate((player.speed - TUNING.runSpeed) / (TUNING.sprintSpeed - TUNING.runSpeed)) * 0.55 + (player.state === 'action' ? 0.35 : 0));
  post.render(realDt, time);
}

// ---------------------------------------------------------------- boot
function resize() {
  const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio, TEST ? 1 : PRESET.pixelRatio);
  renderer.setPixelRatio(pr); renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  post.setSize(w, h, pr);
}
addEventListener('resize', resize);
resize();
setWeapons(0);

const lab = { SHEATH, player, world, rig, input, post, trail, particles, sfx, gui, S, MOVES, THREE, scene, camera, renderer, sword, fan, manual: TEST,
  step(n = 1, dt = 1 / 60) { for (let i = 0; i < n; i++) frame(dt); } };
window.lab = lab;

let last = performance.now();
renderer.setAnimationLoop((now) => {
  const realDt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!lab.manual) frame(realDt);
});
// ---------------------------------------------------------------- film (?demo=1): a fixed flight over the valley, frame-exact capture with renderAt(t)
const FILM = [
  // t (s), camera position, look-at
  [0, [-9, 3.2, -9], [0, 1.4, 0]], [5, [8, 4.5, -10], [0, 1.2, 2]], [10, [6, 6, 24], [0, 2, 8]],
  [15, [-10, 9, 48], [3, -2, 70]], [20, [-24, 6, 96], [-6, -6, 112]], [25, [10, 30, 150], [0, 0, 40]], [30, [-60, 60, 120], [0, 4, 0]],
];
const filmPos = new THREE.CatmullRomCurve3(FILM.map((k) => new THREE.Vector3(...k[1]))), filmLook = new THREE.CatmullRomCurve3(FILM.map((k) => new THREE.Vector3(...k[2])));
const FILM_LEN = FILM[FILM.length - 1][0];
function renderAt(t) {
  const u = Math.min(1, Math.max(0, t / FILM_LEN));
  world.time = t; world.update(0, 0, player.pos);
  world.grass.update(t, camera.position, player.pos); world.water.update(t);
  camera.position.copy(filmPos.getPoint(u)); camera.lookAt(filmLook.getPoint(u));
  camera.fov = 40; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  post.manga.update(1, t, _p.copy(player.pos).setY(player.pos.y + 1.2), 0);
  post.render(1 / 60, t);
}
window.renderAt = renderAt;
lab.renderAt = renderAt; lab.preset = { name: presetName, ...PRESET }; lab.world = world;

// prepare every shader before the first frame (nothing compiles while playing), in the manga style too
post.setManga(true); post.render(1 / 60, 0); post.setManga(S.manga);
await renderer.compileAsync(scene, camera);
frame(1 / 60);
if (DEMO) {
  lab.manual = true;
  let t0 = performance.now();
  const loop = () => { renderAt(((performance.now() - t0) / 1000) % FILM_LEN); requestAnimationFrame(loop); };
  if (!TEST) loop();
}
loadingEl.classList.add('done');
document.title = 'Panda Fighter — Labo d’animation';
window.__ready = true;
