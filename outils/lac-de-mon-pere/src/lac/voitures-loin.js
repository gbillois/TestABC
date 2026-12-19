// À l'autre bout du lac les vitres, roues et toits se lisent encore,
// mais les jantes et les poignées sont sous le pixel. Conserver les
// teintes, les inclinaisons et les essieux de la vue de près.
import * as T from 'three';

function silhouettes(places,mat){
  const pos=[],couleurs=[];
  const pneu=new T.Color(0x191b1d),vitre=new T.Color(0x273745);
  const gris=new T.Color(0x92979e),rouge=new T.Color(0x952518);
  function face(col,a,b,c,d){
    for(const v of d?[a,b,c,a,c,d]:[a,b,c]){
      pos.push(v.x,v.y,v.z);
      couleurs.push(col.r,col.g,col.b);
    }
  }
  let longueur=0;
  for(const {modele,pose,couleur} of places){
    const {rear:a,front:b,w,axes}=modele.appuis;
    const {roof,cab,bunk,work,sedan}=modele.carrosserie;
    const p=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(pose);
    longueur=Math.max(longueur,p(b,0,0).distanceTo(p(a,0,0)));
    const tour=(u,v,h,r)=>[p(u,h,-r),p(v,h,-r),p(v,h,r),p(u,h,r)];
    function raccorder(A,B,c){
      for(let i=0;i<4;i++){
        const j=(i+1)%4;
        face(c,A[i],B[i],B[j],A[j]);
      }
    }
    const toit=A=>face(couleur,A[3],A[2],A[1],A[0]);
    const bas=tour(a,b,.274,w*.934);
    face(pneu,...bas);
    const ceinture=tour(a-.02,b+.014,roof?1.12:.841,w);
    raccorder(bas,ceinture,couleur);
    if(roof){
      const habitacle=tour(a,cab+.15,1.12,w);
      const pavillon=tour(a+.056,cab+.113,roof,w-.053);
      raccorder(habitacle,pavillon,couleur);toit(pavillon);
      const f=tour(cab+.15,b-.672,1.263,.904);
      face(couleur,ceinture[1],f[1],f[2],ceinture[2]);
      const haut=tour(cab+.151,b-1.262,2.053,.832);
      raccorder(f,haut,vitre);
      const avanc=tour(cab-.025,b-(bunk?.599:1.168),bunk?roof:2.213,.946);
      raccorder(haut,avanc,couleur);toit(avanc);
      for(const s of [-1,1]){
        const v=(x,h)=>p(x,h,s*.936);
        face(couleur,v(cab,1.12),v(cab,1.269),v(b-.673,1.269),v(b,1.12));
        if(!work){
          const q=(x,h)=>p(x,h,s*w);
          face(vitre,q(a+.87,1.367),q(a+.87,2.039),q(a+2.123,2.039),q(a+2.123,1.367));
        }
      }
    }else{
      const epaule=tour(a*.87,b*.72,.953,w*.94);
      raccorder(ceinture,epaule,couleur);
      const fenetre=tour(a*(sedan?.817:.87),b*.536,.953,w*.94);
      if(sedan)face(couleur,epaule[0],epaule[3],fenetre[3],fenetre[0]);
      face(couleur,fenetre[1],fenetre[2],epaule[2],epaule[1]);
      const haut=tour(a*(sedan?.52:.76),b*.136,1.398,.654);
      raccorder(fenetre,haut,vitre);
      const pavillon=tour(a*(sedan?.476:.72),b*.095,1.486,.634);
      raccorder(haut,pavillon,couleur);toit(pavillon);
    }
    for(const s of [-1,1]){
      const bout=(y,v)=>p(a-.039,y,s*w*v);
      face(rouge,bout(.65,.94),bout(.65,.69),bout(.79,.69),bout(.79,.94));
      const nez=(y,v)=>p(b+.027,y,s*w*v);
      face(gris,nez(.59,.62),nez(.59,.929),nez(.708,.929),nez(.708,.62));
      const r=roof&&!work?.353:.317;
      for(const x of axes){
        const centre=p(x,r,s*(w+.014));
        let prev=p(x,r*2,s*(w+.014));
        for(let i=1;i<=8;i++){
          const t=i*Math.PI/4;
          const q=p(x+r*Math.sin(t),r*(1+Math.cos(t)),s*(w+.014));
          face(pneu,centre,prev,q);
          prev=q;
        }
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(couleurs,3));
  geo.computeVertexNormals();geo.computeBoundingSphere();
  const loin=new T.Mesh(geo,mat);
  loin.name='véhicules lointains';
  loin.userData.vehicules=places.length;
  loin.userData.sansContact=true;
  return {loin,longueur};
}

export function detailVoitures(scene,parkings,low){
  // La voirie et les contacts sont déjà calculés sur la version précise.
  // Les lots se limitent à un parking ou à 36 m d'avenue pour garder le
  // premier plan détaillé jusque dans les virages et aux longues focales.
  const lots=parkings.slice(),rues=new Map();
  scene.traverse(o=>{
    const modele=o.userData;
    if(!modele.carrosserie||!modele.obstacle)return;
    const group=o.parent;
    const k=group.id+':'+Math.floor(o.position.z/36);
    if(!rues.has(k))rues.set(k,{group,places:[],proche:[]});
    const lot=rues.get(k);
    o.updateMatrix();
    // L'emprise de collision reste portée par le groupe, même si la
    // caméra est à l'opposé du joueur. Seuls ses maillages alternent.
    lot.proche.push(...o.children);
    lot.places.push({modele,pose:o.matrix,couleur:new T.Color(modele.carrosserie.color)});
  });
  lots.push(...rues.values());
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.43,metalness:.1});
  for(const lot of lots){
    const {loin,longueur}=silhouettes(lot.places,mat);
    lot.group.add(loin);
    loin.visible=false;
    lot.loin=loin;
    lot.longueur=longueur;
    loin.updateWorldMatrix(true,false);
    lot.volume=loin.geometry.boundingSphere.clone().applyMatrix4(loin.matrixWorld);
  }
  // Le miroir du lac a sa propre résolution. Garder les jantes,
  // rétroviseurs et vitres de près dans la vue principale même si
  // le véhicule tout entier tient sur quelques pixels dans l'eau.
  const reflets=[],retablir=[];
  function choisir(camera,h,hReflet){
    const focale=.5*camera.projectionMatrix.elements[5];
    reflets.length=0;
    for(const lot of lots){
      const {volume,longueur,proche,loin}=lot;
      // L'hystérésis limite les bascules en résolution dynamique.
      const d=volume.distanceToPoint(camera.position);
      const limite=focale*longueur/(low?22:17);
      const distant=d>Math.max(92,limite*h/(loin.visible?1.16:.91));
      lot.reflet=distant||d>Math.max(92,limite*hReflet/(lot.reflet?1.16:.91));
      if(!distant&&lot.reflet)reflets.push(lot);
      if(distant===loin.visible)continue;
      loin.visible=distant;
      for(const o of proche)o.visible=!distant;
    }
  }
  function reflet(actif){
    if(actif){
      for(const {proche,loin} of reflets){
        loin.visible=true;
        for(const o of proche)if(o.visible){
          retablir.push(o);
          o.visible=false;
        }
      }
    }else{
      for(const {loin} of reflets)loin.visible=false;
      for(const o of retablir)o.visible=true;
      retablir.length=0;
    }
  }
  return {choisir,reflet};
}
