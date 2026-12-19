// Ouvrages fixes de la rive est. Quand plusieurs planches tiennent dans
// un pixel, ne conserver qu'une peau colorée à l'échelle de la vue.
// Le maillage de promenade et ses contacts restent en place.
import * as T from 'three';

function silhouette(originaux,materiau) {
  const pos=[], couleurs=[];
  const mat=new T.Matrix4(),instance=new T.Matrix4();
  const couleur=new T.Color(),teinte=new T.Color(),peinture=new T.Color();
  const a=new T.Vector3(), b=new T.Vector3(), c=new T.Vector3();
  const ab=new T.Vector3(),ac=new T.Vector3();
  // Déplacement maximum 12,5 cm, soit moins d'un quart de pixel à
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
  const inclus=new WeakSet(), lots=[];
  function lot(nom,parties,racine=loisirs) {
    const originaux=[];
    racine.updateWorldMatrix(true,true);
    racine.traverseVisible(o=>{
      const m=o.material;
      if(!o.isMesh||o.isSkinnedMesh||!m?.isMeshStandardMaterial||m.transparent||
          m.alphaTest||m.map||!m.colorWrite||o.geometry.isInstancedBufferGeometry)return;
      for(let parent=o;parent;parent=parent.parent){
        if(!parties.has(parent.name))continue;
        originaux.push({o,masque:o.layers.mask&3});
        break;
      }
    });
    const modele=silhouette(originaux,materiau);
    if(!modele)return;
    modele.name=nom;
    maquettes.add(modele);
    for(const {o} of originaux)inclus.add(o);
    lots.push({modele,originaux,sphere:modele.geometry.boundingSphere,racine});
  }
  lot('passerelle-lointaine',new Set(['petit-pont']));
  lot('ludolac-lointain',new Set(['ludolac-maquette','equipements-bassins',
    'Ludolac • ouvrages du toboggan','Ludolac • jeux de bassin','grille-ludolac • ouvrages']));
  // Les baies lumineuses du restaurant et les ombrières gardent leurs
  // matériaux. Seuls les mâts, bancs, garde-corps et tuteurs sont réunis.
  lot('mobilier-plage-lointain',new Set(['mobilier-plage']),plage);
  for(const p of garage.places)lot(p.type+'-gare-lointain',new Set([p.obj.name]),p.obj);
  loisirs.add(maquettes);

  function choisir(camera,h) {
    const focale=.5*h*camera.projectionMatrix.elements[5];
    const distance=Math.max(low?315:490,focale/(low?1.82:1.32));
    for(const {modele,originaux,sphere,racine} of lots){
      // Rétablir les vraies pièces à l'approche ou dès qu'on zoome.
      // Une monture empruntée disparaît aussi de sa place au loin.
      const loin=racine.visible&&sphere.distanceToPoint(camera.position)>distance*(modele.visible?1:1.14);
      if(loin===modele.visible)continue;
      modele.visible=loin;
      for(const {o,masque} of originaux){
        if(loin)o.layers.mask&=~masque;
        else o.layers.mask|=masque;
      }
    }
  }
  return {choisir,inclus};
}
