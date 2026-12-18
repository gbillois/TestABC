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

// emprises des bâtiments (coordonnées du jeu)
export const BATIMENTS_PLAGE = {"R1": [[826.54, 506.43], [833.88, 508.76], [829.95, 521.15], [835.19, 522.82], [842.0, 501.37], [836.76, 499.71], [836.37, 500.92], [829.03, 498.59]], "R2": [[821.98, 520.83], [826.55, 522.28], [827.7, 518.66], [830.47, 519.53], [833.88, 508.76], [826.54, 506.43]], "R3": [[837.65, 515.08], [842.15, 516.5], [843.14, 513.38], [840.32, 512.48], [843.29, 503.12], [841.61, 502.59]], "R4": [[847.15, 531.75], [849.19, 525.32], [836.37, 521.25], [834.33, 527.68]], "R5": [[826.85, 521.32], [827.67, 518.75], [823.1, 517.3], [822.28, 519.87]], "C1": [[854.92, 476.51], [857.35, 468.84], [847.49, 465.71], [845.05, 473.38]], "C2": [[859.26, 469.44], [862.24, 460.05], [848.32, 455.64], [845.34, 465.03]], "C3": [[833.05, 464.75], [840.1, 466.99], [840.38, 466.13], [843.81, 467.22], [844.58, 464.79], [847.49, 465.71], [848.94, 461.13], [835.55, 456.89]], "C4": [[860.02, 475.3], [864.35, 461.67], [860.06, 460.31], [855.73, 473.94]], "C5": [[843.86, 455.8], [847.37, 444.74], [837.27, 441.54], [833.76, 452.6]], "S1": [[822.09, 456.66], [823.23, 453.03], [808.84, 448.47], [807.69, 452.09]], "S2": [[830.76, 459.41], [831.91, 455.78], [823.23, 453.03], [822.09, 456.66]], "G": [[893.53, 473.86], [894.98, 469.29], [888.21, 467.14], [886.76, 471.72]], "V": [[920.91, 521.47], [922.85, 515.37], [911.7, 511.83], [909.76, 517.93]], "J1": [[809.85, 552.44], [812.71, 553.35], [811.74, 556.4], [815.75, 557.67], [817.47, 552.23], [818.61, 552.6], [811.42, 575.28], [808.18, 574.25], [809.99, 568.54], [806.56, 567.45], [810.19, 556.01], [808.85, 555.58]], "J2": [[818.61, 552.6], [824.14, 554.35], [820.6, 565.5], [825.66, 567.1], [821.03, 581.69], [814.83, 579.72], [815.8, 576.67], [811.42, 575.28]], "T1": [[1059.11, 555.45], [1067.88, 527.81], [1061.68, 525.84], [1052.91, 553.48]], "T2": [[1065.3, 557.41], [1074.07, 529.77], [1067.88, 527.81], [1059.11, 555.45]], "T3": [[1063.64, 541.15], [1067.88, 527.81], [1060.73, 525.54], [1056.5, 538.88]]};
const dansPoly = (x, z, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, zi] = p[i], [xj, zj] = p[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
export const dansPlage = (x, z, m = 0) => x > 760 && x < 1100 && z > 380 && z < 620 && Object.values(BATIMENTS_PLAGE).some(p => [[0, 0], [m, 0], [-m, 0], [0, m], [0, -m]].some(([a, b]) => dansPoly(x + a, z + b, p)));

export function createPlageModele() {
  const group = new T.Group();
  group.name = 'plage-maquette';
  group.position.set(836, 217.5 - 215.7, 513);
  group.rotation.y = -17.6 * Math.PI / 180;
  const ecarte = /^(Site_|Arbres|Pontons|Flotteurs)/;
  new GLTFLoader().load('./modeles/plage.glb', g => {
    const parMat = new Map(), mats = new Map();
    g.scene.updateMatrixWorld(true);
    g.scene.traverse(o => {
      if (!o.isMesh) return;
      let q = o, nom0 = ''; while (q) { if (q.name) nom0 = q.name + ' ' + nom0; q = q.parent; }
      if (ecarte.test(o.name) || /Site_|Arbres|Pontons|Flotteurs/.test(nom0)) return;
      const nom = o.material?.name || 'clair';
      if (!mats.has(nom)) {
        const verre = nom === 'vitre';
        mats.set(nom, new T.MeshStandardMaterial({color: o.material.color, roughness: verre ? .1 : .75, metalness: verre ? .4 : /zinc|acier|joint/.test(nom) ? .45 : 0,
          side: T.DoubleSide, transparent: nom === 'toile', opacity: nom === 'toile' ? .92 : 1}));
      }
      const geo = o.geometry.clone().applyMatrix4(o.matrixWorld);
      for (const k of Object.keys(geo.attributes)) if (!['position', 'normal'].includes(k)) geo.deleteAttribute(k);
      if (!geo.attributes.normal) geo.computeVertexNormals();
      if (!parMat.has(nom)) parMat.set(nom, []);
      parMat.get(nom).push(geo.index ? geo.toNonIndexed() : geo);
    });
    for (const [nom, geos] of parMat) {
      const m = new T.Mesh(mergeGeometries(geos), mats.get(nom));
      m.name = 'plage-' + nom; m.castShadow = true; m.receiveShadow = true;
      group.add(m);
    }
  }, undefined, e => console.warn('plage', e));
  return group;
}
