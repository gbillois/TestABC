// Ciel (atmosphère et nuages de Sierra Water), lumière du soleil réel, brume et vent.
import * as T from 'three';
import {atmosphere} from '../sierra/sky.js';
import {sunPosition} from './sun.js';
import {moonPosition} from './night.js';
import {createClouds, createStratus} from './clouds.js';

// Brume : loi de Koschmieder (contraste = exp(-3,912 d / visibilité)), exponentielle simple
// et non au carré comme le brouillard FogExp2 de three.js, qui laissait la rive lointaine sans voile.
T.ShaderChunk.fog_fragment = T.ShaderChunk.fog_fragment.replace(
  'fogDensity * fogDensity * vFogDepth * vFogDepth', 'fogDensity * vFogDepth');

// Échelle de Beaufort -> vent moyen à 10 m (m/s, milieu de classe).
export const BEAUFORT = [0.2, 0.9, 2.5, 4.4, 6.7, 9.3, 12.3];
export const COMPASS = [['N', 0], ['NE', 45], ['E', 90], ['SE', 135], ['S', 180], ['SO', 225], ['O', 270], ['NO', 315]];

// Préréglages de ciel. visibility en km (Koschmieder), storm et haze : paramètres du ciel Sierra.
export const SKIES = {
  // Grand beau : quelques petits cumulus, un voile d'altitude léger (vérificateur : nuages étirés en traînées).
  beau: {label: 'Grand beau', storm: 0, haze: .7, visibility: 45, clouds: .0, cover: -.17, cirrus: .35, puff: .75},
  cumulus: {label: 'Beau, cumulus', storm: .08, haze: .25, visibility: 35, clouds: .4, cirrus: .1, puff: 1, cover: -.13, gain: .78, cumulus: 1, cumCover: .78, cumSize: 1.2},
  // Cumulus de beau temps épars sur ciel bleu, plein soleil (IMG_0957, 31 mai 2019) : un quart du ciel.
  epars: {label: 'Cumulus épars', storm: 0, haze: .3, visibility: 40, clouds: .2, cirrus: .1, puff: 1, cover: -.16, gain: .8, cumulus: 1, cumCover: .5, cumSize: .9},
  // Cumulus bourgeonnants à base grise (photo du ponton, 9 novembre 2025) : la moitié du ciel.
  bourgeonnant: {label: 'Gros cumulus', storm: .2, haze: .6, visibility: 30, clouds: .5, cirrus: .2, puff: 1, cover: -.05, gain: .7,
    cumulus: 1, cumCover: .85, cumSize: 1.35, cumTall: 1.5, cumGrey: .25, desat: .5},
  // Ciel voilé de stratocumulus clairs (vidéo IMG_1649) : plafond presque continu, lumineux, en rouleaux.
  voile: {label: 'Voilé', storm: .12, haze: 1.3, visibility: 22, clouds: .25, stratus: .9, stratusTexture: 1, stratusBright: 1.15, stratusDark: .35},
  // Couvert blanc de novembre (IMG_3092) : plafond uniforme et clair.
  couvert: {label: 'Couvert', storm: .3, haze: 1.2, visibility: 12, clouds: .2, stratus: 1, stratusTexture: .15, stratusBright: 1.05, stratusDark: .15},
  nuageux: {label: 'Nuageux', storm: .38, haze: 1.1, visibility: 18, clouds: .6, stratus: .7, stratusTexture: 1, stratusBright: .9, stratusDark: .45,
    cumulus: 1, cumCover: 1, cumSize: 1.7, cumTall: .8, cumGrey: .6},
  // Plafond bas de stratocumulus gris sombre, en rouleaux serrés, sans trouée (IMG_6511, 26 mai 2022) : lumière plate.
  sombre: {label: 'Gris sombre', storm: .5, haze: 1.1, visibility: 16, clouds: .5, stratus: 1, stratusTexture: 1, stratusBright: .72, stratusDark: .95},
  // Brume de novembre (IMG_3019) : les peupliers d'en face, à 700 m, ne sont plus qu'une silhouette gris bleu (Koschmieder : 3 km).
  brume: {label: 'Brume', storm: .3, haze: 2, visibility: 3, clouds: .2, stratus: 1, stratusTexture: .05, stratusBright: 1, stratusDark: .1, stratusBase: 300},
  orage: {label: 'Orageux', storm: .85, haze: 1.2, visibility: 9, clouds: 1},
};

export function createWeather(scene) {
  const sunDir = new T.Vector3(0, 1, 0);
  const sky = atmosphere(sunDir, false);
  sky.name = 'ciel';
  scene.add(sky);
  const cumulus = createClouds();
  scene.add(cumulus.mesh);
  const stratus = createStratus();
  scene.add(stratus.mesh);
  const sun = new T.DirectionalLight(0xffffff, 3);
  const hemi = new T.HemisphereLight(0x9fb8d8, 0x4a4a3a, 1);
  scene.add(sun, sun.target, hemi);
  // Ombres portées du soleil : une boîte de 180 m qui suit le promeneur (maisons, avenue, bateaux, pontons).
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {left: -90, right: 90, top: 90, bottom: -90, near: 1, far: 1400});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -.0004;
  sun.shadow.normalBias = .04;
  scene.fog = new T.FogExp2(0xb8c8d8, 0);

  const state = {year: 2026, month: 5, day: 20, hours: 17, sky: 'beau', solar: null};
  // env.sunDir : direction de la lumière principale (le Soleil, ou la Lune la nuit) ; sunDir reste celle du ciel.
  const env = {sunDir: new T.Vector3(0, 1, 0), sunColor: new T.Color(), skyLight: new T.Color(), horizon: new T.Color()};
  const u = sky.material.uniforms;

  function apply() {
    const pos = sunPosition(state.year, state.month, state.day, state.hours);
    state.solar = pos;
    const d = pos.direction;
    // Le ciel Sierra ne gère pas encore la nuit : on garde le soleil juste sous l'horizon.
    sunDir.set(d.x, Math.max(-.02, d.y), d.z).normalize();
    const p = SKIES[state.sky];
    const elev = pos.elevation;
    const warm = 1 - T.MathUtils.smoothstep(elev, 3, 22);
    u.warm.value = warm;
    u.storm.value = p.storm;
    u.haze.value = p.haze;
    u.gain.value = p.gain ?? .8;
    u.desat.value = p.desat ?? .35;
    u.cirrusAmount.value = p.cirrus ?? 1;
    u.puff.value = p.puff ?? 1;
    u.cover.value = p.cover ?? 0;
    u.cloudScale.value = p.scale ?? 1;
    const st = p.stratus || 0;
    // Couleur de l'horizon, même formule que le shader du ciel.
    const h = env.horizon.setRGB(.66, .79, .91).lerp(new T.Color(1.0, .62, .38), warm * .8 * (1 - st))
      .lerp(new T.Color(.355, .435, .495), p.storm).lerp(new T.Color(.66, .74, .84), st * .85);
    const night = T.MathUtils.smoothstep(elev, -3, 6);
    h.multiplyScalar(.15 + .85 * night);
    // Vraie nuit (soleil sous -9°) : ciel sombre, Lune, lumières.
    const dark = 1 - T.MathUtils.smoothstep(elev, -9, -2);
    state.night = dark;
    const moon = moonPosition(state.year, state.month, state.day, state.hours);
    state.moon = moon;
    const md = moon.direction;
    const moonUp = T.MathUtils.smoothstep(moon.elevation, -1, 3);
    // Lune basse : rougie par 10 à 30 masses d'air (IMG_5277 : disque orange à une dizaine de degrés).
    const moonCol = new T.Color(1, .5, .2).lerp(new T.Color(.92, .94, 1), T.MathUtils.smoothstep(moon.elevation, 6, 38)).multiplyScalar(moon.phase * moonUp);
    u.night.value = dark;
    u.moonDir.value.set(md.x, md.y, md.z);
    u.moonColor.value.copy(moonCol);
    h.lerp(new T.Color(.014, .011, .008), dark);
    scene.fog.color.copy(h).multiplyScalar(.95);
    scene.fog.density = 3.912 / (p.visibility * 1000);
    // Lumière directe : transmission calculée par la table du ciel (valeur de la dernière image).
    const solar = u.solar.value;
    // Sous un plafond continu, presque plus de soleil direct : la lumière vient de tout le ciel.
    const cover = (1 - .8 * p.storm) * (1 - .88 * st * st);
    env.sunColor.setRGB(solar.x, solar.y, solar.z).multiplyScalar(3.2 * cover * T.MathUtils.smoothstep(elev, -1, 4));
    // Reflet net du soleil sur l'eau : seulement si l'on voit le disque. Un voile mince le laisse passer,
    // un plafond épais (couvert, brume) le noie : il ne reste que la lueur diffuse du ciel.
    const disque = 1 - st * st * (1 - .6 * (p.stratusTexture ?? 0));
    state.sunGlint = Math.pow(Math.max(0, disque), 1.5) * (1 - .8 * p.storm);
    sun.color.copy(env.sunColor).multiplyScalar(1 / 3.2);
    sun.intensity = 3.2;
    env.sunDir.copy(sunDir);
    // La nuit, la lumière vient de la Lune (environ 1/400 000 du Soleil, l'exposition compense).
    if (dark > 0) {
      env.sunColor.lerp(moonCol.clone().multiplyScalar(.05), dark);
      if (dark > .5 && moon.elevation > -1) env.sunDir.set(md.x, Math.max(.02, md.y), md.z).normalize();
      sun.color.copy(env.sunColor).multiplyScalar(1 / 3.2);
    }
    // Boîte d'ombre centrée 50 m devant la caméra, calée sur la grille des texels (pas de scintillement).
    {
      const c = lastCamera ? lastCamera.position : new T.Vector3();
      const f = lastCamera ? lastCamera.getWorldDirection(new T.Vector3()) : new T.Vector3(0, 0, -1);
      f.y = 0;
      if (f.lengthSq() > 1e-6) f.normalize();
      const texel = 180 / 2048;
      const tx = Math.round((c.x + f.x * 50) / texel) * texel, tz = Math.round((c.z + f.z * 50) / texel) * texel;
      sun.target.position.set(tx, Math.max(0, c.y - 30), tz);
      sun.position.copy(sun.target.position).addScaledVector(env.sunDir, 650);
      sun.target.updateMatrixWorld();
    }
    // Ombres seulement quand le soleil éclaire vraiment (ni nuit, ni plafond épais, ni soleil rasant).
    const shadows = dark < .5 && cover > .25 && elev > 1.5;
    if (sun.castShadow !== shadows) sun.castShadow = shadows;
    env.skyLight.setRGB(.32, .42, .6).lerp(new T.Color(.42, .42, .44), p.storm).lerp(new T.Color(.49, .53, .58), st)
      .multiplyScalar((.25 + .75 * night) * (1 + .3 * p.storm + .5 * st));
    env.skyLight.multiplyScalar(1 - .97 * dark).add(new T.Color(.006, .0045, .003).multiplyScalar(dark));
    hemi.color.copy(env.skyLight).multiplyScalar(1.6);
    hemi.groundColor.setRGB(.25, .24, .17).multiplyScalar(.2 + .8 * night);
    hemi.intensity = 1.25;
    cumulus.update(env, p);
    stratus.update(env, p, lastCamera, lastTime);
  }

  let lastCamera = null, lastTime = 0;
  function set(values) { Object.assign(state, values); apply(); }
  function update(dt, time, camera) {
    lastCamera = camera || lastCamera; lastTime = time;
    u.clock.value = time;
    apply();
  }
  apply();
  return {sky, sun, hemi, env, state, set, update};
}
