// Toile tendue entre huit baleines, lambrequin festonné et ourlet.
// La même coupe est utilisée sur la plage et aux tables de la buvette.
import * as T from 'three';
import {model} from './models.js';

export function parasol(couleur, r=1.05, h=2.28, uni=false) {
  const b=model(), ivoire=0xf5ebd6, pos=[], couleurs=[], indices=[];
  const teinte=new T.Color(couleur), bord=new T.Color(ivoire);
  const v=(p,c)=>{pos.push(...p); couleurs.push(c.r,c.g,c.b);};
  const n=8, m=10, drape=r*.409;
  for(let i=0;i<n;i++) {
    const a=2*Math.PI*i/n, d=2*Math.PI/n;
    const pointe=(t)=>[r*t*Math.cos(a),h-.022-drape*t,r*t*Math.sin(a)];
    b.cylinder([0,h-.032,0],pointe(1),.01,ivoire,'trim',6);
    b.cylinder([0,h-.51,0],pointe(.46),.009,ivoire,'trim',6);
    const debut=pos.length/3, toile=i%2===0||uni?teinte:bord;
    for(let k=0;k<=m;k++){
      const u=k/m, s=Math.sin(u*Math.PI);
      const x=r*T.MathUtils.lerp(Math.cos(a),Math.cos(a+d),u);
      const z=r*T.MathUtils.lerp(Math.sin(a),Math.sin(a+d),u);
      const y=h-drape-.039*s;
      for (let j=0;j<=6;j++){
        const t=.017+.983*j/6;
        const f=t*(1.-.036*s*t);
        v([x*f,h+t*(y-h)+.044*s*Math.sin(t*Math.PI),z*f],toile);
      }
      const pli=1.-.036*s, bas=y-.084-.054*Math.sin(u*2*Math.PI)**2;
      v([x*pli,bas+.016,z*pli],toile);
      v([x*pli,bas,z*pli],bord);
      if (k===0) continue;
      for(let j=0;j<8;j++){
        const t=debut+9*k+j;
        indices.push(t-9,t,t-8,t,t+1,t-8);
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(couleurs,3));
  geo.setIndex(indices); geo.computeVertexNormals();
  b.add(new T.CylinderGeometry(.02,.026,h+.09,14),ivoire,'trim',[0,h/2-.034,0]);
  b.add(new T.CylinderGeometry(.055,.058,.116,14),0xcac9c1,'trim',[0,h-.51,0]);
  b.add(new T.SphereGeometry(.052,14,10),ivoire,'trim',[0,h+.016,0]);
  const g=b.finish('parasol');
  g.add(new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.89,side:T.DoubleSide})));
  g.children.forEach(o=>o.castShadow=o.receiveShadow=true);
  return g;
}
