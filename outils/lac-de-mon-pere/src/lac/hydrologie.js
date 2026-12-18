// Géométrie des rives. Les surfaces IGN ont priorité sur les axes des
// tronçons hydrographiques (fossés et bras étroits de moins de 5 m).
import {BRAS_EST, PETIT_BASSIN, BIEF_AVAL, BIEF_AMONT} from './hydro-ign.js';

// Axe et largeur pour les alignements d'arbres. La géométrie de l'eau
// et la découpe des berges utilisent les deux rives, sans supposer de
// symétrie autour de cet axe.
export const BRAS = [
  [777,342,9],[792,340,14],[810,338,14],[830,333,16],[844,328,15],
  [859,319,14],[870,309,15],[879,293,15],[888,270,14],[896,257,16],
  [909,247,14],[921,244.5,12],[934,245.5,13],[950,250,14],[964,261,14],
  [972,279,14],[982,287,14],[992,287,9],[1006,284,6],
];

// Profils transversaux rééchantillonnés tous les 2,55 m dans le MNT
// LiDAR HD. Les deux nappes principales sont bordées par leurs polygones
// BD TOPO d'origine. Le contour des petits rus est déduit de leurs coupes.
import {DIGUE, MARAIS, DERIVATION, SUD, LIAISON_OUEST, LIAISON_EST, FOSSE_EST} from './rus-ign.js';

function rives(axe) {
  function bord([x,z,rayon],i,sens) {
    const [xa,za]=axe[Math.max(0,i-1)], [xb,zb]=axe[Math.min(axe.length-1,i+1)];
    const k=rayon*sens/Math.hypot(xb-xa,zb-za);
    return [x-k*(zb-za),z+k*(xb-xa)];
  }
  return axe.map((p,i)=>bord(p,i,1)).concat(axe.map((p,i)=>bord(p,i,-1)).reverse());
}

function transition(x,a,b){
  const u=Math.min(1,Math.max(0,(x-a)/(b-a)));
  return u*u*(3-2*u);
}
// Altitudes relatives à 215,70 m. Médianes des surfaces du MNT dans
// les biefs, entre 5 et 32 m de l'ouvrage. Ces cotes de rendu ne sont
// ni une hauteur réglementaire du barrage ni une mesure de profondeur.
function aval(x,z) {
  return -3.28+Math.min(x+172,0)*.00047+Math.max(0,Math.min(x+172,966))*.00019
    +.18*transition(x,768,927)+.16*transition(z,-15,105)+.29646*transition(z,137,163);
}
const derivation=(x,z)=>aval(x,z)+.48*transition(z,171,264);
// La partie en sous-bois est située en contrebas du chemin de crête.
// Estimation quand les cimes ou le couvert riverain masquent l'eau.
const digue=(x,z)=>-.62-.33*(1-transition(x,460,872))
  -2.13*(1-transition(z,-227,-203))-1.83*transition(x,964,977);
const marais=(x,z)=>-.62-.29*(1-transition(x,750,916))-2.12*(1-transition(z,-90,-70));

// Repère du barrage (axe BD TOPO, en mètres). u suit le tablier vers
// l'ouest, v le courant vers l'aval. Les contours hydrographiques
// s'arrêtent aux murs de l'ouvrage, à 6 m l'un de l'autre.
const angle = Math.atan2(197.2-186.4,1018.2-1040.7);
const tx = Math.cos(angle), tz = Math.sin(angle), cx = 1029.45, cz = 191.8;
export const barrage = {
  cx, cz, angle, tablier: 1.72, amont: -.05, aval: aval(cx,cz),
  versMonde: (u,v) => [cx+tx*u-tz*v, cz+tz*u+tx*v],
  u: (x,z) => (x-cx)*tx + (z-cz)*tz,
  v: (x,z) => (z-cz)*tx - (x-cx)*tz,
};
const ouest = barrage.versMonde(10.65,1.05), est = barrage.versMonde(-14.25,1.05);
function seuil(points, x, z) {
  const i = points.findIndex(([a,b]) => a===x && b===z);
  if(i<0) throw Error('Raccord du barrage à vérifier dans la BD TOPO');
  return [...points.slice(0,i+1),ouest,est,...points.slice(i+2)];
}
export const biefs = [
  {points:seuil(BIEF_AVAL,1018.3,192.7), niveau:aval, nom:'Durgeon'},
  {points:seuil(BIEF_AMONT,1020.6,198.6), niveau:()=>barrage.amont, nom:'amont', haut:true},
  {points:PETIT_BASSIN, niveau:()=>-.025, nom:'bassin', haut:true},
  {axe:LIAISON_OUEST, niveau:x=>.005-.03*transition(x,1008.48,1012.8), nom:'liaison-ouest', haut:true, bouts:[BRAS_EST,PETIT_BASSIN]},
  {axe:LIAISON_EST, niveau:x=>-.025-.025*transition(x,1039.9,1048.8), nom:'liaison-est', haut:true, bouts:[PETIT_BASSIN,BIEF_AMONT]},
  {axe:DIGUE, niveau:digue, nom:'digue'},
  {axe:DERIVATION, niveau:derivation, nom:'dérivation'},
  {axe:SUD, niveau:(x,z)=>-1.98+.73*transition(z,306,610), nom:'sud'},
  {axe:MARAIS, niveau:marais, nom:'marais'},
  {axe:FOSSE_EST, niveau:(x,z)=>-.05-1.13*transition(z,224,190), nom:'fossé'},
];
for(const b of biefs)if(b.axe)b.points=rives(b.axe);

// Aux quatre embouchures, les deux derniers sommets de la coupe
// épousent exactement les côtés de la rive qui les reçoit. Le point
// commun aux deux côtés reste un sommet du maillage du chenal.
const jonctions=[];
for(const {bouts,axe,points,niveau} of biefs)if(bouts){
  bouts.forEach((rive,bout)=>{
    const i=bout?axe.length-1:0,[x,z,r]=axe[i];
    const j=rive.findIndex(([a,b])=>a===x && b===z);
    if(j<0)throw Error('Embouchure absente du contour hydrographique');
    const [px,pz]=points[i];
    for(const s of [-1,1]){
      const [a,b]=rive[(j+s+rive.length)%rive.length];
      const l=r/Math.hypot(a-x,b-z);
      points[(px-x)*(a-x)+(pz-z)*(b-z)>0?i:points.length-1-i]=[x+l*(a-x),z+l*(b-z)];
    }
    jonctions.push({x,z,r,y:niveau(x,z)});
  });
}

// Tester l'emprise de chaque bief indépendamment de l'altitude zéro du
// lac. Petit index par bandes nord-sud, partagé par la marche et la flore.
const tranches = new Map();
for (const {points,niveau} of biefs) {
  const parLigne = new Map();
  for (let i=0; i<points.length; i++) {
    const [a,b] = points[i], [c,d] = points[(i+1)%points.length];
    if (b===d) continue;
    for (let j=Math.floor(Math.min(b,d)/8); j<=Math.floor(Math.max(b,d)/8); j++) {
      if (!parLigne.has(j)) parLigne.set(j, {min:Infinity,max:-Infinity,cotes:[],niveau});
      const ligne=parLigne.get(j);
      ligne.min=Math.min(ligne.min,a,c);
      ligne.max=Math.max(ligne.max,a,c);
      ligne.cotes.push([a,b,c,d]);
    }
  }
  for (const [j,ligne] of parLigne) {
    if (!tranches.has(j)) tranches.set(j,[]);
    tranches.get(j).push(ligne);
  }
}
export function niveauRiviere(x,z) {
  const ligne = tranches.get(Math.floor(z/8));
  if (!ligne) return null;
  for (const {min,max,cotes,niveau} of ligne) {
    if (x<min || x>max) continue;
    let dedans=false;
    for (const [a,b,c,d] of cotes)
      if ((b>z)!==(d>z) && x<a+(c-a)*(z-b)/(d-b)) dedans=!dedans;
    if (dedans) return niveau(x,z);
  }
  return null;
}

// Raccord sur les sommets communs, sans second plan d'eau superposé
// sous le pont. Ne pas étendre le domaine navigable des voiliers.
export function avecBras(lac) {
  const indice = ([x,z]) => lac.outline.findIndex(([a,b]) => Math.hypot(x-a,z-b)<.15);
  const a=indice(BRAS_EST[0]), b=indice(BRAS_EST.at(-1));
  if (a<0 || b<=a) throw Error('Raccord du bras est à vérifier dans la BD TOPO');
  return {...lac, outline:[...lac.outline.slice(0,a), ...BRAS_EST, ...lac.outline.slice(b+1)]};
}

// Balayage ligne par ligne et distances locales, en limitant le travail
// au voisinage des polygones. L'eau du MNT est une surface, pas le fond.
function creuser(g, points, niveau, ouvert=false) {
  const x = i => g.x0 + (i+.5)*g.cell, z = j => g.z0 + (j+.5)*g.cell;
  const col = v => Math.floor((v-g.x0)/g.cell), ligne = v => Math.floor((v-g.z0)/g.cell);
  const lignes = new Map(), bord = new Map();
  const fin=!!g.influence;
  // Le levé fin se raccorde au terrain lointain sur les cinq premiers
  // mètres secs. Le bord varie de quelques centimètres avec le talus.
  const marge=fin?5:3;
  for(let t=0;t<points.length;t++) {
    const [ax,az]=points[t], [bx,bz]=points[(t+1)%points.length];
    const dx=bx-ax, dz=bz-az, l2=dx*dx+dz*dz;
    if (!l2) continue;
    const j0=Math.max(0,ligne(Math.min(az,bz)-marge)), j1=Math.min(g.h-1,ligne(Math.max(az,bz)+marge));
    const i0=Math.max(0,col(Math.min(ax,bx)-marge)), i1=Math.min(g.w-1,col(Math.max(ax,bx)+marge));
    for(let j=j0; j<=j1;j++) {
      if ((az>z(j)) !== (bz>z(j))) {
        if(!lignes.has(j)) lignes.set(j,[]);
        lignes.get(j).push(ax+(z(j)-az)*dx/dz);
      }
      if(ouvert && t===points.length-1) continue;
      for(let i=i0;i<=i1;i++) {
        const u=Math.max(0,Math.min(1,((x(i)-ax)*dx+(z(j)-az)*dz)/l2));
        const dd=(x(i)-ax-u*dx)**2 + (z(j)-az-u*dz)**2, k=j*g.w+i;
        if(dd<marge*marge && dd<(bord.get(k)??Infinity)) bord.set(k,dd);
      }
    }
  }
  for(const [j,l] of lignes) {
    l.sort((a,b)=>a-b);
    for(let n=1;n<l.length;n+=2) for(let i=Math.max(0,col(l[n-1]));i<=Math.min(g.w-1,col(l[n]));i++) {
      if(x(i)<l[n-1] || x(i)>l[n]) continue;
      const k=j*g.w+i, d=Math.sqrt(bord.get(k)??9);
      const h=niveau(x(i),z(j));
      g.ligneEau[k]=h;
      g.distanceEau[k]=d;
      const lit=h-Math.min(.94,.052+.272*d);
      if(fin)g.influence[k]=1;
      g.y[k]=g.humide[k]?Math.min(g.y[k],lit):lit;
      g.humide[k]=1;
      bord.delete(k);
    }
  }
  for(const [k,dd] of bord) {
    if(g.humide[k])continue;
    const i=k%g.w,j=Math.floor(k/g.w),d=Math.sqrt(dd),h=niveau(x(i),z(j));
    if(ouvert && x(i)<777) continue;
    if(-d>g.distanceEau[k]){
      g.ligneEau[k]=h;
      g.distanceEau[k]=-d;
    }
    if(fin)g.influence[k]=Math.max(g.influence[k],1-transition(d,2,5));
    const pente=fin?.235:.32;
    const rive=h+pente*d+.13*d*d;
    g.y[k]=Math.max(h+Math.min(.12,.22*d),Math.min(g.y[k],rive));
  }
}

function beds(g) {
  g.humide=new Uint8Array(g.y.length);
  g.ligneEau=new Float32Array(g.y.length);
  g.distanceEau=new Float32Array(g.y.length).fill(-6);
  for(const {points,niveau} of biefs) creuser(g,points,niveau);
  creuser(g,BRAS_EST,()=>0,true);
  // Les côtés de fermeture des polygones ne sont pas des rives.
  // Ouvrir aussi le fond et la carte de distances sous la surface.
  for(const {x,z,r,y} of jonctions){
    const pas=g.cell;
    for(let j=Math.max(0,Math.floor((z-r-g.z0)/pas));j<g.h&&g.z0+j*pas<z+r;j++)
      for(let i=Math.max(0,Math.floor((x-r-g.x0)/pas));i<g.w&&g.x0+i*pas<x+r;i++){
        const d=r-Math.hypot(g.x0+(i+.5)*pas-x,g.z0+(j+.5)*pas-z),k=j*g.w+i;
        if(d<=g.distanceEau[k]||d<=0)continue;
        g.distanceEau[k]=d;
        g.ligneEau[k]=y;
        g.y[k]=Math.min(g.y[k],y-.089-.304*d);
        if(g.influence)g.influence[k]=1;
      }
  }
  delete g.humide;
  // Ne pas remonter une berge sur le seuil commun des deux biefs.
  // Les deux culées rejoignent le chemin à hauteur du tablier.
  for (let j=0; j<g.h; j++) {
    const z=g.z0+(j+.5)*g.cell;
    if (Math.abs(z-cz)>18) continue;
    for (let i=0; i<g.w; i++) {
      const x=g.x0+(i+.5)*g.cell;
      if (Math.abs(x-cx)>24) continue;
      const u=barrage.u(x,z), v=barrage.v(x,z), k=j*g.w+i;
      if (u>-14.45 && u<10.85 && v>-3.5 && v<4) g.y[k]=Math.min(g.y[k],barrage.aval-.45);
      if(g.influence&&Math.abs(v)<6 && Math.abs(u)<16)g.influence[k]=1;
      const d=Math.hypot(u-(u<0?-16:15),v);
      if(d<5 && (u<-14.3 || u>11)) g.y[k]+= (barrage.tablier-.04-g.y[k])*Math.min(1,(5-d)*.37);
      // Pied de la chute. La limite des deux MNT laissait deux triangles
      // d'herbe verticaux devant les bajoyers. Le pied du talus prolonge
      // la maçonnerie, pente raccordée au relevé des deux rives en aval.
      const cote=Math.abs(u+1.8)-12.45;
      if(v>1.3 && v<11 && cote>-1.6 && cote<6){
        const kRive=transition(v,1.3,3.8)*(1-transition(v,6,11))*(1-transition(cote,3,6));
        const talus=barrage.aval+Math.max(-.51,Math.min(3.55,.09+cote*.94+.08*Math.sin(v*.87)));
        g.y[k]+=(talus-g.y[k])*kRive;
        if(g.influence)g.influence[k]=Math.max(g.influence[k],kRive);
      }
    }
  }
  // Raccorder le fond déjà modélisé du lac aux deux berges sous le pont.
  for(let j=0;j<g.h;j++) {
    const z=g.z0+(j+.5)*g.cell;
    if(z<337||z>347) continue;
    for(let i=0;i<g.w;i++) {
      const x=g.x0+(i+.5)*g.cell;
      if(x<769||x>779) continue;
      const k=j*g.w+i;
      g.y[k]=Math.min(g.y[k],-.8+.16*Math.abs(z-342));
    }
  }
}

export const axePasserelle={x0:775,z0:332.5,dx:1.6,dz:17};

// Le relief fin contient une butte à la culée sud. Conserver le lit
// raccordé à la promenade sous toute la largeur du tablier, puis revenir
// au relevé des berges à 50 cm, y compris au-delà des deux extrémités.
function horsPasserelle(x,z) {
  const {x0,z0,dx,dz}=axePasserelle;
  const u=x-x0,v=z-z0;
  if(u < -6 || u>dx+6 || v < -6 || v>dz+6)return 1;
  const t=Math.max(0,Math.min(1,(u*dx+v*dz)/(dx*dx+dz*dz)));
  return transition(Math.hypot(u-t*dx,v-t*dz),2.65,5.85);
}

// L'échantillonnage à 50 cm reste local aux berges. Tous les sommets
// d'une arête commune avec une maille de 2 m restent sur cette arête.
export function creuserRives(g,donnees,sample) {
  beds(g);
  const [x0,z0,w,h]=donnees;
  if((w-1)%4||(h-1)%4||donnees.length!==4+w*h)throw Error('Grille de berges incomplète');
  const y=Float32Array.from(donnees.subarray(4),v=>v*.01);
  const fin={x0:x0-.25,z0:z0-.25,x1:x0+.5*w-.25,z1:z0+.5*h-.25,w,h,cell:.5,y,
    influence:new Float32Array(w*h)};
  beds(fin);
  const masque=new Uint8Array(g.y.length);
  const depart=(x0-g.x0)*.5-.5+((z0-g.z0)*.5-.5)*g.w;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const k=j*w+i, x=x0+i*.5,z=z0+j*.5;
    const a=fin.influence[k]*transition(Math.min(x-x0,z-z0,fin.x1-x,fin.z1-z),1.5,9.5)*horsPasserelle(x,z);
    const base=sample(g,x,z,true);
    const grain=.026*Math.sin(2.31*x+3.45*z)+.016*Math.cos(4*x-1.42*z)+.036*Math.sin(x*1.93-z*1.03);
    y[k]=base+a*(y[k]-base+grain);
    fin.influence[k]=a;
  }
  for(let j=0;j<h;j+=4)for(let i=0;i<w;i+=4){
    const a=depart+i/4+j/4*g.w;
    g.y[a]=y[j*w+i];
    if(i===w-1||j===h-1)continue;
    for(let dz=0;dz<=4;dz++)for(let dx=0;dx<=4;dx++){
      if(fin.influence[(j+dz)*w+i+dx]>.0001)masque[a]=1;
    }
  }
  delete fin.influence;
  g.berges={fin,masque};
}
