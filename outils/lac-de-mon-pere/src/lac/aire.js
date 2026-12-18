// Aire de la rive ouest mesurée sur la BD ORTHO de l'IGN. Coordonnées locales
// en mètres depuis le coin nord-ouest (-780, -302), x vers le lac, z vers le sud.
// La voie rejoint l'avenue à ses deux extrémités. Les cinq emplacements en épi
// regardent vers le nord-est, le long d'une promenade séparée de la circulation.
import * as T from 'three';
import {van,vehiculeGare} from './vehicles.js';
import {seeded} from './props/outils.js';
const rgb=hex=>new T.Color(hex);
const stone=rgb(0xaca89e), asphalt=rgb(0x797471), white=rgb(0xefece0);
const X=-780,Z=-302;
const mix=T.MathUtils.lerp;
const stripLength=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);

export function motorhomeArea(B,group,data,tools) {
  const {roadHeight,roadEdge,signMesh,placeSign,cylAxis}=tools, joint=seeded(916);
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
          const coord=mid(left,right,l/steps);
          row.push(point(coord,typeof lift==='function' ? lift(...coord) : lift));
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
          const c=stone.clone().multiplyScalar(.77+joint()*.29);
          for(let k=1;k<row.length;k++)B.quad(last[k-1],last[k],row[k],row[k-1],c,7);
        }
        last=row;
      }
    }
  }
  const edge=(z,inset=0)=>[roadEdge(z+Z)-X+inset,z];
  // Un bord commun pour la voie et les cinq places. Les deux bandes
  // ont exactement les mêmes sommets et cotes le long du raccord.
  const ends=Array.from({length:6},(_,i)=>[[52.64-i*2.087,64.25+i*4.238],[60.69-i*2.01,61.36+i*4.201]]);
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
    ...[[44.84,69.78],[42.89,73.94],[40.97,77.92],[38.93,82.08],[36.91,86.18],[34.6,90.68]]
      .map((bord,i)=>[ends[i][0],bord]),
    [[37.98,92.48],[30.8,97.32]],
    [[34.67,97.71],[27.49,100.02]],
    [[31.59,101.95],[25.58,100.04]],
    [edge(110.91,-.25),edge(99.21,-.25)],
  ];
  patch(exit,asphalt);
  curb(exit.slice(1,11).map(r=>r[0]));
  curb(exit.slice(1,-1).map(r=>r[1]),.086);
  curb(exit.slice(15,-1).map(r=>r[0]));
  // Trottoir accessible et traversées piétonnes aux deux accès.
  patch([[[38.49,53.34],[41.78,54.27]],[[36.67,60.21],[39.81,60.9]],[[33.83,72.05],[36.32,72.7]],
    [[31.02,83.5],[33.05,84.34]],[[29.22,92.65],[31.03,93.29]]],rgb(0x726d68),.055);
  for(let i=0;i<6;i++)line([41.05-.26*i,46.93+1.14*i],[43.04-.26*i,47.42+1.14*i],.49);
  for(let i=0;i<9;i++)line([30.95-.19*i,93.97+1.05*i],[32.94-.19*i,94.38+1.05*i],.48);
  // Marquage au sol des cinq places. Les roues avant et arrière suivent la pente.
  patch(ends,rgb(0x7c7774));
  for(const [a,b] of ends)line(a,b,.097);
  line(ends[0][0],ends[5][0],.078,rgb(0xd0cec5),.012);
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
    vehiculeGare(data,vehicle);
    group.add(vehicle);
  }
  // Un seul contour du passage piéton au bord du lac. Les deux rives de
  // l'allée se raccordent tangentiellement à la placette (BD ORTHO).
  // Le stabilisé est une matière du terrain, au même niveau que le gazon.
  const parvis = [
    [[53.2,14.4],[59.6,16.3]], [[54.1,17.1],[59.3,18.3]], [[54.2,19.5],[58.7,20.2]],
    [[53.4,22],[57.5,22.9]], [[51.4,25],[55.6,25.9]], [[49.2,27.8],[54.1,28.6]],
    [[46.7,30.5],[53.5,30.5]], [[45,33.1],[53.7,32.4]], [[44,35.6],[55.3,34.2]],
    [[43.3,38.2],[58.2,36.3]], [[42.5,42.4],[64.2,40.5]], [[41.7,46.25],[71.7,45.55]],
    [[45.17,47.26],[73.65,46.94]], [[47.67,48.65],[71,49.8]], [[49.83,50.43],[68.5,51.3]],
    [[51.31,52.71],[67.42,52.4]], [[52.43,55.55],[66.9,53]], [[52.95,58.28],[66.25,55.6]],
    [[52.82,61.1],[65.85,57.5]]
  ];
  // Pointe de pelouse entre les places et la promenade.
  const gazon = [[52.82,61.1],[55.02,59.86],[57.77,58.45],[60.1,57.56],
    [61.6,57.21],[62.38,57.28],[62.65,57.75],[62.36,59.02],[61.4,61.45]];
  // Fermer l'éventail avec les mêmes sommets de part et d'autre du raccord.
  const rive = [[65.85,57.5],[65.78,57.7],[65.73,57.9],[65.68,58.1],
    [65.6,58.4],[65.43,59],[65.17,59.8],[64.88,60.9],[64.26,62.6]];
  parvis.push(...gazon.slice(1).map((a,i)=>[a,rive[i+1]]));
  const coteLac=parvis.map(r=>r[1]);
  // Émousser le débouché du parvis à la jonction de la pelouse.
  coteLac.splice(13,0,[74.06,47.38],[74.12,47.89],[73.84,48.39],[73.16,48.83]);
  data.parvis=[...parvis.map(r=>r[0]),...coteLac.reverse()].map(([x,z])=>[x+X,z+Z]);
  curb(gazon,.018,.105);
  curb(parvis.slice(13).map(r=>r[1]),.018,.105);
  const finVoirie=B.pos.length;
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
  sign(55.48,58.93,-1.12,.58,.82,1.82,['','5 places'],{
    bg:'#f5f2e7',fg:'#47463e',sizes:[.1,.13],
    picto(c,w,h) {
      c.lineWidth=.061*w;c.strokeStyle='#aa392d';c.beginPath();c.arc(w*.5,h*.31,.31*w,0,Math.PI*2);c.stroke();
      c.fillStyle='#414847';c.fillRect(.31*w,.278*h,.39*w,.108*h);c.fillRect(.328*w,.24*h,.17*w,.05*h);
    }});
  for(const [x,z] of [[45.2,46.48],[48.2,47.23],[50.4,48.76],[52.15,50.81],[53.11,53.09],[53.78,55.79],[54.02,58.81]]){
    const p=point([x,z]);
    const y=data.groundAt(p.x,p.z);
    B.cyl(p.x,y-.056,p.z,.232,.228,.255,rgb(0x858074),23,20);
    B.dome(p.x,y+.199,p.z,.228,rgb(0x908b80));
    data.piedsMobilier.push([p.x,p.z,.232]);
  }
  // Luminaires évasés des îlots végétalisés, vus depuis le passage
  // piéton. Les fûts et les sources ont le même repère que le massif.
  for(const [u,v] of [[42.61,57.44],[33.32,88.36]]){
    const {x,y,z}=point([u,v]), mat=rgb(0x394244);
    B.cyl(x,y-.05,z,.087,.063,4.87,mat,0,12);
    B.cyl(x,y-.07,z,.123,.114,.44,mat,0,12);
    B.cyl(x,y+4.77,z,.105,.174,.116,mat,0,12);
    B.cyl(x,y+4.88,z,.146,.271,.221,rgb(0xb8b8b2),25,16);
    B.cyl(x,y+5.09,z,.348,.348,.059,mat,0,16);
    B.cyl(x,y+5.149,z,.348,0,.063,mat,0,16);
    for(let i=0;i<4;i++){
      const c=Math.cos(i*Math.PI/2),s=Math.sin(i*Math.PI/2);
      cylAxis(B,new T.Vector3(x+c*.126,y+4.816,z+s*.126),new T.Vector3(x+c*.309,y+5.123,z+s*.309),.019,mat);
    }
    (data.reverberes??=[]).push({x,y:y+4.99,z,hauteur:4.99});
  }
  // Plants de tailles et de ports différents, vides aux passages piétons.
  const rnd=seeded(2169);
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
        // Les touffes restent dans l'îlot, à bonne distance du trottoir
        // et de la liaison de la maison au passage de l'aire.
        if(z>54&&z<91&&x<42.45-.306*(z-54))continue;
        if(z<45&&Math.abs(x-(41.47+(44-z)*.455))<1.57)continue;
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
  for(const [x,z,r] of [[43.42,60.84,1.6],[37.18,78.54,1.46],[33.66,88.27,1.14]]){
    const p=point([x,z],-.14);
    B.cyl(p.x,p.y,p.z,.105,.069,2.57,rgb(0x534031),4,10);
    for(let i=0;i<13;i++){
      const a=i*2.4,d=r*(.25+.41*rnd()),b=p.clone().add(new T.Vector3(Math.cos(a)*d,2.2+1.43*rnd(),Math.sin(a)*d));
      cylAxis(B,p.clone().add(new T.Vector3(0,1.42,0)),b,.043,rgb(0x544336),4,6);
      B.blob(b.x,b.y,b.z,r*(.5+.24*rnd()),r*(.55+.28*rnd()),r*.62,rgb(0x405e25).multiplyScalar(.76+.41*rnd()),rnd);
    }
  }
  return finVoirie;
}
