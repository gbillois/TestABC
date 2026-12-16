// Le lac de mon père : le lac de Vesoul-Vaivre reconstitué à partir des données publiques.
import * as T from 'three';
import {loadData} from './lac/data.js';
import {createTerrain} from './lac/terrain.js';
import {createBuildings, orthoSampler} from './lac/buildings.js';
import {createTrees} from './lac/trees.js';
import {createFeatures} from './lac/features.js';
import {createGrass} from './lac/grass.js';
import {createBoat, CARAVELLE} from './lac/boat.js';
import {createWater} from './lac/water.js';
import {createWeather, SKIES, BEAUFORT, COMPASS} from './lac/weather.js';
import {createViews, createControls} from './lac/camera.js';
import {daylight} from './lac/sun.js';

const params = new URLSearchParams(location.search);
const low = params.has('low') || (!params.has('high') && matchMedia('(max-width: 700px), (pointer: coarse)').matches);
const $ = id => document.getElementById(id);
const progress = (f, label) => { $('progress').style.width = `${Math.round(f * 100)}%`; $('status').textContent = label; };

async function start() {
  const canvas = $('scene');
  const renderer = new T.WebGLRenderer({canvas, antialias: !low, logarithmicDepthBuffer: true, powerPreference: 'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio, low ? 1.5 : 2));
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(55, innerWidth / innerHeight, .3, 60000);

  progress(.05, 'Chargement des données IGN');
  const data = await loadData(progress);
  const loader = new T.TextureLoader();
  const manager = loader.manager;
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  progress(.3, 'Le relief et les rives');
  const terrain = createTerrain(data, {low, loader, anisotropy});
  scene.add(terrain.group);
  progress(.4, 'Couleurs de l\'orthophoto');
  const [lakeColor, nearColor] = await Promise.all([
    orthoSampler(data.url('lake_ortho_small.jpg'), data.levels.lake),
    orthoSampler(data.url('near_ortho_small.jpg'), data.levels.near)]);
  const L = data.levels.lake;
  const orthoColor = (x, z, out) => (x > L.x0 && x < L.x1 && z > L.z0 && z < L.z1 ? lakeColor : nearColor)(x, z, out);
  progress(.45, 'Les maisons de Vaivre-et-Montoille');
  scene.add(await createBuildings(data, nearColor));
  progress(.52, 'Les arbres, à leur hauteur mesurée par le LiDAR');
  scene.add(await createTrees(data, {low, orthoColor}));
  progress(.6, 'Le ciel de Haute-Saône');
  const weather = createWeather(scene);
  progress(.7, "L'eau du lac");
  const water = createWater(data, renderer, {low});
  scene.add(water.mesh);
  const features = createFeatures(data, water);
  scene.add(features.group);
  const grass = createGrass(data, {low, shoreAt: terrain.shoreAt, orthoColor});
  scene.add(grass.mesh);
  const boat = createBoat(data, water);
  scene.add(boat.group);

  await new Promise(resolve => {
    if (!manager.isLoading) return resolve();
    manager.onLoad = resolve;
    setTimeout(resolve, 20000);
  });
  progress(.9, 'Premiers reflets');

  const views = createViews(data);
  const controls = createControls(camera, canvas, data, water, boat);
  const first = views.find(v => v.id === params.get('view')) || views[0];
  setupUI({views, controls, weather, water, first, renderer});
  controls.go(first);
  $('view').value = first.id;

  const clock = new T.Clock();
  let time = 0, hudClock = 0;
  function frame() {
    const dt = Math.min(.1, clock.getDelta());
    time += dt;
    controls.update(dt);
    weather.update(dt, time);
    water.update(dt, time, weather.env, camera);
    features.update(dt, time);
    grass.update(camera, controls.state.heading * Math.PI / 180, time, weather.env, water);
    if ((hudClock += dt) > .25) { hudClock = 0; hud(controls.state, boat.state); }
    renderer.render(scene, camera);
  }
  renderer.setAnimationLoop(frame);
  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight, false);
    const s = new T.Vector2();
    renderer.getDrawingBufferSize(s);
    water.resize(s.x, s.y);
  });
  $('loading').classList.add('done');
  $('panel').hidden = false;
  if (matchMedia('(pointer: coarse)').matches) $('pad').hidden = false;
  window.lac = {scene, camera, renderer, data, weather, water, controls, boat, ready: true};
}

// Tableau de bord du bateau : vitesse, cap, vent apparent, écoute, gîte.
const BORDS = ['bâbord', 'tribord'];
function hud(c, b) {
  const el = $('hud');
  const on = c.mode === 'bateau';
  if (el.hidden === on) el.hidden = !on;
  if (!on) return;
  const kn = b.u * 1.9438;
  const aw = Math.abs(b.awa), tw = Math.abs(b.twa);
  // Allure d'après le vent réel, comme on la nomme à bord.
  const allure = tw < 35 ? 'face au vent' : tw < 60 ? 'au près' : tw < 80 ? 'au bon plein' : tw < 105 ? 'vent de travers' : tw < 160 ? 'au largue' : 'vent arrière';
  const amures = BORDS[b.awa >= 0 ? 1 : 0];
  $('hudSpeed').textContent = `${kn.toFixed(1).replace('.', ',')} nœuds`;
  $('hudCap').textContent = `cap ${Math.round(b.heading)}°`;
  $('hudAllure').textContent = `${allure}, amures à ${amures}`;
  $('hudWind').textContent = `vent apparent ${Math.round(b.aws * 3.6)} km/h, ${Math.round(aw)}°`;
  $('hudSheet').textContent = b.luff > .5 ? 'la voile faseye : border' : b.auto ? 'écoute réglée seule (R)' : `écoute ${Math.round(b.sheet * 100)} % choquée`;
  $('hudHeel').textContent = `gîte ${Math.round(Math.abs(b.heel) * 57.3)}°`;
}

function setupUI({views, controls, weather, water, first, renderer}) {
  const sel = $('view');
  for (const v of views) sel.add(new Option(v.label, v.id));
  // Exposition propre à chaque photo de référence (un téléphone règle la sienne : contre-jour, ciel couvert).
  const expose = v => { renderer.toneMappingExposure = v.ambiance?.exposure ?? 1; };
  sel.onchange = () => { const v = views.find(v => v.id === sel.value); controls.go(v); expose(v); };
  expose(first);
  for (const [k, s] of Object.entries(SKIES)) $('sky').add(new Option(s.label, k));
  for (const [name, deg] of COMPASS) $('windFrom').add(new Option(name, deg));
  $('windFrom').value = '225';

  // Ambiance propre à la vue de départ (date et météo de la photo de référence), puis valeurs de l'adresse.
  const amb = first.ambiance || {};
  if (amb.date) $('date').value = amb.date;
  if (amb.h != null) $('hour').value = amb.h;
  if (amb.sky) $('sky').value = amb.sky;
  if (amb.wind != null) $('wind').value = amb.wind;
  if (amb.from != null) $('windFrom').value = amb.from;
  // Valeurs initiales depuis l'adresse (utile pour partager une ambiance).
  if (params.get('date')) $('date').value = params.get('date');
  if (params.get('h')) $('hour').value = params.get('h');
  if (params.get('sky') in SKIES) $('sky').value = params.get('sky');
  if (params.get('wind')) $('wind').value = params.get('wind');
  if (params.get('from')) $('windFrom').value = params.get('from');
  if (params.get('secchi')) $('secchi').value = params.get('secchi');

  const fmt = h => `${Math.floor(h)} h ${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
  function apply() {
    const [y, m, d] = $('date').value.split('-').map(Number);
    const {sunrise, sunset} = daylight(y, m - 1, d);
    const hour = $('hour');
    hour.min = (sunrise - .4).toFixed(2);
    hour.max = (sunset + .35).toFixed(2);
    const h = Math.min(+hour.max, Math.max(+hour.min, +hour.value));
    $('hourText').textContent = fmt(h);
    weather.set({year: y, month: m - 1, day: d, hours: h, sky: $('sky').value});
    const s = weather.state.solar;
    $('sunText').textContent = `Soleil : ${s.elevation.toFixed(1)}° au-dessus de l'horizon, azimut ${s.azimuth.toFixed(0)}°. Lever ${fmt(sunrise)}, coucher ${fmt(sunset)}.`;
    const bft = +$('wind').value;
    const U = BEAUFORT[bft];
    water.setWind(U, +$('windFrom').value);
    water.state.gustiness = bft >= 2 ? .65 : .3;
    $('windText').textContent = `force ${bft} (${Math.round(U * 3.6)} km/h), vagues ~${Math.round(water.state.sea.Hs * 100)} cm`;
    const z = +$('secchi').value;
    water.setSecchi(z);
    $('secchiText').textContent = `${z.toFixed(2).replace('.', ',')} m`;
  }
  for (const id of ['date', 'hour', 'sky', 'wind', 'windFrom', 'secchi']) $(id).addEventListener('input', apply);
  apply();
  $('fold').onclick = () => $('panel').classList.toggle('folded');
  for (const b of document.querySelectorAll('#pad button')) {
    const on = () => { controls.touch.forward = +(b.dataset.forward || 0); controls.touch.turn = +(b.dataset.turn || 0); };
    const off = () => { controls.touch.forward = 0; controls.touch.turn = 0; };
    b.addEventListener('pointerdown', on);
    b.addEventListener('pointerup', off);
    b.addEventListener('pointerleave', off);
  }
}

start().catch(err => {
  console.error(err);
  $('status').textContent = `Erreur : ${err.message}`;
});
