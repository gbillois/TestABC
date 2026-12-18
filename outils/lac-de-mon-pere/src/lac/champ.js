// Réduire les sommets envoyés à la carte, sans modifier la simulation,
// le masque de marche ou les coordonnées des objets dans les données IGN.
import * as T from 'three';

// Dans le plan XZ la projection de la caméra et celle de son reflet
// sont identiques. Envelopper le rectangle de l'écran d'un cône, puis
// projeter ce cône horizontalement. À la verticale on garde tout.
export class Champ {
  constructor() {
    this.axe = new T.Vector3();
    this.ouvert = true;
  }
  cadrer(camera, marge = 0) {
    this.axe.set(0,0,-1).applyQuaternion(camera.quaternion);
    const horizontal = Math.hypot(this.axe.x,this.axe.z);
    const m = camera.projectionMatrix.elements;
    const demiAngle = Math.atan(Math.hypot(1/m[0],1/m[5])) + marge;
    const sin = Math.sin(Math.min(demiAngle,Math.PI/2));
    this.ouvert = horizontal <= sin;
    if (this.ouvert) return;
    this.x = this.axe.x/horizontal;
    this.z = this.axe.z/horizontal;
    this.sin = sin/horizontal;
    this.cos = Math.sqrt(1-this.sin*this.sin);
  }
  contient(dx,dz,r) {
    if (this.ouvert) return true;
    const avant = this.x*dx+this.z*dz, cote = Math.abs(this.z*dx-this.x*dz);
    return avant >= -r && cote*this.cos <= avant*this.sin+r;
  }
}

// Le contour entier du lac a une seule sphère englobante de presque un
// kilomètre. La tester seule déclenche un deuxième rendu de la scène même
// dos au lac. Conserver la boîte de chaque triangle, y compris les bras.
// La dernière intersection trouvée est souvent encore valable à l'image suivante.
export function champDuLac(geometrie) {
  const pos = geometrie.attributes.position, indices = geometrie.index;
  const boites = [], p = new T.Vector3();
  for (let i=0; i<indices.count; i+=3) {
    const b = new T.Box3();
    for (let j=i; j<i+3; j++) {
      const k = indices.getX(j);
      b.expandByPoint(p.set(pos.getX(k),0,-pos.getY(k)));
    }
    boites.push(b.expandByScalar(.24));
  }
  const cadre = new T.Frustum(), vp = new T.Matrix4();
  let dernier = 0;
  return camera => {
    vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    cadre.setFromProjectionMatrix(vp,camera.coordinateSystem,camera.reversedDepth);
    for (let i=0; i<boites.length; i++) {
      const k = (dernier+i)%boites.length;
      if (cadre.intersectsBox(boites[k])) {
        dernier = k;
        return true;
      }
    }
    return false;
  };
}

// Une emprise par lot. Les faces qui débordent sont incluses en entier
// dans le volume du lot. Les attributs restent partagés entre les lots.
export function parSecteurs(mesh,pas) {
  const geo = mesh.geometry, pos = geo.attributes.position, index = geo.index;
  const lots = new Map(), p = new T.Vector3();
  const id = i => index ? index.getX(i) : i;
  const n = index ? index.count : pos.count;
  for (let i=0;i<n;i+=3) {
    const a = id(i), b = id(i+1), c = id(i+2);
    const x = (pos.getX(a)+pos.getX(b)+pos.getX(c))/3;
    const z = (pos.getZ(a)+pos.getZ(b)+pos.getZ(c))/3;
    const cle = Math.floor(x/pas)*65536+Math.floor(z/pas);
    if (!lots.has(cle)) lots.set(cle,{indices:[],boite:new T.Box3()});
    const {indices,boite} = lots.get(cle);
    indices.push(a,b,c);
    for(let j=i;j<i+3;j++) boite.expandByPoint(p.fromBufferAttribute(pos,id(j)));
  }
  const groupe = new T.Group();
  for (const {indices,boite} of lots.values()) {
    const g = new T.BufferGeometry();
    for (const [k,v] of Object.entries(geo.attributes)) g.setAttribute(k,v);
    g.setIndex(indices);
    g.boundingBox = boite;
    g.boundingSphere = boite.getBoundingSphere(new T.Sphere());
    const m = new T.Mesh(g,mesh.material);
    m.name = mesh.name;
    m.customDepthMaterial = mesh.customDepthMaterial;
    groupe.add(m);
  }
  return groupe;
}

// L'échelle vaut la taille du rayon projeté dans le tampon de rendu.
// Écarter les accessoires devenus ponctuels (taquets, haubans, petits
// jeux, quincaillerie). Ne pas toucher aux obstacles ni à la simulation.
// Deux seuils évitent un va-et-vient sur la limite d'un pixel.
export function petitsObjets(racines,low) {
  const lots = [];
  for (const racine of racines) racine.traverse(o=>{
    if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh || !o.frustumCulled ||
        o.geometry.isInstancedBufferGeometry || o.material?.transparent || o.children.length) return;
    if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
    const b = o.geometry.boundingSphere.clone().applyMatrix4(o.matrixWorld);
    if (b.radius>6 || b.radius<.001) return;
    lots.push({o,b,masque:o.layers.mask&3,dessine:true});
  });
  const position = new T.Vector3(), limite = low ? 1.54 : 1.04;
  return (camera,h) => {
    const focale = .5*h*camera.projectionMatrix.elements[5];
    for (const lot of lots) {
      const {o,b,dessine,masque} = lot;
      position.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld);
      const d2 = position.distanceToSquared(camera.position);
      const portee = focale*b.radius/(dessine ? limite*.8 : limite);
      lot.dessine = d2<Math.max(120*120,portee*portee);
      if (dessine === lot.dessine) continue;
      if (lot.dessine) o.layers.mask |= masque;
      else o.layers.mask &= ~masque;
    }
  };
}
