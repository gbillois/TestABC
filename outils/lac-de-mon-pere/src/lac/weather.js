// Ciel (atmosphère et nuages de Sierra Water), lumière du soleil réel, brume et vent.
import * as T from 'three';
import {atmosphere} from '../sierra/sky.js';
import {sunPosition} from './sun.js';
import {moonPosition} from './night.js';
import {createClouds} from './clouds.js';

// Atténuation exponentielle du contraste. Par brume basse, deux couches :
// couloir dégagé sur le plan d'eau, forte extinction derrière les peupliers.
T.ShaderChunk.fog_fragment = T.ShaderChunk.fog_fragment.replace(
  'fogDensity * fogDensity * vFogDepth * vFogDepth',
  '(fogDensity > .001 ? .019 * fogDensity * vFogDepth + 6.25 * pow(max(0., .294 * fogDensity * vFogDepth), 4.65) : .67 * fogDensity * vFogDepth)');

// Échelle de Beaufort -> vent moyen à 10 m (m/s, milieu de classe).
export const BEAUFORT = [0.2, 0.9, 2.5, 4.4, 6.7, 9.3, 12.3];
export const COMPASS = [['N', 0], ['NE', 45], ['E', 90], ['SE', 135], ['S', 180], ['SO', 225], ['O', 270], ['NO', 315]];

// Préréglages de ciel. visibility en km (Koschmieder), storm et haze : paramètres du ciel Sierra.
export const SKIES = {
  // Grand beau : quelques petits cumulus, un voile d'altitude léger (vérificateur : nuages étirés en traînées).
  beau: {label: 'Grand beau', storm: 0, haze: .7, visibility: 45, clouds: .0, cover: -.17, cirrus: .35, puff: .75, threshold: .77, desat: .19},
  cumulus: {label: 'Beau, cumulus', storm: .08, haze: .25, visibility: 35, clouds: .4, cirrus: .1, puff: 1, cover: -.13, gain: .78, cumulus: 1, cumCover: .78, cumSize: 1.16, threshold: .621, brightness: 1.32, desat: .2},
  // Cumulus de beau temps épars sur ciel bleu, plein soleil (IMG_0957, 31 mai 2019) : un quart du ciel.
  epars: {label: 'Cumulus épars', storm: 0, haze: .3, visibility: 40, clouds: .2, cirrus: .1, puff: 1, cover: -.16, gain: .8, cumulus: 1, cumCover: .5, cumSize: .82, threshold: .673, brightness: 1.49, desat: .18},
  // Cumulus bourgeonnants à base grise (photo du ponton, 9 novembre 2025) : la moitié du ciel.
  bourgeonnant: {label: 'Gros cumulus', storm: .2, haze: .6, visibility: 30, clouds: .5, cirrus: .2, puff: 1, cover: -.05, gain: .7,
    cumulus: 1, cumCover: .85, cumSize: 1.35, cumTall: 1.5, cumGrey: .25, desat: .3, threshold: .515, brightness: 1.19},
  // Ciel voilé de stratocumulus clairs (vidéo IMG_1649) : plafond presque continu, lumineux, en rouleaux.
  voile: {label: 'Voilé', storm: .12, haze: 1.3, visibility: 22, clouds: .25, stratus: .61, threshold: .435, brightness: 1.08, cumSize: .87, cumTall: .36, stratusTexture: 1, stratusBright: 1.15, stratusDark: .35},
  // Couvert blanc de novembre (IMG_3092) : plafond uniforme et clair.
  couvert: {label: 'Couvert', storm: .3, haze: 1.2, visibility: 12, clouds: .2, stratus: 1, brightness: 1.6, neutral: 1, threshold: .45, stratusTexture: .15, stratusBright: 1.05, stratusDark: .15},
  nuageux: {label: 'Nuageux', storm: .38, haze: 1.1, visibility: 18, clouds: .6, stratus: .44, threshold: .454, brightness: .91, stratusTexture: 1, stratusBright: .9, stratusDark: .45,
    cumulus: 1, cumCover: 1, cumSize: 1.7, cumTall: .8, cumGrey: .6},
  // Plafond bas de stratocumulus gris sombre, en rouleaux serrés, sans trouée (IMG_6511, 26 mai 2022) : lumière plate.
  sombre: {label: 'Gris sombre', storm: .5, haze: 1.1, visibility: 16, clouds: .5, stratus: 1, brightness: .61, threshold: .41, cumSize: 1.56, stratusTexture: 1, stratusBright: .72, stratusDark: .95},
  // Brume de novembre (IMG_3019) : les peupliers d'en face, à 1,2 km, ne sont plus qu'une silhouette gris bleu (Koschmieder : 3 km).
  // Aube d'été (photo du propriétaire) : ciel clair, brume légère qui monte du lac, soleil bas et doré.
  aube: {label: 'Aube brumeuse', storm: 0, haze: 2, visibility: 5, clouds: .05, cirrus: .3, puff: .6, cover: -.2},
  brume: {label: 'Brume', storm: .3, haze: 2, visibility: 3, clouds: .2, stratus: 1, threshold: .4, brightness: .92, neutral: .14, stratusTexture: .05, stratusBright: 1, stratusDark: .1, stratusBase: 300},
  // Pluie et neige (précipitations : precip.js). Plafond bas et gris, lumière plate.
  pluie: {label: 'Pluie', storm: .55, haze: 1.6, visibility: 6, clouds: .4, stratus: 1, stratusTexture: .4, stratusBright: .7, stratusDark: .75, rain: 1},
  neige: {label: 'Neige', storm: .35, haze: 1.8, visibility: 4, clouds: .3, stratus: 1, stratusTexture: .2, stratusBright: 1.05, stratusDark: .3, snow: 1},
  orage: {label: 'Orageux', storm: .85, haze: 1.2, visibility: 9, clouds: 1, threshold: .395, brightness: .46, stratus: .72},
};

export function createWeather(scene, renderer, low) {
  const sunDir = new T.Vector3(0, 1, 0);
  const sky = atmosphere(sunDir, low);
  sky.name = 'ciel';
  scene.add(sky);
  const clouds = createClouds(renderer, sky, low);
  const wind = new T.Vector2();
  // Ombres permises et taille de leur carte : réglées par la qualité adaptative (setOmbres).
  let ombresPermises = true;
  const sun = new T.DirectionalLight(0xffffff, 3);
  const hemi = new T.HemisphereLight(0x9fb8d8, 0x4a4a3a, 1);
  scene.add(sun, sun.target, hemi);
  // Ombres portées du soleil : une boîte de 116 m qui suit le promeneur (maisons, avenue, bateaux, pontons).
  const res = low ? 1024 : 3072;
  sun.shadow.mapSize.set(res, res);
  Object.assign(sun.shadow.camera, {left: -58, right: 58, top: 58, bottom: -58, near: 460, far: 825});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -.00023;
  sun.shadow.normalBias = 0;
  const axeU=new T.Vector3(), axeV=new T.Vector3(), visee=new T.Vector3();
  // Direction des ombres, mise à jour par pas de 0,3°. L'heure avance en
  // temps réel : à chaque image, la grille de la carte d'ombre tournait un
  // peu autour de l'origine du jeu, à 800 m de l'avenue. Elle glissait
  // sous les lattes des palissades et leur ombre défilait en moiré.
  const dirOmbre=new T.Vector3(0,1,0);
  scene.fog = new T.FogExp2(0xb8c8d8, 0);

  const state = {year: 2026, month: 5, day: 20, hours: 17, sky: 'beau', solar: null};
  // env.sunDir : direction de la lumière principale (le Soleil, ou la Lune la nuit) ; sunDir reste celle du ciel.
  const env = {sunDir: new T.Vector3(0, 1, 0), sunColor: new T.Color(), skyLight: new T.Color(), horizon: new T.Color()};
  const u = sky.material.uniforms;

  // Un changement de date déplace aussi les ombres. Repartir des
  // directions actuellement affichées si on change encore de saison.
  let phase=1, depart=null;
  const soleil=new T.Vector3(),lune=new T.Vector3();
  let hauteur=0,hauteurLune=0;
  state.partSaison=1;
  function apply() {
    const pos = sunPosition(state.year, state.month, state.day, state.hours);
    state.solar = pos;
    const t=phase*phase*(3-2*phase);
    const d=soleil.copy(pos.direction);
    hauteur=pos.elevation;
    if(depart){
      d.lerp(depart.soleil,1-t).normalize();
      hauteur=T.MathUtils.lerp(depart.hauteur,hauteur,t);
    }
    // Le ciel Sierra ne gère pas encore la nuit : on garde le soleil juste sous l'horizon.
    sunDir.set(d.x, Math.max(-.02, d.y), d.z).normalize();
    const p = SKIES[state.sky];
    const elev = hauteur;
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
    const md=lune.copy(moon.direction);
    hauteurLune=moon.elevation;
    if(depart){
      md.lerp(depart.lune,1-t).normalize();
      hauteurLune=T.MathUtils.lerp(depart.hauteurLune,hauteurLune,t);
    }
    const moonUp = T.MathUtils.smoothstep(hauteurLune, -1, 3);
    // Lune basse : rougie par 10 à 30 masses d'air (IMG_5277 : disque orange à une dizaine de degrés).
    const moonCol = new T.Color(1, .5, .2).lerp(new T.Color(.92, .94, 1), T.MathUtils.smoothstep(hauteurLune, 6, 38)).multiplyScalar(moon.phase * moonUp);
    u.mist.value = state.sky === 'brume' ? 1 : 0;
    env.mist = u.mist.value;
    env.whiteSky = p.neutral ?? 0;
    u.night.value = dark;
    u.moonDir.value.set(md.x, md.y, md.z);
    u.moonColor.value.copy(moonCol);
    if (env.mist) h.setRGB(.431, .519, .627);
    h.lerp(new T.Color(.027, .034, .047), dark);
    scene.fog.color.copy(h).multiplyScalar(.95);
    scene.fog.density = 3.912 / (p.visibility * 1000);
    // Lumière directe : transmission calculée par la table du ciel (valeur de la dernière image).
    const solar = u.solar.value;
    // Sous un plafond continu, presque plus de soleil direct : la lumière vient de tout le ciel.
    const cover = (1 - .8 * p.storm) * (1 - .88 * st * st);
    env.sunColor.setRGB(solar.x, solar.y, solar.z).multiplyScalar(3.52 * cover * T.MathUtils.smoothstep(elev, -1, 4));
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
      if (dark > .5 && hauteurLune > -1) env.sunDir.set(md.x, Math.max(.02, md.y), md.z).normalize();
      sun.color.copy(env.sunColor).multiplyScalar(1 / 3.2);
    }
    // Boîte d'ombre centrée 23 m devant la caméra, calée sur la grille des texels (pas de scintillement).
    {
      const c = lastCamera ? lastCamera.position : new T.Vector3();
      const f = lastCamera ? lastCamera.getWorldDirection(visee) : visee.set(0, 0, -1);
      f.y = 0;
      if (f.lengthSq() > 1e-6) f.normalize();
      // La grille est perpendiculaire au soleil, pas au terrain. Aligner
      // les deux axes de sa caméra à la résolution de qualité courante.
      const texel = 116 / sun.shadow.mapSize.x;
      if(dirOmbre.dot(env.sunDir)<.999986)dirOmbre.copy(env.sunDir);
      const cible=sun.target.position.set(c.x+f.x*23,Math.min(Math.max(0,c.y-30),8),c.z+f.z*23);
      axeU.crossVectors(sun.shadow.camera.up,dirOmbre).normalize();
      axeV.crossVectors(dirOmbre,axeU).normalize();
      const u=cible.dot(axeU), v=cible.dot(axeV);
      cible.addScaledVector(axeU, Math.round(u/texel)*texel-u)
        .addScaledVector(axeV, Math.round(v/texel)*texel-v);
      sun.position.copy(sun.target.position).addScaledVector(dirOmbre, 650);
      sun.target.updateMatrixWorld();
    }
    // Ombres seulement quand le soleil éclaire vraiment (ni nuit, ni plafond épais, ni soleil rasant).
    const shadows = dark < .5 && cover > .25 && elev > 1.5;
    if (sun.castShadow !== (shadows && ombresPermises)) sun.castShadow = shadows && ombresPermises;
    env.skyLight.setRGB(.32, .42, .6).lerp(new T.Color(.42, .42, .44), p.storm).lerp(new T.Color(.49, .53, .58), st)
      .multiplyScalar((.25 + .75 * night) * (1 + .3 * p.storm + .5 * st));
    env.skyLight.multiplyScalar(1 - .97 * dark).add(new T.Color(.009, .014, .022).multiplyScalar(dark*(1+.34*moonUp*moon.phase)));
    hemi.color.copy(env.skyLight).multiplyScalar(1.6);
    hemi.groundColor.setRGB(.25, .24, .17).multiplyScalar((.2 + .8 * night) * (1 - .86 * dark));
    hemi.intensity = 1.55 + .52 * st;
    const dir = (state.windFrom ?? 225) * Math.PI / 180;
    wind.set(-Math.sin(dir),Math.cos(dir)).multiplyScalar(1.3*(state.windSpeed??1));
    if(lastCamera)clouds.update(p,lastCamera,lastTime,wind);
  }

  let lastCamera = null, lastTime = 0;
  function set(values) {
    if(lastCamera&&['day','month','year'].some(k=>values[k]!=null&&values[k]!==state[k])){
      depart={soleil:soleil.clone(),lune:lune.clone(),hauteur,hauteurLune};
      phase=0;state.partSaison=0;
    }
    Object.assign(state,values);
    apply();
  }
  function update(dt, time, camera) {
    lastCamera = camera || lastCamera; lastTime = time;
    if(phase<1){
      // Fraction du trajet restant, commune au feuillage, au sol et au gel.
      const avant=phase*phase*(3-2*phase);
      phase=Math.min(1,phase+dt/1.45);
      const apres=phase*phase*(3-2*phase);
      state.partSaison=phase===1?1:(apres-avant)/Math.max(1e-10,1-avant);
      if(phase===1)depart=null;
    }else state.partSaison=1;
    u.clock.value = time;
    apply();
  }
  apply();
  function setOmbres(taille) {
    ombresPermises = taille > 0;
    if (taille > 0 && sun.shadow.mapSize.x !== taille) {
      sun.shadow.mapSize.set(taille, taille);
      sun.shadow.map?.dispose(); sun.shadow.map = null;
    }
  }
  return {sky, sun, hemi, env, state, set, update, setOmbres};
}
