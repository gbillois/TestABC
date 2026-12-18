// De petits bouquets en 3D sortent de la masse sombre de chaque buisson.
// Branches réparties en spirale, feuilles par paires puis une feuille terminale.
import * as T from 'three';
import {weatherUniforms, saisonGLSL} from './precip.js';

function foliage(n) {
  let seed = n * 117;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const pos=[], normals=[], colors=[];
  const point=(p,n,k)=>{
    pos.push(p.x,p.y,p.z); normals.push(n.x,n.y,n.z);
    colors.push(k*(.87+.28*rnd()),k,k*(.61+.62*rnd()));
  };
  for(let i=0;i<n;i++){
    const a=2.399963*i, y=(i+.5)/n*1.52-.52, r=Math.sqrt(1-y*y);
    const N=new T.Vector3(r*Math.cos(a),y,r*Math.sin(a));
    const u=new T.Vector3(-Math.sin(a),0,Math.cos(a)), v=new T.Vector3().crossVectors(N,u);
    const f=1+.041*Math.sin(a*7+y*13)+.043*Math.sin(a*11-y*8)+.12*rnd();
    const base=N.clone().multiplyScalar(f-.16);
    const hue=(.74+.62*rnd())*(.63+.52*y);
    for(let j=0;j<7;j++){
      const b=j*2.4+a;
      const tangent=u.clone().multiplyScalar(Math.cos(b)).addScaledVector(v,Math.sin(b));
      const lateral=new T.Vector3().crossVectors(tangent,N);
      const root=base.clone().addScaledVector(N,j*.026);
      const mid=root.clone().addScaledVector(tangent,.077).addScaledVector(N,.049);
      const tip=mid.clone().addScaledVector(tangent,.068).addScaledVector(N,.017);
      tip.y-=rnd()*.052;
      const left=mid.clone().addScaledVector(lateral,.036);
      const right=mid.clone().addScaledVector(lateral,-.036);
      const normal=N.clone().addScaledVector(tangent,-.32).addScaledVector(lateral,rnd()-.5);
      normal.y+=.36; normal.normalize();
      // Sens cohérent pour que la lumière ne se retourne pas entre les deux faces.
      const k=hue*(.7+.16*j);
      point(root,normal,k*.44);point(left,normal,k);point(tip,normal,k*1.15);
      point(root,normal,k*.44);point(tip,normal,k*1.15);point(right,normal,k*.93);
    }
  }
  const geo=new T.BufferGeometry();
  for(const [name,arr] of Object.entries({position:pos,normal:normals,color:colors}))
    geo.setAttribute(name,new T.Float32BufferAttribute(arr,3));
  return geo;
}

export function feuillesArbustes() {
  const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.8});
  material.onBeforeCompile=s=>{
    s.uniforms.saison=weatherUniforms.saison;
    // Quand le limbe approche la taille d'un pixel, le ramener vers
    // le cœur de la haie. Le volume porteur reste visible en permanence.
    s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 racine=(modelMatrix*instanceMatrix[3]).xyz;
      float dFeuille=length(cameraPosition-racine)/max(.75,projectionMatrix[1][1]*.52);
      transformed*=1.-smoothstep(24.,53.,dFeuille);
    `);
    s.fragmentShader='uniform vec4 saison;\n'+saisonGLSL+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      diffuseColor.rgb=saisonFeuille(diffuseColor.rgb,fract(vColor.g*91.7+vColor.r*37.1),saison);`).replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      // Les limbes sont translucides et gardent la normale du houppier.
      normal *= faceDirection;
    `);
  };
  return material;
}

export function plantShrubs(group, list, low) {
  // (390 feuilles par buisson faisaient 2,7 millions de triangles, dessinés trois fois : image, reflet, ombres)
  const geo=foliage(low ? 90 : 170);
  const material=feuillesArbustes();
  const cells=new Map();
  for(const plant of list) {
    const id=Math.floor(plant.x/16)+':'+Math.floor(plant.z/16);
    if(!cells.has(id))cells.set(id,[]);
    cells.get(id).push(plant);
  }
  const tmp=new T.Object3D();
  for(const batch of cells.values()) {
    const mesh=new T.InstancedMesh(geo,material,batch.length);
    batch.forEach(({x,y,z,rx,ry,rz,color},i)=>{
      tmp.position.set(x,y,z); tmp.rotation.y=Math.sin(x+z)*.4;
      tmp.scale.set(rx,ry,rz); tmp.updateMatrix();
      mesh.setMatrixAt(i,tmp.matrix);
      mesh.setColorAt(i,color.clone().multiplyScalar(1.48));
    });
    mesh.name='repousses'; group.add(mesh);
    mesh.userData.sansContact=true;
  }
}

// Chaque instance pointe dans la direction de la pousse, pas vers la caméra.
export function pousse(){
  const pos=[],nrm=[],col=[];
  function feuille(t,l,h,d){
    const v=(x,y,z)=>new T.Vector3(x,y,z);
    const pied=v(0,t,0),tip=v(l,t+h,d),mid=v(.46*l,t+h*.75,d*.48);
    const droite=v(-d,0,l).normalize().multiplyScalar(.021);
    const dir=v(3*l,.74,3*d).normalize();
    for(const s of [-1,1]){
      const bord=mid.clone().addScaledVector(droite,s);
      bord.y-=.01;
      const n=dir.clone().addScaledVector(droite,s*16).normalize();
      for(const [p,k] of [[pied,.42+t*2],[bord,.83+t*2],[tip,1.2+t*2]]){
        pos.push(...p.toArray());nrm.push(...n.toArray());col.push(k*.97,k,.89*k);
      }
    }
  }
  for(let i=0;i<4;i++){
    const t=i*.035, a=i*1.72;
    const dx=Math.cos(a)*(.085-t*.26), dz=Math.sin(a)*(.088-t*.28);
    feuille(t,dx,.05,dz);feuille(t,-dx,.049,-dz);
  }
  const geo=new T.BufferGeometry();
  for(const [key,arr] of [['position',pos],['normal',nrm],['color',col]])
    geo.setAttribute(key,new T.Float32BufferAttribute(arr,3));
  return geo;
}
