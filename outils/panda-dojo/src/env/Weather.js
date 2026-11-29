import * as THREE from 'three';
import { ATMO, Atmosphere, celestial, transmittance } from './Atmosphere.js';
import { Clouds } from './Clouds.js';
import { Sky } from './Sky.js';

/**
 * Time of day and weather, driving everything from one set of numbers: the atmosphere (haze), the clouds (cover, kind,
 * height, density), the fog, the sun and moon lights, the sky light, the exposure, the rain, the wet ground, lightning.
 * Changing the weather blends every number over a few seconds (fog and haze in log space), like a real change of sky.
 */
export const WEATHERS = {
  clair:      { label: 'Clair',      cov: 0.34, type: 0.55, base: 1.5, top: 3.8, dens: 1.0, soft: 0.0, mie: 1.0, fog: 1 / 9000, falloff: 1 / 160, rain: 0, storm: 0, wind: 2.5, tint: [1, 1, 1] },
  nuageux:    { label: 'Nuageux',    cov: 0.58, type: 0.75, base: 1.3, top: 4.4, dens: 1.15, soft: 0.2, mie: 1.4, fog: 1 / 6500, falloff: 1 / 150, rain: 0, storm: 0, wind: 4.5, tint: [1, 1, 1] },
  couvert:    { label: 'Couvert',    cov: 0.96, type: 0.15, base: 0.9, top: 2.5, dens: 1.5, soft: 0.6, mie: 2.2, fog: 1 / 2600, falloff: 1 / 140, rain: 0, storm: 0, wind: 5.5, tint: [0.98, 1, 1.02] },
  pluie:      { label: 'Pluie',      cov: 1.0, type: 0.22, base: 0.6, top: 2.8, dens: 2.0, soft: 0.8, mie: 3.0, fog: 1 / 1100, falloff: 1 / 110, rain: 1, storm: 0, wind: 7, tint: [0.95, 0.99, 1.04] },
  orage:      { label: 'Orage',      cov: 1.0, type: 1.0, base: 0.55, top: 7.5, dens: 2.6, soft: 0.4, mie: 3.0, fog: 1 / 900, falloff: 1 / 110, rain: 1.6, storm: 1, wind: 12, tint: [0.92, 0.97, 1.06] },
  brouillard: { label: 'Brouillard', cov: 0.8, type: 0.08, base: 0.45, top: 1.5, dens: 1.2, soft: 1.0, mie: 4.0, fog: 1 / 110, falloff: 1 / 28, rain: 0, storm: 0, wind: 1.2, tint: [1, 1, 1] },
};
export const WEATHER_ORDER = ['clair', 'nuageux', 'couvert', 'pluie', 'orage', 'brouillard'];
const LOG = new Set(['fog', 'falloff', 'mie']);

export const QUALITY = {
  low: { cloudW: 512, cloudH: 128, cloudSteps: 36, tiles: 2, skyW: 192, skyH: 96, rain: 2500 },
  medium: { cloudW: 768, cloudH: 192, cloudSteps: 48, tiles: 3, skyW: 256, skyH: 128, rain: 5000 },
  high: { cloudW: 1024, cloudH: 256, cloudSteps: 64, tiles: 4, skyW: 256, skyH: 128, rain: 9000 },
};

export class Weather {
  constructor(renderer, scene, { quality = QUALITY.high, sun, hemi, hour = 17.4, weather = 'clair' } = {}) {
    this.renderer = renderer; this.scene = scene; this.q = quality;
    this.atmo = new Atmosphere(renderer, { skyW: quality.skyW, skyH: quality.skyH });
    this.clouds = new Clouds(renderer, { width: quality.cloudW, height: quality.cloudH, steps: quality.cloudSteps, perFrame: quality.tiles });
    this.sky = new Sky(renderer, scene);
    this.sun = sun; this.hemi = hemi;
    this.hour = hour; this.speed = 0;          // hours per real second (0: the clock stands still)
    this.name = weather;
    this.cur = { ...WEATHERS[weather] }; this.from = { ...this.cur }; this.to = WEATHERS[weather]; this.blend = 1;
    this.time = 0; this.wet = 0; this.windOff = new THREE.Vector2();
    this.dirs = { sun: new THREE.Vector3(), moon: new THREE.Vector3() };
    this.exposure = 1; this.listeners = [];
    this.flash = 0; this.nextStrike = 6; this.strikes = [];
    this.rain = new Rain(scene, quality.rain);
    this.bolt = new Bolt(scene);
    this._envClock = 0; this._probeClock = 0; this._lastEnvKey = '';
    this.update(0, new THREE.Vector3(), true);
  }

  set(name) {
    if (!WEATHERS[name] || name === this.name) return;
    this.name = name; this.from = { ...this.cur }; this.to = WEATHERS[name]; this.blend = 0;
  }
  next() { const i = WEATHER_ORDER.indexOf(this.name); this.set(WEATHER_ORDER[(i + 1) % WEATHER_ORDER.length]); return this.name; }
  on(fn) { this.listeners.push(fn); }

  _mix(t) {
    const e = t * t * (3 - 2 * t), a = this.from, b = this.to, c = this.cur;
    for (const k of Object.keys(b)) {
      if (typeof b[k] === 'number') c[k] = LOG.has(k) ? Math.exp(Math.log(a[k]) + (Math.log(b[k]) - Math.log(a[k])) * e) : a[k] + (b[k] - a[k]) * e;
      else if (Array.isArray(b[k])) c[k] = b[k].map((v, i) => a[k][i] + (v - a[k][i]) * e);
    }
  }

  /** dt: game seconds; focus: where the panda is (shadows and rain follow); force: redo everything now. */
  update(dt, focus, force = false) {
    this.time += dt;
    this.hour = (this.hour + dt * this.speed + 24) % 24;
    if (this.blend < 1) { this.blend = Math.min(1, this.blend + dt / 8); this._mix(this.blend); }
    else if (force) this._mix(1);
    const W = this.cur, U = ATMO.u;
    const { sun, moon } = celestial(this.hour, this.dirs);
    const night = THREE.MathUtils.smoothstep(-sun.y, 0.02, 0.2);
    // the moon's light in the sky, relative to the sun's (brighter than the truth: the eye adapts at night)
    const moonE = 0.014 * Math.max(0, moon.y + 0.05) * night;
    this.atmo.update(sun, moon, moonE, W.mie);

    // clouds: wind drift, light from the sun or, at night, the moon
    const wind = W.wind;
    this.windOff.x += dt * wind * 0.001 * 0.9; this.windOff.y += dt * wind * 0.001 * 0.45;
    U.uWindVec.value.set(0.9, 0.45).multiplyScalar(wind);
    const C = this.clouds.u;
    C.uCoverage.value = W.cov; C.uType.value = W.type; C.uBase.value = W.base; C.uTop.value = W.top; C.uDensity.value = W.dens; C.uSoft.value = W.soft;
    C.uTime.value = this.time; C.uWind.value.copy(this.windOff);
    const lightUp = sun.y > -0.08 ? sun : moon;
    const lightE = sun.y > -0.08 ? 1 : 0.014;
    const tr = transmittance(lightUp, W.base, W.mie);
    C.uLightDir.value.copy(lightUp);
    C.uLightCol.value.setRGB(tr[0] * lightE, tr[1] * lightE, tr[2] * lightE).multiplyScalar(THREE.MathUtils.smoothstep(lightUp.y, -0.08, 0.02));
    const m = this.sky.measured, sS = U.uSkyScale.value;
    // ambient inside the clouds: the sky above, the dim world below (from the last measure, in E = 1 units)
    C.uAmbTop.value.copy(m.sky).multiplyScalar(1.1 / (Math.PI * sS));
    C.uAmbBot.value.copy(m.horizon).multiplyScalar(0.55 / sS);
    C.uFlash.value = this.flash;
    if (force) this.clouds.full(); else this.clouds.step();

    // fog and haze
    U.uFogDensity.value = W.fog; U.uFogFalloff.value = W.falloff; U.uFogY0.value = 0;
    U.uFogLight.value = 1; U.uFogTint.value.setRGB(...W.tint);
    U.uNight.value = night; U.uFlash.value = this.flash; U.uEnvTime.value = this.time;
    this.sky.u.uStars.value = night * 1.5; this.sky.u.uTime.value = this.time;

    // the sky's light, measured on the GPU (a frame or two late, without stalling)
    this._probeClock -= dt;
    if (force || this._probeClock <= 0) { this.sky.measure(force); this._probeClock = 0.2; }

    // sun and moon lights
    const E = sS;                       // scene illuminance of the sun (sky radiance scale = the same number)
    const sunT = transmittance(sun, 0.25, W.mie), sunVis = THREE.MathUtils.smoothstep(sun.y, -0.02, 0.03);
    const cloudSun = THREE.MathUtils.lerp(1, m.sunT, 0.92), cloudMoon = THREE.MathUtils.lerp(1, m.moonT, 0.9);
    const L = this.sun;
    if (sun.y > -0.02) {
      L.color.setRGB(sunT[0], sunT[1], sunT[2]);
      L.intensity = E * sunVis * cloudSun;
      L.userData.dir = sun;
    } else {
      L.color.setRGB(0.62, 0.72, 1.0);
      L.intensity = E * 0.016 * THREE.MathUtils.smoothstep(moon.y, 0.0, 0.15) * cloudMoon;
      L.userData.dir = moon;
    }
    L.position.copy(focus).addScaledVector(L.userData.dir, 40); L.target.position.copy(focus);
    // sky light: the measured dome; the ground side from the horizon ring
    this.hemi.color.copy(m.sky).multiplyScalar(1 / Math.PI);
    this.hemi.groundColor.copy(m.horizon).multiplyScalar(0.35);
    this.hemi.intensity = Math.PI;

    // exposure: keep a sunlit or sky-lit mid-grey surface near the same brightness, but let night be darker
    const lum = (c) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
    const key = (lum(L.color) * L.intensity * Math.max(0.25, L.userData.dir.y) + lum(m.sky)) / Math.PI;
    const target = THREE.MathUtils.clamp(0.42 / Math.max(1e-4, key) ** 0.82, 0.5, 9);
    this.exposure = force ? target : this.exposure + (target - this.exposure) * Math.min(1, dt * 1.5);

    // rain and wet ground
    const rain = W.rain;
    this.wet = THREE.MathUtils.clamp(this.wet + (rain > 0.1 ? dt / 25 : -dt / 90), 0, 1);
    if (force) this.wet = rain > 0.1 ? 1 : 0;
    U.uWet.value = this.wet; U.uRain.value = rain;
    this.rain.update(dt, this.rainCenter || focus, rain, U.uWindVec.value, this.time);

    // lightning: strikes at random in a storm, the thunder follows at the speed of sound
    this.flash = Math.max(0, this.flash - dt * 5.5);
    if (W.storm > 0.5) {
      this.nextStrike -= dt;
      if (this.nextStrike <= 0) {
        this.nextStrike = 5 + Math.random() * 14;
        const a = Math.random() * Math.PI * 2, d = 600 + Math.random() * 2200;
        const at = new THREE.Vector3(focus.x + Math.cos(a) * d, 0, focus.z + Math.sin(a) * d);
        this.bolt.strike(at, W.base * 1000);
        this.flash = 1.4 * (1 - d / 3400) + 0.2;
        for (const fn of this.listeners) fn({ type: 'lightning', distance: d });
      }
    }
    this.bolt.update(dt);

    // reflections: rebuild when the sky has really changed (hour, weather), at most twice a second
    this._envClock -= dt;
    const envKey = `${(this.hour * 4) | 0}|${this.name}|${this.blend < 1 ? (this.blend * 6) | 0 : 'x'}`;
    if (force || (this._envClock <= 0 && envKey !== this._lastEnvKey)) { this.sky.rebuildEnv(this.scene); this._lastEnvKey = envKey; this._envClock = 0.5; }
  }
}

/** Rain: thin streaks in a box that follows the panda, falling with the wind; the drops wrap around (nothing is created). */
class Rain {
  constructor(scene, count) {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    const seed = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) { seed[i * 4] = Math.random(); seed[i * 4 + 1] = Math.random(); seed[i * 4 + 2] = Math.random(); seed[i * 4 + 3] = Math.random(); }
    g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4));
    g.instanceCount = count;
    this.u = { uTime: { value: 0 }, uCenter: { value: new THREE.Vector3() }, uWind: { value: new THREE.Vector2() }, uAmount: { value: 0 } };
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...ATMO.u, ...this.u }, transparent: true, depthWrite: false, fog: true,
      vertexShader: /* glsl */`
        attribute vec4 aSeed; uniform float uTime, uAmount; uniform vec3 uCenter; uniform vec2 uWind;
        varying float vA; varying float vU;
        #include <fog_pars_vertex>
        void main(){
          const float B = 22.0, H = 16.0;
          float speed = 8.0 + aSeed.w * 3.0;
          vec3 base = vec3(aSeed.x * B, aSeed.y * H, aSeed.z * B);
          vec3 vel = vec3(uWind.x * 0.6, -speed, uWind.y * 0.6);
          vec3 p = base + vel * uTime;
          p = mod(p - (uCenter - vec3(B, H, B) * 0.5), vec3(B, H, B)) + uCenter - vec3(B, H, B) * 0.5;
          vec3 dir = normalize(vel);
          vec3 side = normalize(cross(dir, normalize(cameraPosition - p)));
          float len = 0.38 + aSeed.w * 0.2;
          vec3 w = p + side * position.x * 0.012 + dir * position.y * len;
          vA = step(aSeed.x * 0.999, uAmount * 0.62) * (1.0 - smoothstep(6.0, 11.0, length(p.xz - uCenter.xz)));
          vU = position.x;
          vec4 mvPosition = viewMatrix * vec4(w, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: /* glsl */`
        varying float vA; varying float vU;
        #include <fog_pars_fragment>
        void main(){
          if (vA < 0.01) discard;
          vec3 c = atmoDome(vec3(0.0, 1.0, 0.0)) * 0.9 + uFlash * 0.8;
          gl_FragColor = vec4(c, vA * 0.32 * (1.0 - abs(vU) * 1.6));
          #include <fog_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 5;
    scene.add(this.mesh);
  }
  update(dt, focus, amount, wind, time) {
    this.u.uTime.value = time; this.u.uCenter.value.set(focus.x, focus.y + 5, focus.z); this.u.uWind.value.copy(wind); this.u.uAmount.value = amount;
    this.mesh.visible = amount > 0.01;
  }
}

/** A lightning bolt: midpoint displacement with branches, drawn as glowing ribbons facing the camera for a fraction of a second. */
class Bolt {
  constructor(scene) {
    this.max = 600;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(this.max * 6 * 3), 3));
    this.mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 3.4, 5), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.visible = false;
    scene.add(this.mesh);
    this.life = 0;
  }
  strike(at, cloudBase) {
    const segs = [];
    const rec = (a, b, depth, width) => {
      if (depth === 0) { segs.push([a, b, width]); return; }
      const m = a.clone().lerp(b, 0.5), len = a.distanceTo(b);
      m.x += (Math.random() - 0.5) * len * 0.35; m.z += (Math.random() - 0.5) * len * 0.35; m.y += (Math.random() - 0.5) * len * 0.1;
      rec(a, m, depth - 1, width); rec(m, b, depth - 1, width);
      if (Math.random() < 0.09 && depth > 2) { const end = m.clone().add(new THREE.Vector3((Math.random() - 0.5) * len, -len * 0.6, (Math.random() - 0.5) * len)); rec(m, end, depth - 2, width * 0.5); }
    };
    rec(new THREE.Vector3(at.x, cloudBase, at.z), new THREE.Vector3(at.x + (Math.random() - 0.5) * 200, 0, at.z + (Math.random() - 0.5) * 200), 7, 4 + Math.random() * 3);
    this.segs = segs.slice(0, this.max); this.life = 0.45; this.mesh.visible = true;
  }
  update(dt, camera) {
    if (this.life <= 0) { this.mesh.visible = false; return; }
    this.life -= dt;
    const flick = this.life > 0.3 ? 1 : this.life > 0.2 ? 0.25 : this.life > 0.12 ? 0.9 : 0.3;
    this.mat.opacity = Math.max(0, flick);
    const p = this.mesh.geometry.attributes.position, cam = this.camPos || new THREE.Vector3();
    const side = new THREE.Vector3(), d = new THREE.Vector3(), v = new THREE.Vector3();
    let k = 0;
    for (const [a, b, w] of this.segs) {
      d.subVectors(b, a); v.subVectors(a, cam); side.crossVectors(d, v).normalize().multiplyScalar(w);
      const q = [a.clone().add(side), a.clone().sub(side), b.clone().add(side), b.clone().sub(side)];
      for (const i of [0, 1, 2, 1, 3, 2]) p.setXYZ(k++, q[i].x, q[i].y, q[i].z);
    }
    for (; k < p.count; k++) p.setXYZ(k, 0, 0, 0);
    p.needsUpdate = true;
  }
}
