// Objets de la rive et de l'eau, d'après les photos de référence (docs/REFERENCES.md), tout en code :
//  - la Louisette, le petit canot à rames vert (IMG_6501, 26 mai 2022), sur la grève de la base de voile, et le pédalo
//    Blumarine tiré à côté ;
//  - les pédalos de location et les Optimist alignés devant la base de voile (IMG_6511) ;
//  - le catamaran tiré sur la pelouse de la base de voile (IMG_8212) ;
//  - le ponton flottant en cubes de la base de voile (photo2, IMG_8188) et son bras d'amarrage ;
//  - le ponton d'amarrage de la rive sud (IMG_8184) : passerelle, plateforme, bateau rouge à moteur ;
//  - les feuilles mortes de novembre au pied des pontons ;
//  - les roselières (phragmites) : rive ouest près des roseaux, rive sud, marais au nord, quelques massifs ailleurs.
// Dimensions estimées sur les photos (À vérifier), positions d'après le GPS des photos, l'orthophoto et le relief IGN.
// Les constructeurs sont dans props/ : bateaux.js, flotteurs.js, roseaux.js, outils.js.
import * as T from 'three';
import {pier,south,footbridge,berth,entrance} from './dock.js';
import {deg, fwdOf, yawOf, seeded, dayOfYear, ramp, triangles, waterMask} from './props/outils.js';
import {createDinghy, createPedalo, createOptimist, createCatamaran} from './props/bateaux.js';
import {createFloatingPontoon, createArm, createRock, createGangway} from './props/flotteurs.js';
import {createReeds} from './props/roseaux.js';

// ---------------------------------------------------------------- feuilles mortes
function leafAtlas() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  const rnd = seeded(77);
  for (let k = 0; k < 4; k++) {
    g.save();
    g.translate(32 + k * 64, 32);
    g.fillStyle = '#e6e6e6';
    g.beginPath();
    if (k % 2 === 0) {
      // Feuille de platane / érable : cinq lobes.
      for (let i = 0; i <= 10; i++) {
        const a = -Math.PI / 2 + i / 10 * Math.PI * 2, r = i % 2 === 0 ? 27 : 13 + 4 * rnd();
        g.lineTo(Math.cos(a) * r, Math.sin(a) * r * .95);
      }
    } else {
      // Feuille de chêne ou de peuplier : ovale à lobes doux.
      for (let i = 0; i <= 24; i++) {
        const a = i / 24 * Math.PI * 2, r = (k === 1 ? 1 + .12 * Math.sin(a * 7) : 1);
        g.lineTo(Math.cos(a) * 14 * r, Math.sin(a) * 27 * r);
      }
    }
    g.fill();
    g.strokeStyle = 'rgba(90,70,50,.7)';
    g.save();
    g.clip();
    for(let i=0;i<64;i++){
      g.fillStyle='rgba(68,53,24,' + (.06+.32*rnd())+')';
      g.beginPath();
      g.ellipse(47*rnd()-23,54*rnd()-27,.4+4*rnd()**3,.3+5*rnd()**2,4*rnd(),0,Math.PI*2);
      g.fill();
    }
    for(let i=0;i<7;i++){
      g.lineWidth=.64;
      g.strokeStyle='rgba(90,64,27,.56)';
      for(const sign of [-1,1]){
        g.beginPath();
        g.moveTo(0,20-6*i);
        g.quadraticCurveTo(6*sign,17-6*i,21*sign,7-6*i);
        g.stroke();
      }
    }
    g.restore();
    g.strokeStyle='rgba(90,67,31,.7)';
    g.lineWidth = 1.3;
    g.beginPath(); g.moveTo(0, 26); g.lineTo(0, -24); g.stroke();
    g.restore();
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}

function createLeaves(data, sites, max) {
  // Feuille bombée et un peu recroquevillée (les feuilles mortes ne sont jamais à plat).
  const geo = new T.PlaneGeometry(1, 1, 4, 4);
  geo.rotateX(-Math.PI / 2);
  {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, .22 * x * x + .23 * z * z + .27 * x * z + .019*Math.sin(x*11+z*2)); }
    geo.computeVertexNormals();
  }
  // Coordonnées de texture remappées par instance : une des quatre feuilles de l'atlas (via 4 maillages).
  const tex = leafAtlas();
  const group = new T.Group();
  const meshes = [];
  const rnd = seeded(123);
  // Feuilles de platane tombées (IMG_8184) : brun roux à brun tabac, sRGB 110 à 150, 60 à 85, 30 à 45 ; quelques jaunes.
  const colors = [[.3, .12, .04], [.36, .16, .05], [.24, .1, .04], [.45, .3, .08], [.2, .09, .035], [.33, .14, .04]];
  for (let k = 0; k < 4; k++) {
    const g = geo.clone();
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, (k + uv.getX(i)) / 4);
    const mat = new T.MeshStandardMaterial({map: tex, alphaTest: .5, side: T.DoubleSide, roughness: .85});
    const inst = new T.InstancedMesh(g, mat, Math.ceil(max / 4));
    let n = 0;
    const m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), p = new T.Vector3(), s = new T.Vector3(), c = new T.Color();
    // share : part du nombre de feuilles ; size : taille (platane 1, peuplier 0,6) ; tone : teinte (brunie si < 1).
    for (const {x, z, heading, radius, spread, share = 1, size = 1, tone = 1} of sites) {
      const per = Math.min(inst.instanceMatrix.count - n, Math.ceil(max / 4 / sites.length * share));
      let tries = 0;
      for (let i = 0; i < per && tries < per * 6; tries++) {
        const a = (heading + (rnd() * 2 - 1) * spread) * deg, r = 1 + Math.pow(rnd(), .7) * radius;
        const px = x + Math.sin(a) * r, pz = z - Math.cos(a) * r;
        const y = data.groundAt(px, pz);
        if (y < .055) continue;
        // Les pas dégagent le milieu du sentier, le vent accumule les feuilles sur les bords.
        let heap = 0;
        if (px < -530 && pz > 215) {
          const side = Math.abs(px + 555.86 + .175 * (pz - 252.34));
          const dist = pz - 252.34 + .175 * (px+555.86);
          if (side < .75 && (dist < .82 || rnd() < .9 - .31 * side)) continue;
          heap = T.MathUtils.smoothstep(side, .45, 1.07) * rnd() ** 2;
        }
        const sz = (.103 + .162 * rnd()) * size;
        p.set(px, y + .004 + .026 * heap, pz);
        e.set((rnd()-.5)*(.17+.71*heap),rnd()*6.28,(rnd()-.5)*(.25+.7*heap),'YXZ');
        q.setFromEuler(e);
        s.set(sz, sz * (.5+1.4*rnd()), sz * (.77 + .46 * rnd()));
        inst.setMatrixAt(n, m.compose(p, q, s));
        const cc = colors[Math.floor(rnd() * colors.length)];
        c.setRGB(cc[0], cc[1] * tone, cc[2] * tone).multiplyScalar((.38 + 1.14 * rnd()) * (.55 + .45 * tone) * (.85 + .8 * heap));
        inst.setColorAt(n, c);
        n++; i++;
      }
    }
    inst.count = n;
    inst.userData.total = n;
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    inst.computeBoundingSphere();
    group.add(inst);
    meshes.push(inst);
  }
  return {group, meshes};
}

// ---------------------------------------------------------------- assemblage
function placeOnShore(data, x, z, heading, minDepth) {
  // Avance depuis (x, z) dans la direction heading jusqu'à trouver au moins minDepth d'eau.
  const [fx, fz] = fwdOf(heading);
  for (let d = 0; d < 60; d += .25) if (-data.heightAt(x + fx * d, z + fz * d) >= minDepth) return [x + fx * d, z + fz * d, d];
  return [x, z, 0];
}

// Pose un objet à terre : hauteur moyenne du sol sous l'avant, l'arrière et les deux flancs, assiette et gîte suivant la pente.
// lift : hauteur de l'origine de l'objet au-dessus du point le plus bas de sa coque.
function restOnGround(data, obj, x, z, heading, halfL, halfW, lift) {
  const [fx, fz] = fwdOf(heading), [sx, sz] = fwdOf(heading + 90);
  const g = (a, b) => data.heightAt(x + fx * a + sx * b, z + fz * a + sz * b);
  const bow = g(halfL, 0), stern = g(-halfL, 0), stbd = g(0, halfW), port = g(0, -halfW);
  obj.position.set(x, Math.max((bow + stern + stbd + port) / 4, -.05) + lift, z);
  obj.rotation.order = 'YZX';
  obj.rotation.y = yawOf(heading);
  obj.rotation.z = Math.atan2(bow - stern, 2 * halfL);
  obj.rotation.x = -Math.atan2(stbd - port, 2 * halfW);
  // Posé pour de vrai : la quille s'enfonce de quelques centimètres dans l'herbe ou les galets, quelle que soit
  // la hauteur de l'origine du modèle, et une ombre de contact (lumière du ciel bouchée sous la coque) l'ancre au sol.
  const groundAt = data.groundAt ?? data.heightAt;
  obj.updateMatrixWorld(true);
  // Chercher le contact réel des quilles. Un minimum sur la boîte englobante
  // laissait parfois toute une extrémité du bateau suspendue au-dessus du sol.
  const v = new T.Vector3();
  let clearance=Infinity;
  obj.traverse(o => {
    if (!o.isMesh) return;
    const pos=o.geometry.attributes.position;
    for(let i=0;i<pos.count;i++){
      v.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld);
      clearance=Math.min(clearance,v.y-groundAt(v.x,v.z));
    }
  });
  obj.position.y+=lift-clearance-.024;
  obj.updateMatrixWorld(true);
  const shadow=contactShadow(halfL,halfW);
  const inv=obj.matrixWorld.clone().invert();
  const pos=shadow.geometry.attributes.position;
  for(let i=0;i<pos.count;i++){
    v.fromBufferAttribute(pos,i).applyMatrix4(obj.matrixWorld);
    v.y=groundAt(v.x,v.z)+.007;
    v.applyMatrix4(inv);
    pos.setXYZ(i,v.x,v.y,v.z);
  }
  obj.add(shadow);
}

// Ombre de contact : une tache sombre et floue sous un objet posé (occlusion du ciel, visible même par temps gris).
let contactTex;
function contactShadow(halfL, halfW) {
  if (!contactTex) {
    const n = 64, d = new Uint8Array(n * n * 4);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const u = (i + .5) / n * 2 - 1, v = (j + .5) / n * 2 - 1;
      const r = (Math.abs(u)**3+Math.abs(v)**3)**(1/3);
      const a = 1 - T.MathUtils.smoothstep(r, .43, .97);
      d.set([0, 0, 0, Math.round(255 * a)], (i + j * n) * 4);
    }
    contactTex = new T.DataTexture(d, n, n);
    contactTex.needsUpdate = true;
    contactTex.magFilter = contactTex.minFilter = T.LinearFilter;
  }
  const m = new T.Mesh(new T.PlaneGeometry(halfL*2.52, halfW*2.84, 15, 11).rotateX(-Math.PI/2), new T.MeshBasicMaterial({map: contactTex, transparent: true, opacity: .85, depthWrite: false, fog: true, polygonOffset: true, polygonOffsetFactor: -4}));
  m.name = 'ombre-contact';
  m.renderOrder = 1;
  return m;
}

// Place de la Louisette sur la grève (fleet.js la met à l'eau d'ici) : juste à côté du point de départ (bord), à 4,3 m sur sa
// gauche-avant, tirée au sec l'avant vers la terre, le nez tourné vers nous de trois quarts pour qu'on lise son nom (comme
// sur la photo IMG_6501 : regard à 201° du cap du canot) ; hors de portée du bouton MONTER À BORD (3,5 m) au lancement.
export const LOUISETTE = {x: -701.70, z: -250.98, cap: 276};

export function createProps(data, water, {low, shoreAt, orthoColor}) {
  const group = new T.Group();
  group.name = 'objets';
  const bobbers = [];
  const avoid = [];   // zones sans roseaux (objets, devant les photographes)
  const clumps = [];  // touffes de roseaux vues sur les photos
  // Pas de roseau sur les pieds des photographes des vues de référence.
  for (const [x, z] of [[-697.2, -452.3], [-664.58, -334.97], [-657, -348.5], [-732.9, -187.8], [-368.5, 293], [-701.28, -259.43],
    [-556.5, 256.2], [-557.4, 261.1], [-703.18, -271.8]]) avoid.push({x, z, r: 2.2});
  const put = (obj, name) => { obj.name = name; group.add(obj); return obj; };
  const beach = (obj, name, x, z, heading, lift = 0) => {
    const {halfL, halfW} = obj.userData.size;
    restOnGround(data, obj, x, z, heading, halfL, halfW, lift);
    if (obj.position.y < .4) waterMask(obj, halfL, halfW);
    avoid.push({x, z, r: halfL + .6});
    obj.userData.obstacle = true;   // on ne marche pas au travers (main.js)
    return put(obj, name);
  };

  // La Louisette (IMG_6501) : posée sur la grève, au sec juste au bord de l'eau, parallèle à la rive. Sur la photo,
  // l'avant rond est le bout le plus proche, en bas à gauche, et le tableau (planche, tôle larmée) le plus loin, en haut
  // à droite : l'avant vers le nord-nord-ouest (cap 309). Le photographe est 2,5 m derrière, regard au cap 110 : il voit
  // le flanc bâbord et le nom. Le pédalo Blumarine tiré à terre à gauche, des roseaux à droite.
  // (au lancement du jeu, la Louisette est juste à côté du personnage, au bord de l'eau — demande du propriétaire ; le pédalo
  // et les roseaux de la photo restent à leur place)
  {
    const x = -697.94, z = -258.06;
    const lou = beach(createDinghy({name: true}), 'Louisette', LOUISETTE.x, LOUISETTE.z, LOUISETTE.cap);
    const [cx, cz] = fwdOf(110);
    const cam = [x - cx * 2.97, z - cz * 2.97];
    avoid.push({seg: [cam, [x, z]], r: 1.5});
    const [px, pz] = fwdOf(85.7);
    beach(createPedalo({hull: 0xf2f1ec, hood: 0xc8202c, number: 1, flag: true}), 'pedalo-greve', cam[0] + px * 7.2, cam[1] + pz * 7.2, 111);   // (écarté de la Louisette)
    // Roseaux derrière, à droite du canot, au bord de l'eau.
    const [rx, rz] = fwdOf(136);
    clumps.push({x: cam[0] + rx * 5.6, z: cam[1] + rz * 5.6, r: 1.33, n: 680, h: [1.97, 2.67], lush: true});
    // Chaîne galvanisée, du piton de proue à la grève. Les maillons alternent
    // d'un quart de tour et suivent le sol une fois la coque dépassée.
    lou.updateMatrixWorld(true);
    const start = lou.localToWorld(lou.userData.towing.clone());
    const links = new T.InstancedMesh(new T.TorusGeometry(.0164,.0032,6,12).scale(1.54,1,1),
      new T.MeshStandardMaterial({color:0x88877b,metalness:.65,roughness:.393}),36);
    const link = new T.Object3D();
    let a = start;
    for(let i=0;i<links.count;i++) {
      const t=(i+1)*.039, dx=-(.083*t+.913*Math.max(0,t-.11));
      const x=start.x+dx,z=start.z-.277*t+.11*Math.sin(5.1*t);
      const b=new T.Vector3(x,Math.max(start.y-t,(data.groundAt ?? data.heightAt)(x,z)+.016),z);
      link.position.copy(a).lerp(b,.5);
      link.quaternion.setFromUnitVectors(new T.Vector3(1,0,0),b.clone().sub(a).normalize());
      link.rotateX((i%2)*Math.PI*.5+.32);
      link.updateMatrix();links.setMatrixAt(i,link.matrix);
      a=b;
    }
    group.add(links);
    lou.userData.camera = cam;
  }

  // Pédalos de location tirés à la ligne d'eau devant la base de voile (IMG_6511, orthophoto) : coques de couleur,
  // dosseret blanc ; puis, plus au nord-est le long de la rive, la rangée d'Optimist blancs (deux sur leur chariot).
  {
    const along = 30, toWater = 120;
    const [ax, az] = fwdOf(along);
    const x0 = -684.08, z0 = -285.1;
    // (espacés de 2,6 m, six seulement : ils étaient entassés — le propriétaire)
    const hulls = [0xb0215a, 0x2f9e44, 0xcc2027, 0xf0c419, 0x2f9e44, 0xcc2027];
    // Point de la rive (sol à +5 cm) sur la normale qui passe par (x, z).
    const waterline = (x, z, h = .05) => {
      const [wx, wz] = fwdOf(toWater);
      for (let d = -8; d < 12; d += .1) if (data.heightAt(x + wx * d, z + wz * d) < h) return [x + wx * d, z + wz * d];
      return [x, z];
    };
    hulls.forEach((c, i) => {
      const o = (i - (hulls.length - 1) / 2) * 2.6;
      const [x, z] = waterline(x0 + ax * o, z0 + az * o);
      const [bx, bz] = fwdOf(toWater + 180);
      // Avant vers la terre, à moitié tiré sur la grève.
      beach(createPedalo({hull: c, hood: 0xf3f3ef, detail: false, number: i+2}), `pedalo${i}`, x + bx * .16, z + bz * .16, toWater + 180 + (i % 3 - 1) * 4);
    });
    for (let i = 0; i < 7; i++) {
      const o = 12 + i * 2.4;
      const [x, z] = waterline(x0 + ax * o, z0 + az * o);
      const [bx, bz] = fwdOf(toWater + 180);
      const trolley = i === 3 || i === 7;
      beach(createOptimist({trolley}), `optimist${i}`, x + bx * (2.2 + .25 * (i % 2)), z + bz * (2.2 + .25 * (i % 2)), toWater + 180 + (i % 2 ? 3 : -2));
    }
  }

  // Catamaran tiré sur la pelouse de la base de voile (IMG_8212) : à 11 m devant le photographe, un peu à droite,
  // vu par le travers, étraves vers la gauche de l'image (cap 60), au ras de l'eau.
  {
    const cam = [-660.5, -328.9];
    const [fx, fz] = fwdOf(156);
    beach(createCatamaran(), 'catamaran', cam[0] + fx * 11, cam[1] + fz * 11, 60, 0);
  }

  // Ponton d'amarrage de la rive sud (IMG_8184) : seuil en haut de la berge (+0,9 m), passerelle de 6,5 m qui descend
  // vers le large (cap 10), plateforme flottante en T au bout (plus large à gauche). Bateau rouge à moteur à droite.
  {
    const cam = [-557.4, 261.1], h = south.heading;
    const [fx, fz] = fwdOf(h), [rx, rz] = fwdOf(h + 90);
    const {x:x0,z:z0}=south;
    const gw = put(createGangway({len: 6.5, width: 1.25, y0: data.heightAt(x0, z0) + .04, y1: .32}), 'ponton-amarrage');
    gw.position.set(x0, 0, z0);
    gw.rotation.y = yawOf(h);
    avoid.push({seg: [[x0, z0], [x0 + fx * 10, z0 + fz * 10]], r: 1.4}, {seg: [cam, [x0, z0]], r: 1.8});
    avoid.push({seg: [[x0 + fx * 6.5 - rx * 4.4, z0 + fz * 6.5 - rz * 4.4], [x0 + fx * 6.5 + rx * 2, z0 + fz * 6.5 + rz * 2]], r: 2.4});
    // Roseaux à droite de la passerelle, contre la berge.
    clumps.push({x: x0 + rx * 2.46 + fx * 1.29, z: z0 + rz * 2.46 + fz * 1.29, r: 1.23, n: 199, h: [.52, .98], spent:true});
    // Bateau rouge amarré à droite, le moteur côté passerelle.
    const bx = x0 + rx * 4.83 + fx * 6.72, bz = z0 + rz * 4.83 + fz * 6.72;
    // La coque elle-même fait partie de la flotte pilotable.
    avoid.push({x: bx, z: bz, r: 2.2});
  }

  // Le pédalo blanc de la vue « pedalo » (IMG_6511) : le photographe sur le siège gauche (siège à 10 cm en arrière du
  // centre, 30 cm à gauche), l'avant blanc au premier plan.
  {
    const cam = [-651, -272], h = 309;
    const [fx, fz] = fwdOf(h), [rx, rz] = fwdOf(h + 90);
    const x = cam[0] + fx * .155 + rx * .209, z = cam[1] + fz * .155 + rz * .209;
    const own = put(createPedalo({hull: 0xf4f3ee, hood: 0xf4f3ee}), 'pedalo-photographe');
    own.position.set(x, -.12, z);
    own.userData.observer = true;
    own.rotation.y = yawOf(h);
    bobbers.push({obj: own, x, z, base: -.12, k: .8, phase: 1});
  }

  // Ponton flottant de la base de voile (photo2, orthophoto de l'IGN) : il longe à 4 m la rive nord de la pointe de la
  // base (cap 124, 26 m, 4 cubes de large), puis tourne à droite et revient vers la rive est (cap 214, 3 cubes).
  // Le bras d'amarrage part du bord droit, près du bout ouest, vers un rocher de la berge.
  {
    const W = [pier.x,pier.z], hN = pier.heading, lenN = 26, wN = 2, wS = 1.5;
    const [fx, fz] = fwdOf(hN), [rx, rz] = fwdOf(hN + 90);
    const E = [W[0] + fx * (lenN - wS / 2) + rx * wN / 2, W[1] + fz * (lenN - wS / 2) + rz * wN / 2];
    const pont = put(createFloatingPontoon(data, [
      {from: W, heading: hN, length: lenN, width: wN, align: 'center'},
      {from: E, heading: hN + 90, length: 14, width: wS, align: 'center'},
    ]), 'ponton-flottant');
    bobbers.push({obj: pont, x: W[0] + fx * 13, z: W[1] + fz * 13, base: 0, k: .35, phase: 0});
    avoid.push({seg: [W, [W[0] + fx * lenN, W[1] + fz * lenN]], r: 2.2}, {seg: [E, [E[0] + rx * 8, E[1] + rz * 8]], r: 1.8});
    // Bras : du bord droit du ponton (1,2 m après le bout ouest) vers la terre, jusqu'au sol à +15 cm.
    const P = [W[0] + fx * 1.2 + rx * (wN / 2 - .25), W[1] + fz * 1.2 + rz * (wN / 2 - .25)];
    let a = P;
    for (let d = 0; d < 15; d += .25) { const q = [P[0] + rx * d, P[1] + rz * d]; if (data.heightAt(q[0], q[1]) > .15) { a = q; break; } }
    const ay = data.heightAt(a[0], a[1]);
    const rock = put(createRock(.62, 9), 'rocher-bras');
    rock.position.set(a[0], ay + .05, a[1]);
    const arm = put(createArm([a[0], ay + .32, a[1]], [P[0], .27, P[1]]), 'bras-ponton');
    avoid.push({seg: [P, a], r: 1.5});
    group.add(footbridge());
    const from = pier.at(berth,entrance), to = pier.at(berth,.55);
    avoid.push({seg:[[from.x,from.z],[to.x,to.z]],r:1.55});
    group.userData.pontoon = {W, E, anchor: a, cells: pont.userData.cells};
  }

  // Feuilles mortes au pied des deux pontons et sur la berge de la rive sud (novembre), plus serrées près du photographe.
  const leaves = createLeaves(data, [
    {x: -557.4, z: 261.1, heading: 10, radius: 8, spread: 80},
    {x: -556.65, z: 256.66, heading: 10, radius: 3.35, spread: 57, share: 1.6},
    {x: -650.5, z: -350.5, heading: 40, radius: 5, spread: 90},
    // berge de terre de la rive sud (IMG_3092), feuilles de peuplier éparses
    {x: -368.5, z: 294.8, heading: 40, radius: 6, spread: 100, share: .3, size: .55, tone: .75},
  ], low ? 3600 : 11000);
  group.add(leaves.group);

  // Roseaux, dont quelques tiges au premier plan à gauche de la vue des roseaux (IMG_1649).
  {
    const cam = [-697.2, -452.3];
    // L'œil est à 2,7 m au-dessus de l'eau : la touffe est à 6 m pour que ses pointes entrent dans le bas de l'image.
    const [fx, fz] = fwdOf(99);
    clumps.push({x: cam[0] + fx * 6, z: cam[1] + fz * 6, r: 1.9, n: 260, h: [1.1, 1.8]});
    // Sur la vidéo, rien ne masque le lac du milieu au bord droit (caps 109 à 135).
    avoid.push({wedge: [cam[0], cam[1], 109, 140, 40], shoreOnly: true});
  }
  // Quelques chaumes recourbés au bord du cadre du téléobjectif (IMG_3019).
  clumps.push({x: -728.33, z: -188.43, r: .74, n: 38, h: [.97, 1.61], spent: true});
  // Rive sud (IMG_3092) : l'eau est dégagée du bord gauche au milieu de l'image (caps 8 à 40°) ; roseaux serrés à droite
  // (caps 45 à 85°, de 1,5 à 6 m) et quelques tiges au premier plan à gauche.
  {
    const cam = [-368.5, 294.8];
    avoid.push({wedge: [cam[0], cam[1], 8, 41, 70]});
    for (const [h, d, r, n] of [[58, 3.5, 2.2, 420], [75, 3, 1.8, 300], [-2, 2.2, 1, 90]]) {
      const [fx, fz] = fwdOf(h);
      clumps.push({x: cam[0] + fx * d, z: cam[1] + fz * d, r, n, h: [2.4, 3.4]});
    }
  }
  const reeds = createReeds(data, shoreAt, low, {clumps, avoid});
  group.add(reeds.mesh);

  // Positions des objets (pour caler les vues et les vérifier).
  group.userData.where = {};
  for (const o of group.children) if (o.name) group.userData.where[o.name] = [+o.position.x.toFixed(1), +o.position.z.toFixed(1)];
  group.userData.reeds = reeds.count;
  group.userData.triangles = () => triangles(group);
  group.userData.reedsAt = reeds.at;
  const fanion=group.getObjectByName('pedalo-greve');

  function update(dt, time, env, state, camera) {
    if(fanion?.visible&&(!camera||camera.position.distanceToSquared(fanion.position)<180**2))
      fanion.userData.vent(dt,water.state,fanion.rotation.y);
    const u = reeds.uniforms;
    reeds.select();
    u.time.value = time;
    u.screenH.value = innerHeight * Math.min(devicePixelRatio, 2);
    u.sunDir.value.copy(env.sunDir);
    u.sunColor.value.copy(env.sunColor);
    u.skyLight.value.copy(env.skyLight);
    if (water?.state) {
      u.windDir.value.copy(water.state.dir);
      u.windForce.value = Math.min(1.2, .1 + water.state.U / 7);
    }
    const doy = dayOfYear(state.month, state.day);
    // Roseaux : verts de mi-mai à fin août, secs de mi-octobre à avril ; plumets d'août à mars ;
    // feuilles qui tombent de novembre à février (il en reste quelques-unes, sèches).
    u.dry.value = doy < 200 ? 1 - ramp(105, 150, doy) * .85 : ramp(235, 290, doy);
    u.plumeAmount.value = doy >= 215 || doy < 100 ? 1 : 0;
    u.leafAmount.value = doy < 200 ? .3 + .7 * ramp(95, 140, doy) : 1 - .65 * ramp(310, 360, doy);
    // Feuilles au sol de mi-octobre à janvier.
    const f = doy >= 200 ? ramp(285, 310, doy) : 1 - ramp(0, 35, doy);
    for (const m of leaves.meshes) m.count = Math.round(m.userData.total * f);
    leaves.group.visible = f > 0;
    // Flottaison des bateaux et du ponton.
    for (const b of bobbers) {
      // Seul le photographe embarqué amène son pédalo sur le lac.
      if (b.obj.userData.observer && camera) b.obj.visible = Math.hypot(camera.position.x-b.x,camera.position.z-b.z) < 3;
      const w = water.heightAt(b.x, b.z);
      b.obj.position.y = b.base + w * b.k + .01 * Math.sin(time * 1.1 + b.phase);
    }
  }
  return {group, update, roseaux:reeds.positions};
}
