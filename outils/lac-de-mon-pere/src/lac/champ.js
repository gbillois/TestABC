// Réduire les sommets envoyés à la carte, sans modifier la simulation,
// le masque de marche ou les coordonnées des objets dans les données IGN.
import * as T from 'three';
import {indexCommun,plagesDeDessin} from './tranches.js';

// Dans le plan XZ la projection de la caméra et celle de son reflet
// sont identiques. Projeter les quatre coins du champ de vision. Le
// secteur horizontal contient aussi toutes leurs combinaisons positives.
// Quand le cadre englobe la verticale on garde toutes les directions.
export class Champ {
  constructor() {
    this.axe = new T.Vector3();
    this.coin = new T.Vector3();
    this.regard = new T.Quaternion();
    this.marge = 0;
    this.ouvert = true;
  }
  // La variation de (x,y) sur le plan z = -1 majore l'angle balayé
  // par le rayon. Inclure le décentrage du lissage temporel. Deux vues
  // de même diagonale peuvent avoir des bords très différents.
  conserve(camera) {
    if(!this.marge || camera.isOrthographicCamera)return false;
    const m=camera.projectionMatrix.elements;
    const u=1/m[0],v=1/m[5];
    const d=Math.abs(u-this.u)+Math.abs(v-this.v)+
      Math.abs(u*m[8]-this.dx)+Math.abs(v*m[9]-this.dy);
    const reste=this.marge*.94-d;
    return reste>0 && Math.abs(this.regard.dot(camera.quaternion))>Math.cos(.5*reste);
  }
  cadrer(camera, marge = 0) {
    this.axe.set(0,0,-1).applyQuaternion(camera.quaternion);
    const horizontal = Math.hypot(this.axe.x,this.axe.z);
    const m = camera.projectionMatrix.elements;
    this.marge=marge;
    this.regard.copy(camera.quaternion);
    this.u=1/m[0];this.v=1/m[5];
    this.dx=m[8]*this.u;this.dy=m[9]*this.v;
    this.ouvert = horizontal<1e-6||camera.isOrthographicCamera||marge>=Math.PI/2;
    if (this.ouvert) return;
    this.x = this.axe.x/horizontal;
    this.z = this.axe.z/horizontal;
    const garde=Math.sin(marge);
    let angle=0;
    for(let i=-1;i<=1;i+=2)for(let j=-1;j<=1;j+=2){
      const c=this.coin.set((i+m[8])/m[0],(j+m[9])/m[5],-1).normalize().applyQuaternion(camera.quaternion);
      const avant=c.x*this.x+c.z*this.z;
      if(avant<=garde){this.ouvert=true;return;}
      const cote=Math.abs(c.x*this.z-c.z*this.x);
      // Près du zénith un même mouvement de tête couvre plus d'azimut.
      angle=Math.max(angle,Math.atan2(cote,avant)+Math.asin(garde/Math.hypot(c.x,c.z)));
    }
    this.sin=Math.sin(angle);
    this.cos=Math.cos(angle);
  }
  contient(dx,dz,r) {
    if (this.ouvert) return true;
    const avant = this.x*dx+this.z*dz, cote = Math.abs(this.z*dx-this.x*dz);
    return avant >= -r && cote*this.cos <= avant*this.sin+r;
  }
}

// Le Durgeon emprunte le même miroir que le lac. Au-delà de cette
// distance, le shader de courant.js a fini sa transition vers le sous-bois.
export const PORTEE_BIEF=118;

// Les tuiles du relief sont très plates. Leur sphère englobe plusieurs
// dizaines de mètres de ciel, parfois un kilomètre pour les collines.
// Les boîtes sont en coordonnées monde, mesurées après chaque retouche
// du relief. Les jupes des raccords n'ont pas de boîte et restent actives.
export function cadrerTuiles(scene,terrain,camera,reflet,soleil){
  const tuiles=terrain.children.filter(o=>o.geometry?.boundingBox&&o.name.startsWith('terrain-'));
  const ensemble=tuiles.slice();
  scene.traverse(o=>{if(secteurs.has(o))ensemble.push(o);});
  const vp=new T.Matrix4(),champ=new T.Frustum();
  const vue=[],eau=[];
  const principal=plagesDeDessin(),miroir=plagesDeDessin();
  function filtrer(cam,masque,plages){
    // Quand le soleil projette des ombres, un immeuble hors champ
    // peut encore en porter une sur la chaussée devant la caméra.
    const lots=soleil?.castShadow?tuiles:ensemble;
    vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
    champ.setFromProjectionMatrix(vp,cam.coordinateSystem,cam.reversedDepth);
    for(const o of lots)if(o.visible&&!champ.intersectsBox(o.geometry.boundingBox)){
      masque.push(o);
      o.visible=false;
    }
    plages.preparer(lots);
  }
  const avant=scene.onBeforeRender,apres=scene.onAfterRender;
  scene.onBeforeRender=function(r,s,cam,...args){
    // D'abord le recadrage horizontal et le plan de coupe de l'eau.
    avant.call(this,r,s,cam,...args);
    if(cam===camera){
      filtrer(cam,vue,principal);
    }
    if(cam===reflet){
      principal.retablir();
      // Une colline hors champ peut être visible dans le miroir.
      for(const o of vue)o.visible=true;
      filtrer(cam,eau,miroir);
    }
  };
  scene.onAfterRender=function(r,s,cam,...args){
    if(cam===reflet){
      miroir.retablir();
      for(const o of eau)o.visible=true;
      eau.length=0;
      for(const o of vue)o.visible=false;
      principal.appliquer();
    }
    if(cam===camera){
      principal.retablir();
      for(const o of vue)o.visible=true;
      vue.length=0;
    }
    apres.call(this,r,s,cam,...args);
  };
}

// Le lac est dans le plan XY de sa géométrie, les bras sont directement
// en coordonnées monde et peuvent se trouver plusieurs mètres plus bas.
export function champDuLac(geometrie,biefs=[]) {
  const p=new T.Vector3(),marge=.24;
  function decouper(geo,lac) {
    const pos=geo.attributes.position, indices=geo.index,triangles=[];
    for(let i=0;i<indices.count;i+=3){
      const boite=new T.Box3(),points=new Float32Array(9);
      for(let j=0;j<3;j++){
        p.fromBufferAttribute(pos,indices.getX(i+j));
        if(lac)p.set(p.x,0,-p.y);
        p.toArray(points,j*3);
        boite.expandByPoint(p);
      }
      triangles.push({boite:boite.expandByScalar(marge),points});
    }
    return triangles;
  }
  const triangles=decouper(geometrie,true),sections=[];
  // Un test de proximité par tronçon de rivière avant de parcourir les
  // triangles des méandres et des fossés proches.
  for(const geo of biefs){
    const faces=decouper(geo,false);
    for(let i=0;i<faces.length;i+=24){
      const boite=new T.Box3(),lot=faces.slice(i,i+24);
      for(const face of lot)boite.union(face.boite);
      sections.push({boite,lot});
    }
  }
  const cadre=new T.Frustum(), vp=new T.Matrix4();
  // Découpage de Sutherland-Hodgman. Chaque plan ajoute au plus un
  // sommet aux trois initiaux. Aucun tampon alloué pendant la balade.
  const a=new Float64Array(27),b=new Float64Array(27);
  function coupe(points){
    let n=9,src=points,dest=a;
    for(const plan of cadre.planes){
      const {x:nx,y:ny,z:nz}=plan.normal,c=plan.constant+marge;
      let u=src[n-3],v=src[n-2],w=src[n-1],du=nx*u+ny*v+nz*w+c,k=0;
      for(let j=0;j<n;j+=3){
        const x=src[j],y=src[j+1],z=src[j+2],dx=nx*x+ny*y+nz*z+c;
        if((du<0)!==(dx<0)){
          const t=du/(du-dx);
          dest[k++]=u+t*(x-u);
          dest[k++]=v+t*(y-v);
          dest[k++]=w+t*(z-w);
        }
        if(dx>=0){dest[k++]=x;dest[k++]=y;dest[k++]=z;}
        u=x;v=y;w=z;du=dx;
      }
      if(!k)return false;
      n=k;src=dest;dest=src===a?b:a;
    }
    relever(src,n);
    return true;
  }
  // X de la caméra en miroir, avant la perturbation des vaguelettes.
  // Une réflexion horizontale conserve le cadre en inversant sa droite.
  // Ne diviser par W qu'après découpage par le plan proche.
  let gauche,droite,ancienne,avantG,avantD;
  function relever(src,n){
    const m=vp.elements;
    for(let i=0;i<n;i+=3){
      const x=src[i],y=src[i+1],z=src[i+2];
      const w=m[3]*x+m[7]*y+m[11]*z+m[15];
      if(w<=0){gauche=avantG=0;droite=avantD=1;return;}
      const u=.5-.5*(m[0]*x+m[4]*y+m[8]*z+m[12])/w;
      gauche=Math.min(gauche,u);
      droite=Math.max(droite,u);
      if(ancienne){
        // Coordonnées du miroir du lac (x,-z,-y), comme dans courant.js.
        const q=ancienne;
        const wa=q[3]*x-q[7]*z-q[11]*y+q[15];
        if(wa<=0){avantG=0;avantD=1;continue;}
        const ua=(q[0]*x-q[4]*z-q[8]*y+q[12])/wa;
        avantG=Math.min(avantG,ua);
        avantD=Math.max(avantD,ua);
      }
    }
  }
  const controle=new T.Matrix4();
  voir.cadreValide=camera=>camera.projectionMatrix.elements[8]===0&&
    controle.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).equals(vp);
  let dernier=0;
  function plein(){
    if(gauche>=.04||droite<=.96)return false;
    gauche=avantG=0;droite=avantD=1;
    return true;
  }
  function voir(camera,texture){
    vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    cadre.setFromProjectionMatrix(vp,camera.coordinateSystem,camera.reversedDepth);
    gauche=avantG=1;droite=avantD=0;
    ancienne=texture?.elements;
    const depart=dernier;
    let visible=false;
    voir.ondes=.026;
    for(let i=0;i<triangles.length;i++){
      const k=(depart+i)%triangles.length,{boite,points}=triangles[k];
      if(cadre.intersectsBox(boite)&&coupe(points)){
        if(!visible)dernier=k;
        visible=true;
        if(plein())break;
      }
    }
    if(camera.position.y>0&&!plein()){
      dehors:for(const {boite,lot} of sections){
        if(boite.distanceToPoint(camera.position)>PORTEE_BIEF||!cadre.intersectsBox(boite))continue;
        for(const face of lot){
          if(face.boite.distanceToPoint(camera.position)>PORTEE_BIEF||!cadre.intersectsBox(face.boite))continue;
          if(coupe(face.points)){
            visible=true;
            voir.ondes=.045;
            if(plein())break dehors;
          }
        }
      }
    }
    voir.gauche=T.MathUtils.clamp(gauche,0,1);
    voir.droite=T.MathUtils.clamp(droite,0,1);
    voir.avantG=T.MathUtils.clamp(avantG,0,1);
    voir.avantD=T.MathUtils.clamp(avantD,0,1);
    return visible;
  }
  return voir;
}

// Le miroir garde ses dimensions et sa grille de pixels. Ne remplir
// que les colonnes susceptibles d'être lues par l'eau. Le décalage
// horizontal est borné à 2,6 % sur le lac et 4,5 % dans les bras.
export function fenetreMiroir(cible,champ){
  let gauche=0,droite=1;
  function reutilisable(camera){
    if(gauche===0&&droite===1)return true;
    const marge=champ.ondes+2/cible.width;
    return champ.cadreValide(camera)&&
      (gauche===0||champ.avantG>=gauche+marge)&&
      (droite===1||champ.avantD<=droite-marge);
  }
  function cadrer(camera){
    const w=cible.width;
    let a=0,b=w;
    if(champ.cadreValide(camera)){
      a=Math.max(0,8*Math.floor((w*(champ.gauche-champ.ondes-.022)-3)/8));
      b=Math.min(w,8*Math.ceil((w*(champ.droite+champ.ondes+.022)+3)/8));
      if(b-a>.91*w||a>=b){a=0;b=w;}
    }
    cible.viewport.set(a,0,b-a,cible.height);
    gauche=a/w;droite=b/w;
  }
  return {cadrer,reutilisable};
}

// Réservé aux lots statiques de même finition en coordonnées monde.
// La vue et son reflet peuvent réunir des quartiers différents.
const secteurs=new WeakSet();
export function secteursFixes(maillages){
  for(const o of maillages)secteurs.add(o);
  indexCommun(maillages.map(o=>o.geometry));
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
  for (const cle of Array.from(lots.keys()).sort((a,b)=>a-b)) {
    const {indices,boite}=lots.get(cle);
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
  secteursFixes(groupe.children);
  return groupe;
}

// L'échelle vaut la taille du rayon projeté dans le tampon de rendu.
// Écarter les accessoires devenus ponctuels (taquets, haubans, petits
// jeux, quincaillerie). Ne pas toucher aux obstacles ni à la simulation.
// Deux seuils évitent un va-et-vient sur la limite d'un pixel.
export function petitsObjets(racines,low,regroupes) {
  const lots = [];
  for (const racine of racines) racine.traverse(o=>{
    if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh || !o.frustumCulled ||
        o.geometry.isInstancedBufferGeometry || o.material?.transparent || o.children.length ||
        o.material?.colorWrite===false || o.name==='masque-eau' || regroupes?.has(o)) return;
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
