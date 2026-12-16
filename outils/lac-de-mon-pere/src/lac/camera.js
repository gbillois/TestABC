// Déplacements : à pied sur les rives, sur l'eau (assis dans un bateau) ou en vol libre.
import * as T from 'three';

// Point de vue de la photo de référence n° 1 (docs/REFERENCES.md). Champ vertical 34°, soit 25,8° en largeur.
export const PHOTO1 = {x: -694.2, z: -283.8, heading: 103.88, pitch: -3.4, fov: 34};
// Position sur l'eau d'un objet vu sur la photo n° 1 : abscisse (fraction de largeur) et distance (m).
export function fromPhoto1(xFrac, dist) {
  const a = (PHOTO1.heading + (xFrac - .5) * 25.83) * Math.PI / 180;
  return [PHOTO1.x + Math.sin(a) * dist, PHOTO1.z - Math.cos(a) * dist];
}

export function createViews(data) {
  const isl = data.meta.lake.islands[0] || [[120, -300]];
  const ic = isl.reduce((a, [x, z]) => [a[0] + x / isl.length, a[1] + z / isl.length], [0, 0]);
  const dam = data.meta.works.find(w => w.nature === 'Barrage');
  const dc = dam ? dam.line.reduce((a, [x, z]) => [a[0] + x / dam.line.length, a[1] + z / dam.line.length], [0, 0]) : [1029, 192];
  // Caps : 0 = nord, 90 = est. Positions relevées sur l'orthophoto IGN.
  return [
    // Points de vue des photos de référence (positions GPS ou adresse géocodée), voir docs/REFERENCES.md.
    // Photo 1 : point de vue calé sur l'angle chapelle-jet d'eau (8,96°) et le bord de l'eau à 0,66 de la hauteur.
    {id: 'photo1', label: 'Rive ouest, face à la Motte', mode: 'pied', ...PHOTO1,
      ambiance: {date: '2026-06-20', h: 17.75, sky: 'cumulus', wind: 2, from: 90}},
    // Vidéo IMG_1649 (GPS) : 30 mai 2019, 20 h 16, ciel voilé, lac en miroir. iPhone X en paysage, vidéo recadrée : 37° de champ vertical
    // (taille de la Motte mesurée par le vérificateur). Position : au bord de l'eau, dans les roseaux.
    {id: 'roseaux', label: 'Rive nord-ouest, les roseaux', mode: 'pied', x: -697.2, z: -452.3, heading: 112, pitch: -.7, fov: 37,
      ambiance: {date: '2019-05-30', h: 20.27, sky: 'voile', wind: 0, from: 225}},
    // Vidéo IMG_8212 (GPS) : 9 novembre 2025, 11 h 54, nuageux, vent faible. iPhone 15 Pro en portrait : 70° de champ vertical.
    // Horizon à 0,51 de la hauteur et rive à 80 px sous l'horizon (vérificateur) : 7 m plus près de l'eau.
    {id: 'basevoile', label: 'Pelouse de la base de voile', mode: 'pied', x: -660.5, z: -328.9, heading: 150, pitch: .8, fov: 70,
      ambiance: {date: '2025-11-09', h: 11.9, sky: 'nuageux', wind: 1, from: 225, exposure: .52}},
    // Photo n° 2 (IMG_8188), même sortie que IMG_8212 d'après la date : lac en miroir, cumulus. Heure À vérifier.
    // Le GPS tombait sur l'eau : position ramenée sur la berge au pied du ponton, la Motte à 0,78 de la largeur.
    {id: 'ponton', label: 'Ponton de la base de voile', mode: 'pied', x: -649, z: -321.5, heading: 85, pitch: -2.7, fov: 74,
      ambiance: {date: '2025-11-09', h: 12.2, sky: 'bourgeonnant', wind: 0, from: 225}},
    // La Caravelle (dériveur école de la base de voile) : on part devant le ponton. Cap et vent réglables.
    {id: 'caravelle', label: 'À la barre de la Caravelle', mode: 'bateau', x: -560, z: -300, heading: 120, pitch: -4, fov: 62,
      ambiance: {date: '2026-06-20', h: 15, sky: 'cumulus', wind: 3, from: 225}},
    {id: 'eau', label: 'Au milieu du lac', mode: 'eau', x: -180, z: 40, heading: 80, pitch: -3},
    {id: 'ile', label: "Près de l'île aux hérons", mode: 'eau', x: ic[0] - 70, z: ic[1] + 60, heading: 50, pitch: -2},
    {id: 'plage', label: 'La plage', mode: 'pied', x: 790, z: 470, heading: 300, pitch: -3},
    {id: 'barrage', label: 'Le barrage (Durgeon)', mode: 'pied', x: dc[0] - 25, z: dc[1] + 10, heading: 60, pitch: -6},
    {id: 'survol', label: 'Survol du lac', mode: 'vol', x: -900, z: 700, y: 180, heading: 50, pitch: -16},
    {id: 'motte', label: 'Depuis la Motte de Vesoul', mode: 'vol', x: 2600, z: 520, y: 175, heading: 285, pitch: -6},
  ];
}

export function createControls(camera, dom, data, water, boat) {
  const keys = new Set();
  const s = {mode: 'pied', x: 0, z: 0, y: 2, heading: 0, pitch: 0, speed: 0, roll: 0, bob: 0, chase: false};
  const touch = {forward: 0, turn: 0};
  let drag = null;

  addEventListener('keydown', e => {
    if (e.target.closest?.('input,select')) return;
    keys.add(e.code);
    // À bord : V change de point de vue, R remet le réglage automatique de l'écoute.
    if (s.mode === 'bateau' && e.code === 'KeyV') s.chase = !s.chase;
    if (s.mode === 'bateau' && e.code === 'KeyR') boat.state.auto = true;
  });
  addEventListener('keyup', e => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());
  dom.addEventListener('pointerdown', e => { drag = {x: e.clientX, y: e.clientY, id: e.pointerId}; dom.setPointerCapture(e.pointerId); });
  dom.addEventListener('pointermove', e => {
    if (!drag || drag.id !== e.pointerId) return;
    const k = 120 / dom.clientHeight * (camera.fov / 60);
    s.heading -= (e.clientX - drag.x) * k * .9;
    s.pitch = T.MathUtils.clamp(s.pitch - (e.clientY - drag.y) * k * .9, -85, 80);
    drag.x = e.clientX; drag.y = e.clientY;
  });
  const end = e => { if (drag?.id === e.pointerId) drag = null; };
  dom.addEventListener('pointerup', end);
  dom.addEventListener('pointercancel', end);
  dom.addEventListener('wheel', e => {
    e.preventDefault();
    camera.fov = T.MathUtils.clamp(camera.fov * Math.exp(e.deltaY * .001), 12, 75);
    camera.updateProjectionMatrix();
  }, {passive: false});

  function go(view) {
    Object.assign(s, {mode: view.mode, x: view.x, z: view.z, heading: view.heading, pitch: view.pitch, speed: 0});
    // En bateau, le cap de la vue est un décalage du regard par rapport à l'axe du bateau.
    if (view.mode === 'bateau') { boat.launch(view.x, view.z, view.heading); s.heading = 0; }
    s.y = view.y ?? 0;
    camera.fov = view.fov ?? 55;
    camera.updateProjectionMatrix();
  }

  const isWater = (x, z) => data.heightAt(x, z) < -.25;

  function update(dt) {
    const k = c => keys.has(c);
    const fwd = (k('KeyW') || k('ArrowUp') || k('KeyZ') ? 1 : 0) - (k('KeyS') || k('ArrowDown') ? 1 : 0) + touch.forward;
    const side = (k('KeyD') ? 1 : 0) - (k('KeyA') || k('KeyQ') && s.mode !== 'vol' ? 1 : 0);
    const turn = (k('ArrowRight') ? 1 : 0) - (k('ArrowLeft') ? 1 : 0) + touch.turn;
    if (s.mode === 'bateau') {
      // Barre : flèches ou Q/A et D. Écoute : flèche haut ou Z/W pour border, flèche bas ou S pour choquer.
      boat.update(dt, {rudder: T.MathUtils.clamp(turn + side, -1, 1), sheet: -fwd});
      boat.eye(camera, s, s.chase);
      Object.assign(s, {x: boat.state.x, z: boat.state.z});
      return;
    }
    boat?.update(dt);
    s.heading += turn * dt * 45;
    const max = s.mode === 'vol' ? (k('ShiftLeft') ? 160 : 45) : s.mode === 'eau' ? 2.2 : (k('ShiftLeft') ? 5 : 1.6);
    const target = fwd * max;
    s.speed += (target - s.speed) * Math.min(1, dt * (s.mode === 'eau' ? .8 : 4));
    const h = s.heading * Math.PI / 180;
    const dx = Math.sin(h), dz = -Math.cos(h);
    let nx = s.x + (dx * s.speed + (-dz) * side * max * .6) * dt;
    let nz = s.z + (dz * s.speed + dx * side * max * .6) * dt;
    if (s.mode === 'pied' && isWater(nx, nz)) { nx = s.x; nz = s.z; s.speed = 0; }
    if (s.mode === 'eau' && !isWater(nx, nz)) { nx = s.x; nz = s.z; s.speed = 0; }
    s.x = nx; s.z = nz;
    const ground = data.heightAt(s.x, s.z);
    let y;
    if (s.mode === 'pied') {
      y = Math.max(ground, .2) + 1.65;
    } else if (s.mode === 'eau') {
      // Assis dans un dériveur : l'œil suit la houle et tangue légèrement.
      const w = water.heightAt(s.x, s.z);
      const wl = water.heightAt(s.x - dz * .8, s.z + dx * .8) - water.heightAt(s.x + dz * .8, s.z - dx * .8);
      s.bob += (w - s.bob) * Math.min(1, dt * 3);
      s.roll += (wl * .35 - s.roll) * Math.min(1, dt * 2);
      y = 1.05 + s.bob;
    } else {
      const up = (k('KeyE') || k('Space') ? 1 : 0) - (k('KeyC') || (k('KeyQ')) ? 1 : 0);
      s.y = Math.max(ground + 3, s.y + up * dt * max * .6);
      y = s.y;
    }
    camera.position.set(s.x, y, s.z);
    camera.rotation.set(0, 0, 0, 'YXZ');
    camera.rotation.order = 'YXZ';
    camera.rotation.y = -h;
    camera.rotation.x = s.pitch * Math.PI / 180;
    camera.rotation.z = s.mode === 'eau' ? s.roll : 0;
  }
  return {go, update, state: s, touch};
}
