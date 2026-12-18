import * as T from 'three';
import {fwdOf, yawOf} from './outils.js';

// Pose un objet à terre : hauteur moyenne du sol sous l'avant, l'arrière et les deux flancs, assiette et gîte suivant la pente.
// lift : hauteur de l'origine de l'objet au-dessus du point le plus bas de sa coque.
export function restOnGround(data, obj, x, z, heading, halfL, halfW, lift = 0) {
  const [fx, fz] = fwdOf(heading), [sx, sz] = fwdOf(heading + 90);
  const groundAt = data.solPieton ?? data.groundAt ?? data.heightAt;
  const g = (a, b) => groundAt(x + fx * a + sx * b, z + fz * a + sz * b);
  const bow = g(halfL, 0), stern = g(-halfL, 0), stbd = g(0, halfW), port = g(0, -halfW);
  obj.position.set(x, Math.max((bow + stern + stbd + port) / 4, -.05) + lift, z);
  obj.rotation.order = 'YZX';
  obj.rotation.y = yawOf(heading);
  obj.rotation.z = Math.atan2(bow - stern, 2 * halfL);
  obj.rotation.x = -Math.atan2(stbd - port, 2 * halfW);
  // Posé pour de vrai : la quille s'enfonce de quelques centimètres dans l'herbe ou les galets, quelle que soit
  // la hauteur de l'origine du modèle, et une ombre de contact (lumière du ciel bouchée sous la coque) l'ancre au sol.
  if (obj.userData.pneus) {
    // Triangle d'appui des deux pneus et de la béquille, et non le livet de la coque.
    const gauche = g(-.13,-.66), droite = g(-.13,.66);
    obj.rotation.x = -Math.atan2(droite-gauche,1.32);
    obj.rotation.z = Math.atan2(g(1.37,0) - (gauche+droite)*.5 - .005,1.5);
  }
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
  obj.position.y+=lift-clearance-(obj.userData.pneus ? .009 : .012);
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
