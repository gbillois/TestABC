// Mouette rieuse en vol. X vers le bec, Y vertical, Z vers l'aile gauche.
// Gabarit et livrées d'après la fiche Mouette rieuse de la LPO.
// Le corps et les deux profils d'aile fermés partagent un seul maillage.
import * as T from 'three';

const {sin,cos,hypot,atan2}=Math;
const deuxPi=2*Math.PI;
const lisse=(x,a,b)=>T.MathUtils.smoothstep(x,a,b);
const blanc=new T.Color(0xfaf9f4), manteau=new T.Color(0xb9c2c9);
const capuchon=new T.Color(0x382a29), noir=new T.Color(0x1d2129);

export function mouette(low=false){
  const pos=[],indices=[],couleurs=[],rig=[];
  function point(x,y,z,c,aile=0,nuptial=0){
    pos.push(x,y,z);
    couleurs.push(c.r,c.g,c.b);
    rig.push(aile,nuptial);
  }
  function volume(profils,n,profil,retour=false){
    const base=pos.length/3;
    profils.forEach((section,i)=>{
      for(let j=0;j<n;j++){
        profil(section,deuxPi*j/n);
        if(!i)continue;
        const a=base+(i-1)*n+j,b=base+(i-1)*n+(j+1)%n;
        if(retour)indices.push(a,b,a+n,b,b+n,a+n);
        else indices.push(a,a+n,b,b,a+n,b+n);
      }
    });
  }
  // Croupion, thorax, gorge et tête en continuité. La calotte sombre
  // laisse en hiver une tache derrière l'œil, sans changer de maillage.
  volume([
    [-.123,.006,0,0],[-.098,.004,.012,.014],[-.069,.003,.022,.026],
    [-.031,0,.032,.036],[.008,-.002,.036,.038],[.043,0,.035,.034],
    [.071,.006,.029,.026],[.086,.014,.024,.021],[.096,.020,.023,.020],
    [.105,.023,.025,.023],[.119,.024,.027,.025],[.131,.024,.025,.023],
    [.142,.023,.020,.018],[.15,.021,.012,.012],[.153,.021,0,0]
  ],low?12:18,([x,h,ry,rz],a)=>{
    const y=h+ry*sin(a),z=rz*cos(a);
    const c=blanc.clone().lerp(manteau,lisse(sin(a),.12,.79)*(1-lisse(x,-.01,.07)));
    const oreille=1-lisse(hypot(x-.104,y-.026),.005,.011);
    c.lerp(capuchon,oreille);
    point(x,y,z,c,0,lisse(x-.21*(y-.025),.092,.106));
  });
  const rouge=new T.Color(0xc13622);
  volume([[.139,.021,.009],[.158,.02,.006],[.174,.019,.004],[.187,.016,0]],8,
    ([x,y,r],a)=>point(x,y+r*sin(a),r*.78*cos(a),rouge));
  const yeux=new T.Color(0x0d0b09);
  for(const s of [-1,1]){
    for(const [x,r,c] of [[.125,.0058,blanc],[.126,.0043,yeux]]){
      const z=s*(r>.005?.0226:.024);
      volume([-1,-.68,0,.68,1],8,(u,a)=>{
        const d=r*Math.sqrt(1-u*u);
        point(x+r*u,.029+d*sin(a),z+d*cos(a)*.67,c);
      });
    }
  }
  // Éventail court, deux pattes fines plaquées sous la queue.
  volume([[-.202,.013,0,0],[-.196,.012,.002,.058],[-.177,.011,.004,.055],[-.1,.005,.009,.023],[-.067,.004,0,0]],12,
    ([x,y,ry,rz],a)=>point(x,y+ry*sin(a),rz*cos(a),blanc));
  for(const s of [-1,1]){
    volume([[-.133,-.006,0],[-.12,-.008,.003],[-.092,-.009,.002],[-.06,-.012,0]],6,
      ([x,y,r],a)=>point(x,y+r*sin(a),s*.013+1.6*r*cos(a),rouge));
  }
  // Demi-envergure 46 cm. Chaque coupe donne la fuite, l'attaque,
  // la demi-épaisseur et la flèche verticale. Les rémiges externes
  // se resserrent après le poignet, avec une virgule blanche en avant.
  const aile=[
    [.013,-.064,.052,.016,0],[.045,-.081,.059,.014,.004],
    [.097,-.085,.062,.012,.009],[.17,-.079,.075,.009,.009],
    [.225,-.065,.087,.007,.006],[.246,-.059,.088,.007,.003],
    [.267,-.056,.082,.006,0],[.304,-.057,.068,.005,-.004],
    [.344,-.059,.043,.004,-.007],[.373,-.062,.018,.004,-.01],
    [.411,-.067,-.019,.003,-.015],[.443,-.077,-.055,.002,-.021],
    [.46,-.083,-.083,0,-.025]
  ];
  for(const s of [-1,1]){
    volume(aile,low?10:16,([d,ar,av,r,h],a)=>{
      const u=(1-cos(a))*.5, x=ar+(av-ar)*u;
      const y=.012+h+r*sin(a)+r*.53*sin(Math.PI*u);
      const dessous=Math.max(-sin(a),0);
      const c=manteau.clone().lerp(blanc,.72*dessous+.22*u);
      c.lerp(blanc,Math.max(1-lisse(u,.03,.19),lisse(d,.212,.31)*lisse(u,.38,.72)));
      c.lerp(noir,lisse(d,.29,.34)*(1-lisse(u,.18,.46)+lisse(u,.18,.46)*lisse(d,.417,.459)));
      point(x,y,d*s,c,s);
    },s<0);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(couleurs,3));
  geo.setAttribute('plume',new T.Float32BufferAttribute(rig,2));
  geo.setIndex(indices);geo.computeVertexNormals();
  // Tenir compte du débattement même avec les ailes en V.
  geo.boundingSphere=new T.Sphere(new T.Vector3(),.51);
  return geo;
}

// Deux rotations calculées par oiseau. La pointe prend du retard lors
// de la remontée. La base, le poignet et les normales restent solidaires.
function plumage(ete) {
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.83});
  m.onBeforeCompile=shader=>{
    shader.uniforms.nuptial=ete;
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>',`#include <common>
        attribute vec2 plume;
        attribute vec4 vol;
        uniform float nuptial;
        vec2 pivoter(vec2 p,vec2 cs) {
          return cs.x*p+cs.y*vec2(-p.y,p.x);
        }`)
      .replace('#include <color_vertex>',`#include <color_vertex>
        vColor.rgb=mix(vColor.rgb,vec3(${capuchon.toArray().join(',')}),plume.y*nuptial);`)
      .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
        vec3 corps=position;
        if(plume.x!=0.){
          vec2 origine=vec2(.018,.012);
          vec2 p=vec2(abs(position.z),position.y)-origine;
          vec2 n=vec2(objectNormal.z*plume.x,objectNormal.y);
          float t=smoothstep(.170,.284,p.x);
          vec2 axe=vec2(.228,.003);
          vec2 orient=normalize(mix(vol.xy,vol.zw,t));
          p=pivoter(axe,vol.xy)+pivoter(p-axe,orient)+origine;
          n=pivoter(n,orient);
          corps.zy=vec2(plume.x*p.x,p.y);
          objectNormal.zy=vec2(plume.x*n.x,n.y);
        }`)
      .replace('#include <begin_vertex>','vec3 transformed=corps;');
  };
  m.customProgramCacheKey=()=>'mouette-articulee-v1';
  return m;
}

export function volDeMouettes(low,rnd){
  const oiseaux=Array.from({length:low?6:12},()=>({
    r:8+14*rnd(),h:1.55+4*rnd(),v:.25+.2*rnd(),ph:rnd()*deuxPi,
    cx:760+(rnd()-.5)*40,cz:395+(rnd()-.5)*30
  }));
  const geo=mouette(low),ete={value:0};
  const vol=new T.InstancedBufferAttribute(new Float32Array(4*oiseaux.length),4);
  geo.setAttribute('vol',vol.setUsage(T.DynamicDrawUsage));
  const mesh=new T.InstancedMesh(geo,plumage(ete),oiseaux.length);
  mesh.name='Mouettes rieuses';
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.boundingSphere=new T.Sphere(new T.Vector3(760,3.7,395),54);
  const pose=new T.Object3D();
  let dernier=-1;
  function update(t,elev,mois=5,jour=1){
    const d=mois+jour/31,cible=lisse(d,1.52,3.42)*(1-lisse(d,6.53,8.35));
    ete.value+= (cible-ete.value)*(dernier<0?1:1-Math.exp(-4*(t-dernier)));
    dernier=t;
    mesh.count=elev<15&&elev> -4?oiseaux.length:elev<=-4?0:oiseaux.length/3;
    mesh.visible=mesh.count>0;
    for(let i=0;i<mesh.count;i++){
      const {r,h,v,ph,cx,cz}=oiseaux[i], a=t*v+ph,s=sin(a),c=cos(a);
      const x=cx+c*r,z=cz+s*r*.7;
      const dx=-s*r*v,dz=c*r*.7*v,vi=hypot(dx,dz);
      const grimpe=2.3*a,y=h+.6*sin(grimpe),dy=1.38*v*cos(grimpe);
      const banque=atan2(.7*r*r*v*v*v,9.81*vi);
      const force=lisse(sin(1.43*a+ph)+.37*sin(2.9*a-ph),-.44,.60);
      const f=(15.4+1.67*cos(ph))*t+ph+.44*sin(1.86*a);
      const bras=.16+(.025+.66*force)*sin(f),main=-.135+(.04+.82*force)*sin(f-.79);
      vol.setXYZW(i,cos(bras),sin(bras),cos(main),sin(main));
      pose.position.set(x,y-.018*force*sin(f),z);
      pose.rotation.set(banque,-atan2(dz,dx),atan2(dy,vi),'YZX');
      pose.updateMatrix();
      mesh.setMatrixAt(i,pose.matrix);
    }
    mesh.instanceMatrix.needsUpdate=vol.needsUpdate=true;
  }
  return {mesh,update};
}
