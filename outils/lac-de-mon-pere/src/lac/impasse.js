// Rue transversale au sud de la maison bleue. Largeur roulante de 4 m
// (BD TOPO), profils de mur à mur relevés sur BD ORTHO en Lambert 93.
// Chaque coupe va de la limite nord à la limite sud. La rue, les deux
// bandes latérales et les clôtures utilisent les mêmes points.
import * as T from 'three';
import {monde} from './maison-bleue.js';

// Les deux chapeaux blancs du portillon se lisent séparément sur
// l'orthophoto. Le premier tronçon reste dans l'axe des deux piliers.
export const portillon = [-762.846,-246.97];
export const jardin = [[-761.94,-251],[-763.121,-245.75],[-766.72,-227.45],monde(19,20.78)];
export const angleSud=monde(19,27.15);
export const coinEst=monde(-1.72,21.19), coinOuest=monde(-8.92,21.38);
export const fondMuret=[-803.5,-229.96];
// Les accotements devant l'allée ne mesurent qu'environ 1,10 m.
// Les chapeaux du portail sont en retrait dans la propriété. Ils ne
// donnent pas l'alignement du muret blanc qui longe la rue.
const profils = [
  [jardin.at(-1), angleSud],
  [coinEst,monde(-1.72,27.46)],
  [coinOuest,monde(-8.92,27.64)],
  [fondMuret,monde(-13.23,28.7)],
  [[-825,-231.43],[-825.55,-224.31]],
  [[-840,-232.46],[-840.53,-225.4]],
  [[-853.5,-233.42],[-854,-229.4]],
  [[-864.8,-234.51],[-865.3,-230.25]],
  [[-871.1,-235.1],[-871.7,-231.28]],
  [[-878.2,-236.31],[-879,-232.8]],
  [[-891,-241.05],[-892,-237.36]],
];
const color = hex => new T.Color(hex);
const voie = color(0x807d79), rive = color(0x95918b), beton = color(0xb6b2a9), blanc = color(0xe4e3db);
const mix = (a,b,t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t];
const longueur = (a,b) => Math.hypot(a[0]-b[0], a[1]-b[1]);
const point = (p,y) => new T.Vector3(p[0],y,p[1]);

// Raccord aux deux points exacts de la bordure ouest de l'avenue.
// Les deux pentes latérales passent de 0 à 4 cm, sans marche au passage.
export function impasse(B, {nord, sud, niveau, sol}) {
  const N = profils[0][0], S = profils[0][1];
  const a = longueur(nord,N), b = longueur(sud,S);
  const coupes = [
    [nord, sud, 1],
    [mix(nord,N,2/a), mix(sud,S,2/b), .94],
    [mix(nord,N,4.6/a), mix(sud,S,4.6/b), .75],
    [mix(nord,N,7.8/a), mix(sud,S,7.8/b), .24],
    ...profils.map(p => [...p,0]),
  ];
  const quad = (a,b,c,d,teinte,motif) => B.quad(a,b,c,d,teinte,motif, [a,b,c,d].map(v=>[v.x,v.z]));
  // Échantillonnage assez fin pour suivre la montée sans que les triangles
  // du relief recoupent la chaussée entre deux profils.
  function coupe(n,s,ouverture,dist) {
    const L = longueur(n,s), w = T.MathUtils.lerp(Math.min(4,L-.46),L-.46,ouverture);
    return {
      limites: [0,(L-w)*.5-.16,(L-w)*.5,(L+w)*.5,(L+w)*.5+.16,L],
      pt(d, peinture=0) {
        const t = d/L, p = mix(n,s,t);
        const bossage = .026*Math.max(0,1-((d-L*.5)*2/w)**2);
        const bord = .035*T.MathUtils.smoothstep(Math.abs(d-L*.5), w*.5, w*.5+.2);
        const h = sol(...p) + (bossage + bord) * Math.min(1, dist/6);
        const y = dist < 1.8 ? T.MathUtils.lerp(niveau(t),h,dist/1.8) : h;
        return point(p,y+peinture);
      },
      L,
    };
  }
  let dist = 0;
  for (let k=1; k<coupes.length; k++) {
    const [n0,s0,o0] = coupes[k-1], [n1,s1,o1] = coupes[k];
    const l = Math.max(longueur(n0,n1),longueur(s0,s1)), count = Math.ceil(l/.55);
    let p = coupe(n0,s0,o0,dist);
    for (let j=1; j<=count; j++) {
      const t = j/count;
      const q = coupe(mix(n0,n1,t),mix(s0,s1,t),T.MathUtils.lerp(o0,o1,t),dist+t*l);
      for (let m=0;m<5;m++) {
        const steps = [3,1,10,1,3][m];
        for (let r=0; r<steps; r++) {
          const at = (c,u) => c.pt(T.MathUtils.lerp(c.limites[m], c.limites[m+1],u/steps));
          quad(at(p,r),at(q,r),at(q,r+1),at(p,r+1),m===2?voie:m%2?beton:rive,m%2?7:1);
        }
      }
      // Le passage blanc est sur la voie secondaire (neuf bandes).
      if (k===2) for (let r=-4;r<=4;r++) {
        const bande = (c,e) => c.pt(c.L/2+r*.99+e,.014);
        quad(bande(p,-.24),bande(q,-.24),bande(q,.24),bande(p,.24),blanc,10);
      }
      // Fermer la tranche au ras des jardins, aussi au-delà de la grille fine.
      for (const f of [0,1]) {
        const u=p.pt(f*p.L), v=q.pt(f*q.L);
        quad(u,v,v.clone().setY(v.y-.42),u.clone().setY(u.y-.42),beton,7);
      }
      p=q;
    }
    dist+=l;
  }

  // Aire de retournement triangulaire et accès du fond de l'impasse.
  // Le chemin qui se prolonge à l'ouest est à flanc du bâtiment.
  function dalle(a,b,c,d,teinte) {
    const n = Math.ceil(Math.max(longueur(a,d),longueur(b,c)));
    const m = Math.ceil(Math.max(longueur(a,b),longueur(d,c)));
    const pt = (i,j) => {
      const p = mix(mix(a,b,i/m),mix(d,c,i/m),j/n);
      return point(p,sol(...p)+.041);
    };
    for(let i=0;i<m;i++)for(let j=0;j<n;j++)
      quad(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),teinte,1);
  }
  dalle([-869,-230.84],[-854,-229.43],[-865.7,-217.74],[-868.2,-217.7],voie);
  dalle([-870,-234.85],[-864.8,-234.5],[-866.1,-254.1],[-870,-254.6],rive);
  dalle([-868.2,-217.7],[-865.7,-217.74],[-867.2,-205],[-869.4,-205],rive);
}

// Les entrées sont des interruptions du même alignement, y compris les
// deux piliers. Aucun mur n'est placé sur l'axe du passage.
export function mursImpasse(B, ground, fence) {
  const cote = (x,k) => {
    const i = profils.findIndex(p => p[k][0] <= x);
    const a=profils[i-1][k], b=profils[i][k];
    return mix(a,b,(x-a[0])/(b[0]-a[0]));
  };
  const alignement = (x0,x1,k) => [cote(x0,k), ...profils.map(p=>p[k]).filter(([x])=>x<x0&&x>x1), cote(x1,k)];
  for (const [a,b] of [[-803.5,-809.65],[-814,-822],[-825.8,-831.8],[-836.5,-845],[-849,-864]]) fence(alignement(a,b,0));
  const chaperon = color(0xd0cec5);
  const angle = [[-765.9,-204.95],[-769.6,-214.31],angleSud,cote(-778.8,1)];

  for (const [a,b] of [[null,null],[-782.45,-800.7],[-804.3,-817.8],[-821.2,-831.4],[-835.2,-844.8],[-849,-854.3]]) {
    const pts=a == null ? angle : alignement(a,b,1);
    for (let i=1;i<pts.length;i++) {
      const p=pts[i-1],q=pts[i], l=longueur(p,q), rot=Math.atan2(q[1]-p[1],q[0]-p[0]);
      const n = Math.ceil(l/2.2);
      for (let m=0;m<n;m++) {
        const [x,z]=mix(p,q,(m+.5)/n), y=ground(x,z);
        B.box(x,y-.22,z,l/n+.004,1.63,.21,rot,blanc,3);
        B.box(x,y+1.41,z,l/n+.012,.06,.265,rot,chaperon,7);
      }
      for(const [x,z] of i===1?[p,q]:[q]) {
        const y=ground(x,z);
        B.box(x,y-.14,z,.385,1.76,.385,rot,blanc,3);
        B.box(x,y+1.62,z,.46,.066,.46,rot,chaperon,7);
      }
    }
  }
}
