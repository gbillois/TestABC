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

// Tronçon permanent étroit distinct du grand méandre (BD TOPO,
// troncon_hydrographique). On s'arrête à la lisière du marais.
// La largeur de 2,4 m sous les frondaisons est une estimation.
const brasEtroit = [[792,306],[802,313.2],[813.2,315.6],[824.4,313.3],[837.6,307.5],
  [850.1,298.3],[858.5,288.8],[865.9,271.1],[871.4,257.5],[880.2,243.2],
  [890,231.7],[902.1,226.5],[915,223.1],[921,221],[930,218],[935,213],
  [943,203],[952,190],[958,181],[967,178],[977,179],[977,176],[988,164],[997,153],[1001,150]];
function rives(axe, rayon) {
  function bord([x,z],i,sens) {
    const [xa,za]=axe[Math.max(0,i-1)], [xb,zb]=axe[Math.min(axe.length-1,i+1)];
    const k=rayon*sens/Math.hypot(xb-xa,zb-za);
    return [x-k*(zb-za),z+k*(xb-xa)];
  }
  return axe.map((p,i)=>bord(p,i,1)).concat(axe.map((p,i)=>bord(p,i,-1)).reverse());
}
const filet = rives(brasEtroit,1.2);

// Profil simplifié en mètres par rapport au plan d'eau du jeu. Pente
// longitudinale d'après RGE ALTI, sans prétention de relevé bathymétrique.
const aval = x => Math.max(-1.28, Math.min(.38, -.85 + (x+350)*.00091));

// Repère du barrage (axe BD TOPO, en mètres). u suit le tablier vers
// l'ouest, v le courant vers l'aval. Les contours hydrographiques
// s'arrêtent aux murs de l'ouvrage, à 6 m l'un de l'autre.
const angle = Math.atan2(197.2-186.4,1018.2-1040.7);
const tx = Math.cos(angle), tz = Math.sin(angle), cx = 1029.45, cz = 191.8;
export const barrage = {
  cx, cz, angle, tablier: 1.72, amont: .94, aval: aval(cx),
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
  {points:seuil(BIEF_AVAL,1018.3,192.7), niveau:aval},
  {points:seuil(BIEF_AMONT,1020.6,198.6), niveau:()=>barrage.amont},
  {points:PETIT_BASSIN, niveau:()=>0},
  {points:filet, niveau:x=>Math.max(0,(x-792)*.00165)},
];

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
    if (dedans) return niveau(x);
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
  for(let t=0;t<points.length;t++) {
    const [ax,az]=points[t], [bx,bz]=points[(t+1)%points.length];
    const dx=bx-ax, dz=bz-az, l2=dx*dx+dz*dz;
    if (!l2) continue;
    const j0=Math.max(0,ligne(Math.min(az,bz)-3)), j1=Math.min(g.h-1,ligne(Math.max(az,bz)+3));
    const i0=Math.max(0,col(Math.min(ax,bx)-3)), i1=Math.min(g.w-1,col(Math.max(ax,bx)+3));
    for(let j=j0; j<=j1;j++) {
      if ((az>z(j)) !== (bz>z(j))) {
        if(!lignes.has(j)) lignes.set(j,[]);
        lignes.get(j).push(ax+(z(j)-az)*dx/dz);
      }
      if(ouvert && t===points.length-1) continue;
      for(let i=i0;i<=i1;i++) {
        const u=Math.max(0,Math.min(1,((x(i)-ax)*dx+(z(j)-az)*dz)/l2));
        const dd=(x(i)-ax-u*dx)**2 + (z(j)-az-u*dz)**2, k=j*g.w+i;
        if(dd<9 && dd<(bord.get(k)??Infinity)) bord.set(k,dd);
      }
    }
  }
  for(const [j,l] of lignes) {
    l.sort((a,b)=>a-b);
    for(let n=1;n<l.length;n+=2) for(let i=Math.max(0,col(l[n-1]));i<=Math.min(g.w-1,col(l[n]));i++) {
      if(x(i)<l[n-1] || x(i)>l[n]) continue;
      const k=j*g.w+i, d=Math.sqrt(bord.get(k)??9);
      g.y[k]=niveau(x(i))-Math.min(.83,.065+.31*d);
      bord.delete(k);
    }
  }
  for(const [k,dd] of bord) {
    const i=k%g.w, d=Math.sqrt(dd), h=niveau(x(i));
    if(ouvert && x(i)<777) continue;
    const rive=h+.32*d;
    g.y[k]=Math.max(h+Math.min(.14,.28*d), Math.min(g.y[k],rive+.15*d*d));
  }
}

export function creuserRives(g) {
  for(const {points,niveau} of biefs) creuser(g,points,niveau);
  creuser(g,BRAS_EST,()=>0,true);
  // Ne pas remonter une berge sur le seuil commun des deux biefs.
  // Les deux culées rejoignent le chemin à hauteur du tablier.
  for (let j=0; j<g.h; j++) {
    const z=g.z0+(j+.5)*g.cell;
    if (Math.abs(z-cz)>18) continue;
    for (let i=0; i<g.w; i++) {
      const x=g.x0+(i+.5)*g.cell;
      if (Math.abs(x-cx)>24) continue;
      const u=barrage.u(x,z), v=barrage.v(x,z), k=j*g.w+i;
      if (u>-14.45 && u<10.85 && v>-3.5 && v<5.5) g.y[k]=Math.min(g.y[k],barrage.aval-.45);
      const d=Math.hypot(u-(u<0?-16:15),v);
      if(d<5 && (u<-14.3 || u>11)) g.y[k]+= (barrage.tablier-.04-g.y[k])*Math.min(1,(5-d)*.37);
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
