// Le personnage jouable à pied : l'aventurier roux des Voyageurs du temps (modèle du propriétaire, mouvements repos, marche
// et course du fichier, voyageurs/heros.js), vu de dos, la caméra 3,6 m derrière lui. Ses pas suivent sa vitesse (les pieds ne
// glissent pas). La vue à la première personne reste celle des photos de référence ; la touche V passe de l'une à l'autre.
import * as T from 'three';
import {creerHeros} from './voyageurs/heros.js';
import {vestiaire,tenueJoueur} from './vestiaire.js';
import {appui} from './berge.js';
import {creuxPataugeoire} from './baignade-ludolac.js';

// Vues où l'on voit le personnage (les autres sont des points de vue de photos, à hauteur d'œil).
export const VUES_TIERS = new Set([
  'bord', 'basevoile', 'barrage', 'plage', 'baignade', 'ludolac', 'coucher', 'ponton-plage',
  'papa', 'depart', 'passerelle', 'rue', 'avenue', 'virage', 'entree', 'approche', 'parking', 'aire',
  // VISITER LE SOMMET À PIED (la Motte) : le personnage vu de loin, comme dans les autres promenades
  'chapelle'
]);

export function createJoueur({scene, camera, controls, data, nom = 'aventurier'}) {
  const c = controls.state;
  let H = null, tiers = false, vitesse = 0, px = null, pz = null, lacet = 0;
  const orbite = {d: 3.6, h: 1.05};
  let bras=1,tenue,maillot=false;
  creerHeros(nom, {base: './personnages/', mouvements: true}).then(h => {
    H = h;
    // Tenue d'aujourd'hui (demande du propriétaire : « plus moderne ») : veste polaire bleu marine, jean ; ses cheveux roux.
    tenue=vestiaire(h);
    tenue.changer(tenueJoueur());
    h.groupe.visible = false;
    h.groupe.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    scene.add(h.groupe);
  }).catch(e => console.warn('joueur', e));

  addEventListener('keydown', e => {
    if (e.code !== 'KeyV' || e.repeat || c.mode !== 'pied' || e.target.closest?.('input,select,textarea')) return;
    tiers = !tiers;
  });

  const cible = new T.Vector3();
  const repere={x:0,z:0,sin:0,cos:1,k:1};
  function hauteurPied(u,v) {
    const dx=Math.cos(lacet), dz=Math.sin(lacet);
    const x=c.x+dx*u+dz*v, z=c.z-dz*u+dx*v;
    const sol=appui(data,x,z)-creuxPataugeoire(x,z);
    const niveau=sol-H.groupe.position.y;
    // Sur une passerelle, ignorer le fond du bassin sous les lattes.
    return Math.abs(niveau)>.24?0:niveau;
  }
  // À appeler après controls.update : la caméra y est à hauteur d'œil, au point où se tient le personnage.
  function update(dt) {
    const eau=c.mode==='nage',bain=eau||!!c.maillot;
    if(H&&maillot!==bain){
      maillot=bain;
      const t=tenueJoueur();
      if(bain){t.modele='bain';t.couleurs=['#184176','#13426e','#f3be45','#44a3a4','#edf1e9'];}
      tenue.changer(t);
      H.finirFondu();
    }
    if(eau&&H){
      px=null;vitesse=0;tiers=true;
      H.groupe.visible=true;
      controls.nage.poser(H,dt);
      return;
    }
    const actif = !!H && tiers && c.mode === 'pied';
    if (H) H.groupe.visible = actif;
    if (!actif) { px = null; vitesse=0; return; }
    const sol = camera.position.y - (c.eye ?? 1.65);
    // Vitesse mesurée sur le déplacement (clavier, glisser ou marche guidée de l'interface simple).
    const distance=px===null?Infinity:Math.hypot(c.x-px,c.z-pz);
    const arrivee=distance>2.5;
    const recul=(c.speed??0)<-.05 && !arrivee;
    const sens=recul?-1:1;
    if(arrivee) { vitesse=0; H.demarrerPas(0,0); }
    else if(dt>0) vitesse+=(distance/dt-vitesse)*(-Math.expm1(-dt*10));
    // Orienter les appuis vers le déplacement réel (aussi en diagonale),
    // sans faire pivoter le regard de la caméra ni se retourner en reculant.
    const h = c.heading * Math.PI / 180;
    const cap=!arrivee&&distance>.002 ? Math.atan2(sens*(c.x-px),sens*(c.z-pz)) : Math.PI-h;
    if (arrivee) lacet=cap;
    else lacet += Math.atan2(Math.sin(cap-lacet),Math.cos(cap-lacet)) * (-Math.expm1(-dt*14));
    px = c.x; pz = c.z;
    H.groupe.position.set(c.x, sol, c.z);
    H.groupe.rotation.set(0, lacet, 0);
    // Il faut à la fois demander la course et avancer réellement. La
    // promenade guidée, le recul et les pas latéraux restent de la marche.
    repere.x=c.x;repere.z=c.z;repere.sin=Math.sin(lacet);repere.cos=Math.cos(lacet);
    const course=c.course&&!recul;
    H.allure(dt, Math.min(vitesse,course?4.8:1.68),sens,!course,true,hauteurPied,repere);
    // Caméra : derrière et au-dessus, le tangage du regard fait monter ou descendre l'orbite.
    const pitch = THREE_clamp(c.pitch * Math.PI / 180, -.9, .5);
    const dx = Math.sin(h), dz = -Math.cos(h);
    const d = orbite.d * Math.cos(pitch * .7);
    const x = c.x - dx * d, z = c.z - dz * d;
    let y = sol + 1.6 + orbite.h - Math.sin(pitch * .7) * orbite.d;
    y = Math.max(y, data.heightAt(x, z) + .6);
    if(data.contacts) {
      // L'épaule reste du bon côté du mur. Retour amorti pour ne
      // pas faire tressaillir le cadre à chaque poteau d'une grille.
      data.contacts.preparer(c,false);
      const libre=data.contacts.recul(c.x,sol+1.6,c.z,x,y,z,data.mur);
      bras=arrivee?libre:Math.min(libre,bras+(libre-bras)*(-Math.expm1(-dt*5.7)));
      H.groupe.visible=bras*d>.65;
    }
    camera.position.set(c.x-dx*d*bras,sol+1.6+(y-sol-1.6)*bras,c.z-dz*d*bras);
    cible.set(c.x + dx * 1.2, sol + 1.45 + Math.sin(pitch) * 1.2, c.z + dz * 1.2);
    camera.lookAt(cible);
  }
  return {
    update,
    get tiers() { return tiers; },
    set tiers(v) { tiers = !!v; },
    get pret() { return !!H; },
    get maillot() { return maillot; },
    get heros() { return H; },
  };
}
const THREE_clamp = (v, a, b) => Math.min(b, Math.max(a, v));
