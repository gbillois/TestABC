// Petit banc argenté. Le corps ondule surtout près du pédoncule,
// la queue suit le déphasage de l'onde sans quitter les flancs.
import * as T from 'three';
const {sin,cos,PI}=Math;
function poisson(){
  const p=[],indices=[],couleurs=[];
  const point=(x,y,z,c)=>{p.push(x,y,z);couleurs.push(...c);return p.length/3-1;};
  const fin=[.162,.095,.037];
  const gris=[.186,.234,.21];
  for(const [x,h,r,dy] of [[.105,.004,.003,.001],[.09,.014,.009,.002],[.066,.023,.014,.002],
    [.031,.029,.016,.001],[-.016,.028,.015,.003],[-.063,.017,.007,.002],[-.094,.008,.003,.004]]){
    const base=p.length/3;
    for(let i=0;i<12;i++){
      const a=i/6*PI,y=cos(a),b=sin(a);
      const c=y>.7?[.047,.081,.063]:y>.2?gris:y<-.48?[.41,.399,.306]:[.44,.464,.378];
      const j=point(x,h*y+dy,b*r,c),k=base+(i+1)%12;
      if(base)indices.push(j-12,k-12,j,j,k-12,k);
    }
  }
  function triangle(c,...pts){for(const [x,y,z=0] of pts)indices.push(point(x,y,z,c));}
  triangle(gris,[.105,.005],[.105,-.003],[.106,.0,.002]);
  for(const s of [-1,1]){
    triangle(fin,[-.09,.004],[-.144,.004+.033*s],[-.128,.004]);
    triangle(gris,[-.09,.004],[-.088,.004+.007*s],[-.144,.004+.033*s]);
    triangle(fin,[.057,-.005,s*.013],[.016,-.025,s*.027],[.026,-.008,s*.016]);
    for(const [r,c,b] of [[.0061,[.65,.43,.124],.013],[.0036,[.011,.016,.007],.0134]])
      for(let j=0;j<8;j++){
        const a=j*PI/4;
        triangle(c,[.081,.006,s*b],[.081+cos(a)*r,.006+sin(a)*r,s*b],[.081+cos(a+.785)*r,.006+sin(a+.785)*r,s*b]);
      }
  }
  triangle(gris,[.009,.028],[-.03,.052],[-.041,.023]);
  triangle(fin,[.013,-.024],[-.018,-.044],[-.016,-.024]);
  triangle(fin,[-.042,-.018],[-.071,-.03],[-.061,-.011]);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('color',new T.Float32BufferAttribute(couleurs,3));
  g.setIndex(indices);g.computeVertexNormals();
  return g;
}

export function banc(scene,temps,low,sol){
  const n=low?9:17;
  const m=new T.MeshStandardMaterial({roughness:.394,metalness:.163,vertexColors:true,side:T.DoubleSide});
  m.onBeforeCompile=sh=>{
    sh.uniforms.nageoire=temps;
    sh.vertexShader='uniform float nageoire;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
      vec3 transformed=position;
      float u=(.09-position.x)*4.;
      float phase=nageoire*(12.+.46*mod(float(gl_InstanceID),7.))+float(gl_InstanceID)*1.463;
      transformed.z+=.039*sin(phase-3.8*u)*u*u;
    `);
  };
  const b=new T.InstancedMesh(poisson(),m,n);
  b.name='banc-de-petits-poissons';b.frustumCulled=false;b.layers.set(1);
  scene.add(b);
  const a=new T.Object3D();
  let origine=null,dernierBain=null;
  return (nage,c)=>{
    b.visible=!!nage&&!nage.bassin;
    if(!b.visible)return;
    if(dernierBain!==nage){
      dernierBain=nage;
      const theta=c.heading*PI/180;
      origine={x:c.x,z:c.z,dx:sin(theta),dz:-cos(theta),t:nage.temps};
    }
    const {x,z,dx,dz,t}=origine;
    const temps=nage.temps-t;
    for(let i=0;i<n;i++){
      const ph=i*2.412;
      const p=temps*.137+.239*sin(ph)+.091*cos(i*4.14);
      const v=3.63*cos(p)+.571*cos(ph*3.)+.411*sin(i*10.8);
      const u=4.038*sin(p)-.72;
      const X=x+v*dx-u*dz,Z=z+v*dz+u*dx;
      const d=-sol(X,Z);
      const ecart=Math.hypot(X-c.x,Z-c.z);
      const visible=T.MathUtils.smoothstep(d,.56,1.08)*T.MathUtils.smoothstep(ecart,.73,1.35);
      const h=Math.min(d-.143,Math.max(.29,.97+.317*sin(temps*.68+i*4.741)+.126*sin(i*15)));
      a.position.set(X,-h,Z);
      a.rotation.set(0,Math.atan2(-dx*cos(p)+dz*sin(p),-dz*cos(p)-dx*sin(p)),-.134*cos(temps*.68+i*4.741),'YXZ');
      a.scale.setScalar(Math.max(.0001,visible*(1.09+.39*cos(ph))));a.updateMatrix();
      b.setMatrixAt(i,a.matrix);
    }
    b.instanceMatrix.needsUpdate=true;
  };
}
