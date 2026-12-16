// Pontons de la rive, tout en code :
//  - le ponton flottant de la base de voile (photo2, IMG_8188) : cubes flottants en polyéthylène anthracite de 50 x 50 x 40 cm,
//    dessus antidérapant à pointes de diamant, flancs nervurés, assemblés aux angles par des oreilles et des chevilles
//    (pastilles rondes sur le dessus), enfoncés d'environ un tiers ; bittes blanches ; bras d'amarrage télescopique
//    articulé sur une platine scellée dans un rocher de la berge ;
//  - le ponton d'amarrage de la rive sud (IMG_8184) : seuil en tôle larmée, passerelle d'aluminium à platelage composite
//    beige perforé et garde-corps à lisses horizontales des deux côtés, plateforme flottante en T au bout.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {fwdOf, bar, seeded} from './outils.js';
import {diamondPlate} from './bateaux.js';

const V = (x, y, z) => new T.Vector3(x, y, z);

// Relief fin calculé par pixel (pas de texture) : dérivées écran d'une hauteur, appliquées à la normale.
const BUMP = /* glsl */`
  vec3 bumpNormal(vec3 n, float h) {
    vec3 dpdx = dFdx(-vViewPosition), dpdy = dFdy(-vViewPosition);
    float dHx = dFdx(h), dHy = dFdy(h);
    vec3 r1 = cross(dpdy, n), r2 = cross(n, dpdx);
    float det = dot(dpdx, r1);
    vec3 grad = sign(det) * (dHx * r1 + dHy * r2);
    return normalize(abs(det) * n - grad);
  }
`;

// Matière des cubes : pointes de diamant sur le dessus, nervures verticales et ligne de moulage sur les flancs,
// voile d'algues sous la ligne de flottaison.
function cubeMaterial() {
  const m = new T.MeshStandardMaterial({color: 0x24272b, roughness: .4, metalness: 0});
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCube;\nvarying float vWy;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCube = position;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWy = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vCube;\nvarying float vWy;\n' + BUMP)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          float h = 0.;
          if (vCube.y > .185) {
            // Pointes de diamant (pas de 2,4 cm), réserve lisse au bord, creux rond aux quatre coins.
            vec2 q = vCube.xz / .024;
            vec2 r = vec2(q.x + q.y, q.x - q.y) * .7071;
            vec2 f = abs(fract(r) - .5);
            h = .0012 * smoothstep(.32, .12, max(f.x, f.y));
            float edge = max(abs(vCube.x), abs(vCube.z));
            h *= smoothstep(.235, .2, edge);
            float c = length(abs(vCube.xz) - .245);
            h -= .004 * smoothstep(.07, .05, c);
          } else {
            // Nervures verticales et ligne de moulage à mi-hauteur.
            float a = abs(vCube.x) > abs(vCube.z) ? vCube.z : vCube.x;
            h = .0015 * smoothstep(.3, .0, abs(fract(a / .08) - .5)) - .002 * smoothstep(.008, .0, abs(vCube.y - .02));
          }
          normal = bumpNormal(normal, h);
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        // Algues et dépôt sous la ligne d'eau, usure claire sur les arêtes du dessus.
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.07, .085, .05), smoothstep(.04, -.06, vWy));
        diffuseColor.rgb *= 1. + .25 * smoothstep(.22, .245, max(abs(vCube.x), abs(vCube.z))) * step(.15, vCube.y);`);
  };
  return m;
}

// Ponton flottant fait de branches {from: [x, z], heading, length, width, align}. align 'center' : cubes centrés sur la
// ligne ; 'right' : cubes posés à droite de la ligne. Les cubes où l'eau est trop peu profonde ne sont pas posés
// (une rangée vide arrête la branche).
export function createFloatingPontoon(data, legs, {minDepth = .3} = {}) {
  const g = new T.Group();
  const cells = [];   // [x, z, yaw]
  const C = .5;
  for (const leg of legs) {
    const [fx, fz] = fwdOf(leg.heading), [rx, rz] = fwdOf(leg.heading + 90);
    const nl = Math.round(leg.length / C), nw = Math.round(leg.width / C);
    const yaw = Math.PI / 2 - leg.heading * Math.PI / 180;
    for (let i = 0; i < nl; i++) {
      let row = 0;
      for (let j = 0; j < nw; j++) {
        const a = leg.align === 'right' ? (j + .5) * C : (j - (nw - 1) / 2) * C;
        const x = leg.from[0] + fx * (i + .5) * C + rx * a, z = leg.from[1] + fz * (i + .5) * C + rz * a;
        if (-data.heightAt(x, z) < minDepth) continue;
        cells.push([x, z, yaw]);
        row++;
      }
      if (row === 0 && i > 1) break;
    }
  }
  // Arrondi à un segment (chanfrein) : 108 triangles par cube au lieu de 300 ; le relief fin est calculé par pixel.
  const inst = new T.InstancedMesh(new RoundedBoxGeometry(.49, .4, .49, 1, .045), cubeMaterial(), cells.length);
  inst.name = 'ponton-cubes';
  const m = new T.Matrix4(), q = new T.Quaternion(), sc = V(1, 1, 1), up = V(0, 1, 0);
  const rnd = seeded(5);
  // Un tiers du cube sous l'eau : centre 7 cm au-dessus de la surface, dessus à 27 cm.
  cells.forEach(([x, z, yaw], i) => {
    q.setFromAxisAngle(up, yaw + (rnd() - .5) * .02);
    inst.setMatrixAt(i, m.compose(V(x, .07 + .012 * (rnd() - .5), z), q, sc));
    inst.setColorAt(i, new T.Color().setScalar(.9 + .2 * rnd()));
  });
  g.add(inst);
  // Chevilles d'assemblage : une pastille ronde à chaque nœud de la grille où se touchent des cubes.
  const key = (x, z) => `${Math.round(x * 4)},${Math.round(z * 4)}`;
  const nodes = new Map();
  for (const [x, z, yaw] of cells) {
    const cx = Math.cos(yaw), sx = Math.sin(yaw);
    for (const [a, b] of [[-.25, -.25], [-.25, .25], [.25, -.25], [.25, .25]]) {
      // Coin du cube dans le repère du monde (x local selon le cap, z local à droite).
      const wx = x + a * cx + b * sx, wz = z - a * sx + b * cx;
      const k = key(wx, wz);
      nodes.set(k, {x: wx, z: wz, n: (nodes.get(k)?.n || 0) + 1});
    }
  }
  const nodeList = [...nodes.values()];
  const pin = new T.InstancedMesh(new T.CylinderGeometry(.055, .06, .03, 10), new T.MeshStandardMaterial({color: 0x2e3135, roughness: .35}), nodeList.length);
  const ear = new T.InstancedMesh(new T.CylinderGeometry(.05, .05, .3, 10), new T.MeshStandardMaterial({color: 0x1f2225, roughness: .5}), nodeList.length);
  let ne = 0;
  nodeList.forEach((n, i) => {
    pin.setMatrixAt(i, m.makeTranslation(n.x, .275, n.z));
    // Sur le pourtour (nœud partagé par moins de 4 cubes), les oreilles empilées se voient dans l'encoche.
    if (n.n < 4) ear.setMatrixAt(ne++, m.makeTranslation(n.x, .1, n.z));
  });
  ear.count = ne;
  g.add(pin, ear);
  // Bittes d'amarrage blanches sur le bord, tous les 2 m environ.
  const bitt = mergeGeometries([
    new T.CylinderGeometry(.07, .08, .025, 16).translate(0, .0125, 0),
    new T.CylinderGeometry(.04, .045, .11, 14).translate(0, .08, 0),
    new T.CylinderGeometry(.065, .05, .035, 16).translate(0, .15, 0),
  ]);
  const bitts = [];
  for (const n of nodeList) if (n.n === 2 && bitts.length < 60) bitts.push(n);
  const keep = bitts.filter((_, i) => i % 4 === 0);
  const bi = new T.InstancedMesh(bitt, new T.MeshStandardMaterial({color: 0xeceae3, roughness: .45}), keep.length);
  keep.forEach((n, i) => bi.setMatrixAt(i, m.makeTranslation(n.x, .275, n.z)));
  g.add(bi);
  g.userData.cells = cells.length;
  return g;
}

// Rocher de berge moussu (icosaèdre déformé), mousse sur les faces tournées vers le ciel.
export function createRock(r = .6, seed = 3) {
  const geo = new T.IcosahedronGeometry(r, 3);
  const p = geo.attributes.position, rnd = seeded(seed);
  const bumps = Array.from({length: 7}, () => [V(rnd() - .5, rnd() - .5, rnd() - .5).normalize(), .15 + .2 * rnd()]);
  const col = new Float32Array(p.count * 3);
  const v = V(0, 0, 0);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const d = v.clone().normalize();
    let k = 1;
    for (const [b, a] of bumps) k += a * Math.max(0, d.dot(b)) ** 3;
    v.multiplyScalar(k);
    v.y *= .55;
    p.setXYZ(i, v.x, v.y, v.z);
    const moss = Math.max(0, d.y - .1) * (.7 + .3 * Math.sin(v.x * 13 + v.z * 7));
    const grey = .36 + .12 * Math.sin(v.x * 21 + v.y * 17);
    col.set([grey * (1 - moss) + .2 * moss, grey * (1 - moss) + .32 * moss, grey * .95 * (1 - moss) + .08 * moss], i * 3);
  }
  geo.setAttribute('color', new T.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  return new T.Mesh(geo, new T.MeshStandardMaterial({vertexColors: true, roughness: .9}));
}

// Bras d'amarrage : tube télescopique noir entre la platine de berge (rotule sur un rocher) et un cadre galvanisé
// boulonné sur deux cubes. a : point d'ancrage à terre, b : point d'attache sur le ponton (coordonnées du monde).
export function createArm(a, b) {
  const g = new T.Group();
  const dark = new T.MeshStandardMaterial({color: 0x2b2e31, roughness: .38, metalness: .55});
  const galva = new T.MeshStandardMaterial({color: 0xa6abaf, roughness: .45, metalness: .7});
  const A = V(a[0], a[1] + .22, a[2]), B = V(b[0], b[1] + .3, b[2]);
  const mid = A.clone().lerp(B, .55);
  g.add(new T.Mesh(bar(A, mid, .055, 14), dark), new T.Mesh(bar(mid.clone().lerp(A, .04), B, .045, 14), dark));
  // Bague du télescope.
  g.add(new T.Mesh(bar(mid.clone().lerp(A, .03), mid.clone().lerp(B, .02), .065, 14), dark));
  // Rotule et platine à terre.
  const plate = new T.Mesh(new T.BoxGeometry(.34, .025, .3), galva);
  plate.position.set(a[0], a[1] + .01, a[2]);
  const knuckle = new T.Mesh(new T.BoxGeometry(.12, .18, .12), galva);
  knuckle.position.set(a[0], a[1] + .11, a[2]);
  const pinA = new T.Mesh(new T.CylinderGeometry(.03, .03, .2, 10), galva);
  pinA.rotation.x = Math.PI / 2;
  pinA.position.set(a[0], a[1] + .2, a[2]);
  g.add(plate, knuckle, pinA);
  // Cadre galvanisé sur le ponton : deux montants et une traverse, chape au bout du tube.
  const dir = new T.Vector3().subVectors(B, A).setY(0).normalize();
  const side = V(-dir.z, 0, dir.x);
  const f0 = B.clone().addScaledVector(side, -.42).setY(b[1]), f1 = B.clone().addScaledVector(side, .42).setY(b[1]);
  for (const f of [f0, f1]) g.add(new T.Mesh(bar(f, f.clone().setY(B.y + .06), .022, 8), galva));
  g.add(new T.Mesh(bar(f0.clone().setY(B.y + .06), f1.clone().setY(B.y + .06), .022, 8), galva));
  for (const f of [f0, f1]) g.add(new T.Mesh(bar(f, f.clone().addScaledVector(dir, -.45), .02, 8), galva));
  const clevis = new T.Mesh(new T.BoxGeometry(.14, .12, .14), galva);
  clevis.position.copy(B);
  g.add(clevis);
  return g;
}

// ---------------------------------------------------------------- ponton d'amarrage (passerelle et plateforme)
function deckTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#c9bc98'; x.fillRect(0, 0, 256, 256);
  // Caillebotis composite : petits trous carrés en quinconce, joints de dalles tous les 128 px.
  for (let j = 0; j < 256; j += 8) for (let i = (j / 8) % 2 ? 4 : 0; i < 256; i += 8) {
    x.fillStyle = 'rgba(60,52,38,.75)'; x.fillRect(i + 2, j + 2, 3, 3);
    x.fillStyle = 'rgba(255,250,230,.25)'; x.fillRect(i + 1, j + 1, 1, 4);
  }
  x.fillStyle = 'rgba(70,60,45,.8)';
  x.fillRect(0, 0, 256, 2); x.fillRect(0, 128, 256, 2); x.fillRect(0, 0, 2, 256);
  // Patine : taches et salissures douces.
  const rnd = seeded(77);
  for (let k = 0; k < 60; k++) {
    x.fillStyle = `rgba(${90 + rnd() * 40},${80 + rnd() * 30},${50 + rnd() * 20},${.05 + .08 * rnd()})`;
    x.beginPath(); x.arc(rnd() * 256, rnd() * 256, 6 + rnd() * 26, 0, 7); x.fill();
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

// Repère local : x le long de la passerelle (vers le large), y vers le haut, z vers la droite.
// y0 : hauteur du seuil (berge), y1 : hauteur du platelage de la plateforme.
export function createGangway({len = 6.5, width = 1.25, y0 = .92, y1 = .32, platAlong = 2.6, platLeft = 4.2, platRight = 1.8} = {}) {
  const g = new T.Group();
  const alu = new T.MeshStandardMaterial({color: 0xc4c8ca, roughness: .32, metalness: .8});
  const tex = deckTexture();
  const deckMat = new T.MeshStandardMaterial({color: 0xffffff, map: tex, roughness: .85});
  const slope = Math.atan2(y0 - y1, len);
  const L = Math.hypot(len, y0 - y1);
  // Platelage de la passerelle (le long du plan incliné) et ses deux limons en U.
  const pass = new T.Group();
  const dk = new T.BoxGeometry(L, .035, width);
  {
    const uv = dk.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L / 1.2, uv.getY(i) * width / 1.2);
  }
  const deck = new T.Mesh(dk, deckMat);
  deck.position.set(L / 2, -.02, 0);
  pass.add(deck);
  for (const z of [-width / 2 - .03, width / 2 + .03]) {
    const s = new T.Mesh(new T.BoxGeometry(L, .16, .05), alu);
    s.position.set(L / 2, -.06, z);
    pass.add(s);
  }
  // Garde-corps des deux côtés : poteaux tous les 1,1 m, main courante ronde, quatre lisses plates horizontales ;
  // au bout, le poteau se couche vers la plateforme.
  const parts = [];
  for (const z of [-width / 2 - .03, width / 2 + .03]) {
    const n = Math.max(2, Math.round(L / 1.1));
    for (let i = 0; i <= n; i++) {
      const x = .08 + (L - .3) * i / n;
      parts.push(new T.BoxGeometry(.045, 1.0, .045).translate(x, .5, z));
    }
    parts.push(new T.CylinderGeometry(.024, .024, L - .2, 10).rotateZ(Math.PI / 2).translate(L / 2 - .07, 1.0, z));
    for (const y of [.22, .42, .62, .82]) parts.push(new T.BoxGeometry(L - .2, .035, .012).translate(L / 2 - .07, y, z));
    // Poteau d'about couché (rejoint la plateforme en biais).
    const end = new T.CylinderGeometry(.024, .024, 1.15, 10);
    end.rotateZ(-.75);
    end.translate(L + .2, .55, z);
    parts.push(end);
  }
  pass.add(new T.Mesh(mergeGeometries(parts.map(p => p.index ? p.toNonIndexed() : p).map(p => { p.deleteAttribute('uv'); return p; })), alu));
  pass.rotation.z = -slope;
  pass.position.set(0, y0, 0);
  g.add(pass);
  // Seuil à terre : massif en béton et tôle larmée.
  const conc = new T.Mesh(new T.BoxGeometry(.8, .5, width + .5), new T.MeshStandardMaterial({color: 0x9c9a93, roughness: .95}));
  conc.position.set(-.3, y0 - .27, 0);
  // Tôle larmée galvanisée, ternie : gris clair mat sur IMG_8184 (sans carte d'environnement, un métal poli paraissait noir).
  const plate = new T.Mesh(new T.BoxGeometry(.9, .012, width + .1), new T.MeshStandardMaterial({color: 0xd8dadc, map: diamondPlate(), roughness: .6, metalness: .25}));
  plate.position.set(-.35, y0 + .006, 0);
  g.add(conc, plate);
  g.userData.threshold = plate;
  // Plateforme flottante en T : platelage beige, ceinture d'aluminium, flotteurs sombres dessous ; défenses vertes.
  const P = new T.Group();
  const pw = platLeft + platRight;
  const pdk = new T.BoxGeometry(platAlong, .05, pw);
  {
    const uv = pdk.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * platAlong / 1.2, uv.getY(i) * pw / 1.2);
  }
  const pd = new T.Mesh(pdk, deckMat);
  pd.position.set(platAlong / 2, 0, (platRight - platLeft) / 2);
  P.add(pd);
  const belt = new T.Mesh(new T.BoxGeometry(platAlong + .06, .22, pw + .06), alu);
  belt.position.set(platAlong / 2, -.13, (platRight - platLeft) / 2);
  P.add(belt);
  const floatM = new T.MeshStandardMaterial({color: 0x2a2d30, roughness: .6});
  for (let i = 0; i < 3; i++) for (let j = 0; j < Math.round(pw / 1.2); j++) {
    const f = new T.Mesh(new RoundedBoxGeometry(.75, .45, 1.0, 2, .08), floatM);
    f.position.set(.45 + i * .85, -.45, -platLeft + .6 + j * 1.2);
    P.add(f);
  }
  const green = new T.MeshStandardMaterial({color: 0x63c98a, roughness: .35});
  for (const [x, z] of [[.4, -2.2], [1.9, -.9], [.25, 1.3]]) {
    const f = new T.Mesh(new T.CapsuleGeometry(.11, .2, 6, 14), green);
    f.position.set(x, .2, z);
    P.add(f);
  }
  // Taquets.
  for (const [x, z] of [[.2, -platLeft + .2], [platAlong - .2, -platLeft + .2], [platAlong - .2, platRight - .2]]) {
    const c = new T.Mesh(new T.BoxGeometry(.2, .05, .05), alu);
    c.position.set(x, .05, z);
    P.add(c);
  }
  P.position.set(len, y1, 0);
  g.add(P);
  g.userData.platform = P;
  return g;
}
