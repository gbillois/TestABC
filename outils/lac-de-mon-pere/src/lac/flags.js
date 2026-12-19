// Toile souple. Chaque rangée est intégrée depuis la drisse par petits
// segments de longueur constante. La gravité fait tomber le bord libre
// quand la pression du vent diminue. Le même maillage sert pour l'ombre.
import {normalesToile} from './toile.js';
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
  }else if(pattern==='ludolac'){
    g.fillStyle='#755b92';g.fillRect(0,0,512,256);
    g.fillStyle=white;g.font='italic 800 88px sans-serif';g.textAlign='center';
    g.fillText('Ludolac',256,193);
    g.strokeStyle='#59bdbf';g.lineWidth=16;g.beginPath();g.moveTo(0,333);
    g.bezierCurveTo(172,187,372,422,522,295);g.stroke();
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

// Le vent moyen donne la direction commune. Un train de risées se
// propage sur la rive tandis que chaque toile a son propre battement.
export function flagRig(group) {
  const fabric=new Map(),flags=[];
  function add(x,y,z,length,height,pattern='france',tilt=0,pointed=false) {
    if(!fabric.has(pattern))fabric.set(pattern,cloth(pattern));
    const courbe=pointed==='courbe';
    const cols=pointed?11:21,rows=pointed?16:10;
    const geometry=new T.PlaneGeometry(length,height,cols,rows);
    geometry.attributes.position.setUsage(T.DynamicDrawUsage);
    geometry.attributes.normal.setUsage(T.DynamicDrawUsage);
    geometry.boundingSphere=new T.Sphere(new T.Vector3(0,-height*.5,0),length+height);
    const mesh=new T.Mesh(geometry,fabric.get(pattern));
    mesh.name='pavillon-'+pattern;
    mesh.position.set(x,y,z);
    group.add(mesh);
    const phase=Math.sin(x*.813+z*2.507)*7.476;
    const tension=.99+.164*Math.sin(phase*1.72)+.079*Math.sin(z*1.37);
    flags.push({mesh,geometry,length,height,tilt,pointed,courbe,phase,tension,cols,rows,
      onde:phase,cap:null,dernier:-1});
  }
  let trajet=0;
  function update(time,dt,state,camera){
    const U=state.windSpeed??0;
    const cible=((state.windFrom??225)+180)*Math.PI/180;
    trajet+=dt*U;
    for(const f of flags){
      const {geometry,length,height,tilt,pointed,courbe,phase,tension,cols,rows}=f;
      const {x:X,z:Z}=f.mesh.position;
      const risee=.63*Math.sin(.124*X-.088*Z-trajet*.147)+.37*Math.sin(.38*Z+.51*X-trajet*.311+phase);
      const local=U*(.94+.23*risee+.077*Math.sin(time*(1.9*tension)+phase));
      const pull=local/(local+1.48);
      const vitesse=(pointed?.87:1)*tension*Math.sqrt(1.46/length);
      f.onde+=dt*vitesse*(.66+15.2*(1-Math.exp(-local*.187)));
      const direction=cible+.17*risee+.13*Math.cos(time*.91*tension+phase);
      if(f.cap===null)f.cap=direction;
      f.cap+=Math.atan2(Math.sin(direction-f.cap),Math.cos(direction-f.cap))*
        -Math.expm1(-dt*(.95+4.1*pull)*tension);
      // L'onde continue hors champ. Seul le calcul des plis et des
      // normales est espacé quand le tissu n'occupe que quelques pixels.
      const d=camera?camera.position.distanceToSquared(f.mesh.position):0;
      if(f.dernier>=0&&time-f.dernier<(d>310**2?.22:d>150**2?.064:0))continue;
      f.dernier=time;
      const p=geometry.attributes.position;
      const amp=(.22+.78*pull)*(.94+.18*risee)*(pointed?.74:1.);
      for(let j=0;j<=rows;j++){
        const v=j/rows;
        let x=-tilt*height*v,y=-height*v,z=0;
        const ds=length/cols*(courbe?.045+.96*Math.sqrt(1-(1-v)**6)-.208*v*v:pointed?.08+.92*v:1);
        p.setXYZ(j*(cols+1),x,y,z);
        const pli=v*.91+Math.sin(phase+time*.96)*v*.53;
        for(let i=1;i<=cols;i++){
          const u=i/cols;
          const onde=u*(6.61+1.34*tension)-f.onde+pli;
          const flutter=Math.sin(onde)+.41*Math.sin(onde*1.84-v*1.72+time*.27*tension);
          const yaw=f.cap+amp*((.34+.31*u)*flutter+.13*Math.cos(4.3*v+onde*2));
          const sag=(1-pull)*(pointed?.21+.32*u:1.04+.459*u)+amp*.218*Math.sin(onde+2.35+v*.56)*u;
          const d=ds*Math.cos(sag);
          x+=Math.sin(yaw)*d;y-=Math.sin(sag)*ds;z-=Math.cos(yaw)*d;
          p.setXYZ(j*(cols+1)+i,x,y,z);
        }
      }
      p.needsUpdate=true;
      normalesToile(geometry);
    }
  }
  return {add,update};
}
