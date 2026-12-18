// « Autour du lac » (demande du propriétaire) : à pied, à vélo ou en Rosalie sur le chemin de gravillon du tour du lac.
// La monture suit seule le chemin (des garde-fous virtuels : elle ne peut pas en sortir) ; on ne fait qu'avancer pour
// accélérer et reculer pour freiner (jamais de marche arrière). Les flèches gauche et droite tournent la vue ; V passe de la
// vue juste derrière à la vue dans les yeux, comme en bateau.
import * as T from 'three';

const VMAX = {pied: 1.8, vtt: 6.5, rosalie: 3.6}, ACC = {pied: 1.4, vtt: 1.8, rosalie: .9}, NOMS = {pied: 'À pied', vtt: 'À vélo', rosalie: 'En Rosalie'};

export function createAutour({controls, camera, promeneurs}) {
  const c = controls.state, st = {actif: false, type: null, s: 0, dir: 1, v: 0, vue: 'derriere', yaw: 0, pitch: -4, A: null, attente: 0};
  const pos = {x: 0, y: 0, z: 0, yaw: 0}, tete = new T.Vector3(), cible = new T.Vector3();
  addEventListener('keydown', e => { if (st.actif && e.code === 'KeyV' && !e.repeat) basculerVue(); });

  function demarrer(type) {
    const p = promeneurs.plusProche(c.x, c.z), h = (c.heading || 0) * Math.PI / 180;
    // sens : celui du regard le long du chemin
    const dir = Math.sin(h) * p.tx - Math.cos(h) * p.tz >= 0 ? 1 : -1;
    Object.assign(st, {actif: true, type, s: p.s, dir, v: 0, vue: 'derriere', yaw: 0, pitch: -4, A: null, attente: 0});
    controls.stop?.();
    c.mode = 'autour';
    camera.near = .075; camera.fov = 62; camera.updateProjectionMatrix();
    return NOMS[type];
  }
  function arreter() {
    if (!st.actif) return;
    st.actif = false;
    promeneurs.monture(null);
    // on reste là, à pied, face au chemin
    const h = Math.atan2(Math.sin(pos.yaw), -Math.cos(pos.yaw)) * 180 / Math.PI;
    controls.go({mode: 'pied', x: pos.x, z: pos.z, heading: (180 - pos.yaw * 180 / Math.PI + 360) % 360, pitch: -3, fov: 60});
    void h;
  }
  function basculerVue() { st.vue = st.vue === 'derriere' ? 'yeux' : 'derriere'; return st.vue; }

  function update(dt, keys) {
    if (!st.actif) return;
    if (c.mode !== 'autour') { st.actif = false; promeneurs.monture(null); return; }   // une autre vue a été choisie
    if (!st.A) { st.A = promeneurs.monture(st.type); if (!st.A) return; st.A.yaw = NaN; }
    const k = code => keys?.has(code);
    const avant = (k('KeyW') || k('ArrowUp') || k('KeyZ') ? 1 : 0) + Math.max(0, controls.touch.forward);
    const frein = (k('KeyS') || k('ArrowDown') ? 1 : 0) + Math.max(0, -controls.touch.forward);
    const tourne = (k('ArrowRight') || k('KeyD') ? 1 : 0) - (k('ArrowLeft') || k('KeyA') || k('KeyQ') ? 1 : 0) + controls.touch.turn;
    const vmax = VMAX[st.type];
    if (avant > 0) st.v = Math.min(vmax, st.v + ACC[st.type] * dt);
    else if (frein > 0) st.v = Math.max(0, st.v - 3 * dt);
    else st.v = Math.max(0, st.v - .25 * dt);                                    // roue libre : on ralentit doucement
    // on ne traverse pas les promeneurs : on ralentit derrière eux (ils s'écartent de leur côté, promeneurs.js)
    const p = promeneurs.devant(st.s, st.dir, c.voie??st.dir*.6, c.largeur??.4);
    if (p.d < 12) { const lim = Math.max(0, Math.min(p.d - 1.6, Math.max(0, p.v) + (p.d - 3) * .6)); if (st.v > lim) st.v = Math.max(lim, st.v - 4 * dt); }
    const pas=promeneurs.franchir(st.A,st.s,st.dir,st.v*dt,dt,c);
    if(dt>0)st.v=pas/dt;
    st.s=promeneurs.chemin.wrap(st.s+st.dir*pas);
    // la vue tourne avec les flèches (jusqu'à se retourner) ; lâchée, elle revient doucement dans l'axe
    if (tourne) st.yaw = T.MathUtils.clamp(st.yaw + tourne * dt * 1.6, -Math.PI, Math.PI);
    else st.yaw *= 1 - Math.min(1, dt * .6);
    promeneurs.piloter(st.A, st.s, st.dir, st.v, dt, pos);
    const a = pos.yaw + st.yaw, fx = Math.sin(a), fz = Math.cos(a);
    if (st.vue === 'yeux') {
      const H = st.A.H; H.os[H.J.Head].getWorldPosition(tete);
      camera.position.set(tete.x + Math.sin(pos.yaw) * .14, tete.y + .07, tete.z + Math.cos(pos.yaw) * .14);
      cible.set(camera.position.x + fx * 10, camera.position.y - .9, camera.position.z + fz * 10);
    } else {
      const d = st.type === 'rosalie' ? 5 : 3.8, hh = st.type === 'rosalie' ? 2.6 : 2.1;
      camera.position.set(pos.x - fx * d, pos.y + hh, pos.z - fz * d);
      cible.set(pos.x + fx * 2.5, pos.y + 1.1, pos.z + fz * 2.5);
    }
    camera.lookAt(cible);
    c.x = pos.x; c.z = pos.z;
    c.fx=Math.sin(pos.yaw);c.fz=Math.cos(pos.yaw);
  }
  return {demarrer, arreter, basculerVue, update, get actif() { return st.actif; }, get etat() { return st; }};
}
