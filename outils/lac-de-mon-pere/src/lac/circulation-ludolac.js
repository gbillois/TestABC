import {distanceContour} from './contour.js';

// Axes de la maquette Ludolac, x et z dans le jeu, y au-dessus du
// dallage. Les extrémités au niveau zéro sont les pieds des escaliers.
// Un étage est accessible par sa rampe ou ses marches uniquement.
export const passerelles = [
  {largeur:1.85, axe:[[618.51,523.69,0],[619.5,522.6,.72],[623.7,518,.72],[624.69,516.91,0]]},
  {largeur:2.45, axe:[[570.39,519.03,0],[570,521.5,1.35],[569.67,524.34,1.54],[569.43,527.19,1.74],[569.39,530.05,1.93],[569.57,532.91,2.13],
    [569.98,535.73,2.32],[570.6,538.52,2.52],[571.39,541.28,2.71],[572.39,543.97,2.91],[573.73,546.48,3.10],[575.4,548.79,3.30],[577.25,551,3.49]]},
  {largeur:2.45, axe:[[625.25,576.76,0],[621.3,573.2,3.49],[618.55,571.01,3.49],[616.03,568.62,3.49],[613.95,565.86,3.49],[612.43,562.72,3.49],
    [611.59,559.33,3.49],[611.66,555.85,3.49],[612.67,552.49,3.49],[614.46,549.49,3.49],[616.87,546.96,3.49],[619.76,544.98,3.49],
    [622.99,543.7,3.49],[626.4,543,3.49],[631.72,542.91,0]]},
  {largeur:2.45, axe:[[607,567.5,3.49],[612.95,564.7,3.49]]},
];

// Sur la terrasse à 3,49 m, on peut rejoindre l'autre volée en passant
// devant le comptoir. La demi-coupole occupe le sud-ouest du disque.
// Limites et centres des tables mesurés sur A_terrasse et A_mobilier.
const jonction=[[574.49,552.52],[578.13,549.15],[587,557.8],[591,558.28],[585.02,563.2]];
const tables=[[604.23,570.76],[605.26,566.81],[601.29,567.77],[602.32,563.82],[598.35,564.77],[599.37,560.82]];
function terrasseLibre(x,z) {
  if(x<574||x>610||z<549||z>584)return false;
  const u=x-594.6, v=z-572.8;
  if (u*.71325-v*.70091<.5) return false;
  const r2=u*u+v*v;
  if (r2<5.13**2 || (r2>14.61**2 && distanceContour(x,z,jonction)>-.29))return false;
  return !tables.some(([a,b])=>(x-a)**2+(z-b)**2<1.46**2);
}

// Les deux escaliers qui rejoignent la pelouse ont des appuis hors
// de la grande dalle. Niveler la première marche de la maquette.
export const appuis = [passerelles[1].axe[0],passerelles[2].axe[0]];

// 0 au sol, valeur positive sur une passerelle, -1 contre un garde-corps
// ou une marche inaccessible. Le déplacement à pied est découpé par 15 cm.
export function niveauPasserelle(x,z,actuel=0) {
  if (actuel>3.29 && terrasseLibre(x,z))return 3.49;
  if (x<565 || x>635 || z<514 || z>584) return actuel>.2?-1:0;
  let d=Infinity, h=0, demi=0;
  for (const {largeur,axe} of passerelles) for (let i=1;i<axe.length;i++) {
    const [a,b,y]=axe[i-1], [c,f,H]=axe[i], dx=c-a, dz=f-b;
    const t=((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz);
    if ((t<0 && i===1) || (t>1 && i===axe.length-1)) continue;
    const u=Math.max(0,Math.min(1,t));
    const dist=(x-a-u*dx)**2+(z-b-u*dz)**2;
    if (dist>=d) continue;
    d=dist;
    h=y+(H-y)*u;
    demi=largeur/2;
  }
  if (d<(demi-.23)**2 && Math.abs(h-actuel)<.22) return h;
  if (actuel>.2 || (d<(demi+.19)**2 && h>.055 && h<2.22)) return -1;
  return 0;
}

// Tour, piliers, sortie de glissière et dernier tour de la spirale
// seulement, lorsque le dessous de la coque passe sous deux mètres.
const glissiere = [[607.76,518.13],[606.89,518.34],[606.17,518.92],[605.75,519.72],
  [605.78,520.58],[606.18,521.39],[606.78,522.15],[608.66,524.08],[609.66,525.47],[610.8,528.1]];
export function obstaclePiscine(x,z,m=.22) {
  if (x<599 || x>613 || z<505 || z>530) return false;
  if (Math.hypot(x-603.3,z-508.9)<2.64+m || Math.hypot(x-607.52,z-521)<.24+m ||
      Math.hypot(x-607.52,z-514.16)<.24+m) return true;
  for (let i=1;i<glissiere.length;i++) {
    const [a,b]=glissiere[i-1], [c,d]=glissiere[i], dx=c-a, dz=d-b;
    const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));
    if ((x-a-t*dx)**2+(z-b-t*dz)**2 < (.73+m)**2) return true;
  }
  return false;
}

// Si une ancienne vue ou une sortie de vol dépose le joueur dans un
// bassin, reprendre pied sur la dalle sèche la plus proche.
export function retrouverBord(data,x,z) {
  for (let i=1;i<=40;i++) for (let j=0;j<40;j++) {
    const a=x+i*.3*Math.cos(j*Math.PI/20), b=z+i*.3*Math.sin(j*Math.PI/20);
    if (data.surDalle(a,b,-.24) && !data.dansBassin(a,b,.42) && !data.inBuilding(a,b) &&
        !obstaclePiscine(a,b) && niveauPasserelle(a,b)===0) return {x:a,z:b};
  }
  return {x:645,z:534};
}
