// Microrelief des sols. La hauteur est en mètres, la fréquence d'échantillonnage
// diminue avec la distance. La même texture sert aux plages de terre et à la vase.
import * as T from 'three';
import {seeded} from './props/outils.js';

export function soilMap(low) {
  const size=low ? 512 : 1024, r=seeded(5722);
  const buffer=new Float32Array(size*size*4);
  // Deux champs indépendants de bruit périodique, grains et fissures.
  for(let f=8,amp=.235; f<=size;f*=2,amp*=.817) {
    const field=Float32Array.from({length:2*f*f},()=>2*r()-1);
    const edge=f-1;
    for(let j=0;j<size;j++){
      const y=j*f/size, v=Math.floor(y), fy=y-v, b=fy*fy*(3-2*fy);
      for(let i=0;i<size;i++){
        const x=i*f/size, u=Math.floor(x), fx=x-u, a=fx*fx*(3-2*fx);
        const p=4*(i+j*size);
        const x0=2*u,x1=2*((u+1)&edge),y0=2*v*f,y1=2*((v+1)&edge)*f;
        for(let k=0;k<2;k++){
          const top=field[y0+x0+k]*(1-a)+field[y0+x1+k]*a;
          const bottom=field[y1+x0+k]*(1-a)+field[y1+x1+k]*a;
          const val=top*(1-b)+bottom*b;
          buffer[p+k]+=amp*val;
          if(f>32) buffer[p+2]+=amp*(.442-Math.abs(val));
        }
      }
    }
  }
  const bytes=new Uint8ClampedArray(buffer.length);
  for(let i=0;i<bytes.length;i+=4) {
    const grain=r();
    bytes[i]=127.5+buffer[i]*243;
    bytes[i+1]=127.5+buffer[i+1]*263;
    bytes[i+2]=122+buffer[i+2]*470+97*(grain-.5);
    bytes[i+3]=r()<.061 ? 255*grain : 0;
  }
  const texture=new T.DataTexture(new Uint8Array(bytes.buffer),size,size);
  texture.wrapS=texture.wrapT=T.RepeatWrapping;
  texture.generateMipmaps=true;
  texture.magFilter=T.LinearFilter;
  texture.minFilter=T.LinearMipmapLinearFilter;
  texture.anisotropy=4;
  texture.needsUpdate=true;
  return texture;
}

export const soilGLSL = /* glsl */`
  uniform sampler2D soilMap;
  // Distance aux cassures d'une cellule, grain et galbe d'une pierre.
  // Une cellule mesure 2 à 5 cm. À incidence rasante, fondre le relief
  // et la teinte individuels dans leur moyenne avant le sous-échantillonnage.
  vec3 clasts(vec2 p, vec3 grain, float empreinte) {
    float detail=1.-smoothstep(.18,1.08,empreinte);
    vec3 moyen=vec3(.817,.5+.13*(grain.g-.5),.598+.12*(grain.b-.5));
    if(detail<.001)return moyen;
    vec2 uv=vec2(1.13,.834)*p+grain.gb*.321;
    vec2 cell=floor(uv), f=fract(uv);
    float closest=9., nextDist=10., tint=0.;
    for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++){
      vec2 o=vec2(float(i),float(j)), id=cell+o;
      vec2 c=vec2(th(id),th(id+17.))*.932+.034+o-f;
      float d=dot(c,c)*(.75+.34*th(id+5.));
      if(d<closest){
        nextDist=closest; closest=d; tint=th(id+3.1);
      }else nextDist=min(nextDist,d);
    }
    float joint = sqrt(nextDist)-sqrt(closest);
    float silhouette = smoothstep(.015,.103,joint-.041*grain.g);
    float height = (.63+.51*tint)*(.48+.48*sqrt(max(0.,1.-closest*1.6)))*silhouette;
    return mix(moyen,vec3(silhouette,tint,height),detail);
  }
  vec3 surfaceBump(vec3 N, vec3 P, float h){
    vec3 a=dFdx(P), b=dFdy(P);
    vec3 r1=cross(b,N),r2=cross(N,a);
    float det=dot(a,r1);
    vec3 grad=dFdx(h)*r1+dFdy(h)*r2;
    return normalize(max(abs(det),.00000000001)*N-sign(det)*grad);
  }
`;

// Gravier et brindilles au premier plan. Une tuile peut être rejetée hors champ
// en une fois. La teinte au pied d'une pierre reproduit la lumière masquée.
function chip(seed) {
  const geometry=new T.IcosahedronGeometry(1,0);
  const p=geometry.attributes.position;
  const colors=[];
  for(let i=0;i<p.count;i++){
    const x=p.getX(i), y=p.getY(i), z=p.getZ(i);
    const q=1+.205*Math.sin(47*x+97*y+67*z+seed);
    p.setXYZ(i,q*x, (.79+.21*q)*y, q*z);
    const value=(.52+.56*y+.12*q);
    colors.push(value,value,value*.95);
  }
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  return geometry;
}

export function shoreDetail(data,low,shoreAt) {
  const r=seeded(885), sample=data.groundAt ?? data.heightAt;
  const group=new T.Group();
  group.name='grèves';
  const pebbles = [chip(1),chip(93),chip(117)];
  const stone = new T.MeshStandardMaterial({roughness:.86,vertexColors:true});
  const straw = new T.MeshStandardMaterial({roughness:.91,vertexColors:true,side:T.DoubleSide});
  // Réduire chaque élément autour de son propre centre avant de retirer
  // la touffe. Les brins les plus longs mesurent 38 cm, les pierres 1–9 cm.
  const limite={value:0},lots=[];
  for(const mat of [stone,straw]){
    mat.onBeforeCompile=shader=>{
      shader.uniforms.porteeGreve=limite;
      shader.vertexShader='uniform float porteeGreve;\n'+shader.vertexShader
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          #ifdef USE_INSTANCING
            vec3 centre=instanceMatrix[3].xyz;
            vec3 pivot=vec3(0.);
          #else
            vec3 centre=position;
            vec3 pivot=position-decalage;
          #endif
          float lointain=smoothstep(.57*porteeGreve,porteeGreve,distance(cameraPosition,centre));
          transformed=mix(transformed,pivot,lointain);`);
      if(mat===straw)shader.vertexShader='attribute vec3 decalage;\n'+shader.vertexShader;
    };
  }
  const matrix = new T.Matrix4(), euler=new T.Euler(), q=new T.Quaternion(), pos=new T.Vector3(), scale=new T.Vector3();
  const palette=[0x8f7764,0x94846f,0xb49b80,0x686460,0x786855,0xb3a99c,0x877b72,0x837874,0x5d5549,0xc0ad9c].map(c=>new T.Color(c));
  const color=new T.Color();
  function patch(cx,cz,rx,rz,n,amount,distribution,size=1) {
    const items=[[],[],[]], debris=[], tints=[],ecarts=[];
    for (let i=0;i<Math.round(n*(low ? .37 : 1));i++) {
      const t=2*Math.PI*r(), d=Math.sqrt(r()), x=cx+Math.cos(t)*d*rx, z=cz+Math.sin(t)*d*rz;
      const y=sample(x,z);
      if (data.surChemin?.(x,z,.08) || y<-.048 || !distribution(x,z,y,d)) continue;
      const u=r(), length=size*(.009+.044*u**3)*(.56+r()*.91);
      const w=length*(.45+r()*.54), h=w*(.5+.55*r());
      const grey=palette[Math.floor(r()*palette.length)];
      const wet = .46+.54*T.MathUtils.smoothstep(y,0,.224);
      color.copy(grey).multiplyScalar((.57+.94*r())*wet);
      euler.set((r()-.5)*.8,r()*Math.PI,(r()-.5)*.8,'YXZ');
      pos.set(x,y+.12*h,z);
      scale.set(length,h,w);
      matrix.compose(pos,q.setFromEuler(euler),scale);
      items[i%3].push([matrix.clone(),color.clone()]);
    }
    items.forEach((list,k)=>{
      if(!list.length) return;
      const mesh=new T.InstancedMesh(pebbles[k],stone,list.length);
      list.forEach(([a,c],i)=>{mesh.setMatrixAt(i,a);mesh.setColorAt(i,c);});
      mesh.receiveShadow=true;
      mesh.userData.noCast=true;
      lots.push({mesh,cx,cz,r:Math.max(rx,rz)+.2});
      group.add(mesh);
    });
    for(let i=0;i<amount*(low ? .42 : 1);i++){
      const t=r()*2*Math.PI, d=Math.sqrt(r()), x=cx+rx*d*Math.cos(t),z=cz+rz*d*Math.sin(t);
      const y=sample(x,z);
      if(y<.016 || data.surChemin?.(x,z,.25)) continue;
      const twig=r()<.17, len=(twig ? .334 : .175)*(.141+r()**1.79), w=twig ? .0054 : .0027;
      const a=r()*Math.PI+1.6*Math.sin(x*3+z);
      const dx=Math.cos(a),dz=Math.sin(a);
      const bend=(r()-.5)*len*.159;
      const mx=x+.5*len*dx+bend*dz,mz=z+.5*len*dz-bend*dx,my=sample(mx,mz)+.011;
      color.set(twig ? 0x59412b : r()<.56 ? 0xb39966 : 0x907547).multiplyScalar(.38+r());
      const point=(k,s)=>{
        const u=x+len*k*dx+(bend*Math.sin(k*Math.PI)+w*s)*dz;
        const v=z+len*k*dz-(bend*Math.sin(k*Math.PI)+w*s)*dx;
        const h=sample(u,v)+.004+.007*Math.sin(k*Math.PI);
        debris.push(u,h,v);
        ecarts.push(u-mx,h-my,v-mz);
        tints.push(color.r,color.g,color.b);
      };
      for(let j=0;j<3;j++){
        const a=j/3,b=(j+1)/3;
        point(a,1); point(b,1); point(a,-1);
        point(a,-1); point(b,1); point(b,-1);
      }
    }
    if(!debris.length)return;
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(debris,3));
    g.setAttribute('decalage',new T.Float32BufferAttribute(ecarts,3));
    g.setAttribute('color',new T.Float32BufferAttribute(tints,3));
    g.computeVertexNormals();
    const mesh=new T.Mesh(g,straw);
    mesh.userData.noCast=true;
    lots.push({mesh,cx,cz,r:Math.max(rx,rz)+.5});
    group.add(mesh);
  }
  patch(-699.58,-259.92,2.38,1.94,12500,1790,(x,z,y,d)=>r()>d**3*.83);
  patch(-697.7,-257.86,3.669,3.73,1734,3704,()=>true,.652);
  patch(-367.39,293.03,4.52,4.144,3641,1932,()=>true,.711);
  patch(-556.5,254.4,4.28,3.54,1046,1174,()=>true,.757);
  patch(-653.6,-348.52,5.417,4.79,3634,1815,(x,z)=>shoreAt(x,z)<2.79);
  patch(-689.84,-267.44,6.51,9.52,11733,0,(x,z)=>shoreAt(x,z)<1.17+.28*r(),1.183);
  function lod(camera){
    const p=camera.position;
    const d=limite.value=(low?52:82)*Math.max(1,Math.abs(camera.projectionMatrix.elements[5]));
    for(const {mesh,cx,cz,r} of lots)mesh.visible=(p.x-cx)**2+(p.z-cz)**2<(d+r)**2;
  }
  return {group,lod};
}
