// Regrouper les triangles déjà retenus par le cadrage sans recopier
// d'indices à chaque image. Un trou ou un changement de niveau arrête
// la série. Les deux caméras ont des plages de dessin indépendantes.
import * as T from 'three';

const emplacements=new WeakMap();

export function indexCommun(geometries){
  if(!geometries)return;
  let taille=0;
  for(const g of geometries)if(g?.boundingBox)taille+=g.index.count;
  if(!taille)return;
  const index=new T.BufferAttribute(new Uint32Array(taille),1);
  let debut=0;
  for(const g of geometries){
    if(!g?.boundingBox)continue;
    const fin=debut+g.index.count;
    index.array.set(g.index.array,debut);
    // Garder les vues individuelles pour les mesures du terrain.
    g.setIndex(new T.BufferAttribute(index.array.subarray(debut,fin),1));
    emplacements.set(g,{index,debut,fin});
    debut=fin;
  }
}

export function plagesDeDessin(){
  const geometries=new WeakMap(),etats=[];
  let n=0;
  function plage(g,index){
    // Une géométrie réutilisée par départ de plage et par caméra. Seul
    // le nombre de triangles à dessiner varie, jamais le tampon du GPU.
    let p=geometries.get(g);
    if(!p){
      p=new T.BufferGeometry();
      p.setIndex(index);
      for(const [nom,v] of Object.entries(g.attributes))p.setAttribute(nom,v);
      p.boundingSphere=new T.Sphere();
      geometries.set(g,p);
    }
    p.boundingSphere.copy(g.boundingSphere);
    return p;
  }
  function appliquer(){
    for(let i=0;i<n;i++){
      const {o,dessin}=etats[i];
      if(dessin)o.geometry=dessin;
      else o.layers.mask=0;
    }
  }
  function retablir(){
    for(let i=0;i<n;i++){
      const {o,g,masque}=etats[i];
      o.geometry=g;
      o.layers.mask=masque;
    }
  }
  function preparer(tuiles){
    n=0;
    let suite=null,fin=0;
    for(const o of tuiles){
      if(!o.visible)continue;
      const g=o.geometry,t=emplacements.get(g);
      if(!t)continue;
      const e=etats[n]??(etats[n]={});
      n++;
      e.o=o;e.g=g;e.masque=o.layers.mask;
      if(suite&&suite.index===t.index&&t.debut===fin){
        e.dessin=null;
        suite.drawRange.count+=g.index.count;
        suite.boundingSphere.union(g.boundingSphere);
      }else{
        suite=e.dessin=plage(g,t.index);
        suite.setDrawRange(t.debut,g.index.count);
      }
      fin=t.fin;
    }
    appliquer();
  }
  return {preparer,appliquer,retablir};
}
