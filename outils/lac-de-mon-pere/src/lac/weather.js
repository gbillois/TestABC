// Ciel (atmosphère et nuages de Sierra Water), lumière du soleil réel, brume et vent.
import * as T from 'three';
import {atmosphere} from '../sierra/sky.js';
import {sunPosition} from './sun.js';
import {createClouds} from './clouds.js';

// Échelle de Beaufort -> vent moyen à 10 m (m/s, milieu de classe).
export const BEAUFORT = [0.2, 0.9, 2.5, 4.4, 6.7, 9.3, 12.3];
export const COMPASS = [['N', 0], ['NE', 45], ['E', 90], ['SE', 135], ['S', 180], ['SO', 225], ['O', 270], ['NO', 315]];

// Préréglages de ciel. visibility en km (Koschmieder), storm et haze : paramètres du ciel Sierra.
export const SKIES = {
  beau: {label: 'Grand beau', storm: 0, haze: .7, visibility: 45, clouds: .0},
  cumulus: {label: 'Beau, cumulus', storm: .08, haze: .25, visibility: 35, clouds: .4, cirrus: .1, puff: 1, cover: -.13, gain: .78, cumulus: 1, cumCover: .55},
  // Cumulus bourgeonnants à base grise (photo du ponton, 9 novembre 2025) : la moitié du ciel.
  bourgeonnant: {label: 'Gros cumulus', storm: .2, haze: .6, visibility: 30, clouds: .5, cirrus: .2, puff: 1, cover: -.05, gain: .7,
    cumulus: 1, cumCover: .85, cumSize: 1.35, cumTall: 1.5, cumGrey: .25, desat: .5},
  voile: {label: 'Voilé', storm: .12, haze: 1.3, visibility: 22, clouds: .25},
  nuageux: {label: 'Nuageux', storm: .38, haze: 1.1, visibility: 18, clouds: .6,
    cumulus: 1, cumCover: 1, cumSize: 1.7, cumTall: .8, cumGrey: .6},
  brume: {label: 'Brume du matin', storm: .18, haze: 2, visibility: 2.2, clouds: .2},
  orage: {label: 'Orageux', storm: .85, haze: 1.2, visibility: 9, clouds: 1},
};

export function createWeather(scene) {
  const sunDir = new T.Vector3(0, 1, 0);
  const sky = atmosphere(sunDir, false);
  sky.name = 'ciel';
  scene.add(sky);
  const cumulus = createClouds();
  scene.add(cumulus.mesh);
  const sun = new T.DirectionalLight(0xffffff, 3);
  const hemi = new T.HemisphereLight(0x9fb8d8, 0x4a4a3a, 1);
  scene.add(sun, sun.target, hemi);
  scene.fog = new T.FogExp2(0xb8c8d8, 0);

  const state = {year: 2026, month: 5, day: 20, hours: 17, sky: 'beau', solar: null};
  const env = {sunDir, sunColor: new T.Color(), skyLight: new T.Color(), horizon: new T.Color()};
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
    // Couleur de l'horizon, même formule que le shader du ciel.
    const h = env.horizon.setRGB(.66, .79, .91).lerp(new T.Color(1.0, .62, .38), warm * .8)
      .lerp(new T.Color(.355, .435, .495), p.storm);
    const night = T.MathUtils.smoothstep(elev, -3, 6);
    h.multiplyScalar(.15 + .85 * night);
    scene.fog.color.copy(h).multiplyScalar(.95);
    scene.fog.density = 2.2 / (p.visibility * 1000) ;
    // Lumière directe : transmission calculée par la table du ciel (valeur de la dernière image).
    const solar = u.solar.value;
    const cover = 1 - .8 * p.storm;
    env.sunColor.setRGB(solar.x, solar.y, solar.z).multiplyScalar(3.2 * cover * T.MathUtils.smoothstep(elev, -1, 4));
    sun.color.copy(env.sunColor).multiplyScalar(1 / 3.2);
    sun.intensity = 3.2;
    sun.position.copy(sunDir).multiplyScalar(1000);
    env.skyLight.setRGB(.32, .42, .6).lerp(new T.Color(.42, .42, .44), p.storm).multiplyScalar((.25 + .75 * night) * (1 + .3 * p.storm));
    hemi.color.copy(env.skyLight).multiplyScalar(1.6);
    hemi.groundColor.setRGB(.25, .24, .17).multiplyScalar(.2 + .8 * night);
    hemi.intensity = 1.25;
    cumulus.update(env, p);
  }

  function set(values) { Object.assign(state, values); apply(); }
  function update(dt, time) {
    u.clock.value = time;
    apply();
  }
  apply();
  return {sky, sun, hemi, env, state, set, update};
}
