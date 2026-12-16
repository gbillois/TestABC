import * as THREE from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import GUI from 'lil-gui';
import { NoiseField } from './util.js';
import { shared, installAtmosphericFog, TextureBank, skyMaterial } from './materials.js';
import { ModelLib } from './assets.js';
import { buildCity, makeGrowth } from './city.js';
import { buildNature } from './nature.js';
import { buildPost } from './post.js';
import { Game } from './game.js';
import { setupTouch } from './touch.js';

const MOBILE = matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
if (MOBILE) document.body.classList.add('touch');

const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);
const SKY_CROP = 1 - 1664 / 3072;

const settings = {
  preset: params.get('q') || (MOBILE ? 'mobile' : 'high'),
  // post
  bloom: 0.85, bloomThreshold: 0.92, bloomRadius: 0.78,
  vibrance: 0.45, saturation: 1.08, contrast: 0.35, exposure: 1.0, toneMapping: 'ACES Filmic', toning: 0.7,
  ao: 3.2, aoRadius: 2.2, godRays: 0.3, vignette: 0.62, grain: 0.07, chroma: 0.0006,
  // atmosphere
  fog: 0.0040, sun: 5.4, ambient: 1.15, wind: 1.0,
  // anti-aliasing & performance
  msaa: 4, smaa: true, resolution: 1.0, shadows: 4096, vegetation: 1.0, reflections: true, aoEnabled: true, showFps: false,
  volume: 0.8,
};
const PRESETS = {
  mobile: { resolution: 0.75, shadows: 1024, msaa: 0, smaa: true, aoEnabled: false, vegetation: 0.3, reflections: false, godRays: 0.3, grain: 0.04 },
  low: { resolution: 0.7, shadows: 1024, msaa: 0, smaa: true, aoEnabled: false, vegetation: 0.35, reflections: false, godRays: 0, grain: 0.05 },
  medium: { resolution: 0.85, shadows: 2048, msaa: 0, smaa: true, aoEnabled: true, vegetation: 0.65, reflections: false, godRays: 0.3, grain: 0.07 },
  high: { resolution: 1.0, shadows: 4096, msaa: 4, smaa: true, aoEnabled: true, vegetation: 1.0, reflections: true, godRays: 0.3, grain: 0.07 },
  ultra: { resolution: 1.5, shadows: 4096, msaa: 8, smaa: true, aoEnabled: true, vegetation: 1.0, reflections: true, godRays: 0.3, grain: 0.07 },
};

async function boot() {
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: MOBILE ? 'default' : 'high-performance', stencil: false, depth: false, preserveDrawingBuffer: params.has('shot') });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setSize(innerWidth, innerHeight);
  $('#stage').appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, innerWidth / innerHeight, 0.12, 2400);
  camera.position.set(4.6, 1.7, 66);

  // ---------------------------------------------------------------- loading
  const manager = new THREE.LoadingManager();
  let busy = false;
  const idle = async () => { do { await new Promise((r) => setTimeout(r, 120)); } while (busy); };
  const bar = $('#bar-fill'), status = $('#status');
  manager.onStart = () => { busy = true; };
  manager.onProgress = (url, n, total) => { bar.style.width = `${Math.round(8 + (n / total) * 84)}%`; };
  manager.onLoad = () => { busy = false; };
  manager.onError = (url) => console.error('failed to load', url);

  status.textContent = 'Reading the sky';
  const hdr = await new HDRLoader(manager).setDataType(THREE.HalfFloatType).loadAsync('assets/sky/env_1k.hdr');
  hdr.mapping = THREE.EquirectangularReflectionMapping;

  // find the sun in the HDRI, then turn the whole sky so it sits at the far end of the avenue
  const { data, width, height } = hdr.image;
  let best = 0, bx = 0, by = 0;
  const h2f = THREE.DataUtils.fromHalfFloat;
  for (let y = 0; y < height / 2; y++) for (let x = 0; x < width; x++) { const i = (y * width + x) * 4, l = h2f(data[i]) + h2f(data[i + 1]) + h2f(data[i + 2]); if (l > best) { best = l; bx = x; by = y; } }
  const aHdr = ((bx + 0.5) / width - 0.5) * Math.PI * 2;
  const elevHdr = (0.5 - (by + 0.5) / height) * Math.PI;
  const want = new THREE.Vector2(0.13, -1).normalize();
  const elev = THREE.MathUtils.degToRad(Number(params.get('elev') || 19));
  const sunDir = new THREE.Vector3(want.x * Math.cos(elev), Math.sin(elev), want.y * Math.cos(elev)).normalize();
  const yaw = aHdr - Math.atan2(want.y, want.x);
  console.log(`sun in HDRI: elevation ${THREE.MathUtils.radToDeg(elevHdr).toFixed(1)} deg, yaw offset ${yaw.toFixed(3)}`);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromEquirectangular(hdr).texture;
  scene.environmentRotation.y = yaw;
  scene.environmentIntensity = settings.ambient;
  hdr.dispose(); pmrem.dispose();

  const sunColor = new THREE.Color(1.0, 0.74, 0.47);
  const sunFog = new THREE.Color(1.0, 0.62, 0.34).multiplyScalar(0.85);
  const fogColor = new THREE.Color(0.50, 0.58, 0.70).multiplyScalar(0.92);
  installAtmosphericFog(sunDir, sunFog);
  scene.fog = new THREE.FogExp2(fogColor, settings.fog);

  const noise = new NoiseField(256, 4242);
  shared.uNoise.value = noise.texture;
  shared.uSunDir.value.copy(sunDir);
  shared.uSunColor.value.copy(sunColor);

  // ---------------------------------------------------------------- sky, sun, light
  const bank = new TextureBank(manager, renderer, MOBILE);
  const skyTex = bank.tex('assets/sky/sky.jpg', true, false);
  skyTex.wrapS = THREE.RepeatWrapping; skyTex.anisotropy = 1; skyTex.generateMipmaps = false; skyTex.minFilter = THREE.LinearFilter;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), skyMaterial(skyTex, yaw, sunDir, sunColor, sunFog, SKY_CROP));
  sky.material.uniforms.uFogColor.value.copy(fogColor);
  sky.frustumCulled = false; sky.renderOrder = -10;
  scene.add(sky);

  const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(15, 24, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.8, 0.56).multiplyScalar(2.2), transparent: true, depthWrite: false, fog: false }));
  sunMesh.frustumCulled = false; sunMesh.renderOrder = -9;
  scene.add(sunMesh);

  const sun = new THREE.DirectionalLight(sunColor, settings.sun);
  sun.castShadow = true;
  sun.shadow.mapSize.set(settings.shadows, settings.shadows);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.06; sun.shadow.radius = 2.2;
  const SH = 82;
  Object.assign(sun.shadow.camera, { left: -SH, right: SH, top: SH, bottom: -SH, near: 1, far: 620 });
  scene.add(sun, sun.target);
  const lRight = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), sunDir).normalize(), lUp = new THREE.Vector3().crossVectors(sunDir, lRight).normalize();
  const fwd = new THREE.Vector3(), centre = new THREE.Vector3();
  const updateSun = () => {
    camera.getWorldDirection(fwd); fwd.y = 0; fwd.normalize();
    centre.copy(camera.position).addScaledVector(fwd, SH * 0.55); centre.y = 6;
    const texel = (SH * 2) / sun.shadow.mapSize.x;
    const a = centre.dot(lRight), b = centre.dot(lUp);
    centre.addScaledVector(lRight, Math.round(a / texel) * texel - a).addScaledVector(lUp, Math.round(b / texel) * texel - b);
    sun.target.position.copy(centre); sun.position.copy(centre).addScaledVector(sunDir, 300);
    sunMesh.position.copy(camera.position).addScaledVector(sunDir, 1500);
  };

  // ---------------------------------------------------------------- world
  status.textContent = 'Unearthing the city';
  const lib = new ModelLib(manager);
  await lib.load(['modular_urban_apartments_facade', 'modular_fire_escape', 'street_lamp_01', 'covered_car', 'concrete_road_barrier', 'fire_hydrant', 'fern_02',
    'shrub_02', 'weed_plant_02', 'rock_moss_set_01', 'dead_tree_trunk', 'tree_stump_01', 'exterior_aircon_unit', 'old_tyre', 'metal_trash_can',
    'trashbag', 'gothic_statue', 'dry_branches_medium_01', 'periwinkle_plant', 'nettle_plant', 'tree']);
  const ctx = { scene, camera, renderer, bank, lib, noise, growth: makeGrowth(noise) };
  const city = buildCity(ctx);
  status.textContent = 'Letting the forest back in';
  await new Promise((r) => setTimeout(r, 30));
  const nature = buildNature(ctx, city);
  const game = new Game(ctx, city, nature);
  const post = buildPost(renderer, scene, camera, sunMesh);

  // ---------------------------------------------------------------- settings
  const veg = [...nature.grassMeshes, ...nature.coverMeshes];
  const apply = {
    bloom: () => { post.bloom.intensity = settings.bloom; post.bloom.luminanceMaterial.threshold = settings.bloomThreshold; post.bloom.mipmapBlurPass.radius = settings.bloomRadius; },
    grade: () => { post.set.vibrance(settings.vibrance); post.set.saturation(settings.saturation); post.set.contrast(settings.contrast); post.set.exposure(settings.exposure); post.set.toning(settings.toning); },
    tone: () => { post.tone.mode = { 'ACES Filmic': post.ToneMappingMode.ACES_FILMIC, AgX: post.ToneMappingMode.AGX, Neutral: post.ToneMappingMode.NEUTRAL, Reinhard: post.ToneMappingMode.REINHARD2 }[settings.toneMapping]; },
    ao: () => { post.ao.enabled = settings.aoEnabled; post.ao.configuration.intensity = settings.ao; post.ao.configuration.aoRadius = settings.aoRadius; },
    fx: () => { post.set.godrays(settings.godRays); post.vignette.darkness = settings.vignette; post.set.grain(settings.grain); post.set.chroma(settings.chroma); },
    atmosphere: () => { scene.fog.density = settings.fog; sun.intensity = settings.sun; scene.environmentIntensity = settings.ambient; shared.uWind.value = settings.wind; },
    aa: () => { post.composer.multisampling = settings.msaa; post.smaaPass.enabled = settings.smaa; },
    resolution: () => { renderer.setPixelRatio(Math.min(devicePixelRatio, MOBILE ? 1.5 : 2) * settings.resolution); post.setSize(innerWidth, innerHeight); },
    shadows: () => { sun.castShadow = settings.shadows > 0; if (settings.shadows > 0) { sun.shadow.mapSize.set(settings.shadows, settings.shadows); sun.shadow.map?.dispose(); sun.shadow.map = null; } },
    vegetation: () => { for (const m of veg) m.count = Math.max(1, Math.floor(m.userData.fullCount * settings.vegetation)); nature.motes.material.uniforms.uAmount.value = 1; },
    reflections: () => { nature.water.visible = settings.reflections; nature.pond.visible = !settings.reflections; },
    volume: () => game.audio.setVolume(settings.volume),
  };
  const applyAll = () => { for (const f of Object.values(apply)) f(); };
  const gui = new GUI({ title: 'Settings', width: 300 });
  gui.domElement.id = 'gui';
  const setPreset = (name) => { Object.assign(settings, PRESETS[name]); applyAll(); gui.controllersRecursive().forEach((c) => c.updateDisplay()); };
  gui.add(settings, 'preset', ['mobile', 'low', 'medium', 'high', 'ultra']).name('Quality preset').onChange(setPreset);
  const fLook = gui.addFolder('Bloom and colour');
  fLook.add(settings, 'bloom', 0, 3, 0.01).name('Bloom').onChange(apply.bloom);
  fLook.add(settings, 'bloomThreshold', 0.2, 2, 0.01).name('Bloom threshold').onChange(apply.bloom);
  fLook.add(settings, 'bloomRadius', 0.3, 0.95, 0.01).name('Bloom radius').onChange(apply.bloom);
  fLook.add(settings, 'vibrance', 0, 1.5, 0.01).name('Vibrance').onChange(apply.grade);
  fLook.add(settings, 'saturation', 0, 2, 0.01).name('Saturation').onChange(apply.grade);
  fLook.add(settings, 'contrast', 0, 1, 0.01).name('Contrast').onChange(apply.grade);
  fLook.add(settings, 'exposure', 0.3, 2.5, 0.01).name('Exposure').onChange(apply.grade);
  fLook.add(settings, 'toning', 0, 2, 0.01).name('Split toning').onChange(apply.grade);
  fLook.add(settings, 'toneMapping', ['ACES Filmic', 'AgX', 'Neutral', 'Reinhard']).name('Tone mapping').onChange(apply.tone);
  const fFx = gui.addFolder('Lens and light');
  fFx.add(settings, 'godRays', 0, 1, 0.01).name('God rays').onChange(apply.fx);
  fFx.add(settings, 'ao', 0, 8, 0.1).name('Ambient occlusion').onChange(apply.ao);
  fFx.add(settings, 'aoRadius', 0.3, 6, 0.1).name('AO radius').onChange(apply.ao);
  fFx.add(settings, 'vignette', 0, 1, 0.01).name('Vignette').onChange(apply.fx);
  fFx.add(settings, 'grain', 0, 0.6, 0.01).name('Film grain').onChange(apply.fx);
  fFx.add(settings, 'chroma', 0, 0.004, 0.0001).name('Chromatic aberration').onChange(apply.fx);
  const fAtm = gui.addFolder('Atmosphere');
  fAtm.add(settings, 'fog', 0, 0.02, 0.0001).name('Haze').onChange(apply.atmosphere);
  fAtm.add(settings, 'sun', 0, 12, 0.1).name('Sun intensity').onChange(apply.atmosphere);
  fAtm.add(settings, 'ambient', 0, 2.5, 0.01).name('Sky light').onChange(apply.atmosphere);
  fAtm.add(settings, 'wind', 0, 3, 0.01).name('Wind').onChange(apply.atmosphere);
  const fAA = gui.addFolder('Anti-aliasing');
  fAA.add(settings, 'msaa', { Off: 0, '2x': 2, '4x': 4, '8x': 8 }).name('MSAA').onChange(apply.aa);
  fAA.add(settings, 'smaa').name('SMAA').onChange(apply.aa);
  const fPerf = gui.addFolder('Performance');
  fPerf.add(settings, 'resolution', 0.5, 2, 0.05).name('Render scale').onChange(apply.resolution);
  fPerf.add(settings, 'shadows', { Off: 0, Low: 1024, Medium: 2048, High: 4096 }).name('Shadow quality').onChange(apply.shadows);
  fPerf.add(settings, 'vegetation', 0.1, 1, 0.01).name('Vegetation density').onChange(apply.vegetation);
  fPerf.add(settings, 'aoEnabled').name('Ambient occlusion').onChange(apply.ao);
  fPerf.add(settings, 'reflections').name('Water reflections').onChange(apply.reflections);
  fPerf.add(settings, 'showFps').name('Show FPS').onChange((v) => { $('#fps').hidden = !v; });
  gui.add(settings, 'volume', 0, 1, 0.01).name('Volume').onChange(apply.volume);
  fAtm.close(); fFx.close(); fPerf.close(); fAA.close();
  gui.hide();
  setPreset(settings.preset);
  for (const k of ['msaa', 'resolution', 'vegetation', 'shadows']) if (params.has(k)) { settings[k] = Number(params.get(k)); applyAll(); }
  apply.tone();

  // ---------------------------------------------------------------- UI wiring
  const hud = $('#hud'), title = $('#title'), toast = $('#toast'), compass = $('#compass-needle');
  let guiOpen = false;
  const toggleGui = (v) => { guiOpen = v ?? !guiOpen; guiOpen ? gui.show() : gui.hide(); if (guiOpen && document.pointerLockElement) document.exitPointerLock(); };
  $('#btn-settings').onclick = () => toggleGui();
  let toastTimer;
  const say = (html, ms = 5200) => { toast.innerHTML = html; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), ms); };
  const enter = (mode) => {
    title.classList.add('gone'); hud.hidden = false; game.audio.start().then(apply.volume);
    game.setMode(mode); document.body.dataset.mode = mode;
    if (mode === 'explore') { if (!MOBILE) renderer.domElement.requestPointerLock?.(); say(MOBILE ? 'Seven relics still glow somewhere in these streets.<br><small>Left thumb to walk, drag the right side to look</small>' : 'Seven relics still glow somewhere in these streets.<br><small>WASD to walk, Shift to run, Space to jump, Tab for settings, C for the cinematic camera</small>', 9000); }
    else say(MOBILE ? '<small>Cinematic camera. Tap Walk to explore on foot</small>' : '<small>Cinematic camera. Press E or click to explore on foot, Tab for settings, H to hide the interface</small>', 7000);
  };
  if (MOBILE) setupTouch(game, { enter, toggleGui, isGuiOpen: () => guiOpen });
  $('#btn-explore').onclick = () => enter('explore');
  $('#btn-cinema').onclick = () => enter('cinematic');
  renderer.domElement.addEventListener('click', () => { if (!MOBILE && title.classList.contains('gone') && !guiOpen) { if (game.mode !== 'explore') enter('explore'); else renderer.domElement.requestPointerLock?.(); } });
  addEventListener('keydown', (e) => {
    if (!title.classList.contains('gone')) return;
    if (e.code === 'Tab') { e.preventDefault(); toggleGui(); }
    if (e.code === 'KeyC') { enter('cinematic'); document.exitPointerLock?.(); }
    if (e.code === 'KeyE') enter('explore');
    if (e.code === 'KeyH') document.body.classList.toggle('clean');
  });
  game.on('relic', (n, total, line) => { $('#relic-count').textContent = `${n} / ${total}`; say(`<em>${line}</em>`, 6500); $('#flash').classList.remove('go'); void $('#flash').offsetWidth; $('#flash').classList.add('go'); });
  game.on('finale', () => say('<b>THE CITY REMEMBERS</b><br><small>All seven relics are home. The founder’s light burns again above the plaza.</small>', 14000));
  $('#relic-count').textContent = `0 / ${game.relics.length}`;

  addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); post.setSize(innerWidth, innerHeight); });

  // ---------------------------------------------------------------- go
  status.textContent = 'Developing the light';
  await idle();
  bar.style.width = '96%';
  updateSun();
  try { await renderer.compileAsync(scene, camera); } catch (e) { console.warn(e); }
  bar.style.width = '100%';
  title.classList.add('ready');

  if (params.has('cam')) {
    const c = params.get('cam').split(',').map(Number);
    game.setMode('free'); camera.position.set(c[0], c[1], c[2]); camera.lookAt(c[3], c[4], c[5]);
    if (c[6]) { camera.fov = c[6]; camera.updateProjectionMatrix(); }
  }
  if (params.has('shot')) { title.classList.add('gone'); if (params.get('shot') === 'ui') { hud.hidden = false; gui.show(); } else document.body.classList.add('clean'); }
  if (params.has('t')) game.cineT = Number(params.get('t'));

  const clock = new THREE.Clock();
  let frames = 0, fpsT = 0, rendered = 0, time = Number(params.get('time') || 0);
  const fpsEl = $('#fps');
  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    time += dt;
    shared.uTime.value = time;
    game.update(dt, time);
    updateSun();
    sky.material.uniforms.uFogDensity.value = scene.fog.density * 0.55;
    sky.material.uniforms.uCamY.value = camera.position.y;
    if (nature.water.visible) nature.water.material.uniforms.time.value = time * 0.35;
    else { nature.pond.material.normalMap.offset.set(time * 0.01, time * 0.006); }
    const b = game.bearing();
    if (b !== null) { compass.style.transform = `rotate(${b}rad)`; $('#compass-dist').textContent = `${Math.round(game.nearestDist)} m`; } else $('#compass').style.opacity = 0;
    post.composer.render(dt);
    frames++; fpsT += dt;
    if (fpsT > 0.5) { if (settings.showFps) fpsEl.textContent = `${Math.round(frames / fpsT)} fps  ${renderer.info.render.triangles.toLocaleString()} tris`; frames = 0; fpsT = 0; }
    if (!window.__ready && ++rendered > (params.has('shot') ? 1 : 3)) { window.__ready = true; if (params.has('shot')) renderer.setAnimationLoop(null); }
  });
  window.__lostCity = { scene, camera, renderer, game, post, settings, apply, nature, city, sun };
}

boot().catch((e) => { console.error(e); const s = document.querySelector('#status'); if (s) s.textContent = 'Something went wrong: ' + e.message; });
