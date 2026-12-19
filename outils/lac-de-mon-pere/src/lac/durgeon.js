// Le Durgeon et le barrage du déversoir (photos du propriétaire) :
//  - la rivière : surfaces d'eau le long des berges IGN (BD TOPO), bordé d'arbres ;
//    des nénuphars en nappes sur les eaux lentes (feuilles rondes vert jaune, quelques fleurs blanches) ;
//  - le barrage : passerelle de béton (1,4 m) sur piles, garde-corps galvanisés à treillis, deux clapets basculants
//    verts manœuvrés par des vérins, une lame d'eau blanche qui tombe à l'aval.
import * as T from 'three';
import {courant, placerEau, surfaceBief} from './courant.js';
import {biefs} from './hydrologie.js';
import {deversoir} from './deversoir.js';

import {ripisylve} from './ripisylve.js';
import {nenuphars} from './nenuphars.js';

export function createDurgeon(data, {low,water}) {
  const group = new T.Group();
  group.name = 'durgeon';
  const h = (x, z) => data.heightAt(x, z);
  const lake = data.meta.lake.outline;
  const inLake = (x, z) => {
    let c = false;
    for (let i = 0, j = lake.length - 1; i < lake.length; j = i++) {
      const [xi, zi] = lake[i], [xj, zj] = lake[j];
      if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c;
    }
    return c;
  };

  // ---------------------------------------------------------------- l'eau de la rivière
  const eau=courant(water);
  for(const bief of biefs)placerEau(group,surfaceBief(bief),eau,'durgeon-bief');
  nenuphars(data,group,water,low);
  ripisylve(data,group,water,low);
  for (const r of data.meta.rivers) {
    if (!/urgeon/.test(r.name || '') || r.line.length < 2) continue;
    // points rééchantillonnés tous les 2 m ; on garde les tronçons dont le lit est bas (moins de 30 cm au-dessus du lac)
    const pts = [];
    for (let i = 0; i < r.line.length - 1; i++) {
      const [ax, az] = r.line[i], [bx, bz] = r.line[i + 1], L = Math.hypot(bx - ax, bz - az);
      for (let d = 0; d < L; d += 2) pts.push([ax + (bx - ax) * d / L, az + (bz - az) * d / L]);
    }
    let run = [];
    const flush = () => {
      if (run.length > 3) ribbon(run);
      run = [];
    };
    for (const [x, z] of pts) {
      if (x > -726 && x < 1130 && z > -642 && z < 382) {
        flush();
      } else if (h(x, z) < .3 && !inLake(x, z)) run.push([x, z]); else flush();
    }
    flush();
  }
  function ribbon(run) {
    const w = 3.4, pos = [], idx = [];
    run.forEach(([x, z], i) => {
      const [px, pz] = run[Math.max(0, i - 1)], [nx, nz] = run[Math.min(run.length - 1, i + 1)];
      let tx = nx - px, tz = nz - pz; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
      // surface : le niveau le plus bas des deux berges proches, un peu sous la berge (le lit du LiDAR est l'eau)
      const y = Math.min(h(x, z), 0) + .04;
      pos.push(x - tz * w, y, z + tx * w, x + tz * w, y, z - tx * w);
      if (i) idx.push(2 * i - 2, 2 * i, 2 * i - 1, 2 * i - 1, 2 * i, 2 * i + 1);
    });
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx); g.computeVertexNormals();
    placerEau(group,g,eau,'riviere');
  }
  deversoir(group,data,water,low);
  // Ne plus soumettre les brins et feuilles entièrement fondus. Le
  // rayon de la cellule inclut les plants les plus éloignés du centre.
  const details=group.children.filter(o=>o.isInstancedMesh&&o.material.userData.portee);
  for(const o of details)o.computeBoundingSphere();
  function update(camera){
    for(const o of details){
      const {center,radius}=o.boundingSphere;
      const d=(center.distanceTo(camera.position)-radius-2)/o.material.userData.portee;
      o.visible=d<1;
      const {paliers}=o.geometry.userData;
      if(o.visible&&paliers)o.geometry.setDrawRange(0,paliers[d>.6?0:d>.33?1:2]);
    }
  }
  const surfaces=group.children.filter(o=>o.material===eau).map(o=>o.geometry);
  return {group,update,surfaces};
}
