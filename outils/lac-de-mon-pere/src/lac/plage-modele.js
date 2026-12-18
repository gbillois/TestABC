// La zone de la plage d'après le dossier de design fourni par le propriétaire (« Plage » : guide, JSON, PDF, GLB, nuage
// LiDAR IGN 2022, grille de terrain, rangés hors dépôt dans photos-reference/plage/plage-modele/ ; le GLB est copié dans
// lac-de-mon-pere/modeles/plage.glb). Repère : origine dans le restaurant (Lambert 93 E 934860, N 6730170, 217,50 m),
// axes tournés de 17,6° ; dans le jeu x = 836 + X cos - Y sin(-17,6°)… : une rotation de -17,6° autour de la verticale et
// une translation (836, 1,8, 513). On garde les bâtiments (restaurant à pergola, accueil du camping, cabines, garage, abri
// à vélos, bâtiment des jeux, vestiaires et couverture sportive), la place, les jeux, les bancs, les luminaires, les
// garde-corps et le marquage ; le sol, l'eau et les arbres du jeu restent ceux du jeu.
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

import {BATIMENTS_PLAGE} from './sols-plage-data.js';
import {mondePlage} from './sols-plage.js';
import {mobilierPlage} from './mobilier-plage.js';
import {parement} from './parements.js';
import {baiePublique} from './eclairage.js';

const dansPoly = (x, z, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, zi] = p[i], [xj, zj] = p[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
export const dansPlage = (x, z, m = 0) => x > 760 && x < 1100 && z > 380 && z < 620 && Object.values(BATIMENTS_PLAGE).some(p => [[0, 0], [m, 0], [-m, 0], [0, m], [0, -m]].some(([a, b]) => dansPoly(x + a, z + b, p)));

export function createPlageModele(data) {
  const group = new T.Group();
  group.name = 'plage-maquette';
  group.position.set(836, 217.5 - 215.7, 513);
  group.rotation.y = -17.6 * Math.PI / 180;
  // Seul le mobilier de repérage remplacé par ses versions détaillées
  // est masqué. Les jeux et les marquages suivent le relief du jeu.
  // Le bloc C_dalle_place coupait le terrain sous l'ombrière. Le dallage
  // est désormais porté par le même sol que le chemin et la pelouse.
  const ecarte = /^(Site_|Arbres|Pontons|Flotteurs|Place_|R_arbre|Eclairage|Bancs|Garde|C_dalle_place$)/;
  group.add(mobilierPlage(data));
  new GLTFLoader().load('./modeles/plage.glb', g => {
    const parMat = new Map(), mats = new Map();
    g.scene.updateMatrixWorld(true);
    g.scene.traverse(o => {
      if (!o.isMesh) return;
      for (let q=o; q; q=q.parent) if (ecarte.test(q.name)) return;
      const nom = o.material?.name || 'clair';
      if (!mats.has(nom)) {
        const verre = nom === 'vitre';
        mats.set(nom, new T.MeshStandardMaterial({color: o.material.color, roughness: verre ? .1 : .75, metalness: verre ? .4 : /zinc|acier|joint/.test(nom) ? .45 : 0,
          side: T.DoubleSide, transparent: nom === 'toile', opacity: nom === 'toile' ? .92 : 1}));
      }
      const geo = o.geometry.clone().applyMatrix4(o.matrixWorld);
      poserMobilier(o.name,geo,data);
      for (const k of Object.keys(geo.attributes)) if (!['position', 'normal'].includes(k)) geo.deleteAttribute(k);
      if (!geo.attributes.normal) geo.computeVertexNormals();
      if(nom==='vitre'||nom==='verre')baiePublique(geo);
      if (!parMat.has(nom)) parMat.set(nom, []);
      parMat.get(nom).push(geo.index ? geo.toNonIndexed() : geo);
    });
    for (const [nom, geos] of parMat) {
      const m = new T.Mesh(mergeGeometries(geos), parement(mats.get(nom),nom));
      m.name = 'plage-' + nom; m.castShadow = true; m.receiveShadow = true;
      group.add(m);
    }
    data.contacts?.decor(group);
  }, undefined, e => console.warn('plage', e));
  return group;
}


// Repères des ensembles rigides dans le GLB : le pied du poteau est
// enterré de 23 cm. Ne pas déformer un toboggan sur une rupture de pente.
const tours = [[-99,-38,.882],[-73,-39,1.009],[-58,-62,1.148],[-51,-65,1.107],[-44,-57,.989],[-29,-35,1.054]];
const portiques = [[-103,-37,.909],[-62,-31,.948],[-38,-35,1.145]];
function poserMobilier(nom,geo,data){
  const rep = nom.startsWith('Jeux') ? tours : nom.startsWith('Balancoires') ? portiques : null;
  const peinture=nom.startsWith('Marquage');
  if(!rep && !peinture) return;
  const p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
    const u=p.getX(i), v=-p.getZ(i);
    if(peinture){
      const sol=data.groundAt(...mondePlage(u,v));
      p.setY(i,sol-1.8+.018);
    }else{
      let d=Infinity,ancrage;
      for(const q of rep){
        const r=Math.hypot(u-q[0],v-q[1]);
        if(r<d){ancrage=q;d=r;}
      }
      const [x,z,y]=ancrage;
      const sol=data.groundAt(...mondePlage(x,z));
      p.setY(i,p.getY(i)+sol-y-.23);
    }
  }
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
}
