// Sous-bois et lisière humide. Chaque touffe est enracinée dans la
// coupe du terrain et garde sa position à tous les niveaux de détail.
import * as T from 'three';
import {seeded} from './props/outils.js';
import {biefs,barrage,distanceMur} from './hydrologie.js';
import {BRAS_EST} from './hydro-ign.js';
import {saisonGLSL,weatherUniforms} from './precip.js';
import {taillis} from './taillis-ign.js';
import {prairie} from './prairie.js';

const tour=2*Math.PI;
function bouquet(bois,low){
  const pos=[],nrm=[],col=[],idx=[],rangs=[],paliers=[];
  const nombre=bois?(low?13:24):(low?19:36);
  let niveau=0;
  function rameau(i){
    if(i===Math.ceil(nombre*.31)||i===Math.ceil(nombre*.61)){
      paliers.push(idx.length);
      niveau++;
    }
  }
  const r=seeded(bois?9273:291);
  function point(x,y,z,nx,ny,nz,k,sec){
    const l=1/Math.hypot(nx,ny,nz);
    rangs.push(niveau);
    pos.push(x,y,z);nrm.push(nx*l,ny*l,nz*l);
    if(sec)col.push(k*1.35,k*.651,k*.31);
    else col.push(k*(.88+.261*r()),k,k*(.61+.426*r()));
  }
  // Une nervure courbe décroît en épaisseur jusqu'à l'extrémité.
  function brin(x,y,z,a,h,long,retombe,w,teinte,sec,n,axe=false){
    const c=Math.cos(a),s=Math.sin(a);
    for(let i=0;i<=n;i++){
      const t=i/n,f=t*(.34+.66*t),k=pos.length/3;
      const rayon=w*(axe?1.-.32*t:sec?.84+.16*t:.07+Math.sin(Math.PI*(.17+.83*t)));
      for(const q of [-1,1]){
        point(x+c*long*f-q*s*rayon,y+h*t-retombe*f,z+s*long*f+q*c*rayon,
          c+.23*s*q,.32+t,s-.23*c*q,teinte*(.49+.51*t),sec);
      }
      if(i)idx.push(k-2,k-1,k,k,k-1,k+1);
    }
  }
  if(bois){
    // Pousses du cornouiller. Petites paires de feuilles le long d'un
    // rameau qui retombe jusqu'à la limite de l'eau.
    for(let i=0;i<nombre;i++){
      rameau(i);
      const a=i*2.39996,c=Math.cos(a),s=Math.sin(a);
      const longueur=.12+.653*r(),h=.72+.33*r()-.31*longueur,flexion=.33*longueur;
      brin(0,-.116,0,a,h,longueur,flexion,.014,.351,true,5,true);
      for(let j=0;j<7;j++){
        const t=.39+j*.103,d=t*(.34+.66*t),y=h*t-flexion*d-.116;
        const teinte=(.42+.89*r())*(.63+.8*y);
        const dir=a+(j%2?1:-1)*(.46+r()*1.04);
        brin(c*longueur*d,y,s*longueur*d,dir,.115+.106*r(),.11+.136*r(),.091+.144*r(),.022+.027*r(),teinte,false,low?2:4);
      }
    }
  }else{
    // Carex arqués, tiges à épillets et longues feuilles de roseau.
    for(let i=0;i<nombre;i++){
      rameau(i);
      const a=i*2.39996+.49*r(),d=.348*r(),l=.09+r()*(.894-d);
      const h=.71+.414*r(),x=Math.cos(a)*d,z=Math.sin(a)*d;
      brin(x,-.145,z,a,h,l,l*h*(.41+.686*r()),.017+.019*r(),.65+.74*r(),r()<.153,low?3:5);
      if(i%11===0){
        const y=.83+.176*r();
        // Une tige en volume évite de voir l'épi seul sous un angle rasant.
        // Les anneaux partagent les mêmes points, y compris au vent.
        const n=low?3:5;
        const debut=pos.length/3;
        for(const [dy,d,ray] of [[-.19,0,.014],[.48,.054,.012],[y,.116,.01],
          [y+.007,.118,.023],[y+.103,.144,.019],[y+.114,.147,.002]]){
          const k=pos.length/3;
          for(let j=0;j<n;j++){
            const dx=Math.cos(tour*j/n),dz=Math.sin(tour*j/n);
            point(x+Math.cos(a)*d+dx*ray,dy,z+Math.sin(a)*d+dz*ray,
              dx,.22,dz,dy>y?.53:.74,dy>y);
            const v=k+j,b=k+(j+1)%n;
            if(k>debut)idx.push(v-n,v,b,b,b-n,v-n);
          }
        }
      }
    }
  }
  const geo=new T.BufferGeometry();
  for(const [nom,arr] of Object.entries({position:pos,normal:nrm,color:col}))
    geo.setAttribute(nom,new T.Float32BufferAttribute(arr,3));
  geo.setAttribute('rangRive',new T.Float32BufferAttribute(rangs,1));
  geo.setIndex(idx);
  geo.userData.paliers=[...paliers,idx.length];
  return geo;
}

function feuillage(water){
  const u=water.mesh.material.uniforms;
  const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.79});
  m.onBeforeCompile=s=>{
    s.uniforms.saisonRive=weatherUniforms.saison;
    s.uniforms.tempsRive=u.time;s.uniforms.ventRive=u.windDir;s.uniforms.forceRive=u.windForce;
    s.vertexShader='uniform float tempsRive,forceRive; uniform vec2 ventRive; uniform float portee; attribute float rangRive;\n'+s.vertexShader
      .replace('#include <project_vertex>',`float d=distance(instanceMatrix[3].xyz,cameraPosition);
        float limite=rangRive<.5?1.:rangRive<1.5?.6:.33;
        float poids=1.-smoothstep(limite*.67,limite,d/portee);
        vec4 mvPosition=instanceMatrix*vec4(transformed*poids,1.);
        vec2 origine=instanceMatrix[3].xz;
        float brise=sin(dot(origine,vec2(.89,-.42))+2.37*tempsRive)+.62*cos(origine.x*.195+origine.y*.21+tempsRive*3.09+position.x*2.);
        mvPosition.xz+=ventRive*(.017+.05*forceRive)*brise*pow(max(0.,position.y),2.)*poids;
        mvPosition=modelViewMatrix*mvPosition;
        gl_Position=projectionMatrix*mvPosition;`);
    s.fragmentShader='uniform vec4 saisonRive;\n'+saisonGLSL+s.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        diffuseColor.rgb=saisonFeuille(diffuseColor.rgb,fract(135.8*vColor.g+47.2*vColor.r),saisonRive);`)
      .replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
        normal*=faceDirection;`);
    s.uniforms.portee={value:m.userData.portee};
  };
  m.customProgramCacheKey=()=>'lisieres-vent';
  return m;
}

export function ripisylve(data,group,water,low){
  const r=seeded(74321),objet=new T.Object3D(),materiaux=[feuillage(water),feuillage(water)];
  materiaux[0].userData.portee=low?97:157;
  materiaux[1].userData.portee=low?174:274;
  const cellules=new Map(),types=[bouquet(false,low),bouquet(true,low)];
  const rivieres=[{nom:'bras',points:BRAS_EST,niveau:()=>0},...biefs];
  function semer(x,z,y,bois,grand,couvert=0){
    const sol=data.groundAt(x,z),h=sol-y;
    if(h<-.117||h>(bois?1.86:.741)||(bois&&h<.06))return;
    if(x>769&&x<779.55&&z>328&&z<353)return;
    const u=barrage.u(x,z),v=barrage.v(x,z);
    if(Math.abs(u+1.8)<18.5&&(Math.abs(v)<2.13||
      (v<7.6&&v>0&&Math.abs(u+1.8)<13.7+.185*v)))return;
    const haut=couvert?Math.min(3.43,couvert*.93):bois?(grand?.82+3.26*r():.69+1.67*r()):.31+.83*r();
    const rad=couvert?Math.min(3.54,haut*(.89+.234*r())):bois?Math.min(2.42,haut*(.52+.613*r())):.216+.46*r();
    if(distanceMur(u,v)<.36+rad*.87 || Math.hypot(u-16.34,v-14.5)<1.2+rad)return;
    if(data.surChemin(x,z,rad*1.21+.21)||data.surRoute(x,z)||data.inBuilding(x,z))return;
    const t=r(),angle=r()*tour;
    const color=new T.Color().setHSL(bois?.235+.064*t:.177+.087*t,.42+.222*r(),
      (bois?.072:.093)+.063*r(),'srgb-linear');
    const key=Math.floor(x/29)+':'+Math.floor(z/29)+':'+bois;
    if(!cellules.has(key))cellules.set(key,{bois,liste:[]});
    cellules.get(key).liste.push({x,y:sol-.012,z,haut,rad,angle,color});
  }
  for(const {nom,points,niveau} of rivieres){
    const bras=nom==='bras';
    let d=0;
    for(let i=0;i<points.length-(bras?1:0);i++){
      const [x0,z0]=points[i],[x1,z1]=points[(i+1)%points.length];
      const l=Math.hypot(x1-x0,z1-z0),dx=(x1-x0)/l,dz=(z1-z0)/l;
      for(;d<l;d+=.37+.53*r()){
        const x=x0+d*dx,z=z0+d*dz;
        if(x<759||z<109||z>361||x>1104)continue;
        const y=niveau(x,z),v=barrage.v(x,z);
        const seuil=nom==='Durgeon'&&v<26||nom==='amont'&&v>-12;
        const bord=data.groundAt(x-.93*dz,z+.93*dx)>data.groundAt(x+.93*dz,z-.93*dx)?1:-1;
        const t=Math.sin(x*.458+z*.631)+Math.cos(z*.32-x*.367)+.59*Math.sin(z*1.66+x*.931);
        const fourre=bras&&x<857;
        if(!seuil&&(t>-.53||fourre)&&r()<(fourre?.61:bras?.51:.276)){
          const o=(.42+1.119*r())*bord;
          semer(x-o*dz,z+o*dx,y,true,fourre);
        }
        if((t>-.23||seuil||fourre)&&r()<(seuil?.91:.655)){
          const groupe=2+Math.floor(4*r());
          for(let k=0;k<groupe;k++){
            const o=(-.27+.992*r())*bord;
            const s=r()*1.21-.616;
            semer(x+dx*s-o*dz,z+dz*s+o*dx,y,false,false);
          }
        }
      }
      d-=l;
    }
  }
  // Sur les talus du déversoir, les hautes herbes remontent par plaques
  // jusqu'au pré ras. La partie centrale et les retours en béton restent
  // accessibles. Les cépées plus hautes commencent en fond de rive.
  for(const e of [-1,1])for(let i=0;i<42;i++){
    const v=4.2+32*r(),o=.86+4.1*r(),u=-1.8+e*(12.45+o);
    for(let j=0;j<9;j++){
      const [x,z]=barrage.versMonde(u+(r()-.5)*2.1,v+(r()-.5)*4.91);
      const niveau=data.groundAt(x,z);
      if(niveau<barrage.aval+.02||data.niveauRiviere(x,z)!=null)continue;
      semer(x,z,niveau-.15,v>18&&j<3,false);
    }
  }
  // Chemin côté est, bois plus continu côté ouest. Garder la perspective
  // sur la chute depuis le replat et les deux accès de la passerelle.
  for(const [u,v,w,h] of [[24,11,4,4],[26,18,4,6],[24,27,6,9],[24,-11,6,6],
    [18,-16,5,5],[-25,12,4,5],[-27,20,6,5],[-18,28,4,4],[-14,34,4,5]]){
    for(let i=0;i<34;i++){
      const [x,z]=barrage.versMonde(u+(2*r()-1)*w,v+(2*r()-1)*h);
      if(data.niveauRiviere(x,z)!=null)continue;
      const y=data.groundAt(x,z);
      if(y>-.77)semer(x,z,y-.19,i%3!==0,i%5===1);
    }
  }
  // Dans les cinq bosquets du Breuil, garnir la strate inférieure.
  // Les cépées les plus hautes ont déjà leur tronc et leur ombre.
  for(const [x,z,h] of taillis){
    if(h>4.33||prairie(x,z)<.14)continue;
    const y=data.groundAt(x,z);
    if(y>.14&&data.niveauRiviere(x,z)==null)semer(x,z,y-.15,true,false,h);
  }
  for(const {bois,liste} of cellules.values()){
    // Seule la longueur de la liste d'indices varie par cellule.
    // Les deux maillages et leurs attributs restent partagés.
    const source=types[+bois],geo=new T.BufferGeometry();
    for(const [nom,at] of Object.entries(source.attributes))geo.setAttribute(nom,at);
    geo.setIndex(source.index);geo.userData.paliers=source.userData.paliers;
    const mesh=new T.InstancedMesh(geo,materiaux[+bois],liste.length);
    mesh.name=bois?'fourres-riverains':'carex-et-roseaux';
    mesh.userData.sansContact=true;mesh.receiveShadow=true;mesh.castShadow=bois;
    if(!bois)mesh.layers.set(1);
    liste.forEach(({x,y,z,haut,rad,angle,color},i)=>{
      objet.position.set(x,y,z);objet.rotation.y=angle;
      objet.scale.set(rad,haut,.94*rad);objet.updateMatrix();
      mesh.setMatrixAt(i,objet.matrix);mesh.setColorAt(i,color);
    });
    group.add(mesh);
  }
}
