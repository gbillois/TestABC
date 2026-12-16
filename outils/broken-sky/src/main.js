// The Broken Sky — Chapitre 1 : Dawnglade. Adaptation solo en three.js de « World of Oldcraft: The Broken Sky »
// (Stefan Vaskevich, code MIT, art et textes CC BY 4.0). Les autres joueurs sont les aventuriers simulés du jeu d'origine.
import * as THREE from 'three';
import {loadData} from './data.js';
import {Terrain} from './world/terrain.js';
import {buildVillage, buildHighcrown} from './world/village.js';
import {buildWater} from './world/water.js';
import {installAtmosphere} from './env/Atmosphere.js';
import {Weather, QUALITY} from './env/Weather.js';
import {Forest, FOREST_QUALITY} from './env/Forest.js';
import {Input} from './game/input.js';
import {World} from './game/world.js';
import {Hud} from './ui/hud.js';
import {Sfx} from './ui/sfx.js';
import {heroScreen} from './ui/hero.js';

const Q = new URLSearchParams(location.search);
const $ = (s) => document.querySelector(s);
const canvas = $('#scene');
const mobile = matchMedia('(pointer: coarse)').matches;
const quality = Q.get('q') || (mobile ? 'low' : 'high');

const status = (f, t) => { $('#progress').style.width = `${Math.round(f * 100)}%`; $('#status').textContent = t; };
const pictures = ['view_05_dawnglade', 'view_02_gate_court', 'view_04_long_look', 'view_06_hewnwood', 'view_09_sheafton', 'view_10_crownwater'];
$('#loadingPicture').src = `data/pictures/${pictures[(Math.random() * pictures.length) | 0]}.jpg`;

const renderer = new THREE.WebGLRenderer({canvas, antialias: !mobile, powerPreference: 'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.AgXToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.3, 9000);
installAtmosphere();
scene.fog = new THREE.FogExp2(0x9fb3c8, 1 / 9000);

const data = await loadData((f, what) => status(f * 0.6, `Reading ${what}…`));
status(0.62, 'Raising the valley…');
await frame();
const terrain = new Terrain(data, scene);

// lumière : soleil avec ombres qui suivent le héros, ciel ; l'heure et la météo du Panda Dojo
const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.castShadow = true;
sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
Object.assign(sun.shadow.camera, {left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 200});
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight(0xbcd2ff, 0x5a4a30, 1);
scene.add(hemi);
const hour = Number(Q.get('heure')) || 16.5;
const weather = new Weather(renderer, scene, {quality: QUALITY[quality === 'low' ? 'low' : 'high'], sun, hemi, hour, weather: Q.get('meteo') || 'clair'});
weather.speed = 1 / 120;     // une heure du jeu toutes les deux minutes

status(0.7, 'Building Dawnglade…');
await frame();
const village = buildVillage(scene, data, terrain);
buildHighcrown(scene, data, terrain);
const water = buildWater(scene, data, terrain);

status(0.78, 'Growing the woods…');
await frame();
const centre = {x: -1250, z: 450};
const rules = {
  height: (x, z) => terrain.height(x, z),
  slope: (x, z) => 1 - terrain.normal(x, z).y,
  edge: (x, z) => { const [, , wood] = terrain.mask(x, z); return wood ? 0 : 0.6; },
  density: (x, z) => {
    const [road, field, wood, wet] = terrain.mask(x, z);
    if (road > 0.1 || field || wet) return 0;
    const y = terrain.height(x, z);
    if (Math.hypot(x + 1375, z - 525) < 190) return 0.02;   // le village et ses abords
    if (wood) return 0.95;
    return y > 120 ? 0.35 : 0.1;
  },
  blocked: (x, z, r) => {
    for (const c of village.colliders) if (Math.hypot(c.x - x, c.z - z) < c.r + r + 1.5) return true;
    return terrain.mask(x, z)[0] > 0.05;
  },
};
const forest = new Forest(renderer, scene, terrain, rules, {...FOREST_QUALITY[quality === 'low' ? 'low' : 'medium'], centre});
const colliders = [...village.colliders, ...forest.obstacles.map((o) => ({x: o.x, z: o.z, r: o.r + 0.2}))];

status(0.9, 'Waking the village…');
await frame();
$('#loading').classList.add('done');

const hud = new Hud($('#ui'), camera);
const sfx = new Sfx();
const input = new Input(canvas);
const saved = World.saved();
const start = data.place.pl_valley_gate;
const hero = saved?.hero ? {...saved.hero, save: saved} : await heroScreen(data);
sfx.unlock();
const world = new World({data, scene, terrain, colliders, ui: hud, audio: sfx, hero: {x: start.cm[0] / 100 + 3, z: start.cm[1] / 100, yaw: Math.PI / 2, ...hero}});
world.input = input;
hud.attach(world);
if (!saved) {
  hud.banner('Dawnglade');
  setTimeout(() => hud.toast('Hegga, by the Valley Gate, has a word for you. Click her, or walk up and press F.'), 2500);
}

// ---------------------------------------------------------------- caméra à la troisième personne
const cam = {yaw: world.player.camYaw, pitch: 0.32, dist: 9, want: 9};
world.cam = cam;
const ray = new THREE.Raycaster();

function updateCamera(dt) {
  const P = world.player;
  const k = input.mouse.right || input.touch ? 0.005 : 0.005;
  cam.yaw -= input.look.dx * k; cam.pitch = THREE.MathUtils.clamp(cam.pitch + input.look.dy * k, -0.4, 1.35);
  if (input.mouse.right && !P.dead) { P.yaw = cam.yaw; }
  P.camYaw = cam.yaw;
  cam.want = THREE.MathUtils.clamp(cam.want + input.look.zoom * 1.4, 2.5, 28);
  cam.dist += (cam.want - cam.dist) * Math.min(1, dt * 8);
  const head = P.pos.clone().add(new THREE.Vector3(0, P.mounted ? 2.8 : 1.7, 0));
  const off = new THREE.Vector3(-Math.sin(cam.yaw) * Math.cos(cam.pitch), Math.sin(cam.pitch), -Math.cos(cam.yaw) * Math.cos(cam.pitch));
  let d = cam.dist;
  // ne pas passer sous le sol
  for (let s = 1; s <= 8; s++) { const p = head.clone().addScaledVector(off, (d * s) / 8); if (terrain.height(p.x, p.z) + 0.4 > p.y) { d = (d * (s - 1)) / 8 + 0.5; break; } }
  camera.position.copy(head).addScaledVector(off, d);
  camera.lookAt(head);
}

// ---------------------------------------------------------------- commandes
function pickAt(x, y) {
  ray.setFromCamera(new THREE.Vector2((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1), camera);
  const objs = [];
  for (const u of world.units) if (u !== world.player && u.object.visible) objs.push(u.object);
  for (const it of world.npcs.objects.items) if (it.mesh.visible) objs.push(it.mesh);
  const hits = ray.intersectObjects(objs, true);
  for (const h of hits) {
    let o = h.object;
    while (o && !o.userData.unit && !o.userData.object) o = o.parent;
    if (o?.userData.unit && !o.userData.unit.dead) return {unit: o.userData.unit};
    if (o?.userData.object) return {object: o.userData.object};
  }
  return null;
}

function interact(p) {
  const P = world.player;
  if (p.unit) {
    const u = p.unit;
    P.target = u;
    if (u.kind === 'npc') { if (P.distTo(u) < 6) world.npcs.talk(u); else hud.toast(`${u.name} is too far away.`, 'error'); }
    else if (u.kind === 'adventurer' && P.distTo(u) < 8) { u.faceTo(P.pos.x, P.pos.z); u.play('wave', 1); world.adventurers.say(u, 'greet_player', 'say'); }
    return;
  }
  if (p.object) {
    if (Math.hypot(p.object.x - P.pos.x, p.object.z - P.pos.z) < 5) world.npcs.objects.use(p.object);
    else hud.toast('Too far away.', 'error');
  }
}

function nearest() {
  const P = world.player;
  let best = null, bd = 5;
  for (const u of Object.values(world.npcs.units)) { const d = P.distTo(u); if (d < bd) { bd = d; best = {unit: u}; } }
  for (const it of world.npcs.objects.items) { if (!it.mesh.visible) continue; const d = Math.hypot(it.x - P.pos.x, it.z - P.pos.z); if (d < bd - 1) { bd = d + 1; best = {object: it}; } }
  return best;
}

function tabTarget() {
  const P = world.player;
  const list = world.creatures.list.filter((u) => !u.dead && u.attackable && u.distTo(P) < 40)
    .map((u) => { const a = Math.atan2(u.pos.x - P.pos.x, u.pos.z - P.pos.z) - cam.yaw; return {u, s: u.distTo(P) + Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) * 12 - (u.hostile ? 8 : 0)}; })
    .sort((a, b) => a.s - b.s);
  if (!list.length) return;
  const i = list.findIndex((x) => x.u === P.target);
  P.target = list[(i + 1) % list.length].u;
}

function controls() {
  const P = world.player;
  for (const c of input.clicks) {
    const p = pickAt(c.x, c.y);
    if (p) interact(p); else if (c.button === 0 && !input.touch) P.target = null;
  }
  if (input.hit('Escape')) { if (hud.isOpen) hud.close(); else P.target = null; }
  if (input.hit('Tab')) tabTarget();
  if (input.hit('KeyF')) { const n = nearest(); if (n) interact(n); }
  if (input.hit('KeyM')) P.toggleMount();
  if (input.hit('KeyL')) hud.isOpen ? hud.close() : hud.questLog();
  if (input.hit('KeyB')) hud.isOpen ? hud.close() : hud.bag();
  if (input.hit('KeyC')) hud.isOpen ? hud.close() : hud.character();
  if (input.hit('KeyH')) hud.isOpen ? hud.close() : hud.help();
  const skills = world.data.class[P.cls].skills;
  for (const s of skills) {
    if (!input.hit(`Digit${s.slot}`, `Numpad${s.slot}`)) continue;
    if (!world.combat.skillsOf(P).includes(s)) { hud.toast(`Your trainer at the Yard teaches ${s.name} at level ${s.learned_at_level}.`, 'error'); continue; }
    if (s.target === 'enemy' && (!P.target || P.target.dead || !P.target.attackable)) tabTarget();
    if (P.mounted) P.dismount();
    const t = s.target === 'ally_or_self' ? (P.target && !P.target.attackable ? P.target : P) : P.target;
    const err = world.combat.use(P, s, t);
    if (err) hud.toast(err, 'error');
    else if (t && t.kind === 'creature') { t.threat = t.threat || P; P.outOfCombat = 0; }
  }
}

// ---------------------------------------------------------------- boucle
const clock = new THREE.Clock();
let saveTimer = 10;
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });
addEventListener('beforeunload', () => world.save());

renderer.setAnimationLoop(() => {
  const dt = Math.min(0.05, clock.getDelta());
  controls();
  world.player.control(dt, input, camera);
  world.update(dt);
  updateCamera(dt);
  terrain.update(world.player.pos.x, world.player.pos.z);
  weather.rainCenter = camera.position;
  weather.update(dt, world.player.pos);
  renderer.toneMappingExposure = weather.exposure;
  forest.setLight(sun, hemi, camera); forest.update(camera);
  water.update(dt, camera);
  village.sails.rotation.z += dt * 0.4;
  hud.update(dt);
  sfx.update(dt, world, weather);
  input.endFrame();
  renderer.render(scene, camera);
  if ((saveTimer -= dt) < 0) { saveTimer = 10; world.save(); }
});

// pour les tests
window.game = {world, camera, weather, terrain, renderer, scene};

function frame() { return new Promise((r) => requestAnimationFrame(() => r())); }
