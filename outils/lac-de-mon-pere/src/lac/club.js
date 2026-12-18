// Accès à la base de voile. Emprises IGN en mètres, détails de façade,
// racks et mobilier d'après les vues depuis la chaussée et le stationnement.
import * as T from 'three';
import {dansBase, versJeu} from './basevoile.js';
const V=(x,y,z)=>new T.Vector3(x,y,z), C=hex=>new T.Color(hex);
// (bardage blanc crème : vues de la base depuis l'anse — avant gris beige, qui rendait gris bleu)
const alu=C(0xe9e5da), frame=C(0x65696a), chalk=C(0xf1f0e5);
const spruce=C(0x405e25), dark=C(0x2d393e);
const ground=C(0x80776f);

export function clubAccess(B,group,data,tools) {   // (B est réaffecté plus bas : filtre des appels de dessin)
  const {cylAxis,signMesh,placeSign,rnd,flags}=tools;
  const h=(x,z)=>data.heightAt(x,z);
  const post=(p,q,r=.036,col=frame)=>cylAxis(B,p,q,r,col,0,7,false);
  const sign=(text,w,height,p,nx,nz,bg='#714782')=>{
    const mesh=signMesh(text,{w,h:height,bg,fg:'#fcfcf5'});
    group.add(placeSign(mesh,p.x,p.y,p.z,nx,nz));
  };
  // Rubans subdivisés dans les deux sens : épousent la pente sans couper le sol.
  function ribbon(points,l,r,y,color,pat=1) {
    const curve=new T.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z)),false,'centripetal');
    const n=Math.ceil(curve.getLength()/.64), m=Math.ceil((r-l)/1.45);
    let prev;
    for(let i=0;i<=n;i++){
      const p=curve.getPointAt(i/n), t=curve.getTangentAt(i/n), row=[];
      for(let j=0;j<=m;j++){
        const s=l+(r-l)*j/m,x=p.x-t.z*s,z=p.z+t.x*s;
        row.push(V(x,h(x,z)+(typeof y==='function'?y(i/n):y),z));
        if(i&&j)B.quad(prev[j-1],prev[j],row[j],row[j-1],color,pat);
      }
      if(i && pat===1) for(const j of [0,m]){
        const down=V(0,-.18,0);
        B.quad(prev[j],row[j],row[j].clone().add(down),prev[j].clone().add(down),ground,7);
      }
      prev=row;
    }
    return prev;
  }
  // L’enrobé des cours et sa peinture sont projetés sur le terrain
  // (sols-ouest.js). Garder seulement les deux accès de l'autre côté
  // de l'avenue et le raccord au niveau supérieur de la chaussée.
  ribbon([[-766.8,-316.1],[-763,-311.8],[-761.4,-303.4]],-8.67,4.62,.077,ground);
  ribbon([[-762,-311],[-755.1,-311],[-752.8,-309.8]],-3.54,2.38,.112,ground);
  ribbon([[-739.5,-290.36],[-738.25,-290.22],[-735.48,-289.86]],-5.01,4.81,t=>.082-.105*t,ground);
  // Les façades proviennent de la maquette. Ignorer leurs emprises IGN.
  const sheds=new Set();
  for(const b of data.buildings){
    const r=b.r; if(!r||r.length<3)continue;
    const cx=r.reduce((a,p)=>a+p[0],0)/r.length, cz=r.reduce((a,p)=>a+p[1],0)/r.length;
    if(dansBase(cx,cz,1.5))sheds.add(b);
  }
  // l'enseigne du mur A01 (côté lac) : panneau violet « Base de Voile / Jean-Marie Savet », X 8,80 à 12,85, Z 2,43 à 3,25
  {
    const [x,z]=versJeu(10.83,.111), A=52.4*Math.PI/180;
    sign(['Base de Voile','Jean-Marie Savet'],4.05,.82,V(x,1+2.84,z),Math.sin(A),Math.cos(A),'#632d72');
  }
  // Tout ce qui suit (racks, clôtures, haies, mâts, arbustes) a été placé contre les anciens volumes : on écarte ce qui
  // tomberait dans les murs de la maquette (40 cm de marge) en filtrant les appels de dessin.
  {
    const dedans=(x,z)=>dansBase(x,z,.4), B0=B;
    const moy=(...pts)=>[pts.reduce((a,p)=>a+p.x,0)/pts.length,pts.reduce((a,p)=>a+p.z,0)/pts.length];
    B=Object.create(B0);
    B.box=(x,y,z,...r)=>dedans(x,z)?undefined:B0.box(x,y,z,...r);
    B.blob=(x,y,z,...r)=>dedans(x,z)?undefined:B0.blob(x,y,z,...r);
    B.cyl=(x,y,z,...r)=>dedans(x,z)?undefined:B0.cyl(x,y,z,...r);
    if(B0.tuft)B.tuft=(x,y,z,...r)=>dedans(x,z)?undefined:B0.tuft(x,y,z,...r);
    B.quad=(a,b,c,d,...r)=>dedans(...moy(a,b,c,d))?undefined:B0.quad(a,b,c,d,...r);
    B.tri=(a,b,c,...r)=>dedans(...moy(a,b,c))?undefined:B0.tri(a,b,c,...r);
  }
  // Supports galvanisés et coques retournées, dessous et liston distincts.
  function rack(x,z,a,count) {
    const y=h(x,z)+.14, dx=Math.cos(a), dz=Math.sin(a);
    const P=(u,v,w)=>V(x+u*dx-w*dz,y+v,z+u*dz+w*dx);
    for(const u of [-1.4,1.4])for(const w of [-.71,.71])post(P(u,-.12,w),P(u,2.86,w),.038,alu);
    for(let k=0;k<count;k++){
      const v=.19+k*.66;
      for(const u of [-1.4,1.4])post(P(u,v,-.72),P(u,v,.72),.04,alu);
      for(const side of [-1,1]){
        for(let i=0;i<16;i++){
          const section=t=>{
            const u=t*4.06-2.03, w=side*(.04+.56*Math.pow(Math.sin(Math.PI*t),.55));
            const lift=.12*(2*t-1)**2;
            return [P(u,v+lift,w),P(u,v+.17+lift,w*.96),P(u,v+.32+lift,w*.61),P(u,v+.38+lift,0)];
          };
          const A=section(i/16),D=section((i+1)/16);
          for(let j=0;j<3;j++)B.quad(A[j],D[j],D[j+1],A[j+1],j===0&&k%3===1?C(0x8c9fb4):chalk);
          post(A[0],D[0],.021,frame);
        }
      }
    }
  }
  // Stockage derrière la grille et contre le pignon, hors du passage.
  rack(...versJeu(4.3,12.85),.656,4);
  rack(...versJeu(9.2,12.85),.656,4);
  rack(...versJeu(-7.23,5.08),.656,3);
  // Limite des places réservées et haie de thuya devant le bardage.
  const key=signMesh([],{w:.47,h:.47,bg:'transparent',picto(c,w,h){
    c.fillStyle='#255592';c.strokeStyle='#c42821';c.lineWidth=w*.091;
    c.beginPath();c.arc(w*.5,h*.5,w*.439,0,Math.PI*2);c.fill();c.stroke();
    for(const a of [-.29,.29]){c.beginPath();c.moveTo(w*(.5-a),h*.21);c.lineTo(w*(.5+a),h*.79);c.stroke();}
  }});
  const stopH=h(-695.9,-325.85);
  post(V(-695.9,stopH,-325.85),V(-695.9,stopH+1.343,-325.85),.026,alu);
  group.add(placeSign(key,-695.93,stopH+1.14,-325.84,-.91,.413));
  for (let i=0;i<15;i++) {
    const x=-696.3+2.4*rnd(),z=-320.03+.86*rnd();
    B.blob(x,h(x,z)+1.22,z,.538,1.228+.24*rnd(),.513,C(0x54652c),rnd);
  }
  // Mât du parking et fanion de l'entrée, toile galbée et ourlet.
  function flag(x,z,height,tricolor) {
    const y=h(x,z), tilt=tricolor ? 0 : .19;
    post(V(x,y,z),V(x+tilt*height,y+height,z),.052,frame);
    flags.add(x+tilt*height,y+height-.05,z,tricolor?2.16:1.04,tricolor?1.46:2.76,tricolor?'france':'blanc',tilt,!tricolor);
  }
  flag(-710.8,-293.4,6.2,false);flag(-693.8,-326.4,8.15,true);
  // Grillage de la propriété qui suit le coude de la route.
  const panels=[[-729.46,-295.44],[-736,-296],[-740.4,-298.6],[-741.3,-306.5],[-742.6,-312.5],
    [-744.7,-317.1],[-747.56,-321.4],[-751.8,-325.6],[-753.68,-329.2],[-754.72,-334.43]];
  for(let i=1;i<panels.length;i++){
    const [x,z]=panels[i-1], [xx,zz]=panels[i];
    const n=Math.ceil(Math.hypot(xx-x,zz-z)/2.35);
    const loc=(s,y)=>{const u=x+(xx-x)*s,v=z+(zz-z)*s;return V(u,y+h(u,v),v);};
    for(let j=0;j<n;j++){
      const a=j/n,b=(j+1)/n;
      B.quad(loc(a,-.08),loc(b,-.08),loc(b,1.76),loc(a,1.76),C(0xe9e4d4),11);
      post(loc(a,0),loc(a,1.84),.066,dark);
      for(const y of [.15,1.13,1.75])post(loc(a,y),loc(b,y),.031,dark);
    }
  }
  const x=-740.912,z=-300.27,y=h(x,z);
  post(V(x,y,z),V(x,y+3.1,z),.045,alu);
  const marker=signMesh([],{w:2.16,h:.49,bg:'#194494',picto(c,w,h){
    c.fillStyle='#eee';
    for(let i=0;i<4;i++){const u=i*w/4;c.beginPath();c.moveTo(u,h*.5);
      for(const [a,b] of [[.5,0],[1,0],[.5,.5],[1,1],[.5,1]])c.lineTo(u+a*w/4,b*h);
      c.fill();}
  }});
  group.add(placeSign(marker,x,y+1.04,z+.12,-.23,1));
  const zone=signMesh([],{w:.66,h:.697,bg:'#edf0ed',picto(c,w,h){
    c.fillStyle=c.strokeStyle='#282d32';c.lineWidth=.039*w;
    c.strokeRect(4,4,w-8,h-8);
    c.font='bold '+Math.round(w*.12)+'px Arial'; c.textAlign='center';
    c.fillText('FIN DE ZONE',.5*w,.166*h);
    c.beginPath();c.arc(w*.5,h*.547,.255*w,0,Math.PI*2);c.stroke();
    c.font='bold '+Math.round(w*.266)+'px Arial'; c.fillText('30',.5*w,.633*h);
    for(const t of [0,.054,.108]){
      c.lineWidth=.018*w;c.beginPath();c.moveTo(.014*w,h*(1-t));c.lineTo(w*(.828-t),.197*h);c.stroke();
    }
  }});
  group.add(placeSign(zone,x,y+1.79,z+.11,-.23,1));
  const stop=signMesh(['STOP'],{w:.689,h:.689,bg:'transparent',sizes:[.319],picto(c,w,h){
    c.beginPath();
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4+Math.PI/8;
      c.lineTo(w*(.5+.493*Math.sin(a)),h*(.5+.493*Math.cos(a)));
    }
    c.closePath();c.fillStyle='#be2c30';c.fill();
    c.strokeStyle='#f8f6ea';c.lineWidth=.036*w;c.stroke();
  }});
  group.add(placeSign(stop,x+.059,y+2.56,z+.092,.542,.843));
  // Réseau aérien, câbles légèrement fléchis entre les supports.
  const poles=[[-737.14,-294.93,7.59],[-755.78,-318.53,7.51],[-765.5,-335,7.8]];
  let last;
  for(const [x,z,height] of poles){
    const y=h(x,z);B.cyl(x,y-.05,z,.14,.088,height,frame,7,9);
    const a=V(x,y+height-.2,z);
    if(last)for(const d of [0,.28]){
      const at=t=>last.clone().lerp(a,t).add(V(0,-d-2.7*t*(1-t),d));
      for(let j=0;j<20;j++)post(at(j/20),at((j+1)/20),.013,dark);
    }
    last=a;
  }
  // Le talus accompagne le bord courbe de la voie d'accès.
  for(let i=0;i<37;i++){
    const t=i/36, x=-738.3+t*10.1,z=-283.04-.62*Math.cos(t*2.7)+.75*(rnd()-.5),y=h(x,z);
    B.blob(x,y+.535,z,.65+.44*rnd(),.82+.45*rnd(),.82,C(0x52632b).multiplyScalar(.62+.67*rnd()),rnd);
    for(let side of [-1,1])B.tuft(x,y+.06,z+side*.8,.79+.52*rnd(),.45,C(0x778049),rnd,86);
  }
  // Buissons du terre-plein, haie basse et bordure de la placette.
  for(let i=0;i<38;i++){
    const t=i/38, x=-739+6*t+(rnd()-.5)*2,z=-282+15*t;
    B.blob(x,h(x,z)+.42,z,.66+.74*rnd(),.38+.63*rnd(),1.1,C(i%4?0x64732b:0x4d612c),rnd);
  }
  for(let i=0;i<18;i++){
    const x=-741.27+i*.189,z=-315+i;
    const red = i>5 && i<10, height = red ? 1.73 : 1.17+.28*rnd();
    B.blob(x,h(x,z)+height,z,1.49,height,1.54,C(red ? 0x69223a : 0x394d29),rnd);
  }
  // Le massif s'arrête sur l'îlot. L'ancien semis débordait de deux
  // mètres sur le chemin entre le portail et le parc des camping-cars.
  for(const [x,z,r,hei] of [[-694,-326,2.25,1.5],[-726.7,-283.13,1.07,1.63],[-692,-332,1.7,1.25],[-704,-337,2.4,1.5],[-706,-336,1.75,1.5]]){
    for(let i=0;i<12;i++){
      const a=2.4*i,u=x+Math.sin(a)*r*rnd(),v=z+Math.cos(a)*r*rnd();
      B.blob(u,h(u,v)+hei*.39,v,.47+rnd()*.6,hei*(.23+.46*rnd()),.76,spruce.clone().multiplyScalar(.64+.93*rnd()),rnd);
    }
  }
  return sheds;
}
