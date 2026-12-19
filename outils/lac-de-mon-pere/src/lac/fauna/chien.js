// Chien de promenade. Repère du maître, en mètres, museau vers +Z.
// Un seul maillage articulé par animal, patrons partagés entre les sorties.
import * as T from 'three';

const {sin,cos,hypot,sqrt,PI}=Math, tour=2*PI;
const {clamp,smoothstep}=T.MathUtils;
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const robes=[
  // dos, flanc, poitrail, oreilles, bout des pattes, collier
  [0xad6330,0xe2a666,0xf5ddb4,0x985424,0xf3cb98,0x175f68],
  [0x211e20,0x3e3736,0xcac0b2,0x242126,0x51403a,0xc74934],
  [0x50342b,0x945639,0xf0dfc9,0x402725,0xe4ccaf,0x36688b],
  [0xc59b68,0xecd5aa,0xfff0d7,0xb9824a,0xf7e4c4,0xa12e28],
  [0x353236,0xb18a62,0xf0e3ce,0x413331,0xcfa77a,0xac3930],
];
export const nombreRobes=robes.length;
const repos=[v(0,.437,0),v(0,.49,.21),v(0,.593,.324),
  v(-.058,.645,.325),v(.058,.645,.325),v(0,.477,-.244),v(0,.405,-.382)];
const membres=[];
for(const avant of [true,false])for(const cote of [-1,1]){
  const x=cote*(avant?.074:.071),i=repos.length;
  // Épaule, coude, carpe et pied. Hanche, grasset, jarret et pied.
  if(avant)repos.push(v(x,.452,.237),v(x,.286,.129),v(x,.097,.192),v(x,.026,.22));
  else repos.push(v(x,.443,-.196),v(x,.298,-.077),v(x,.145,-.245),v(x,.026,-.213));
  membres.push({i,avant,cote,phase:(cote<0?.5:0)+(avant?0:.19)});
}
const segments=repos.map((p,i)=>i+1<repos.length?repos[i+1].clone().sub(p).normalize():null);

function patron(robe,leger){
  const [dos,flanc,blanc,oreille,chaussette,sangle]=robes[robe].map(c=>new T.Color(c));
  const fonce=new T.Color(0x231c1c),noir=new T.Color(0x121115),cuir=new T.Color(0x35292a);
  const c=new T.Color(),basePoil=new T.Color(),positions=[],indices=[],teintes=[],os=[],poids=[];
  const n=leger?12:20, m=leger?8:12;
  // Anneaux de section elliptique. Les deux os voisins partagent une
  // couronne de sommets à chaque pli, sans séparation du coude ou du jarret.
  function volume(profils,N,axe,base,col,x0=0){
    let debut=positions.length/3;
    const sens=(profils.at(-1)[0]-profils[0][0])*(axe==='y'?1:-1)>0;
    for(let i=0;i<profils.length;i++){
      const [a,b,rx,ry,art=base,sec=art,w=0,ox=x0]=profils[i];
      for(let j=0;j<N;j++){
        const s=sin(tour*j/N),f=cos(tour*j/N);
        const x=ox+rx*f,y=axe==='y'?a:b+ry*s,z=axe==='y'?b+ry*s:a;
        positions.push(x,y,z);os.push(art,sec,0,0);poids.push(1-w,w,0,0);
        const teinte=typeof col==='function'?col(x,y,z,s,i):col;
        teintes.push(teinte.r,teinte.g,teinte.b);
        if(!i)continue;
        const u=debut-N+j,r=debut-N+(j+1)%N;
        if(sens)indices.push(u,u+N,r,r,u+N,r+N);
        else indices.push(u,r,u+N,r,r+N,u+N);
      }
      debut+=N;
    }
  }
  function ovale(x,y,z,rx,ry,rz,art,col,N=m){
    volume([-.999,-.72,0,.72,.999].map(t=>{
      const r=Math.abs(t)>.99?0:sqrt(1-t*t);
      return [z+rz*t,y,rx*r,ry*r];
    }),N,'z',art,col,x);
  }
  // Croupe, creux des reins, côtes et sternum. Éclaircir le poitrail
  // et assombrir le manteau dans le prolongement de la nuque.
  function pelage(x,y,z){
    const selle=smoothstep(y-.031*sin(z*12+.4)-.22*Math.abs(x),.398,.55);
    return c.copy(flanc).lerp(dos,selle).lerp(blanc,
      smoothstep(z-1.6*Math.abs(x)-.85*(y-.42),.085,.27)*.9);
  }
  volume([[-.293,.427,0,0],[-.278,.435,.047,.061],[-.249,.435,.083,.086],
    [-.195,.438,.098,.097],[-.127,.442,.093,.092],[-.074,.44,.087,.089],
    [-.014,.429,.092,.104],[.052,.417,.108,.122],[.123,.407,.115,.14],
    [.181,.405,.113,.148],[.228,.41,.098,.137],[.275,.423,.077,.11],
    [.301,.432,.051,.081],[.32,.448,0,0]],n,'z',0,pelage);
  volume([[.336,.223,.062,.047,0],[.408,.22,.094,.084,0],
    [.464,.222,.098,.098,0,1,.26],[.506,.23,.094,.105,0,1,.68],
    [.545,.261,.079,.089,1],[.58,.294,.069,.076,1,2,.22],
    [.61,.328,.065,.065,1,2,.7],[.628,.346,.039,.037,2]],n,'y',1,
    (x,y,z,s)=>c.copy(flanc).lerp(dos,smoothstep(-s,.1,.95)).lerp(blanc,smoothstep(s,.35,.92)));
  // La sangle suit le plan incliné du cou. Sur le dessus, un anneau
  // métallique sert aussi de point d'attache à la laisse.
  const colDeb=positions.length/3;
  volume([[-.016,0,.074,.069],[-.016,0,.086,.089],[-.012,0,.087,.09],
    [.012,0,.08,.08],[.016,0,.079,.078],[.016,0,.07,.07]],
    n+4,'y',1,sangle);
  for(let j=colDeb*3;j<positions.length;j+=3){
    const y=positions[j+1],z=positions[j+2];
    positions[j+1]=.556+.82*y-.572*z;positions[j+2]=.283+.572*y+.82*z;
  }
  const metal=new T.Color(0xc69c52);
  ovale(0,.605,.21,.012,.012,.01,1,metal);
  ovale(0,.485,.348,.014,.017,.005,1,metal);
  ovale(0,.497,.35,.006,.014,.005,1,metal);
  for(const cote of [-1,1])ovale(.084*cote,.556,.283,.003,.004,.004,1,metal,6);
  // Stop, joues et chanfrein. Truffe, commissure et mandibule ont
  // des teintes indépendantes de la robe, même sur les chiens noirs.
  volume([[.261,.616,0,0],[.28,.619,.046,.054],[.312,.619,.073,.075],
    [.346,.618,.081,.079],[.376,.614,.078,.077],[.399,.609,.07,.07],
    [.416,.602,.062,.058],[.43,.596,.054,.042],[.45,.592,.048,.036],
    [.489,.588,.043,.033],[.513,.586,.038,.029],[.527,.586,.024,.021],[.533,.59,0,0]],
    n,'z',2,(x,y,z,s)=>c.copy(flanc).lerp(dos,.58*smoothstep(y,.6,.694))
      .lerp(robe===4?cuir:blanc,smoothstep(z,.398,.471)*(.82-.15*s))
      .lerp(fonce,.41*smoothstep(z,.487,.533)));
  volume([[.389,.567,.042,.024],[.427,.551,.045,.02],[.473,.546,.034,.013],[.505,.55,.027,.009],
    [.511,.553,0,0]],m,'z',2,(x,y,z,s)=>s>.1?fonce:blanc);
  ovale(0,.558,.468,.04,.011,.05,2,fonce);
  ovale(0,.603,.523,.029,.019,.016,2,cuir);
  for(const cote of [-1,1]){
    ovale(.013*cote,.606,.535,.007,.005,.004,2,noir,6);
    ovale(.046*cote,.631,.412,.012,.011,.01,2,fonce);
    ovale(.048*cote,.632,.417,.009,.008,.007,2,new T.Color(0x4c2b16),8);
    ovale(.05*cote,.633,.42,.006,.006,.005,2,noir,7);
    ovale(.052*cote,.636,.424,.0022,.0023,.0018,2,new T.Color(0xfff5dc),5);
    ovale(.043*cote,.645,.401,.018,.007,.01,2,robe===4?flanc:dos);
    const e=cote<0?3:4;
    if(robe===4){
      volume([[.625,.326,.016,.028,2,2,0,.042*cote],[.65,.325,.03,.046,2,e,.16,.052*cote],
        [.675,.324,.027,.044,e,2,.28,.058*cote],[.705,.32,.021,.033,e,e,0,.067*cote],
        [.738,.316,.012,.015,e,e,0,.075*cote],[.751,.313,0,0,e,e,0,.077*cote]],m,'y',e,
        (x,y,z,s)=>c.copy(oreille).lerp(dos,smoothstep(y,.71,.75)).lerp(flanc, .53*smoothstep(s,.36,.91)));
    }else{
      volume([[.674,.33,0,0,2,2,0,.049*cote],[.663,.33,.021,.036,2,e,.24,.064*cote],
        [.642,.327,.023,.049,2,e,.63,.074*cote],[.604,.326,.016,.045,e,e,0,.087*cote],
        [.568,.313,.013,.037,e,e,0,.091*cote],[.545,.31,.008,.02,e,e,0,.094*cote],
        [.538,.31,0,0,e,e,0,.094*cote]],m,'y',e,(x,y)=>c.copy(oreille).lerp(fonce,.38*smoothstep(.633-y,0,.09)));
    }
  }
  // Queue effilée en deux segments souples.
  volume([[-.219,.473,.026,.032,0],[-.267,.478,.032,.031,0,5,.64],[-.309,.466,.03,.035,5],
    [-.35,.438,.028,.032,5,6,.22],[-.389,.402,.025,.029,5,6,.57],
    [-.43,.371,.021,.024,6],[-.475,.353,.016,.018,6],[-.512,.354,.009,.012,6],[-.534,.358,0,0,6]],
    m,'z',5,(x,y,z,s)=>c.copy(dos).lerp(flanc,.72*smoothstep(-s,-.28,.91))
      .lerp(blanc,robe===2?smoothstep(-z,.427,.505):0));
  const racines=[];
  for(const {i,avant,cote} of membres){
    const x=repos[i].x,z=repos[i+3].z;
    const profil=avant?[
      [.514,.205,.008,.019,0,0,0,cote*.04],[.483,.212,.04,.055,0,i,.25,cote*.064],
      [.444,.213,.049,.07,i,0,.48],[.404,.205,.052,.074,i,0,.19],[.369,.185,.049,.066,i],
      [.327,.157,.04,.049,i,i+1,.12],[.286,.129,.033,.036,i,i+1,.5],
      [.249,.141,.029,.032,i,i+1,.91],[.204,.158,.024,.028,i+1],
      [.146,.179,.019,.022,i+1],[.112,.189,.02,.023,i+1,i+2,.16],
      [.097,.192,.022,.024,i+1,i+2,.56],[.075,.2,.018,.018,i+2]
    ]:[
      [.51,-.186,.01,.024,0,0,0,cote*.036],[.489,-.189,.033,.062,0,i,.18,cote*.061],
      [.458,-.189,.05,.077,i,0,.61],[.429,-.182,.055,.09,i,0,.29],[.39,-.159,.058,.094,i],
      [.345,-.13,.052,.08,i,i+1,.07],[.301,-.087,.041,.053,i,i+1,.43],
      [.263,-.112,.036,.047,i,i+1,.84],[.221,-.157,.029,.042,i+1],
      [.18,-.204,.023,.031,i+1],[.159,-.23,.021,.03,i+1,i+2,.16],
      [.145,-.245,.021,.027,i+1,i+2,.53],[.129,-.242,.019,.023,i+1,i+2,.93],[.112,-.235,.017,.021,i+2],[.076,-.231,.016,.019,i+2]
    ];
    profil.push([.05,z-.009,.021,.021,i+2,i+3,.22],[.033,z,.024,.027,i+2,i+3,.76],[.016,z,.02,.022,i+3]);
    racines.push({debut:positions.length/3,avant,cote});
    volume(profil,m,'y',i,(a,y,b,s)=>c.copy(flanc).lerp(dos,.48*smoothstep(y,.27,.54))
      .lerp(chaussette,1-smoothstep(y,.062,robe===2?.18:.112))
      .lerp(basePoil.copy(flanc).lerp(dos,smoothstep(y-.031*sin(b*12+.4)-.22*Math.abs(a),.398,.55)),smoothstep(y,.33,.442)),x);
    // Talon arrondi, quatre doigts en arc, les deux centraux un peu
    // plus longs. Surface d'appui aplatie, sans sphère sous le sol.
    volume([[.053,z-.003,.016,.015],[.04,z+.004,.026,.027],[.026,z+.012,.033,.037],
      [.012,z+.013,.032,.039],[.002,z+.013,.029,.036],[0,z+.012,0,0]],m,'y',i+3,chaussette,x);
    for(const d of [-1.5,-.5,.5,1.5]){
      const zz=z+.047-.009*Math.abs(d);
      ovale(x+d*.014,.016,zz,.0105,.015,.021,i+3,chaussette,leger?5:7);
      if(!leger)ovale(x+d*.014,.009,zz+.018,.004,.004,.006,i+3,cuir,5);
    }
  }
  const g=new T.BufferGeometry();
  g.setIndex(indices);
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new T.Float32BufferAttribute(teintes,3));
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(os,4));
  g.setAttribute('skinWeight',new T.Float32BufferAttribute(poids,4));
  g.computeVertexNormals();
  // La lumière suit le galbe de la cage thoracique jusque sur les
  // omoplates et les hanches, même si les cuisses coulissent dessus.
  const normale=v(),surface=v();
  for(const {debut,avant,cote} of racines){
    for(let j=debut;j<debut+6*m;j++){
      const y=positions[j*3+1],z=positions[j*3+2];
      surface.set(cote,(y-(avant?.403:.438))*(avant?6.2:11),avant?(z-.138)*4:(z+.161)*4).normalize();
      normale.fromBufferAttribute(g.attributes.normal,j).lerp(surface,.91*smoothstep(y,.315,.453)).normalize();
      g.attributes.normal.setXYZ(j,normale.x,normale.y,normale.z);
    }
  }
  return g;
}

// Les os sont pilotés dans le même repère. La chaîne de chaque membre
// rejoint un appui fixé sur la chaussée, même lorsque le maître tourne.
const ancrage=v(0,.605,.21),direction=v(),flexion=v();
function attacher(point,origine,bone,out){
  return out.copy(point).sub(origine).applyQuaternion(bone.quaternion).add(bone.position);
}

export function chenil(leger=false){
  const patrons=[],mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.88});
  function modele(i){
    return patrons[i]??=patron(i,leger);
  }
  function creer(){
    const groupe=new T.Group();
    groupe.name='Chien';
    const corps=new T.SkinnedMesh(modele(0),mat);
    corps.name='Chien en laisse';
    const os=repos.map(p=>{
      const b=new T.Bone();b.position.copy(p);corps.add(b);return b;
    });
    corps.bind(new T.Skeleton(os));
    corps.boundingSphere=new T.Sphere(v(0,.37,0),.81);
    corps.receiveShadow=true;
    groupe.add(corps);
    const pattes=membres.map(({i,cote,avant,phase})=>({
      i,avant,cote,phase,plante:false,fixe:v(),contact:v(),correction:v()
    }));
    return {groupe,corps,os,pattes,anneau:v(),dernier:v(),initialise:false,cycle:0,elan:0};
  }
  function habiller(C,num,k,decal){
    C.corps.geometry=modele(num);
    C.groupe.scale.setScalar(k);
    C.cycle=decal%1;
    C.initialise=false;
    C.elan=0;
  }
  return {creer,habiller};
}

// Déterminer le coude ou le grasset dans le plan de la foulée.
// Les deux se plient en sens opposé. En extension, l'omoplate avance
// légèrement avec le bras au lieu de tendre la patte comme une tige.
function articuler(p,b){
  const {i,avant}=p;
  const haut=b[i].position,pli=b[i+1].position,bas=b[i+2].position;
  const a=repos[i].distanceTo(repos[i+1]),l=repos[i+1].distanceTo(repos[i+2]);
  direction.subVectors(bas,haut);
  const d=Math.max(.001,direction.length());
  direction.multiplyScalar(1/d);
  const long=Math.min(d,a+l-.002);
  if(d>long)haut.addScaledVector(direction,d-long);
  const u=(a*a-l*l+long*long)/(2*long);
  flexion.set(0,direction.z,-direction.y).normalize();
  pli.copy(haut).addScaledVector(direction,u)
    .addScaledVector(flexion,(avant?-1:1)*sqrt(Math.max(0,a*a-u*u)));
  for(let j=i;j<i+3;j++){
    direction.subVectors(b[j+1].position,b[j].position).normalize();
    b[j].quaternion.setFromUnitVectors(segments[j],direction);
  }
}

const foulee=.70,appui=.56;
export function marcherChien(C,dt,temps,phase,vitesse,sol,proche=true){
  const {groupe:g,os:b}=C,centre=g.position,k=g.scale.x;
  const dx=centre.x-C.dernier.x,dz=centre.z-C.dernier.z;
  const distance=hypot(dx,dz)/k;
  const reprise=!C.initialise||distance>.34||dt>.22;
  const pas=reprise?vitesse*dt/k:distance;
  const allure=dt>0?clamp(pas/(.73*dt),0,1):C.elan;
  C.elan=reprise?allure:C.elan+(allure-C.elan)*(-Math.expm1(-dt*13));
  C.cycle=(C.cycle+pas/foulee)%1;
  C.dernier.copy(centre);C.initialise=true;
  const a=sin(g.rotation.y),c=cos(g.rotation.y);
  const elan=C.elan,bal=C.cycle*tour,t=temps+phase;
  // Le bassin accompagne les appuis. La tête reste plus stable que le
  // poitrail, les pavillons et l'extrémité de la queue suivent avec retard.
  const avant=proche?sol(centre.x+.22*k*a,centre.z+.22*k*c):centre.y;
  const arriere=proche?sol(centre.x-.212*k*a,centre.z-.212*k*c):centre.y;
  const pente=clamp(Math.atan2(avant-arriere,.432*k),-.31,.31);
  const base=clamp(((avant+arriere)*.5-centre.y)/k,-.058,.058);
  const rebond=.009*sin(2*bal-.32)*elan;
  b[0].position.set(.006*sin(bal)*elan,.437+base+rebond+.002*sin(3.2*t),0);
  b[0].rotation.set(-pente+.026*sin(2*bal+.3)*elan,.032*sin(bal-.41)*elan,.026*cos(bal)*elan);
  attacher(repos[1],repos[0],b[0],b[1].position);
  b[1].rotation.set(-pente*.64+.037*sin(bal*2-.65)*elan,.05*sin(2.2*t),0);
  attacher(repos[2],repos[1],b[1],b[2].position);
  b[2].rotation.set(.047*sin(2*bal-1.13)*elan+.04*sin(t*2.7)-.32*pente,
    .143*sin(1.43*t)+.047*cos(bal)*elan,.033*cos(2*t));
  for(let j=3;j<=4;j++){
    attacher(repos[j],repos[2],b[2],b[j].position);
    b[j].quaternion.copy(b[2].quaternion);
    b[j].rotateX(.134*sin(2*bal-2.1)*elan);
    b[j].rotateZ((j===3?-1:1)*(.064+.084*cos(2*bal-1.6))*elan);
  }
  attacher(repos[5],repos[0],b[0],b[5].position);
  const battement=6.8*t+.44*sin(1.86*t);
  b[5].rotation.set(.13+.12*sin(2.6*t)-.56*pente,.26*sin(battement),0);
  attacher(repos[6],repos[5],b[5],b[6].position);
  b[6].rotation.set(.16+.13*sin(2.6*t-.53),.53*sin(battement-.62),0);
  for(const p of C.pattes){
    const {avant,i,cote}=p;
    const u=(C.cycle+p.phase)%1,air=u>=appui;
    const w=clamp((u-appui)/(1-appui),0,1),h=sin(PI*w)**2*elan;
    const avance=foulee*(.5*appui-u+smoothstep(w,0,1));
    const pied=b[i+3].position,poignet=b[i+2].position;
    const r=repos[i+3];
    pied.set(r.x+.009*cote*h,0,r.z+avance);
    // Garder le pied en coordonnées monde pendant l'appui. Relâcher
    // progressivement cette correction lorsque les doigts quittent le sol.
    const wx=centre.x+k*(c*pied.x+a*pied.z),wz=centre.z+k*(c*pied.z-a*pied.x);
    if(reprise||(!p.plante&&!air)){
      p.fixe.set(wx,0,wz);p.correction.set(0,0,0);
    }
    if(!air){
      const ex=(p.fixe.x-wx)/k,ez=(p.fixe.z-wz)/k;
      p.correction.set(clamp(c*ex-a*ez,-.062,.062),0,clamp(a*ex+c*ez,-.076,.076));
    }
    p.plante=!air;
    if(air&&!reprise){
      // L'appui peut se terminer dans une courbe.
      if(w>0)p.correction.multiplyScalar(Math.exp(-dt*17));
    }
    pied.add(p.correction);
    const X=centre.x+k*(c*pied.x+a*pied.z),Z=centre.z+k*(c*pied.z-a*pied.x);
    const niveau=proche?sol(X,Z):centre.y;
    const hauteur=clamp((niveau-centre.y)/k,-.16,.16);
    const souleve=(avant?.089:.073)*h;
    pied.y=r.y+hauteur+souleve;
    p.contact.set(X,centre.y+k*(hauteur+souleve),Z);
    b[i+3].rotation.x=(avant?.83:.55)*h*(1.4-1.95*w);
    // Carpe court et pliable à l'avant, long métatarse oblique à l'arrière.
    const inclinaison=(avant?.375:.262)-(avant?1.17:.36)*h-(avant?.66:1.55)*avance;
    const longueur=repos[i+2].distanceTo(r);
    poignet.set(pied.x,pied.y+longueur*cos(inclinaison),pied.z-longueur*sin(inclinaison));
    attacher(repos[i],repos[0],b[0],b[i].position);
    b[i].position.z+=(avant?.25:.05)*avance;
    articuler(p,b);
  }
  attacher(ancrage,repos[1],b[1],C.anneau);
  const {x,y,z}=C.anneau;
  C.anneau.set(centre.x+k*(x*c+z*a),centre.y+k*y,centre.z+k*(z*c-x*a));
}
