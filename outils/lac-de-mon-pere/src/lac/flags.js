// Toile souple. Chaque rangée est intégrée depuis la drisse par petits
// segments de longueur constante. La gravité fait tomber le bord libre
// quand la pression du vent diminue. Le même maillage sert pour l'ombre.
import * as T from 'three';
const white='#f5f3e8',blue='#163b85',red='#cb283c';

function cloth(pattern) {
  const c=document.createElement('canvas');
  c.width=512;c.height=384;
  const g=c.getContext('2d');
  g.fillStyle=white;g.fillRect(0,0,512,384);
  if(pattern==='france'){
    g.fillStyle=blue;g.fillRect(0,0,171,384);
    g.fillStyle=red;g.fillRect(341,0,171,384);
  }else{
    g.fillStyle=pattern==='rouge'?red:pattern==='bleu'?blue:white;
    g.fillRect(0,0,512,384);
    g.fillStyle=pattern==='blanc'?blue:white;
    g.beginPath();g.moveTo(256,65);g.lineTo(256,247);g.lineTo(144,247);g.closePath();g.fill();
    g.beginPath();g.moveTo(268,94);g.lineTo(348,247);g.lineTo(268,247);g.closePath();g.fill();
    g.lineWidth=7;g.strokeStyle=g.fillStyle;
    g.beginPath();g.moveTo(109,269);g.bezierCurveTo(231,231,283,308,383,264);g.stroke();
  }
  g.fillStyle='rgba(236,232,218,.87)';g.fillRect(0,0,8,384);
  g.strokeStyle='rgba(62,49,41,.31)';g.lineWidth=2;g.setLineDash([4,3]);g.strokeRect(6,5,500,374);
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
  return new T.MeshStandardMaterial({map:texture,side:T.DoubleSide,roughness:.89});
}

export function flagRig(group) {
  const fabric=new Map(), flags=[];
  const cols=30,rows=12;
  function add(x,y,z,length,height,pattern='france',tilt=0,pointed=false) {
    if(!fabric.has(pattern))fabric.set(pattern,cloth(pattern));
    const geometry=new T.PlaneGeometry(length,height,cols,rows);
    geometry.attributes.position.setUsage(T.DynamicDrawUsage);
    geometry.attributes.normal.setUsage(T.DynamicDrawUsage);
    geometry.boundingSphere=new T.Sphere(new T.Vector3(0,-height*.5,0),length+height);
    const mesh=new T.Mesh(geometry,fabric.get(pattern));
    mesh.name='pavillon-'+pattern;
    mesh.position.set(x,y,z);
    group.add(mesh);
    flags.push({geometry,length,height,tilt,pointed,seed:x*2.35+z*.78});
  }
  let angle, travel=0;
  function update(time,dt,state){
    const U=state.windSpeed ?? 0;
    const target=((state.windFrom ?? 225)+180)*Math.PI/180;
    if(angle===undefined)angle=target;
    angle+=Math.atan2(Math.sin(target-angle),Math.cos(target-angle))*(1-Math.exp(-dt*3.1));
    travel+=Math.min(14,1.66+U*2.94)*dt;
    for(const f of flags){
      const {geometry,length,height,tilt,pointed,seed}=f;
      const wind=U*(.86+.15*Math.sin(time*1.6+seed)+.08*Math.sin(time*3.5+seed));
      const pull=wind/(wind+1.24), gust=Math.sin(time*1.27+seed)*.14;
      const direction=angle+gust*.58;
      const p=geometry.attributes.position;
      for(let j=0;j<=rows;j++){
        const v=j/rows;
        let x=-tilt*height*v,y=-height*v,z=0;
        const ds=length/cols*(pointed?.08+.92*v:1);
        p.setXYZ(j*(cols+1),x,y,z);
        for(let i=1;i<=cols;i++){
          const u=i/cols;
          const phase=u*8.46-travel+v*.74+seed;
          const flutter=Math.sin(phase)+.42*Math.sin(phase*1.84-v*1.72+time*.27);
          const yaw=direction+(.36+.24*u)*flutter+.13*Math.cos(4.3*v+phase*2);
          const sag=(1-pull)*(1.12+.44*u)+gust*.32+(.05+pull*.25)*Math.sin(phase+2.35+v*.56)*u;
          const d=ds*Math.cos(sag);
          x+=Math.sin(yaw)*d;y-=Math.sin(sag)*ds;z-=Math.cos(yaw)*d;
          p.setXYZ(j*(cols+1)+i,x,y,z);
        }
      }
      p.needsUpdate=true;
      geometry.computeVertexNormals();
    }
  }
  update(0,0,{});
  return {add,update};
}
