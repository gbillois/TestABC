// Montures garées (demande du propriétaire) : un vélo devant la maison bleue, sur le trottoir à côté du portillon, et la
// Rosalie au bord du chemin de la plage. En s'en approchant à pied, un grand bouton PRENDRE LE VÉLO / PRENDRE LA ROSALIE
// apparaît (simple.js) : on part autour du lac (autour.js). Pendant la balade, l'objet garé est caché.
import * as T from 'three';
import {TOUR, largeur} from './chemin.js';
import {jardin} from './impasse.js';
import {cycleGare} from './promeneurs.js';
import {appui} from './berge.js';

// L'herbe et le trottoir sont à deux altitudes différentes. Suivre le
// profil entre les essieux puis mettre la bande de roulement de chaque
// pneu au contact du sol réel, même avec l’inclinaison contre la rambarde.
function garer(data,type,x,z,yaw) {
  const cadre=cycleGare(type), g=new T.Group();
  g.add(cadre);
  const sol=(u,v)=>appui(data,u,v);
  const niveau=d=>sol(x+d*Math.sin(yaw),z+d*Math.cos(yaw));
  const av=type==='vtt'?.70:.91, ar=type==='vtt'?-.43:-.68;
  g.position.set(x,niveau(0),z);
  g.rotation.set(Math.atan2(niveau(ar)-niveau(av),av-ar),yaw,0,'YXZ');
  g.updateMatrixWorld(true);
  const roues=[], p=new T.Vector3();
  g.traverse(o=>{
    if(!o.userData.roue)return;
    let ecart=Infinity;
    o.traverse(m=>{
      if(!m.isMesh)return;
      const a=m.geometry.attributes.position;
      for(let i=0;i<a.count;i++){
        p.fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld);
        ecart=Math.min(ecart,p.y-sol(p.x,p.z));
      }
    });
    roues.push({o,ecart});
  });
  const moyen=roues.reduce((s,r)=>s+r.ecart,0)/roues.length;
  g.position.y-=moyen+.002;
  for(const {o,ecart} of roues) o.position.y+=moyen-ecart;
  g.updateMatrixWorld(true);
  return g;
}

// le point du chemin de gravillon le plus proche de (x, z) : position du bord, cap le long du chemin
function bordDuChemin(x, z, cote = 1) {
  const n = TOUR.length / 2;
  let best = 0, bd = Infinity;
  for (let i = 0; i < n; i++) { const d = (TOUR[2 * i] - x) ** 2 + (TOUR[2 * i + 1] - z) ** 2; if (d < bd) { bd = d; best = i; } }
  const a = (best + n - 1) % n, b = (best + 1) % n;
  const tx = TOUR[2 * b] - TOUR[2 * a], tz = TOUR[2 * b + 1] - TOUR[2 * a + 1], l = Math.hypot(tx, tz);
  const ux = tx / l, uz = tz / l, d = largeur[best] / 2 + 1.1;
  return {x: TOUR[2 * best] - uz * d * cote, z: TOUR[2 * best + 1] + ux * d * cote, yaw: Math.atan2(ux, uz)};
}

// Réserver la place et le dégagement de la voiturette sur le sable,
// même lorsqu'elle est en promenade.
export function emplacementRosalie(data) {
  const p=bordDuChemin(783,452,1);
  return data.heightAt(p.x,p.z)<0?bordDuChemin(783,452,-1):p;
}

export function createGarage(data) {
  const group = new T.Group(); group.name = 'montures-garees';
  const places = [];
  const poser = (type, nom, x, z, yaw) => {
    const obj = garer(data,type,x,z,yaw);
    obj.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    group.add(obj);
    obj.name=nom;
    if(type==='vtt')data.contacts?.personne(obj,.238,.68,.67,1.1);
    else data.contacts?.personne(obj,.697,.65,.65,1.85);
    places.push({type, nom, x, z, obj});
  };
  // Poignée droite en appui sur la onzième latte au sud du portillon.
  // Même repère, pas de lattes et épaisseur que le muret du jardin.
  const [x0,z0]=jardin[1], dx=jardin[2][0]-x0, dz=jardin[2][1]-z0;
  const L=Math.hypot(dx,dz), yaw=Math.atan2(dx,dz);
  const guidon=10.5*L/Math.round(L/.181);
  const dessus=guidon-.516, recul=.0285+.42*Math.cos(.195)+1.016*Math.sin(.195);
  poser('vtt','le vélo', x0+(dx*dessus+dz*recul)/L, z0+(dz*dessus-dx*recul)/L, yaw);
  // la Rosalie : au bord du chemin, à l'entrée de la plage, côté terre
  {
    const q = emplacementRosalie(data);
    poser('rosalie', 'la Rosalie', q.x, q.z, q.yaw);
  }
  return {
    group, places,
    // la monture garée la plus proche à moins de r mètres
    proche(x, z, r = 3) {
      let best = null, bd = r;
      for (const p of places) { const d = Math.hypot(p.x - x, p.z - z); if (d < bd && p.obj.visible) { bd = d; best = p; } }
      return best;
    },
    // pendant la balade, la monture garée du même type est cachée
    cacher(type) { for (const p of places) p.obj.visible = p.type !== type; },
  };
}
