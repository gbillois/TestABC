// Passerelle bombée du sentier de la plage. L'axe est orienté du nord
// vers le sud. La pente de la voie sert aux planches et aux piétons.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {seeded} from './props/outils.js';
import {model} from './models.js';
import {axePasserelle} from './hydrologie.js';

const {x0,z0,dx,dz}=axePasserelle, L=Math.hypot(dx,dz);
const c=dx/L,s=dz/L;
const largeur=2.40;
const versPont=(x,z)=>c*(x-x0)+s*(z-z0);
const cote=(x,z)=>c*(z-z0)-s*(x-x0);

// Coordonnées en mètres dans le fil de chaque pièce. Les cernes
// s'éteignent lorsque leur période devient inférieure à deux pixels.
function meleze() {
  const mat=new T.MeshStandardMaterial({roughness:.8});
  mat.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\nattribute vec2 fil; varying vec3 bois;')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        bois=vec3(fil,fract(dot(instanceMatrix[3].xyz,vec3(3.182,1.725,5.344))));`);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\nvarying vec3 bois;')
      .replace('#include <color_fragment>',`#include <color_fragment>
        float d=bois.x+bois.z*2.39;
        float q=bois.y+.004*sin(3.4*d)+.0012*sin(10.*d+bois.z);
        vec2 centre=vec2(fract(.71*d)-.5,q+.051*(bois.z-.5));
        float r=length(centre*vec2(12.,35.));
        float noeud=exp(-r*r);
        float phase=960.*q+12.*sin(q*37.+bois.z)+noeud*6.;
        float cerne=sin(phase)+.35*sin(phase*1.52);
        float filtre=1.-smoothstep(.72,3.8,fwidth(phase));
        float fibre=sin(4110.*q+1.4*sin(phase*1.21));
        diffuseColor.rgb*=1.-.29*noeud+.103*cerne*filtre+
          .045*fibre*(1.-smoothstep(.67,3.,fwidth(4110.*q)));
      `);
  };
  return mat;
}

export function charpente(graine){
  const mat=meleze(), rnd=seeded(graine);
  const pieces=new Map();
  // Une instance par planche, par lisse et par latte d'une même section.
  function bois(nom,dimensions,axe,x,y,z,couleur,pente=0,biseau=.005) {
    let lot=pieces.get(nom);
    if(!lot) {
      lot={dimensions,axe,biseau,liste:[]};
      pieces.set(nom,lot);
    }
    const a=lot.dimensions;
    const m=new T.Matrix4().makeRotationZ(pente);
    m.scale(new T.Vector3(dimensions[0]/a[0],dimensions[1]/a[1],dimensions[2]/a[2]));
    m.setPosition(x,y,z);
    lot.liste.push([m,new T.Color(couleur).multiplyScalar(.883+.211*rnd())]);
  }
  function monter(groupe){
    for(const [nom,{dimensions,axe,biseau,liste}] of pieces){
      const geom=new RoundedBoxGeometry(...dimensions,1,biseau);
      const p=geom.getAttribute('position'), uv=[];
      for(let i=0;i<p.count;i++){
        const x=p.getX(i), y=p.getY(i), z=p.getZ(i);
        uv.push([x,y,z][axe],axe===0?z+.59*y:axe===1?x+.74*z:x+.74*y);
      }
      geom.setAttribute('fil',new T.Float32BufferAttribute(uv,2));
      const mesh=new T.InstancedMesh(geom,mat,liste.length);
      mesh.name=nom;
      liste.forEach(([m,col],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,col);});
      groupe.add(mesh);
    }
  }
  return {bois,monter};
}

export function petitPont(data) {
  const groupe=new T.Group();
  groupe.name='petit-pont';
  groupe.position.set(x0,0,z0);
  groupe.rotation.y=-Math.atan2(dz,dx);
  const sol=data.groundAt;
  const debut=sol(x0,z0)+.017, fin=sol(x0+dx,z0+dz)+.017;
  const fleche=Math.max(.31,.79-(debut+fin)*.5);
  function voie(u) {
    const t=T.MathUtils.clamp(u/L,0,1);
    return debut+(fin-debut)*t+fleche*Math.sin(Math.PI*t);
  }

  data.ponts??=[];
  data.pontAt=(x,z)=>{
    for (const f of data.ponts) {
      const y=f(x,z);
      if(y!=null)return y;
    }
    return null;
  };
  data.ponts.push((x,z)=>{
    if(Math.abs(x-x0)>4)return null;
    const u=versPont(x,z);
    return u>=0&&u<=L&&Math.abs(cote(x,z))<1.005?voie(u):null;
  });
  data.gardePont=(x,z)=>{
    if(Math.abs(x-x0)>4)return false;
    const u=versPont(x,z), v=Math.abs(cote(x,z));
    return u>-.24&&u<L+.24&&v>=1.005&&v<1.32;
  };

  const {bois,monter}=charpente(30271), metal=model();
  const lasure=0xc6a47b, planche=0xc2a483, poutre=0x665848, zinc=0x9b9e9c;
  const travees=8, pas=L/travees, parTravee=19;
  function section(nom,u,v,a,h,ep,l,couleur) {
    const dy=voie(v)-voie(u), angle=Math.atan2(dy,v-u);
    bois(nom,[Math.hypot(v-u,dy),ep,l],0,(u+v)/2,(voie(u)+voie(v))/2+h,a,couleur,angle);
  }
  const n=104;
  for(let i=0;i<n;i++) {
    const u=L*i/n, v=L*(i+1)/n, pente=Math.atan2(voie(v)-voie(u),v-u);
    bois('platelage',[Math.hypot(v-u,voie(v)-voie(u))-.005,.055,largeur],2,
      (u+v)/2,(voie(u)+voie(v))/2-.0275,0,planche,pente,.0035);
    for(const z of [-.88,.88]) metal.cylinder([(u+v)/2,voie((u+v)/2)-.009,z],[(u+v)/2,voie((u+v)/2)+.001,z],.007,zinc,'chrome',8);
  }
  for(const z of [-1.135,1.135]) {
    const face=z-Math.sign(z)*.093;
    for(let i=0;i<=travees;i++) {
      const u=i*pas, y=voie(u);
      bois('poteaux',[.164,1.328,.17],1,u,y+.449,z,lasure,0,.009);
      metal.box([u,y+1.114,z],[.18,.018,.188],zinc,'trim',.004);
      metal.box([u,y+.03,z],[.172,.163,.178],0x777878,'trim');
      for(const h of [.066,.231,.956])metal.cylinder([u,y+h,face],[u,y+h,z],.013,zinc,'chrome',6);
      if(i===travees)break;
      const v=(i+1)*pas;
      const du=(pas-.175)/parTravee;
      for(let j=0;j<parTravee;j++){
        const a=u+.0875+du*(j+.5);
        bois('balustres',[du-.029,.888,.041],1,a,voie(a)+.572,z,planche);
      }
      for(let j=0;j<2;j++) {
        const a=u+pas*.5*j,b=a+pas*.5;
        section('longerons',a-.005,b+.005,z*.796,-.189,.264,.17,poutre);
        section('main-courante',a+(j?-.002:.069),b+(j?-.069:.002),z,1.046,.072,.155,lasure);
        section('lisse-basse',a+(j?-.002:.069),b+(j?-.069:.002),z,.12,.099,.071,lasure);
      }
    }
  }
  for(let i=0;i<=travees;i+=2){
    const u=i*pas, y=voie(u);
    bois('chevêtres',[.23,.2,2.38],2,u,y-.418,0,poutre);
    for(const z of [-.91,.91]){
      const pied=Math.min(-1.42,sol(x0+u*c-z*s,z0+u*s+z*c)-.37);
      bois('pilotis',[.238,y-.46-pied,.238],1,u,(y-.46+pied)/2,z,0x52473e);
    }
  }
  monter(groupe);
  groupe.add(metal.finish('assemblages'));
  groupe.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true;});
  return groupe;
}
