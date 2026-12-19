// On récupère la fibre basse du U sur la maquette chargée, en mètres.
// Même courbe pour la coque, l'eau, le corps et la caméra. Le tronçon
// sous le niveau du bassin S est prolongé dans l'axe du dernier élément.
import * as T from 'three';
import {model} from './models.js';
import {flagRig} from './flags.js';
import {escalier,tour} from './escalier-ludolac.js';
const {PI,sin,cos,hypot}=Math;
const V=(...p)=>new T.Vector3(...p);

export function profilGlissiere(g){
  const p=g.attributes.position;
  if(p.count!==251*35)throw Error('Profil du Ludolac à recaler sur la maquette');
  const points=[];
  for(let i=8;i<p.count;i+=35)points.push(V(576+p.getX(i),p.getY(i),603+p.getZ(i)));
  const dernier=points.at(-1),d=dernier.clone().sub(points.at(-2));
  d.y=0;d.normalize();
  for(let i=1;i<=9;i++){
    const t=i*.21;
    const q=dernier.clone().addScaledVector(d,t);
    q.y=dernier.y-.269*t+.007*t*t;
    points.push(q);
  }
  const courbe=new T.CatmullRomCurve3(points);
  courbe.arcLengthDivisions=1024;
  const longueur=courbe.getLength();
  const centre=s=>courbe.getPointAt(T.MathUtils.clamp(s/longueur,0,1));
  const fin=points.at(-1);
  function axe(s){
    if(s<0)return points[0].clone().add(V(-.033,0,.98).multiplyScalar(s));
    if(s>longueur)return fin.clone().addScaledVector(d,s-longueur);
    return centre(s);
  }
  // Décélération dans l'eau traitée séparément de la glissade.
  const temps=[0],vitesses=[1.54];
  let h=points[0].y;
  const pas=longueur/400;
  for(let i=1;i<=400;i++){
    const q=centre(i*pas),v=vitesses[i-1];
    const vitesse=Math.sqrt(Math.max(2.1,v*v+2*(9.81*(h-q.y)-pas*(.207+.027*v*v))));
    temps.push(temps[i-1]+2*pas/(v+vitesse));
    vitesses.push(vitesse);h=q.y;
  }
  const duree=temps.at(-1);
  function distance(t){
    if(t>=duree)return longueur;
    if(t<=0)return 0;
    let a=0,b=temps.length-1;
    while(a+1<b){
      const j=(a+b)>>1;
      if(t<temps[j])b=j;else a=j;
    }
    return pas*(a+(t-temps[a])/(temps[b]-temps[a]));
  }
  return {points,longueur,duree,distance,axe};
}

// Profil transversal balayé par le fil d'eau. Le repère reste vertical,
// y compris au sommet des deux virages à rayon court.
function section(points,i){
  const a=points[Math.max(0,i-1)], b=points[Math.min(points.length-1,i+1)];
  const p=points[i],ux=b.z-a.z,uz=a.x-b.x,l=hypot(ux,uz);
  return (x,y)=>[p.x+x*ux/l,p.y+y,p.z+x*uz/l];
}
function ruban(points,profil){
  const pos=[],uv=[],triangles=[];
  const n=profil.length;
  let d=0;
  for(let i=0;i<points.length;i++){
    const p=section(points,i);
    if(i)d+=points[i].distanceTo(points[i-1]);
    for(let j=0;j<n;j++){
      const k=i*n+j;
      pos.push(...p(...profil[j]));uv.push(j/(n-1),d);
      if(i&&j)triangles.push(k-n-1,k-1,k,k-n-1,k,k-n);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(triangles);g.computeVertexNormals();
  return g;
}

function glissiere(m,points,low){
  const n=low?12:22;
  const ceintre=(r,angle=PI/2)=>Array.from({length:n+1},(_,i)=>{
    const a=angle*(2*i/n-1);
    return [sin(a)*r,.69-cos(a)*r];
  });
  const vert=0x299969;
  const ext=ceintre(.742).reverse(),interieur=ceintre(.69);
  // Deux faces et les lèvres, soudées sur toute la longueur.
  m.add(ruban(points,interieur),0x38ae80,'body');
  m.add(ruban(points,ext),0x15845e,'body');
  for(const s of [-1,1]){
    const p=points.map((_,i)=>section(points,i)(s*.712,.692));
    m.line(p,.037,vert,'body',7);
  }
  const acier=0x94a2a3,bleu=0x274551;
  for(const z of [514.16,521]){
    const y=z===521?5.56:7.45;
    m.cylinder([607.52,0,z],[607.52,y,z],.166,acier,'chrome',14);
    m.cylinder([607.52,-.088,z],[607.52,.265,z],.313,0xa89b88,'tissu',14);
    m.cylinder([607.52,y-.128,z],[607.52,y+.142,z],.215,bleu,'trim',14);
    m.cylinder([607.52,y+.136,z],[607.52,y+.182,z],.226, acier,'chrome',14);
  }
  // Fixer les tirants sur le côté intérieur du virage, hors du U.
  const attaches=[10,23,37,48,57,65,77,94,105,115,130,142,163,173,185,195,205,216];
  for(const i of [0,...attaches,226,240,250]){
    const p=section(points,i);
    m.line(ceintre(.744).map(q=>p(...q)),.031,0xacc4af,'trim',7);
    if(i===0||i>216)continue;
    const haut=i<107;
    const t=[607.52,haut?7.46:5.56,haut?514.16:521];
    const a=p(1,0),b=p(0,0);
    const s=(a[0]-b[0])*(t[0]-b[0])+(a[2]-b[2])*(t[2]-b[2])>0?1:-1;
    const prise=p(s*.861,.433);
    m.cylinder(p(s*.627,.291),prise,.052,acier,'trim',7);
    m.cylinder(prise,t,.021,bleu,'trim',6);
  }
  // Soutènement sous le dernier élément et main courante de sortie.
  for(const i of [227,241]){
    const p=section(points,i);
    const [x,h,z]=p(0,-.041);
    m.cylinder([x,-.08,z],[x,h,z],.088,acier,'trim',9);
    // Traverse sous la coque (5,6 cm d’épaisseur à l’axe) : à +4 cm, elle perçait le fond de glisse.
    m.cylinder(p(-.484,-.125),p(.484,-.125),.061,bleu,'trim',8);
  }
  const p=section(points,250);
  for(const s of [-1,1]){
    const q=(d,h)=>{const b=p(s*1.98,0);return [b[0]+d*.363,h,b[2]+d*.932];};
    m.cylinder(q(.01,.451),q(14.03,.451),.045,0xcd3436,'body',9);
    m.line([q(13.45,.38),q(13.71,.89),q(14.26,.941),q(14.63,.689),q(14.67,.008)],.038,acier,'chrome',8);
  }
  m.cylinder(p(-.688,.685),p(-1.981,.21),.056,vert,'body',8);
  m.cylinder(p(.688,.685),p(1.981,.21),.056,vert,'body',8);
}

function lame(points){
  const geo=ruban(points,Array.from({length:11},(_,i)=>{
    const x=(i-5)*.064;
    return [x,.049+.37*x*x];
  }));
  const mat=new T.MeshBasicMaterial({transparent:true,opacity:.67,color:0xb4ece6,depthWrite:false,side:T.DoubleSide});
  const t={value:0};
  mat.forceSinglePass=true;
  mat.onBeforeCompile=sh=>{
    sh.uniforms.secGlisse=t;
    sh.vertexShader='varying vec2 bande;\n'+sh.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nbande=uv;');
    sh.fragmentShader='varying vec2 bande;uniform float secGlisse;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float p=bande.y-secGlisse*3.48;
      float u=bande.x*2.-1.+.085*sin(p*4.)+.06*sin(bande.y*2.);
      float detail=1.-smoothstep(.027,.124,fwidth(p));
      float fibre=sin(u*23.-1.4*p+.66*sin(p*4.))+.59*cos(u*18.+2.*p+secGlisse);
      float remous=sin(p*7.7+fibre*.83+u*u*3.)+.42*sin(p*2.7-u*9.+secGlisse);
      float blanc=smoothstep(.72,1.86,.55*fibre+.72*remous+.53*abs(u))*detail;
      diffuseColor.rgb+=blanc*.48;
      diffuseColor.a*= (.41+.402*blanc+.084*detail*remous)*(1.-smoothstep(.47,1.,abs(u)));
    `);
  };
  const nappe=new T.Mesh(geo,mat);
  nappe.material.customProgramCacheKey=()=>'ruissellement-ludolac';
  nappe.name='Ludolac • eau de la glissière';nappe.userData.temps=t;
  return nappe;
}

// Une finition commune aux marches, à la terrasse et à ses mains
// courantes. Les lames suivent le plateau et le veinage suit chaque
// marche, avec extinction du détail sous la taille d'un pixel.
function chene(o){
  const m=o.material=o.material.clone();
  m.customProgramCacheKey=()=>'chene-tour-ludo';
  m.onBeforeCompile=sh=>{
    sh.vertexShader='varying vec3 boisL;\n'+sh.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nboisL=position-vec3(603.3,0.,508.9);');
    sh.fragmentShader='varying vec3 boisL;\n'+sh.fragmentShader.replace(
      '#include <color_fragment>',`
      #include <color_fragment>
      float sol=step(8.947,boisL.y)*step(boisL.y,8.953);
      float rayon=length(boisL.xz);
      float u=mix(rayon,boisL.x,sol), v=boisL.z+boisL.y*3.;
      float dp=max(fwidth(u),fwidth(v));
      float grain=sin(u*133.+2.6*sin(v*1.78)+sin(u*46.+v));
      float planche=abs(fract(u*6.8)-.5);
      float joint=1.-smoothstep(.005,.04+dp*1.81,planche);
      float patine=sin(boisL.y*37.+floor(u*6.8)*28.77+floor(v*.391));
      diffuseColor.rgb*=1.+(.085*grain+.109*patine)*(1.-smoothstep(.004,.045,dp))-
                        .48*sol*joint*(1.-smoothstep(.021,.086,dp));
      `);
  };
}

export function toboggan(parent,sol,low){
  const objet=new T.Group();
  objet.name='Ludolac • tour et glissière';
  objet.position.y=sol;
  objet.userData.sansContact=true;
  const fanion=flagRig(objet);
  fanion.add(tour.x,12.941,tour.z,1.42,.84,'ludolac');
  parent.add(objet);
  let profil,nappe;
  return {
    installer(g){
      profil=profilGlissiere(g);
      const m=model(low);
      escalier(m,low);
      glissiere(m,profil.points,low);
      const s=m.finish('Ludolac • ouvrages du toboggan');
      for(const o of s.children){
        if(o.name==='tissu'&&!low)chene(o);
        o.castShadow=o.receiveShadow=true;
      }
      nappe=lame(profil.points);
      objet.add(s,nappe);
    },
    get profil(){return profil;},
    update(t,dt,actif,camera,weather){
      if(!nappe)return;
      fanion.update(t,dt,weather.state,camera);
      const {x,z}=camera.position;
      nappe.visible=actif&&(x-605)**2+(z-517)**2<117**2;
      if(nappe.visible)nappe.userData.temps.value=t;
    }
  };
}
