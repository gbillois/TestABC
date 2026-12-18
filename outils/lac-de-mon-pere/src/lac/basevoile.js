// Les bâtiments de la base de voile Jean-Marie Savet, d'après la maquette extérieure fournie par le propriétaire
// (dossier « Vaivre » : fiche, JSON et GLB, rangés hors dépôt dans photos-reference/base-de-voile/vaivre-modele/ ; le GLB
// est copié dans lac-de-mon-pere/modeles/base-de-voile.glb). Reconstitution d'après le LiDAR, le cadastre, la BD TOPO,
// l'orthophoto et des photos : cinq corps bas à toit plat (A corps principal à l'enseigne, B aile en L à verrière,
// C hangar transversal, L liaison haute, D appentis), bardage blanc cassé à nervures, baies nommées.
// Repère de la maquette : X vers le NE, Y vers le parking (NO), Z vers le haut, origine au pied de l'angle gauche du
// hangar vu du lac ; E = 933322,50 + X cos 52,4° - Y sin 52,4°, N = 6730963,97 + X sin 52,4° + Y cos 52,4°,
// altitude = Z + 216,70. Le glTF range (X, Z, -Y) : dans le jeu (x = E - 934024, z = 6730683 - N, y = altitude - 215,70),
// c'est une rotation de 52,4° autour de la verticale, puis une translation.
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {parement} from './parements.js';
import {baiePublique} from './eclairage.js';

const A = 52.4 * Math.PI / 180, OX = 933322.5 - 934024, OZ = 6730683 - 6730963.97;
// contours au sol des corps (repère de la maquette)
const CORPS = [
  [[0, 0], [17.5, 0], [17.5, 4.1], [38, 4.1], [38, 17.4], [32.9, 17.4], [32.9, 13.4], [12.3, 13.4], [12.3, 9.3], [0, 9.3]],
  [[43.4, 4.1], [56.7, 4.1], [56.7, 8.3], [64.9, 8.3], [64.9, 25], [55.6, 25], [55.6, 13.4], [43.4, 13.4]],
  [[51.5, 28.7], [68.9, 28.7], [68.9, 38], [51.5, 38]],
  [[55.6, 25], [68.9, 25], [68.9, 28.7], [55.6, 28.7]],
  [[56.1, 38], [69.3, 38], [69.3, 41.7], [56.1, 41.7]],
  // Saillies des deux verrières, également solides pour la caméra.
  [[51.65,3.53],[56.4,3.53],[56.4,4.1],[51.65,4.1]],
  [[14.15,-.4],[16.1,-.4],[16.1,0],[14.15,0]],
];
// du repère de la maquette (X, Y) au jeu (x, z), et retour
export const versJeu = (X, Y) => [OX + X * Math.cos(A) - Y * Math.sin(A), OZ - X * Math.sin(A) - Y * Math.cos(A)];
export const assisesBase=CORPS.map(p=>p.map(([x,y])=>versJeu(x,y)));
const versModele = (x, z) => { const dx = x - OX, dz = OZ - z; return [dx * Math.cos(A) + dz * Math.sin(A), -dx * Math.sin(A) + dz * Math.cos(A)]; };
const dansPoly = (x, z, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, zi] = p[i], [xj, zj] = p[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
// un point du jeu est-il sous un des bâtiments de la maquette (avec une marge en mètres) ?
export function dansBase(x, z, marge = 1) {
  const [X, Y] = versModele(x, z);
  if (X < -marge || X > 69.3 + marge || Y < -.4-marge || Y > 41.7 + marge) return false;
  return CORPS.some(p => [[0, 0], [marge, 0], [-marge, 0], [0, marge], [0, -marge]].some(([a, b]) => dansPoly(X + a, Y + b, p)));
}

// distance (m) d'un point du jeu aux bâtiments de la maquette (0 dedans)
export function distBase(x, z) {
  const [X, Y] = versModele(x, z);
  if (X < -12 || X > 82 || Y < -12 || Y > 54) return 99;
  let d = 99;
  for (const p of CORPS) {
    if (dansPoly(X, Y, p)) return 0;
    for (let i = 0; i < p.length; i++) {
      const [ax, ay] = p[i], [bx, by] = p[(i + 1) % p.length], dx = bx - ax, dy = by - ay;
      const t = Math.max(0, Math.min(1, ((X - ax) * dx + (Y - ay) * dy) / (dx * dx + dy * dy)));
      d = Math.min(d, Math.hypot(X - ax - dx * t, Y - ay - dy * t));
    }
  }
  return d;
}
export const NIVEAU_BASE = 216.7 - 215.7;   // pied des façades, au-dessus du lac (m)

// Le GLB de la baie 21 a sa partie inclinée dans le repère du corps A.
// Ramener uniquement le toit et ses parcloses au nu du châssis B01.
// Les montants, leur traverse et le vitrage vertical sont déjà en place.
export function recalerVerriere(nom, attr) {
  if (!/^Baie_21_B01_(verre|rive)$/.test(nom)) return;
  for (let i=0; i<attr.count; i++) {
    const z=attr.getZ(i);
    if (z>-.25 && attr.getY(i)>2.19) attr.setZ(i,z-4.1);
  }
}

export function createBaseVoile(data) {
  const group = new T.Group();
  group.name = 'base-de-voile-maquette';
  group.position.set(OX, 216.7 - (data.meta.waterLevel ?? 215.7), OZ);
  group.rotation.y = A;
  const mats = {
    socle: {color: 0x3d4549, roughness: .9}, toit: {color: 0x57595f, roughness: .85}, peau: {color: 0xe6e4dc, roughness: .7},
    rive: {color: 0xf5f5ef, roughness: .6}, bois: {color: 0x81583f, roughness: .85}, verre: {color: 0x46627a, roughness: .08, metalness: .45},
    ombre: {color: 0x202d36, roughness: .9}, panneau: {color: 0xd7d9d5, roughness: .6}, metal: {color: 0xb7bec1, roughness: .35, metalness: .7},
    violet: {color: 0x632d72, roughness: .6},
  };
  new GLTFLoader().load('./modeles/base-de-voile.glb', g => {
    // fusion par matériau : 178 pièces → une dizaine d'appels de dessin
    const parMat = new Map();
    const ajouter=(nom,geo)=>{
      for (const k of Object.keys(geo.attributes)) if (!['position','normal'].includes(k)) geo.deleteAttribute(k);
      if (!geo.attributes.normal) geo.computeVertexNormals();
      if(nom==='vitre'||nom==='verre')baiePublique(geo);
      if (!parMat.has(nom)) parMat.set(nom, []);
      parMat.get(nom).push(geo.index ? geo.toNonIndexed() : geo);
    };
    g.scene.updateMatrixWorld(true);
    g.scene.traverse(o => {
      // (les nervures du bardage, des lattes de 2,5 cm tous les 12 cm, scintillaient de loin : on les laisse de côté)
      if (!o.isMesh || /nervures/i.test(o.name)) return;
      const nom = o.material?.name || 'peau';
      const geo = o.geometry.clone().applyMatrix4(o.matrixWorld);
      recalerVerriere(o.name,geo.attributes.position);
      ajouter(nom,geo);
    });
    // Joues triangulaires, bavettes de pied et solins dans le bardage
    // incliné. Un appui continu sous le vitrage en porte-à-faux.
    for (const [gauche,droite,zMur,zBout,haut,bas] of [[51.65,56.4,-4.3,-3.58,2.43,.15],[14.15,16.1,-.2,.35,2.6,.35]]) {
      const xc=(gauche+droite)/2, L=droite-gauche;
      const joue=new T.Shape([new T.Vector2(zMur,2.2),new T.Vector2(zBout,2.2),new T.Vector2(zMur,haut)]);
      for(const x of [gauche+.03,droite-.03]) ajouter('verre', new T.ExtrudeGeometry(joue,{depth:.028,bevelEnabled:false})
        .rotateY(-Math.PI/2).translate(x+.014,0,0));
      ajouter('rive',new T.BoxGeometry(L+.058,.064,.108).translate(xc,haut+.024,zMur));
      ajouter('metal',new T.BoxGeometry(L+.03,.043,zBout-zMur+.105).translate(xc,bas-.021,(zMur+zBout)/2+.021));
      ajouter('socle',new T.BoxGeometry(L-.12,bas+.17,zBout-zMur-.11).translate(xc,(bas-.23)/2,(zMur+zBout)/2));
    }
    for (const [nom, geos] of parMat) {
      const mat = parement(new T.MeshStandardMaterial({...(mats[nom] || mats.peau), side: T.DoubleSide}),nom);
      const m = new T.Mesh(mergeGeometries(geos),mat);
      m.name = 'base-' + nom; m.castShadow = m.receiveShadow = true;
      group.add(m);
    }
    data.contacts?.decor(group);
  }, undefined, e => console.warn('base de voile', e));
  // socle sombre qui descend de 1,5 m sous le pied des façades : pas de jour entre le bâtiment et un sol plus bas
  {
    const socle=parement(new T.MeshStandardMaterial({color:0x77756f,roughness:.91}),'socle'), geos = [];
    for (const p of CORPS) for (let i = 0; i < p.length; i++) {
      const [ax, ay] = p[i], [bx, by] = p[(i + 1) % p.length], L = Math.hypot(bx - ax, by - ay);
      // repère du glTF (x = X, y = haut, z = -Y), comme les enfants du groupe
      // L'arase déborde de 4 cm. Les faces ne peuvent plus se
      // superposer au nu de la plinthe de la maquette.
      const g = new T.BoxGeometry(L-.006,1.584,.082).translate(0,-.708,0);
      g.rotateY(-Math.atan2(-(by - ay), bx - ax)); g.translate((ax + bx) / 2, 0, -(ay + by) / 2);
      geos.push(g);
    }
    const m = new T.Mesh(mergeGeometries(geos), socle); m.material.side = T.DoubleSide; m.name = 'base-socle-enterre'; m.receiveShadow = true;
    group.add(m);
  }
  return {group};
}
