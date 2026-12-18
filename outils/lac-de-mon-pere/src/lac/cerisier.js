// Le cerisier qui porte la balançoire. Les axes principaux sont décrits
// en mètres depuis le pied. La branche de suspension fait partie du
// tronc et les deux boucles en épousent la section.
import * as T from 'three';
import {weatherUniforms,saisonGLSL} from './precip.js';
import {monde} from './maison-bleue.js';

const V=(x,y,z)=>new T.Vector3(x,y,z), TAU=Math.PI*2;
const origine=[-774.3,-234.4];
const col=h=>new T.Color(h);

// Bouquet de limbes pliés le long de la nervure. La courbure en bout
// fait retomber les feuilles sous les branches sans les tourner vers l'œil.
function rameau(low) {
  const pos=[],uv=[],faces=[],normales=[],couleur=[];
  for(let i=0;i<8;i++){
    const a=2.4*i,r=V(Math.cos(a),0,Math.sin(a));
    const k=V(-r.z,0,r.x),h=i*.016, ray=.119+.029*Math.sin(13.71*i);
    const pt=(t,l)=>{
      const p=r.clone().multiplyScalar(t*ray).addScaledVector(k,l*.039);
      p.y=h-.143*t*t+.004*t-Math.abs(l)*.017;
      const n=r.clone().multiplyScalar(t*.83).addScaledVector(k,l*.316);
      n.y=.75; n.normalize();
      pos.push(...p.toArray()); normales.push(...n.toArray()); uv.push(l,t);
      const f=(.72+.35*Math.cos(2.27*i))*(.791+.29*t);
      couleur.push(.91*f,f,f);
    };
    const f=pos.length/3;
    pt(0,0);
    if(low) {
      // Même branche, quatre sommets par limbe au lieu de huit.
      // Garder l'envergure et les nervures du premier plan.
      pt(.46,-1.23);pt(.46,1.23);pt(1,0);
      faces.push(f,f+1,f+3,f,f+3,f+2);
      continue;
    }
    for(const t of [.35,.67])for(const l of [-1,0,1])pt(t,t<.5?l:.84*l);
    pt(1,0);
    faces.push(f,f+1,f+2, f,f+2,f+3, f+1,f+4,f+5, f+1,f+5,f+2,
      f+2,f+5,f+6, f+2,f+6,f+3, f+4,f+7,f+5, f+5,f+7,f+6);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('normal',new T.Float32BufferAttribute(normales,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(couleur,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  // Normales tournées vers le côté éclairé du limbe.
  geo.setIndex(faces.reverse());
  return geo;
}

function feuillage(group,pousses,low){
  const horloge={value:0}, air={value:0};
  const mat=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.71,vertexColors:true});
  const teinte=new T.Color(),forme=rameau(low);
  forme.setAttribute('choix',new T.InstancedBufferAttribute(new Float32Array(pousses.map(p=>p.k)),1));
  const mesh=new T.InstancedMesh(forme,mat,pousses.length);
  const a=new T.Object3D();
  for(let i=0;i<pousses.length;i++){
    const {p,f,k,co}=pousses[i];
    a.position.copy(p);
    a.rotation.set(.66*Math.sin(k*57),k*TAU,.473*Math.cos(k*26));
    a.scale.setScalar(f);a.updateMatrix();
    mesh.setMatrixAt(i,a.matrix);
    mesh.setColorAt(i,teinte.copy(co));
  }
  mesh.name='fruitiers-feuillage';
  mesh.userData.sansContact=true;
  mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});
  for(const m of [mat,mesh.customDepthMaterial]){
    m.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,{saison:weatherUniforms.saison,horloge,air});
      shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
        attribute float choix;
        uniform vec4 saison;
        uniform float horloge,air;
        varying vec3 vLimb;`)
        .replace('#include <begin_vertex>',`#include <begin_vertex>
          vLimb=vec3(uv,choix);
          float actif=1.-smoothstep(.15+.73*choix,.269+.73*choix,saison.w);
          float sway=sin(horloge*1.76+instanceMatrix[3].z*2.7+instanceMatrix[3].x*1.3);
          transformed.x+=(.011+.033*air)*sway*(.66+uv.y);
          transformed.y+=sway*air*.028*uv.y;
          transformed*=actif;`);
      if(m===mat){
        shader.fragmentShader=shader.fragmentShader
          .replace('#include <common>',`#include <common>
          uniform vec4 saison;
          varying vec3 vLimb;
          `+saisonGLSL)
          .replace('#include <color_fragment>',`#include <color_fragment>
            float t=abs(vLimb.x),f=fwidth(t);
            float rib=abs(fract((vLimb.y-.095*t)*9.)-.5);
            float lit=(1.-smoothstep(.002,.059+f,t))*.36+(1.-smoothstep(.012,.14,rib))*.133;
            diffuseColor.rgb=saisonFeuille(diffuseColor.rgb,.28+.69*vLimb.z,saison);
            diffuseColor.rgb*=1.+lit*(1.-smoothstep(.03,.41,f));`)
          .replace('#include <opaque_fragment>',`
            // Une partie de la lumière diffuse traverse le limbe.
            vec3 eclat=irradiance*diffuseColor.rgb*.104;
            outgoingLight+=eclat;
            #include <opaque_fragment>`);
      }
    };
  }
  mesh.computeBoundingSphere();
  group.add(mesh);
  return (time,vent)=>{horloge.value=time;air.value=Math.min(1,.08+.089*(vent||0));};
}

export function fruitiers(B,group,data,{cylAxis,low}) {
  let graine=54871;
  const rnd=()=>((graine=graine*16807%2147483647)/2147483647);
  const [x,z]=origine, y=data.groundAt(x,z);
  const p=(a,b,h)=>V(x+a,y+h,z+b);
  const pousses=[];
  const ecorce=col(0x716359);
  // Section irrégulière orientée perpendiculairement à la tangente.
  // Transporter l'axe du cercle précédent évite de tordre les branches.
  function bois(chaine,n=8){
    let u=V(1,0,0),precedent;
    const lobes=Array.from({length:n},()=>.92+rnd()*.128);
    for(let i=0;i<chaine.length;i++){
      const [m,r]=chaine[i];
      const d=chaine[Math.min(i+1,chaine.length-1)][0].clone().sub(chaine[Math.max(0,i-1)][0]).normalize();
      if(Math.abs(d.dot(u))>.984)u=V(0,0,1);
      const v=d.clone().cross(u).normalize();
      u=v.clone().cross(d).normalize();
      const couronne=[];
      for(let j=0;j<n;j++){
        const a=TAU*j/n;
        const N=u.clone().multiplyScalar(Math.cos(a)).addScaledVector(v,Math.sin(a));
        const q=m.clone().addScaledVector(N,r*lobes[j]*(.96+.071*rnd()));
        couronne.push([q,N]);
      }
      if(precedent){
        const face=(a,b,c)=>B.tri(a[0],b[0],c[0],ecorce,20,...[a,b,c].map(([q])=>[q.x+q.z,q.y]),[a[1],b[1],c[1]]);
        for(let j=0;j<n;j++){
          const k=(j+1)%n;
          face(precedent[j],precedent[k],couronne[k]); face(precedent[j],couronne[k],couronne[j]);
        }
      }
      precedent=couronne;
    }
  }
  const axe=(notes,n)=>bois(notes.map(([a,b,h,r])=>[p(a,b,h),r]),n);
  axe([[0,0,-.17,.392],[-.008,-.014,.055,.302],[-.027,-.04,.392,.236],[-.063,-.082,.785,.248],
    [-.12,-.14,1.116,.209],[-.197,-.222,1.566,.177],[-.186,-.322,2.25,.126],[-.226,-.436,3.151,.092],[-.39,-.54,4.27,.064]],18);
  for(let i=0;i<8;i++){
    const a=TAU*i/8,r=.536+.413*rnd();
    axe([[0,0,.336,.113],[.31*Math.cos(a),.28*Math.sin(a),.017,.085],[r*Math.cos(a),r*Math.sin(a),-.152,.026]],7);
  }
  // Deux grandes fourches et la charpentière presque horizontale.
  axe([[-.05,-.05,.68,.175],[.02,.106,1.26,.158],[.117,.332,2.11,.145],
    [.23,.587,2.782,.128],[.302,.827,3.681,.081],[.51,.923,4.133,.06]],14);
  axe([[0,0,.9,.122],[.234,.09,1.72,.111],[.41,.138,2.56,.082],[.77,-.064,3.25,.071],[1.07,-.24,4.42,.053]],11);
  const suspension=[[-.184,-.294,1.823,.115],[.042,-.61,2.123,.096],[.25,-1.022,2.305,.084],
    [.47,-1.398,2.39,.075],[.643,-2.14,2.423,.059],[.82,-2.994,2.442,.035],[.71,-3.447,2.62,.015]];
  axe(suspension,12);
  const feuille=col(0x698545),jeune=col(0x8da84c);
  function grappe(q,taille,facteur,pigment){
    const l=low?9:15;
    for(let i=0;i<l;i++){
      const a=i*2.39996+rnd(),d=taille*Math.sqrt(rnd());
      const b=q.clone().add(V(d*Math.cos(a),taille*(rnd()-.55)*1.57,d*Math.sin(a)));
      const f=(.58+.74*rnd())*facteur*(low?1.27:1);
      const lum=(.547+.843*rnd())*(.63+.42*T.MathUtils.smoothstep(b.y-y,1.91,5.75));
      pousses.push({p:b,k:rnd(),co:pigment.clone().multiplyScalar(lum),f});
    }
  }
  function branche(source,arrivee,r,pigment,taille=1){
    const milieu=source.clone().lerp(arrivee,.535).add(V((rnd()-.5)*.371,.17*taille,(rnd()-.5)*.362));
    bois([[source,r],[milieu,.71*r],[arrivee,.15*r]],7);
    for(let j=0;j<5;j++){
      const a=2.4*j+rnd();
      const t=milieu.clone().lerp(arrivee,.196*j);
      const vers=t.clone().add(V(.52*Math.sin(a)*taille,(rnd()-.445)*.901*taille,.571*Math.cos(a)*taille));
      bois([[t,.013*taille],[vers,.003*taille]],4);
      grappe(vers,.447*taille,.99*taille,pigment);
      grappe(vers.clone().add(V(.227*Math.sin(a),-.249,.224*Math.cos(a))),.4*taille,1.08*taille,pigment);
    }
  }
  // Couronne haute, portée par les fourches. Conserver un vide sous
  // la branche horizontale à hauteur de tête, au droit du siège.
  for(let i=0;i<25;i++){
    const a=2.399963*i, r=i<6?1.287+1.24*rnd():2.063+1.25*rnd();
    const h=i<6?4.824+1.08*rnd():2.913+1.58*rnd();
    const b=r*Math.sin(a),u=r*Math.cos(a);
    const source=b>.65?p(.27,.699,3.179):u>.5?p(.687,-.023,3.147):p(-.22,-.378,3.016);
    branche(source,p(u,b,h),.052+.017*rnd(),feuille);
  }
  for(const [a,b,h,r] of suspension.slice(4)) {
    branche(p(a,b,h),p(a-.362,b-.16,h+.806),r*.62,feuille,.73);
  }
  // Les deux jeunes arbres devant la façade sud et le sujet dégarni
  // juste derrière les lattes de la rue transversale.
  for(const [u,v,nu] of [[-.992,7.877,false],[2.935,8.489,false],[.978,16.664,true]]){
    const [x,z]=monde(u,v),o=V(x,data.groundAt(x,z),z);
    const pied=(a,b,h)=>o.clone().add(V(a,h,b));
    const tete=pied(.108,.035,1.65);
    bois([[pied(0,0,-.14),.073],[pied(.036,.024,.68),.054],[tete,.04]],9);
    for(let j=0;j<8;j++){
      const a=j*2.4,r=.51+rnd()*.612;
      const u=pied(r*Math.cos(a),r*Math.sin(a),1.947+rnd()*1.196);
      const depart=tete.clone().lerp(o,.08+.328*rnd());
      if(!nu)branche(depart,u,.023,jeune,.676);
      else {
        const mid=depart.clone().lerp(u,.574);
        bois([[depart,.027],[mid,.016],[u,.004]],6);
        for(let j=0;j<4;j++) {
          const n=mid.clone().lerp(u,rnd());
          bois([[n,.009],[n.clone().add(V(rnd()-.5,.343+.242*rnd(),rnd()-.5)),.002]],4);
        }
      }
    }
  }

  // Siège suspendu. Les œillets suivent le même segment que le bois.
  const chanvre=col(0xbbab83),vert=col(0x78b62f),orange=col(0xf37825);
  const tige=(a,b,r,c)=>cylAxis(B,a,b,r,c,0,8);
  const assise=(u,v,h)=>p(.58-u,-1.833+v,h+.455);
  for(const e of [-1,1]){
    const a=suspension[3],b=suspension[4],t=(1.833-e*.237+a[1])/(a[1]-b[1]);
    const q=s=>T.MathUtils.lerp(a[s],b[s],t),m=p(q(0),q(1),q(2));
    const corde=assise(.012,e*.215,.491);
    const cercle=j=>m.clone().add(V(.081*Math.cos(j*Math.PI/6),.084*Math.sin(j*Math.PI/6),0));
    for(let k=0;k<12;k++)tige(cercle(k),cercle(k+1),.012,chanvre);
    tige(cercle(9),corde,.0084,chanvre);
    for(const u of [-.125,.129])tige(corde,assise(u,e*.198,.16),.0077,chanvre);
  }
  const siege=(u,v,h,l,d,H,co)=>{
    const a=assise(u,v,h);
    B.box(a.x,a.y,a.z,l,H,d,0,co);
  };
  siege(0,0,-.055,.374,.428,.059,vert);
  siege(-.175,0,-.016,.043,.41,.317,vert);
  // Ouverture du dossier pour la prise en main, arête supérieure arrondie.
  for(const cote of [-1,1])siege(-.175,.145*cote,.296,.043,.109,.087,vert);
  tige(assise(-.175,-.192,.396),assise(-.175,.192,.396),.031,vert);
  for(const e of [-1,1]){
    siege(.003,.194*e,-.026,.339,.035,.238,vert);
    tige(assise(-.156,.194*e,.212),assise(.164,.194*e,.212),.029,vert);
  }
  tige(assise(.167,-.201,.147),assise(.167,.201,.147),.041,orange);
  siege(.154,0,-.025,.075,.062,.157,orange);
  return feuillage(group,pousses,low);
}
