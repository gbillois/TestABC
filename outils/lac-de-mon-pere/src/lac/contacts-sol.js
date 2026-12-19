// Occlusion de contact lorsque la carte d'ombres du soleil est coupée.
// Un seul tampon dynamique pour la promenade. Les empreintes suivent
// chaussure, coussinet ou pneu, avec une pénombre qui s'élargit au lever.
import * as T from 'three';
import {creuxPataugeoire} from './baignade-ludolac.js';
import {appui} from './berge.js';

export function creerContactsSol(data, groupe, capacite, solTour) {
  const geo=new T.BufferGeometry();
  const positions=new T.BufferAttribute(new Float32Array(12*capacite),3).setUsage(T.DynamicDrawUsage);
  const opacites=new T.BufferAttribute(new Float32Array(4*capacite),1).setUsage(T.DynamicDrawUsage);
  const uv=[],idx=[];
  for(let i=0;i<4*capacite;i+=4){
    uv.push(-1,-1,1,-1,1,1,-1,1);
    idx.push(i,i+2,i+1,i,i+3,i+2);
  }
  geo.setIndex(idx);
  geo.setAttribute('position',positions);
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setAttribute('poids',opacites);
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
    vertexShader:`
      attribute float poids;
      varying vec3 vOmbre;
      #include <logdepthbuf_pars_vertex>
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        vOmbre=vec3(uv,poids);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`
      varying vec3 vOmbre;
      #include <logdepthbuf_pars_fragment>
      void main(){
        #include <logdepthbuf_fragment>
        float a=max(0.,1.-dot(vOmbre.xy,vOmbre.xy));
        gl_FragColor=vec4(.003,.005,.009,vOmbre.z*a*a);
        #include <colorspace_fragment>
      }`
  });
  const mesh=new T.Mesh(geo,mat);
  mesh.name='Ombres de contact';
  mesh.layers.set(1);
  mesh.frustumCulled=false;
  mesh.visible=false;
  groupe.add(mesh);
  const marcheLibre=(x,z)=>appui(data,x,z)-creuxPataugeoire(x,z);
  let n,x,y,z,k,a,c,gx,gz,force,sol;
  // Ajuster le plan à la pente locale sans prolonger une marche ou
  // le bord d'un ponton. Les petits appuis ont ensuite leur propre cote.
  function cadre(rig,yaw,terrain,camera){
    const p=rig.position;
    const d=p.distanceToSquared(camera.position);
    if(d>=24*24)return false;
    force=1-T.MathUtils.smoothstep(d,12*12,24*24);
    x=p.x;y=p.y;z=p.z;
    k=rig.scale.x;
    a=Math.sin(yaw);c=Math.cos(yaw);
    sol=terrain;
    const u=sol(x+.24,z)-sol(x-.24,z),v=sol(x,z+.24)-sol(x,z-.24);
    gx=Math.abs(u)<.117?u/.48:0;
    gz=Math.abs(v)<.117?v/.48:0;
    return true;
  }
  function ombre(X,Y,Z,r,l,alpha){
    if(alpha<.006||Math.abs(Y-y)>.28)return;
    const i=4*n++;
    const dx=k*c*r,dz=-k*a*r,ax=k*a*l,az=k*c*l;
    const dy=gx*dx+gz*dz,ay=gx*ax+gz*az;
    Y+=.011;
    positions.setXYZ(i,  X-dx-ax,Y-dy-ay,Z-dz-az);
    positions.setXYZ(i+1,X+dx-ax,Y+dy-ay,Z+dz-az);
    positions.setXYZ(i+2,X+dx+ax,Y+dy+ay,Z+dz+az);
    positions.setXYZ(i+3,X-dx+ax,Y-dy+ay,Z-dz+az);
    opacites.array.fill(force*alpha,i,i+4);
  }
  function chaussure(p,t){
    const u=(p.x+t.x)*.5*k,v=(p.z+t.z)*.5*k;
    const X=x+u*c+v*a,Z=z+v*c-u*a,Y=sol(X,Z);
    const air=T.MathUtils.smoothstep(Math.min(p.y-.089,t.y-.033)+(y-Y)/k,0,.17);
    ombre(X,Y,Z,.118+.09*air,.235+.04*air,.48*(1-air));
  }
  function marcheur(H){
    ombre(x,y,z,.49,.59,.22);
    chaussure(H.ou('LeftFoot'),H.ou('LeftToeBase'));
    chaussure(H.ou('RightFoot'),H.ou('RightToeBase'));
  }
  function roue(u,v){
    const X=x+k*(c*u+a*v),Z=z+k*(c*v-a*u);
    ombre(X,sol(X,Z),Z,.102,.279,.55);
  }
  function acteur(A,cam){
    if(!A?.rig.visible||!A.H)return;
    if(cadre(A.rig,A.yaw,A.joueur?marcheLibre:solTour,cam)){
      if(A.rosalie){
        ombre(x,y,z,1.08,1.62,.31);
        for(const r of A.rosalie.roues)roue(r.position.x,r.position.z);
      }else if(A.velo?.groupe.visible){
        ombre(x,y,z,.4,1.07,.19);
        roue(0,A.f.Av.z);roue(0,A.f.Ar.z);
      }else marcheur(A.H);
    }
    const C=A.chien;
    if(C?.groupe.visible&&cadre(C.groupe,C.groupe.rotation.y,solTour,cam)){
      ombre(x,y,z,.353,.651,.3);
      for(const {contact:p} of C.pattes){
        const h=sol(p.x,p.z);
        const levage=T.MathUtils.smoothstep((p.y-h)/k,0,.102);
        ombre(p.x,h,p.z,.093+.05*levage,.123+.04*levage,.56*(1-levage));
      }
    }
  }
  return function update(cam,ombres,sorties,monte,H){
    mesh.visible=false;
    if(ombres)return;
    n=0;
    if(H?.groupe.visible&&cadre(H.groupe,H.groupe.rotation.y,marcheLibre,cam))marcheur(H);
    acteur(monte,cam);
    for(const e of sorties)if(e.actif)for(const A of e.membres)acteur(A,cam);
    if(n===0)return;
    mesh.visible=true;
    geo.setDrawRange(0,6*n);
    for(const b of [positions,opacites]){
      b.clearUpdateRanges();
      b.addUpdateRange(0,4*n*b.itemSize);
      b.needsUpdate=true;
    }
  };
}
