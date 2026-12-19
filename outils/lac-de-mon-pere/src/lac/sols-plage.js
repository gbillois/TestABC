// Plage de Vaivre. Les modèles et le terrain utilisent le même repère
// et les mêmes surfaces de marche. Coordonnées et altitudes en mètres.
import * as T from 'three';
import {SOLS, SEUILS, MAIL, BATIMENTS_PLAGE} from './sols-plage-data.js';

const a = 17.6 * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
export const mondePlage = (u,v) => [836+u*c+v*s, 513+u*s-v*c];
const local = (x,z) => [(x-836)*c+(z-513)*s,(x-836)*s-(z-513)*c];
const rectangle = (x0,y0,x1,y1) => [mondePlage(x0,y0),mondePlage(x0,y1),mondePlage(x1,y1),mondePlage(x1,y0)];
const terrasse = rectangle(-18.85,-16.2,17.1,13.45);
// Dalle de l'accueil du camping et retour jusqu'aux derniers poteaux
// de l'auvent. Une seule empreinte pour les niveaux, le pavage et l'herbe.
const auventC = [[-1,28],[-1,40.5],[9.3,40.5],[9.3,43],[14.2,43],[14.2,28]].map(([u,v])=>mondePlage(u,v));
const fosse = rectangle(-17.4,-5.7,-12.1,1.3);
export const solTerrasse = SEUILS.R1;
export function surTerrasse(x,z) {
  if (x<812 || x>858 || z<493 || z>534) return false;
  const [u,v] = local(x,z);
  return u>=-18.85 && v>=-16.2 && u<=17.1 && v<=13.45 &&
    !(u>-17.4 && u< -12.1 && v> -5.7 && v<1.3);
}

// Trait de rive de la BD ORTHO. La généralisation de la BD TOPO plaçait
// ici une pointe d'eau sous la promenade et noyait le banc et ses deux mâts.
const rive = [[688.3,475.5],[704,482.8],[711.5,485.3],[715.1,487.2],[720,492.8],[723,496.2],
  [728.2,498.9],[733,500.3],[739,502.2],[744,502.95],[748.3,502.7],[753.6,501.4],
  [759,499.3],[765.7,492.9],[771.8,486.6],[777.9,478.8],[782.3,468.4],[785.7,458.1],
  [786.2,448.4],[785.1,439.3],[783.2,432.8],[784.1,426.6],[782.8,420.9],[778.8,417.2],
  [773.1,415],[770.1,411],[768.9,405.6],[770.8,402.3],[773.3,400.5],[776.4,396.6],[777.4,386.9]];
export {rive as rivePlage};
// Reprendre le profil seulement au voisinage de l'anse, en suivant la
// pente du sable au sud puis à l'est. Une seule surface continue avec
// le MNT et la bathymétrie. Le plan d'eau suit cette même polyligne.
export function baiePlage(g, lac) {
  const indice = ([x,z]) => lac.outline.findIndex(([u,v]) => Math.hypot(u-x,v-z)<.15);
  const a = indice(rive[0]), b = indice(rive.at(-1));
  if (a<0 || b<=a) return lac;
  for (let j=0; j<g.h; j++) {
    const z=g.z0+(j+.5)*g.cell;
    if (z<386 || z>524) continue;
    for (let i=0; i<g.w; i++) {
      const x=g.x0+(i+.5)*g.cell;
      if (x<688 || x>804) continue;
      let d=Infinity, abscisse=0;
      for (let l=1; l<rive.length; l++) {
        const [u,v]=rive[l-1], dx=rive[l][0]-u, dz=rive[l][1]-v;
        const t=T.MathUtils.clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz),0,1);
        const r=Math.hypot(x-u-t*dx,z-v-t*dz);
        if (r<Math.abs(d)) {
          d=(dx*(z-v)>dz*(x-u) ? 1 : -1)*r;
          abscisse=l-1+t;
        }
      }
      if (Math.abs(d)>17) continue;
      const k=i+j*g.w;
      const f=T.MathUtils.smoothstep(abscisse,0,1.8)*(1-T.MathUtils.smoothstep(abscisse,rive.length-3,rive.length-1));
      const sable=T.MathUtils.smoothstep(abscisse,10,12)*(1-T.MathUtils.smoothstep(abscisse,21,24));
      const pente=T.MathUtils.lerp(.46,.104,sable);
      const cible=d<0 ? d*T.MathUtils.lerp(.23,.115,sable) : Math.min(d*pente,T.MathUtils.lerp(1.46,1.04,sable));
      const poids=1-T.MathUtils.smoothstep(Math.abs(d),d<0?5:3.2,d<0?17:10);
      g.y[k]=T.MathUtils.lerp(g.y[k],cible,f*poids);
    }
  }
  return {...lac,outline:[...lac.outline.slice(0,a),...rive,...lac.outline.slice(b+1)]};
}

// Rejoindre les seuils de la maquette. La terrasse est en bois surélevée,
// sa tranche reste visible et l'arbre garde sa réservation.
export function calerPlage(g) {
  const volumes = [[terrasse,solTerrasse-.107], [auventC,SEUILS.C1-.012], ...Object.entries(BATIMENTS_PLAGE)
    .filter(([id])=>!id.startsWith('R')).map(([id,p])=>[p,SEUILS[id]-.046])];
  for (let j=0; j<g.h; j++) {
    const z=g.z0+(j+.5)*g.cell;
    if(z<430||z>592)continue;
    for(let i=0; i<g.w; i++){
      const x=g.x0+(i+.5)*g.cell;
      if(x<799||x>1086)continue;
      let best=8, cible=0;
      for(const [p,h] of volumes){
        if(Math.abs(x-p[0][0])>58 || Math.abs(z-p[0][1])>58)continue;
        let dans=false, d=Infinity;
        for(let l=0,m=p.length-1;l<p.length;m=l++){
          const [u,v]=p[m], [w,y]=p[l], dx=w-u,dz=y-v;
          if((v>z)!=(y>z) && x<u+(z-v)*dx/dz)dans=!dans;
          const t=T.MathUtils.clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz),0,1);
          d=Math.min(d,Math.hypot(x-u-t*dx,z-v-t*dz));
        }
        if(dans)d=0;
        if(d<best){best=d;cible=h;}
      }
      const k=i+j*g.w;
      if(best<8)g.y[k]=T.MathUtils.lerp(cible,g.y[k],T.MathUtils.smoothstep(best,2.1,8));
    }
  }
}

const sable = [[743.6,501.1],[761,484],[774,464],[779,443],[779,426],[776.8,414.7],
  [785,420.4],[794,433.2],[801,439],[805.1,450.9],[808.8,466.9],[809.7,482.1],
  [807.6,489.6],[803.8,490.2],[800.6,488.6],[797.2,489.5],[792.8,493.2],[793,498.2],
  [789.9,506.3],[786.6,522.6],[754.2,512.6]];
// RVB = stabilisé, enrobé, sable. L'alpha est la couverture totale.
// Le complément désigne le dallage de la place. La texture est filtrée
// avec les mêmes poids que le masque utilisé à la plantation.
export function cartePlage() {
  const x0=660,z0=340,w=460,h=428,e=4;
  const canvas=document.createElement('canvas');
  canvas.width=w*e;canvas.height=h*e;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.setTransform(e,0,0,e,-e*x0,-e*z0);
  const teinte={route:'#00ff00',calcaire:'#ff0000',sable:'#0000ff',place:'#000000',
    parking:'#329600',terre:'#b44600',court:'#00ff00',vert:'#00ff00'};
  function tracer(anneaux,couleur){
    ctx.fillStyle=couleur;
    ctx.beginPath();
    for(const anneau of anneaux){
      anneau.forEach(([x,z],i)=>i ? ctx.lineTo(x,z) : ctx.moveTo(x,z));
      ctx.closePath();
    }
    ctx.fill('evenodd');
  }
  for(const [id,matiere,p] of SOLS) {
    // Les jeux ont un sol sablé, alors que le parvis est minéral.
    tracer(p,id==='Jeux'?'#460097':teinte[matiere]);
  }
  tracer([sable],teinte.sable);
  // Aire des bancs en retrait du chemin, têtes de ponton et assises des jeux.
  tracer([rectangle(-108,-23,-100,-20.3)],teinte.calcaire);
  // Replat au bout de la passerelle, entre la plage et le Ludolac.
  tracer([[[701.63,495.67],[704.84,491.08],[711.43,495.58],[719.67,500.64],
    [717.86,504.39],[710.8,501.93],[704.4,499.74],[702.39,500.49]]],teinte.calcaire);
  for (const [u,v] of [[-58,-62],[-51,-65],[-44,-57]]) tracer([rectangle(u-2.3,v-4.4,u+2.3,v+2.3)],'#460097');
  tracer([terrasse,fosse],teinte.place);
  tracer([rectangle(-45.4,48.1,-21.5,52.7)],teinte.calcaire);
  tracer([auventC],teinte.place);
  // Fosses des arbres taillés de la place.
  ctx.globalCompositeOperation='destination-out';
  for(const [x,z] of MAIL){
    ctx.beginPath();ctx.arc(x,z,1.42,0,2*Math.PI);ctx.fill();
  }
  // Aucun débordement des texels de bord avec ClampToEdge.
  ctx.clearRect(x0,z0,w,1);ctx.clearRect(x0,z0,1,h);
  ctx.clearRect(x0+w-1,z0,1,h);ctx.clearRect(x0,z0+h-1,w,1);
  const rgba=ctx.getImageData(0,0,w*e,h*e).data;
  for(let i=0;i<rgba.length;i+=4){
    const t=rgba[i+3]/255;
    if(t>0 && t<1){rgba[i]*=t;rgba[i+1]*=t;rgba[i+2]*=t;}
  }
  const tex=new T.DataTexture(new Uint8Array(rgba.buffer),w*e,h*e);
  tex.magFilter=T.LinearFilter;
  tex.minFilter=T.LinearMipmapLinearFilter;
  tex.generateMipmaps=true;
  tex.needsUpdate=true;
  const lire=(x,z,k)=>x<x0||x>=x0+w||z<z0||z>=z0+h?0:rgba[(Math.floor((z-z0)*e)*w*e+Math.floor((x-x0)*e))*4+k];
  return {tex,rect:new T.Vector4(x0,z0,w,h),surMineral:(x,z)=>lire(x,z,3)>34,
    surSable:(x,z)=>x<811 && z<524 && lire(x,z,2)>224};
}
