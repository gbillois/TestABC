// Tapis discontinus d'après la vue prise au pont. Les bouquets suivent
// une des berges et laissent de l'eau libre au milieu et en face. Positions
// individuelles et floraison reconstituées, sans déplacement des rives.
import * as T from 'three';
import {seeded} from './props/outils.js';
import {distanceContour} from './contour.js';
import {BRAS_EST} from './hydro-ign.js';
import {barrage} from './hydrologie.js';
import {weatherUniforms} from './precip.js';

const tour=2*Math.PI;
const nappes=[
  // x, z, rayon longitudinal, rayon transversal, cap mathématique en degrés
  [781.6,337.74,2.69,1.55,-19],[784.6,336.07,3.8,2.03,-22],
  [790,335.5,6.45,2.83,-4],[796.8,334.79,4.23,2.12,-4],
  [803.59,333.78,4.41,1.82,-7],[810.6,333.4,8.35,2.71,-11],
  [783.9,338.7,2.67,1.14,4],[801.6,336.68,6.4,1.13,-13],
  [816.3,335.83,6.1,2.52,-14],[847.61,321.3,7.63,2.2,-28],
  [817,332.86,5.63,2.18,-16],[823,328.44,4.46,1.17,-20],
  [833.47,326.64,4.46,2.19,-21],[845.76,322.5,9.43,2.35,-27],
  [855.4,316.3,4.61,1.38,-41],[869.6,301.76,6.39,1.81,-49],
  [882.47,271.65,7.63,1.84,-61],[888.2,259.15,3.5,1.62,-59],
  [900.38,246.88,5.4,1.49,-21],[917.3,241.14,8.61,1.72,-13],
  [928.3,241.68,6.5,2.52,6],[934.3,241.9,5.85,1.69,14],
  [953,247.38,5.63,2.61,24],[966.13,257.2,4.79,1.49,47],
  [980.4,288.62,3.31,1.36,20],[994,285.23,6,1.51,-6]
];
const amont=[
  [1021.7,277.81,7,2.6,-40],[1033.8,269.8,4.35,2.06,-26],
  [1034.1,274.25,4.8,1.62,-36],[1029.7,281.2,3.5,1.12,-32],
  [1046.56,196.7,3.92,1.92,48],[1053.39,201.65,3.65,1.43,36],
  [1032.65,226.28,5.21,1.82,58],[1062.4,218.8,7.45,2.09,61],
  [1069.27,231.7,5.56,2,70],[1085.58,263.75,7.18,2.66,59],
];

export function herbiers(data){
  const rnd=seeded(885465), liste=[], cases=new Map();
  function nappe([cx,cz,L,R,angle],bras){
    const a=angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
    const n=Math.round((cx<850?67:36)*L*R);
    for(let i=0;i<n;i++){
      const t=rnd()*tour;
      const d=Math.sqrt(rnd())*(.87+.16*Math.sin(t*5+cx)+.103*Math.sin(t*9+cz));
      const u=L*d*Math.cos(t),v=R*d*Math.sin(t);
      const x=cx+u*c-v*s, z=cz+u*s+v*c;
      const rayon=.083+.107*rnd();
      if(bras&&distanceContour(x,z,BRAS_EST)>-rayon-.159)continue;
      const y=bras?0:data.niveauRiviere(x,z);
      if(y==null||data.groundAt(x,z)>y-.117||Math.abs(barrage.v(x,z))<3.92&&Math.abs(barrage.u(x,z))<16)continue;
      const ix=Math.floor(x*2.5),iz=Math.floor(z*2.5);
      let pris=false;
      for(let j=iz-1;j<=iz+1&&!pris;j++)for(let k=ix-1;k<=ix+1;k++){
        const voisins=cases.get(j*4096+k);
        if(voisins?.some(l=>(l.x-x)**2+(l.z-z)**2<(.876*(l.rayon+rayon))**2)){pris=true;break;}
      }
      if(pris)continue;
      const p={x,y,z,rayon,angle:tour*rnd(),fleur:rayon>.142&&rnd()<.052,teinte:rnd()};
      liste.push(p);
      const cle=iz*4096+ix;
      if(!cases.has(cle))cases.set(cle,[]);
      cases.get(cle).push(p);
    }
  }
  for(const p of nappes)nappe(p,true);
  for(const p of amont)nappe(p,false);
  return liste;
}

// Bord redressé, échancrure et nervures en éventail. Les feuilles ne
// sont pas coplanaires, même lorsque deux extrémités se recouvrent.
function feuille(low){
  const pos=[0,.009,0],idx=[],col=[.47,.56,.35],uv=[0,0],n=low?14:28;
  for(let k=0;k<=n;k++){
    const t=k/n,a=.176+(tour-.352)*t,c=Math.cos(a),s=Math.sin(a);
    const pli=Math.sin(4*a+1)+.52*Math.cos(9*a);
    const r=(1-.16*Math.pow(Math.max(c,0),17))*(1+.024*pli);
    pos.push(c*r,.016+.0042*pli,-s*r);
    col.push(.89+.103*c+.031*pli,1.+.14*s,.8+.11*c);
    uv.push(c*r,s*r);
    if(k>0)idx.push(0,k,k+1);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(idx);geo.computeVertexNormals();
  return geo;
}

function fleur(){
  const p=[],idx=[],col=[];
  function pt(a,r,h,l,teinte){
    p.push(Math.cos(a)*r+l*Math.sin(a),h,Math.sin(a)*r-l*Math.cos(a));
    col.push(...teinte);
  }
  for(let i=0;i<32;i++){
    const a=i*2.39996, k=i/32, r=.078-.066*k,w=.019-.008*k;
    const h=.035+.052*Math.sin(Math.PI*k);
    const q=p.length/3, pigment=k>.72?[.996,.555,.025]:[.97,.944,.833];
    pt(a,.006,.02,0,[.66,.431,.073]);
    pt(a,r*.6,.021+h*.19,0,pigment);
    for(const s of [-1,1])pt(a,r*.59,.022+h*.32,w*s,pigment);
    pt(a,r,h+.013,0,pigment);
    idx.push(q,q+1,q+2,q,q+3,q+1,q+1,q+4,q+2,q+1,q+3,q+4);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));
  g.setIndex(idx);g.computeVertexNormals();
  return g;
}

function saison(m,temps,floraison){
  m.onBeforeCompile=s=>{
    s.uniforms.saisonHerbier=weatherUniforms.saison;
    s.uniforms.tempsHerbier=temps;
    s.vertexShader='uniform vec4 saisonHerbier; uniform float tempsHerbier; varying vec2 vPad;\n'+s.vertexShader
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vPad=position.xz;
        float ete=saisonHerbier.y+.712*saisonHerbier.x+.674*saisonHerbier.z;
        vec2 origine=instanceMatrix[3].xz;
        float q=dot(origine,vec2(.831,1.15));
        transformed.xz*=smoothstep(${floraison?'.56':'.12'},.94,ete)
          *(1.-smoothstep(72.,138.,distance(cameraPosition,instanceMatrix[3].xyz)));
        transformed.y+=.0023*sin(tempsHerbier*1.98+q)+.0016*sin(tempsHerbier*2.4+q*7.);
        transformed.y-=.53*(1.-smoothstep(.0,.56,ete));`);
    if(!floraison){
      s.fragmentShader='varying vec2 vPad; uniform vec4 saisonHerbier;\n'+s.fragmentShader
        .replace('#include <color_fragment>',`#include <color_fragment>
          float r=length(vPad);
          float theta=atan(vPad.y,vPad.x+.00001)*2.86479+.077*r;
          float nerv=abs(fract(theta+.5)-.5);
          float visible=1.-smoothstep(.03,.24,length(fwidth(vPad)));
          float trait=(1.-smoothstep(.018,.089,nerv))*smoothstep(.03,.16,r);
          diffuseColor.rgb*=1.+visible*(.27*trait+.061*sin(31.*r+theta));
          diffuseColor.rgb*=mix(vec3(1.),vec3(1.47,.679,.45),saisonHerbier.z);
        `);
    }
  };
  m.customProgramCacheKey=()=>floraison?'fleur-eau':'feuille-eau';
}

export function nenuphars(data,group,water,low){
  const feuillage=feuille(low),corolle=fleur(),glisse=water.mesh.material.uniforms.time;
  const mat=new T.MeshStandardMaterial({roughness:.48,vertexColors:true,side:T.DoubleSide});
  const blanc=new T.MeshStandardMaterial({roughness:.71,vertexColors:true,side:T.DoubleSide});
  const ombre=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{saison:weatherUniforms.saison},
    vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform vec4 saison;
      varying vec2 uvOmbre;
      varying float force;
      void main(){
        float ete=saison.y+.712*saison.x+.674*saison.z;
        uvOmbre=position.xz;
        vec3 p=vec3(position.x,0.,position.z);
        p.xz*=smoothstep(.12,.94,ete);
        vec4 mv=modelViewMatrix*instanceMatrix*vec4(p,1.);
        force=(1.-smoothstep(14.,42.,-mv.z))*smoothstep(.47,.67,ete);
        gl_Position=projectionMatrix*mv;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec2 uvOmbre;
      varying float force;
      void main(){
        #include <logdepthbuf_fragment>
        float r=length(uvOmbre);
        gl_FragColor=vec4(.011,.026,.008,force*.59*(1.-smoothstep(.86,1.31,r)));
      }`
  });
  const disque=new T.PlaneGeometry(2.62,2.62).rotateX(-Math.PI/2);
  saison(mat,glisse,false);saison(blanc,glisse,true);
  const a=new T.Object3D(),teinte=new T.Color(),zones=new Map();
  const fleurs=[];
  // Un même tirage pour les différents réglages de qualité.
  for(const p of herbiers(data)){
    const id=Math.floor(p.x/64)+':'+Math.floor(p.z/64);
    if(!zones.has(id))zones.set(id,[]);
    zones.get(id).push(p);
    if(p.fleur)fleurs.push(p);
  }
  function lot(liste,petale){
    if(!liste.length)return;
    const m=new T.InstancedMesh(petale?corolle:feuillage,petale?blanc:mat,liste.length);
    m.userData.sansContact=true;m.receiveShadow=true;
    m.name=petale?'fleurs-nenuphars':'nenuphars';m.layers.set(1);
    liste.forEach(({x,y,z,rayon:r,angle,teinte:k},i)=>{
      a.position.set(x,y+.005*k,z);a.rotation.y=angle;
      if(petale)a.scale.setScalar(.81+.36*k);
      else {
        a.scale.set(r*1.02,1,r*(.84+.19*k));
        teinte.setHSL(.17+k*.068,.29+.3*k,.084+.116*k,'srgb-linear');
        m.setColorAt(i,teinte);
      }
      a.updateMatrix();m.setMatrixAt(i,a.matrix);
    });
    group.add(m);
    if(!petale&&!low){
      // Même matrice que le limbe, une ombre très courte sur le miroir.
      const contour=new T.InstancedMesh(disque,ombre,liste.length);
      contour.instanceMatrix=m.instanceMatrix;
      contour.layers.set(1);contour.renderOrder=2;
      contour.material.userData.portee=44;
      contour.userData.sansContact=true;contour.name='menisque';
      group.add(contour);
    }
  }
  for(const liste of zones.values())lot(liste,false);
  lot(fleurs,true);
  mat.userData.portee=blanc.userData.portee=138;
}
