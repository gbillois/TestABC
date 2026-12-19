import {normalesCompactes} from './compact.js';
// Ouvrages fixes et parc à bateaux. Quand plusieurs planches tiennent dans
// un pixel, ne conserver qu'une peau colorée à l'échelle de la vue.
// Le maillage de promenade et ses contacts restent en place.
import * as T from 'three';

function silhouette(originaux,materiau) {
  const pos=[], couleurs=[];
  const mat=new T.Matrix4(),instance=new T.Matrix4();
  const couleur=new T.Color(),teinte=new T.Color(),peinture=new T.Color();
  const a=new T.Vector3(), b=new T.Vector3(), c=new T.Vector3();
  const ab=new T.Vector3(),ac=new T.Vector3();
  // Déplacement maximum 12,5 cm, soit moins d’un demi-pixel à
  // la première distance de commutation. Préserver les pentes du bois.
  function point(p,attribut,i) {
    p.fromBufferAttribute(attribut,i).applyMatrix4(mat);
    return p.set(Math.round(p.x*6)/6,Math.round(p.y*13)/13,Math.round(p.z*6)/6);
  }
  function ajouter(p,attribut,i) {
    pos.push(p.x,p.y,p.z);
    teinte.copy(couleur);
    if(attribut)teinte.multiply(peinture.fromBufferAttribute(attribut,i));
    couleurs.push(teinte.r,teinte.g,teinte.b);
  }
  for(const {o} of originaux){
    const {index,attributes}=o.geometry;
    const n=index?index.count:attributes.position.count;
    const rgb=o.material.vertexColors?attributes.color:null;
    const copies=o.isInstancedMesh?o.count:1;
    for(let k=0;k<copies;k++){
      mat.copy(o.matrixWorld);
      couleur.copy(o.material.color);
      if(o.isInstancedMesh){
        o.getMatrixAt(k,instance);
        mat.multiply(instance);
        if(o.instanceColor){
          o.getColorAt(k,peinture);
          couleur.multiply(peinture);
        }
      }
      for(let j=0;j<n;j+=3){
        const i0=index?index.getX(j):j,i1=index?index.getX(j+1):j+1,i2=index?index.getX(j+2):j+2;
        point(a,attributes.position,i0);
        point(b,attributes.position,i1);
        if(a.equals(b))continue;
        point(c,attributes.position,i2);
        if(ab.subVectors(b,a).cross(ac.subVectors(c,a)).lengthSq()<1e-8)continue;
        ajouter(a,rgb,i0);
        ajouter(b,rgb,i1);
        ajouter(c,rgb,i2);
      }
    }
  }
  if(!pos.length)return null;
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(couleurs,3));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  const mesh=new T.Mesh(geo,materiau);
  mesh.userData.sansContact=true;
  mesh.visible=false;
  return mesh;
}

export function ouvragesLointains(loisirs,low,plage,garage) {
  const maquettes=new T.Group();
  maquettes.name='ouvrages-lointains';
  const materiau=new T.MeshStandardMaterial({roughness:.84,vertexColors:true,side:T.DoubleSide});
  const inclus=new WeakSet(),lots=[],seulementReflet=[];
  loisirs.add(maquettes);

  function ajouter(nom,maillages,racine,club=false){
    const originaux=maillages.map(o=>({o,masque:o.layers.mask&3}));
    const modele=silhouette(originaux,materiau);
    if(!modele)return;
    if(low)normalesCompactes(modele.geometry);
    modele.name=nom;
    maquettes.add(modele);
    // Le premier affichage peut n'avoir lieu que dans le miroir.
    modele.updateWorldMatrix(true,false);
    for(const {o} of originaux)inclus.add(o);
    lots.push({modele,originaux,sphere:modele.geometry.boundingSphere,racine,club,reflet:false});
  }
  function lot(nom,parties,racine=loisirs){
    const morceaux=[];
    racine.updateWorldMatrix(true,true);
    racine.traverseVisible(o=>{
      const m=o.material;
      if(!o.isMesh||o.isSkinnedMesh||!m?.isMeshStandardMaterial||m.transparent||
          m.alphaTest||m.map||!m.colorWrite||o.geometry.isInstancedBufferGeometry)return;
      for(let parent=o;parent;parent=parent.parent){
        if(!parties.has(parent.name))continue;
        morceaux.push(o);
        break;
      }
    });
    ajouter(nom,morceaux,racine);
  }
  lot('passerelle-lointaine',new Set(['petit-pont']));
  lot('ludolac-lointain',new Set(['ludolac-maquette','equipements-bassins',
    'Ludolac • ouvrages du toboggan','Ludolac • jeux de bassin','grille-ludolac • ouvrages']));
  // Les baies lumineuses du restaurant et les ombrières gardent leurs
  // matériaux. Seuls les mâts, bancs, garde-corps et tuteurs sont réunis.
  lot('mobilier-plage-lointain',new Set(['mobilier-plage']),plage);
  for(const p of garage.places)lot(p.type+'-gare-lointain',new Set([p.obj.name]),p.obj);

  function basculer(lot,loin){
    if(loin===lot.modele.visible)return;
    lot.modele.visible=loin;
    for(const {o,masque} of lot.originaux){
      if(loin)o.layers.mask&=~masque;
      else o.layers.mask|=masque;
    }
  }
  function choisir(camera,h,hReflet=h){
    const m=camera.projectionMatrix.elements;
    // Majorant de la dilatation en périphérie de l'écran. Employer la
    // profondeur du point le plus proche, y compris au grand angle.
    const focale=.5*m[5]*Math.hypot(1,1/m[0],1/m[5]);
    const v=camera.matrixWorldInverse.elements;
    seulementReflet.length=0;
    for(const lot of lots){
      const {modele,racine,sphere,club}=lot;
      // Sous 1/2 pixel pour l'écart de 12,5 cm des coques et
      // 1/4 pour les verrières et rambardes du parc aquatique.
      const densite=club?(low?3.79:2.73):(low?1.82:1.32);
      const distance=focale/densite;
      const minimum=club?(low?125:175):(low?315:490);
      const {x,y,z}=sphere.center;
      const d=-(v[2]*x+v[6]*y+v[10]*z+v[14])-sphere.radius-.125;
      const loin=racine.visible&&d>Math.max(minimum,distance*h)*(modele.visible?1:1.14);
      basculer(lot,loin);
      lot.reflet=loin||racine.visible&&d>Math.max(minimum*.65,distance*hReflet)*(lot.reflet?1:1.14);
      if(!loin&&lot.reflet)seulementReflet.push(lot);
    }
  }
  function reflet(actif){
    for(const lot of seulementReflet)basculer(lot,actif);
  }
  return {choisir,reflet,inclus,ajouter};
}
