// Aire de la rive ouest mesurée sur la BD ORTHO de l'IGN. Coordonnées locales
// en mètres depuis le coin nord-ouest (-780, -302), x vers le lac, z vers le sud.
// La voie rejoint l'avenue à ses deux extrémités. Les cinq emplacements en épi
// regardent vers le nord-est, le long d'une promenade séparée de la circulation.
import * as T from 'three';
import {van} from './vehicles.js';
import {seeded} from './props/outils.js';
const rgb=hex=>new T.Color(hex);
const stone=rgb(0xaca89e), asphalt=rgb(0x797471), path=rgb(0xc9c3b9), white=rgb(0xefece0);
const X=-780,Z=-302;
const mix=T.MathUtils.lerp;
const stripLength=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);

export function motorhomeArea(B,group,data,tools) {
  const {roadHeight,roadEdge,signMesh,placeSign,cylAxis}=tools, rnd=seeded(916);
  function height(x,z) {
    const d=x+X-roadEdge(z+Z);
    const apron = data.groundAt(x+X,z+Z)+.067;
    const street = roadHeight(z+Z)+.06;
    return mix(street,apron,T.MathUtils.smoothstep(d,.24,3.8));
  }
  const point=([x,z],rise=0)=>new T.Vector3(x+X,height(x,z)+rise,z+Z);
  const mid=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  // Transects droite/gauche, subdivisés dans les deux sens pour suivre le MNT.
  function patch(rows,color,lift=0,pat=1) {
    const steps=Math.max(1,Math.ceil(Math.max(...rows.map(([a,b])=>stripLength(a,b)))/.72));
    let prior;
    for(let i=1;i<rows.length;i++){
      const [a,b]=rows[i-1],[c,d]=rows[i];
      const n=Math.max(1,Math.ceil(Math.max(stripLength(a,c),stripLength(b,d))/.6));
      for(let j=i===1?0:1;j<=n;j++){
        const left=mid(a,c,j/n),right=mid(b,d,j/n),row=[];
        for(let l=0;l<=steps;l++){
          row.push(point(mid(left,right,l/steps),lift));
          if(prior && l)B.quad(prior[l-1],prior[l],row[l],row[l-1],color,pat);
        }
        prior=row;
      }
    }
  }
  function line(a,b,width,color=white,lift=.021) {
    const k=width*.5/stripLength(a,b),dx=(b[1]-a[1])*k,dz=(a[0]-b[0])*k;
    patch([a,b].map(([x,z])=>[[x+dx,z+dz],[x-dx,z-dz]]),color,lift,10);
  }
  // Joint de pose, chanfrein et chants des bordures. La semelle descend
  // sous le sol pour fermer les bords même dans le dévers de l'aire.
  function curb(list,rise=.072,width=.143) {
    const cross=list.map(([x,z],i)=>{
      const a=list[Math.max(0,i-1)], b=list[Math.min(list.length-1,i+1)];
      const l=stripLength(a,b);
      const n=new T.Vector3((a[1]-b[1])/l,0,(b[0]-a[0])/l);
      return [[-width/2,-.21],[-width/2,rise-.023],[.02-width/2,rise],[width/2-.02,rise],[width/2,rise-.023],[width/2,-.21]]
        .map(([u,h])=>point([x,z],h).addScaledVector(n,u));
    });
    let last;
    for(let i=1;i<cross.length;i++){
      const n=Math.ceil(stripLength(list[i-1],list[i])/.96);
      for(let j=i===1?0:1;j<=n;j++){
        const p=mid(list[i-1],list[i],j/n), h=height(...p);
        const row=cross[i-1].map((v,k)=>{
          const a=v.clone().lerp(cross[i][k],j/n);
          a.y+=h-mix(height(...list[i-1]),height(...list[i]),j/n);
          return a;
        });
        if(last){
          const c=stone.clone().multiplyScalar(.77+rnd()*.29);
          for(let k=1;k<row.length;k++)B.quad(last[k-1],last[k],row[k],row[k-1],c,7);
        }
        last=row;
      }
    }
  }
  const edge=(z,inset=0)=>[roadEdge(z+Z)-X+inset,z];
  const exit=[
    [edge(44.1,-.38),edge(54.9,-.38)],
    [[39.8,45.68],[37.02,52.74]],
    [[42.48,46.32],[39.38,53.42]],
    [[45.17,47.26],[42.08,54.59]],
    [[47.67,48.65],[44.66,56.04]],
    [[49.83,50.43],[46.37,58.17]],
    [[51.31,52.71],[47.34,60.09]],
    [[52.43,55.55],[47.61,62.12]],
    [[52.95,58.28],[47.08,64.78]],
    [[52.82,61.1],[46.06,67.1]],
    [[52.06,64.22],[44.84,69.78]],
    [[49.69,69.28],[42.45,74.9]],
    [[46.93,74.72],[39.88,80.34]],
    [[44.04,80.6],[37.18,86.2]],
    [[41.1,86.56],[34.34,92.01]],
    [[37.98,92.48],[30.8,97.32]],
    [[34.67,97.71],[27.49,100.02]],
    [[31.59,101.95],[25.58,100.04]],
    [edge(110.91,-.25),edge(99.21,-.25)],
  ];
  patch(exit,asphalt);
  curb(exit.slice(1,11).map(r=>r[0]));
  curb(exit.slice(1,-1).map(r=>r[1]),.086);
  curb(exit.slice(14,-1).map(r=>r[0]));
  // Trottoir accessible et traversées piétonnes aux deux accès.
  patch([[[38.49,53.34],[41.78,54.27]],[[36.67,60.21],[39.81,60.9]],[[33.83,72.05],[36.32,72.7]],
    [[31.02,83.5],[33.05,84.34]],[[29.22,92.65],[31.03,93.29]]],rgb(0x726d68),.055);
  for(let i=0;i<6;i++)line([41.05-.26*i,46.93+1.14*i],[43.04-.26*i,47.42+1.14*i],.49);
  for(let i=0;i<9;i++)line([30.95-.19*i,93.97+1.05*i],[32.94-.19*i,94.38+1.05*i],.48);
  // Marquage au sol des cinq places. Les roues avant et arrière suivent la pente.
  const ends=Array.from({length:6},(_,i)=>[[52.64-i*2.087,64.25+i*4.238],[60.69-i*2.01,61.36+i*4.201]]);
  patch(ends,rgb(0x7d7775),.004);
  for(const [a,b] of ends)line(a,b,.097);
  line(ends[0][0],ends[5][0],.094);
  curb(ends.map(r=>r[1]),.051,.15);
  // À chaque lancement, l'aire change : aucun camping-car, un seul (sur l'une des cinq places) ou deux, voire trois,
  // de modèles tirés au sort (demande du propriétaire). ?campings=0..3 le fixe.
  const fixe=new URLSearchParams(location.search).get('campings');
  const nombre=fixe!=null?+fixe:[0,1,1,2,2,3][Math.floor(Math.random()*6)];
  const places=[0,1,2,3,4].sort(()=>Math.random()-.5).slice(0,nombre);
  const modeles=[()=>van('profilé'),()=>van('capucine',0xefede0,0x8c463b),()=>van('profilé',0xf4f2ec,0x2f4a6b),()=>van('capucine',0xf1efe7,0x3d5c3a)];
  for(const index of places){
    const [a,b]=ends[index].map((p,k)=>mid(p,ends[index+1][k],.5));
    const p=mid(a,b,.5), tilt=Math.atan2(b[1]-a[1],b[0]-a[0])+(Math.random()<.5?.012:Math.PI-.036);
    const c=Math.cos(tilt),s=Math.sin(tilt);
    const vehicle=modeles[Math.floor(Math.random()*modeles.length)]();
    const elevation=(u,v)=>height(p[0]+c*u-s*v,p[1]+s*u+c*v);
    const slope=(elevation(2.4,0)-elevation(-1.8,0))/4.2;
    const camber=(elevation(0,1)-elevation(0,-1))/2;
    vehicle.position.set(p[0]+X,.014+(elevation(2.4,0)+elevation(-1.8,0))/2-.3*slope,p[1]+Z);
    vehicle.rotation.set(-Math.atan(camber),-tilt,Math.atan(slope),'YXZ');
    vehicle.name='camping-car-'+(index+1);
    group.add(vehicle);
  }
  // Grande placette claire et guichet au nord, distincts des places de nuit.
  patch([
    [[47.46,30.42],[53.83,30.05]],[[44.28,34],[55.2,33.56]],[[43.08,40.31],[65.1,40.07]],
    [[41.8,46.23],[73.47,45.84]],[[46.87,48.04],[76.1,48.48]],[[50.24,50.87],[68.5,50.65]],
    [[52.16,54.47],[65.49,55.39]],[[53.17,57.96],[58.67,57.73]],[[52.86,61.72],[53.31,61.48]],
  ],rgb(0xb9b3a8),-.014,14);
  patch([[[54.48,13.21],[61.14,16.56]],[[53.96,21.87],[57.82,23.89]],[[50.45,26.67],[54.62,28.93]],
    [[46.51,30.88],[53.97,31.89]],[[44.43,34.2],[55.34,34.02]]],rgb(0xb9b3a8),-.006,14);
  // La promenade du bord de l'eau ne passe pas sous les véhicules.
  const walk=[
    [[63.7,55.72],[66.96,55.31]],[[62.47,59.7],[65.44,60.16]],[[60.94,63.26],[63.95,64.42]],
    [[58.77,67.73],[61.67,69.01]],[[55.13,75.21],[58.07,76.46]],[[51.85,82.04],[54.58,83.15]],
    [[47.89,90.68],[50.75,91.46]],[[45.35,98.31],[48.17,99.2]],[[43.68,105.6],[46.49,106.24]],
    [[42.32,113.21],[45.16,113.73]],[[41.03,122.55],[43.89,122.84]],[[39.67,133.76],[42.57,134.11]],
    [[38.46,144.06],[41.24,144.33]],[[37.22,153.15],[40.06,153.47]],[[36.58,162.05],[39.23,162.46]],
  ];
  patch(walk,path,.008,14);
  curb(walk.map(row=>row[1]),.018,.092);
  // Borne de stationnement et signalisation face à l'arrivée des véhicules.
  function sign(x,z,dir,wide,tall,above,lines,opts) {
    const p=point([x,z],above);
    B.cyl(p.x,p.y-above-.07,p.z,.037,.035,above+tall*.37,rgb(0x848582),0,8);
    const [nx,nz]=[Math.sin(dir),Math.cos(dir)];
    B.box(p.x,p.y-tall/2,p.z,wide,tall,.058,-dir,rgb(0x7d807e),7);
    const mesh=signMesh(lines,{w:wide,h:tall,...opts});
    group.add(placeSign(mesh,p.x+nx*.036,p.y,p.z+nz*.036,nx,nz));
  }
  sign(42.85,87.64,-.6,1.12,.72,1.73,['P','CAMPING-CARS'],{
    bg:'#24518a',border:'#f5f2e7',fg:'#faf9f2',sizes:[.4,.172]});
  sign(55.48,59.67,-1.12,.58,.82,1.82,['','5 places'],{
    bg:'#f5f2e7',fg:'#47463e',sizes:[.1,.13],
    picto(c,w,h) {
      c.lineWidth=.061*w;c.strokeStyle='#aa392d';c.beginPath();c.arc(w*.5,h*.31,.31*w,0,Math.PI*2);c.stroke();
      c.fillStyle='#414847';c.fillRect(.31*w,.278*h,.39*w,.108*h);c.fillRect(.328*w,.24*h,.17*w,.05*h);
    }});
  for(const [x,z] of [[45.2,46.48],[48.2,47.23],[50.4,48.76],[52.15,50.81],[53.11,53.09],[53.78,55.79],[54.02,58.81]]){
    const p=point([x,z]);
    B.dome(p.x,p.y-.03,p.z,.27,rgb(0x9b9587)); 
  }
  // Plants de tailles et de ports différents, vides aux passages piétons.
  const herb=[0x63743a,0x79783f,0x52612a,0x505c39,0x4c6235,0x718051,0x95a052];
  const beds=[
    [[42.1,55.8,.56],[44.23,60.1,2.77],[43.46,65.2,2.87],[40.12,71.9,2.71],[36.32,81.29,1.56],[32.49,90.18,.39]],
    [[29.12,94.1,.68],[27.9,98.72,.24]],
    [[40.58,43.92,.67],[41.91,36.16,1.56],[44.05,30.77,1.96],[49.1,24.68,2.59],[53.94,17.7,.58]],
  ];
  for(const bed of beds){
    for(let i=1;i<bed.length;i++){
      const a=bed[i-1],b=bed[i],n=Math.ceil(stripLength(a,b)*3);
      for(let j=0;j<n;j++){
        const t=(j+rnd())/n, span=mix(a[2],b[2],t);
        const x=mix(a[0],b[0],t)+(rnd()*2-1)*span*.86,z=mix(a[1],b[1],t);
        const p=point([x,z],.005), hue=rgb(herb[Math.floor(rnd()*herb.length)]);
        if(j%4===0){
          const r=.42+Math.min(span,1.21)*rnd()*.46,h=.31+.4*rnd();
          B.blob(p.x,p.y+.32*h,p.z,r,h,r*1.14,hue,rnd);
        }else{
          const h=.36+rnd()**2*.79;
          B.tuft(p.x,p.y-.12,p.z,h,.677,hue,rnd,104);
          if(j%3===0)B.tuft(p.x,p.y-.09,p.z,h*1.19,.56,rgb(0xab995b),rnd,37);
        }
      }
    }
  }
  // Petits arbres sur tige au droit des massifs et de la traversée.
  for(const [x,z,r] of [[39.05,54.44,1.6],[35.3,78.54,1.46],[32.52,88.27,1.14]]){
    const p=point([x,z],-.14);
    B.cyl(p.x,p.y,p.z,.105,.069,2.57,rgb(0x534031),4,10);
    for(let i=0;i<13;i++){
      const a=i*2.4,d=r*(.25+.41*rnd()),b=p.clone().add(new T.Vector3(Math.cos(a)*d,2.2+1.43*rnd(),Math.sin(a)*d));
      cylAxis(B,p.clone().add(new T.Vector3(0,1.42,0)),b,.043,rgb(0x544336),4,6);
      B.blob(b.x,b.y,b.z,r*(.5+.24*rnd()),r*(.55+.28*rnd()),r*.62,rgb(0x405e25).multiplyScalar(.76+.41*rnd()),rnd);
    }
  }
}
