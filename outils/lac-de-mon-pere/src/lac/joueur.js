// Le personnage jouable à pied : l'aventurier roux des Voyageurs du temps (modèle du propriétaire, mouvements repos, marche
// et course du fichier, voyageurs/heros.js), vu de dos, la caméra 3,6 m derrière lui. Ses pas suivent sa vitesse (les pieds ne
// glissent pas). La vue à la première personne reste celle des photos de référence ; la touche V passe de l'une à l'autre.
import * as T from 'three';
import {creerHeros} from './voyageurs/heros.js';
import {habiller} from './equipage.js';

// Vues où l'on voit le personnage (les autres sont des points de vue de photos, à hauteur d'œil).
export const VUES_TIERS = new Set(['bord', 'papa', 'depart', 'passerelle', 'rue', 'avenue', 'virage', 'entree', 'approche', 'parking', 'aire']);

export function createJoueur({scene, camera, controls, data, nom = 'aventurier'}) {
  const c = controls.state;
  let H = null, tiers = false, vitesse = 0, px = null, pz = null, lacet = 0;
  const orbite = {d: 3.6, h: 1.05};
  creerHeros(nom, {base: './personnages/', mouvements: true}).then(h => {
    H = h;
    // Tenue d'aujourd'hui (demande du propriétaire : « plus moderne ») : veste polaire bleu marine, jean ; ses cheveux roux.
    habiller(h, {cheveux: null, haut: '#26406a', bas: '#3a5578'});
    h.groupe.visible = false;
    h.groupe.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    scene.add(h.groupe);
  }).catch(e => console.warn('joueur', e));

  addEventListener('keydown', e => {
    if (e.code !== 'KeyV' || e.repeat || c.mode !== 'pied' || e.target.closest?.('input,select,textarea')) return;
    tiers = !tiers;
  });

  const cible = new T.Vector3();
  // À appeler après controls.update : la caméra y est à hauteur d'œil, au point où se tient le personnage.
  function update(dt) {
    const actif = !!H && tiers && c.mode === 'pied';
    if (H) H.groupe.visible = actif;
    if (!actif) { px = null; return; }
    const sol = camera.position.y - (c.eye ?? 1.65);
    // Vitesse mesurée sur le déplacement (clavier, glisser ou marche guidée de l'interface simple).
    if (px != null && dt > 0) vitesse += (Math.hypot(c.x - px, c.z - pz) / dt - vitesse) * Math.min(1, dt * 8);
    px = c.x; pz = c.z;
    // Le modèle regarde vers +z ; un cap h (0 = nord, -z) donne la rotation π - h.
    const h = c.heading * Math.PI / 180;
    lacet += (((Math.PI - h - lacet) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * Math.min(1, dt * 10);
    H.groupe.position.set(c.x, sol, c.z);
    H.groupe.rotation.set(0, lacet, 0);
    // Toujours une démarche de marche (demande du propriétaire), à reculons quand il recule (il ne court plus en arrière).
    H.allure(dt, Math.min(vitesse, 6), (c.speed ?? 0) < -.05 ? -1 : 1, true);
    // Caméra : derrière et au-dessus, le tangage du regard fait monter ou descendre l'orbite.
    const pitch = THREE_clamp(c.pitch * Math.PI / 180, -.9, .5);
    const dx = Math.sin(h), dz = -Math.cos(h);
    const d = orbite.d * Math.cos(pitch * .7);
    const x = c.x - dx * d, z = c.z - dz * d;
    let y = sol + 1.6 + orbite.h - Math.sin(pitch * .7) * orbite.d;
    y = Math.max(y, data.heightAt(x, z) + .6);
    camera.position.set(x, y, z);
    cible.set(c.x + dx * 1.2, sol + 1.45 + Math.sin(pitch) * 1.2, c.z + dz * 1.2);
    camera.lookAt(cible);
  }
  return {
    update,
    get tiers() { return tiers; },
    set tiers(v) { tiers = !!v; },
    get pret() { return !!H; },
    get heros() { return H; },
  };
}
const THREE_clamp = (v, a, b) => Math.min(b, Math.max(a, v));
