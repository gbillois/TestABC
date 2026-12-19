// © contributeurs OpenStreetMap (ODbL), recalage sur BD ORTHO IGN (20 cm, Lambert 93).
// Un seul axe pour le terrain, la végétation, les passants et le mode « Autour du lac ».
import * as T from 'three';
import {TOUR as OSM} from './promeneurs-osm.js';
import {barrage} from './hydrologie.js';
import {versJeu} from './basevoile.js';
import {centre} from './entree-voile.js';
import {rues, cours, squareSud} from './voirie-rives.js';
import {distanceContour} from './contour.js';

// [indice du relevé OSM, déport en mètres vers le lac]. Coupes perpendiculaires
// au chemin, interpolées sous les houppiers. 981 = premier point de la boucle.
const calage = [
  [0,3.2],[3,3],[7,2.4],[9,1.3],[11,0],[13,-.9],[17,-.5],[23,-.1],[27,.8],[32,2.7],[36,3.2],[44,2.9],[47,2],[53,-.5],[56,-.5],[62,.8],[67,-.6],[70,-.8],[75,-.2],[82,-.6],[86,.1],
  [98,-.1],[106,-1],[112,-1],[116,-.2],[127,-.7],[129,0],[133,0],[139,2.9],[144,1.2],[147,1.2],[151,.3],[163,0],[168,.7],[173,3],[179,.7],[193,.5],[196,0],[205,.8],[212,.1],[220,.36],[223,.15],[225,.5],[230,.7],[245,0],
  [252,.05],[254,-.1],[256,-.46],[257,-.35],[259,.24],[269,.4],[282,-.1],[288,1.1],[295,.2],[301,-.5],[310,.1],[318,.09],[320,.13],[325,-.5],[328,0],[330,.1],[333,0],
  [337,.25],[342,.4],[345,.5],[348,.2],[352,.3],[357,.1],[361,.1],[367,.1],[369,0],
  [372,0],[374,.72],[379,.8],[384,.52],[386,.4],[388,.1],[391,0],
  [396,0],[404,.35],[409,.5],[418,.3],[425,.1],[436,0],[442,.2],[452,-.3],[472,-.4],[480,0],
  [535,0],[545,.35],[556,.2],[573,.1],[610,.05],[625,.35],
  [631,.22],[635,.49],[637,.52],[642,.27],[645,-.12],[649,-.15],[670,.12],[675,-.26],[679,-.32],[682,-.3],
  [686,.19],[688,.09],[692,.52],[694,.1],[697,-.58],[699,-.72],[701,-.53],[704,.08],[706,-.12],[726,-.2],
  [731,-.2],[734,.17],[739,.22],[742,-.2],[745,-.98],[747,-.75],[749,-.25],[752,-.08],[759,-.2],[776,0],
  [784,-.6],[792,-1.3],[796,-.65],[800,-1.35],[806,-1.7],[809,-1.8],[814,-.7],[817,-.4],[820,-1.1],[824,-.7],[826,0],[832,0],[837,0],[849,0],
  [853,.2],[857,0],[863,.6],[868,-.7],[872,-.6],[880,.2],[889,.14],[895,.52],[898,.35],[905,.25],[909,.25],
  [912,.94],[914,.91],[918,.5],[920,.25],[921,0],[924,-.85],[925,-.92],[929,-.31],[931,0],[937,.6],[943,-.6],[949,-.5],[953,-1.4],[960,-.4],[965,.1],[971,.7],[975,2],[978,2.4],[981,3.2]
];
const profils = [
  [0,3.1],[60,3.1],[80,3.25],[140,3.1],[180,3.35],[205,3.15],[225,2.7],[238,3.1],[247,3.45],[286,3.2],[305,3.4],
  [328,3.2],[332,2.4],[336,2.4],[337,3.1],[343,3],[347,3.35],[362,3.1],[370,3.2],[372,4.35],[375,4.8],[384,4.8],[389,4.5],[392,4.9],[395,3.15],[396,3],[445,3.1],[473,3],[530,2.95],[550,3.2],[600,3.2],[620,3],[663,2.85],
  [717,2.9],[755,3.1],[780,2.9],[816,2.95],[825,3],[849,3],[853,3.75],[871,3.75],[880,3.25],[915,3.15],[941,3.3],[965,3],[981,3.1]
];
function lire(table, i) {
  const j = table.findIndex(([k]) => k > i);
  const [a, u] = table[j - 1], [b, v] = table[j];
  return u + (v - u) * (i - a) / (b - a);
}
const N = OSM.length / 2;
export const TOUR = OSM.slice(), largeur = new Float32Array(N);
for (let i = 0; i < N; i++) {
  const a = 2 * ((i + N - 1) % N), b = 2 * ((i + 1) % N);
  const dx = OSM[b] - OSM[a], dz = OSM[b + 1] - OSM[a + 1], r = lire(calage, i) / Math.hypot(dx, dz);
  TOUR[2*i] -= dz * r;
  TOUR[2*i + 1] += dx * r;
  largeur[i] = lire(profils, i);
}
// Passerelle, centre de l'allée devant les camping-cars, courbe de la placette
// autour du guichet puis traversée de la desserte de la base.
TOUR.set([774.9,331.5, 775.37,336.4, 775.84,341.4, 776.31,346.4, 776.85,351.4], 2*332);
TOUR.set([-715.5,-249.8, -716.2,-254.5, -718.9,-258.5, -722.4,-261.6, -726.3,-264.5, -728.3,-268.6,
  -727.8,-273.3, -725.1,-277.5, -723.6,-282.3, -725.1,-287, -725,-291, -719.5,-294.3], 2*827);

// Du portail à la passerelle, en contournant la pelouse de la pointe.
// Les mêmes points guident la marche automatique depuis la maison.
// Dans le repère des hangars la bande blanche de la BD ORTHO suit A01
// à 2 m du mur, puis remonte de 4,10 m sous la verrière B01.
export const accesClub = [centre, ...[[-3.4,8],[-3.6,2.4],[-3.45,.1],[-2.63,-1.23],
  [-.96,-1.94],[13.2,-2.16],[16,-1.99],[18.6,-1.2],[21.5,.45],[24.4,1.66],[27.5,2.02],
  [42.1,2.02],[51,1.94],[57.5,1.97],[63.2,2.25],[65.1,1.86]].map(p=>versJeu(...p)),[-661.8,-334.1]];
export const accesPonton = [accesClub.at(-1),[-658.3,-334.5],[-655.2,-334.3],[-652.5,-335.7],
  [-650.1,-338.6],[-649.4,-341.8],[-650,-345.6],[-650.57,-348.6]];

// Les cyclistes reprennent ces deux allées pour sortir du barrage.
const digueEst=[[775,311.4],[782,317.8],[799.1,322.4],[819.1,321.2],[832.8,315.8],[857.5,301.2],[867.9,286.5],[878,262.1],[887.3,246.6],[902.3,237.7],[923.1,233.5],[944.4,235.8],[963.5,241.5],[978.5,261],[989,269],[999.7,270.6],[1014.9,263.2]];
const accesBarrage=[[1014.9,263.2],[1019.4,258.4],[1020,255.7],[1015,250.8],[1010.4,244.3],[1006.1,235],[1005.2,225.4],[1006.8,215.4],[1010.7,204.6],barrage.versMonde(15,0)];
export const retourBarrage=accesBarrage.slice().reverse().concat(digueEst.slice(0,-1).reverse());

// Accès visibles de part et d'autre du tour. Ne pas prendre une ombre
// d'arbre ou une voiture claire sur l'orthophoto pour une coupure de la voie.
const acces = [
  [2.4, [[-709.2,-449],[-727,-464.6],[-734.7,-465.1]]],
  [2.1, [[-783.9,8.43],[-772.8,8.6],[-771.3,8.7],[-755,7.2]]],
  [2.4, [[-697.2,203.7],[-711.4,226.4],[-716,235.2],[-716.6,239.7],[-718.7,252.8]]],
  [1.35,[[-520.3,273.5],[-539,326.8]]],
  [1.9,[[-550.2,328.3],[-538.8,326.6],[-531.2,328.5],[-504.04,337.1],[-502.2,345.14]]],
  [2.27,[[-337.7,324.38],[-335.5,320.8],[-331.1,319.4],[-324.8,319.6],[-288.7,333.6],[-289.3,334.3],[-301.3,344.8],[-320.3,358.2],[-331.8,366.5],[-334.4,368.8]]],
  [1.55,[[-293.6,332.7],[-290.8,330.2],[-287.4,325.2]]],
  [4.1, [[-130.1,279.8],[-131.8,292.1]]],
  [1.4, [[-30.6,270.2],[-24.8,295.4],[-22,310.7]]],
  [2.1, [[486,485],[480.5,488.8],[476.4,490.6],[472,498],[463.9,506],[462.3,508.2],[463.7,516.5],[459.7,524.6],[450.4,531.9],[449.3,541.6],[445.9,555.4]]],
  // Plage : accès aux deux pontons, promenade des jeux et allée du Ludolac.
  [2.65, [[772.6,402.5],[773.3,404.7],[778,405.6],[785.9,405.4]], [1.65,3,3.6,5.1]],
  [2.3, [[769.9,405.6],[773.3,404.7]]],
  [4.85, [[795,525.95],[810,530.4],[835,538],[915,563.5],[936.5,570]]],
  [3.1, [[705.6,490.6],[703.5,495.1],[701.5,499.3],[701.3,502.2],[702,508.8],[704.3,518.8],[706.8,528.8],[708.1,536.1],[707.6,542],[703.1,553],[698.5,565]]],
  [3, [[670.32,516.31],[677,515.5],[687,518.18],[694.6,519.45],[704.82,521.1]]],
  [2.6, digueEst],
  // Accès du barrage, de part et d'autre du tablier.
  [3.7, accesBarrage],
  [7.6, [[1008,211],[1009.8,205.6],[1011.3,201.4]], [3.7,7.6,5.8]],
  [1.9, [barrage.versMonde(-15,0),[1046.5,183.2],[1048.1,180.7],[1048.6,177.6],[1047.6,174.8],[1039.7,161.4],[1026.6,141],[1018.4,124.4],[1008.1,104.3]]],
  // Accès aux cales et promenade côté lac de la base.
  [3.85, accesClub],
  [1.73, accesPonton],
  [4.95, [versJeu(40.65,17.4),versJeu(40.65,-10.65)]],
  [3.2, [[-713,-345],[-704.9,-348.275],[-698,-356],[-685,-371]]],
];
// x, z, direction du banc (radians depuis l'est vers le sud), dossier.
// Les deux reposoirs au nord sont lus sur la BD ORTHO. L’avenue et
// l’aire reprennent les nœuds OSM 6571232263, 6571232269, 6570429065.
export const bancsTour=[
  [165.6,-555.6,-.095,true],[284.8,-516.8,.57,true],
  [-754.63,14.7,-1.79,true],[-757.52,3.12,-1.69,true],[-719.1,-241.9,-1.30,false],
];
const G = 10, key = (i,j) => i * 10000 + j;
export function createChemin(g) {
  const grid = new Map(), voies = new Map();
  // Distance signée au bord, par pas de 2 cm. La texture est échantillonnée
  // sur le terrain lui-même, sans ruban en surépaisseur ni faces cachées.
  // Inclure le sentier de la dérivation, à l'est de la grille du lac.
  // Une bordure vide évite de répéter le dernier texel sur tout le relief.
  const x1Carte = Math.max(g.x1, 1030);
  const w = x1Carte-g.x0, h = g.z1-g.z0, pixels = new Uint8Array(w*h*2);
  function segment(ax,az,bx,bz,wa,wb,draw=true,canal=0) {
    const dx = bx-ax, dz = bz-az, l2 = dx*dx+dz*dz;
    if (!l2) return;
    const d = (x,z,voisin) => {
      const t = Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/l2));
      const bord = Math.hypot(x-ax-t*dx,z-az-t*dz) - .5*(wa+t*(wb-wa));
      if (voisin && bord < voisin.distance) {
        voisin.distance = bord;
        voisin.x = ax + t*dx;
        voisin.z = az + t*dz;
      }
      return bord;
    };
    const m = .5*Math.max(wa,wb)+3;
    const x0 = Math.floor(Math.min(ax,bx)-m), z0 = Math.floor(Math.min(az,bz)-m);
    const x1 = Math.ceil(Math.max(ax,bx)+m), z1 = Math.ceil(Math.max(az,bz)+m);
    inscrire(d,x0,z0,x1,z1,draw,canal);
  }
  function inscrire(d,x0,z0,x1,z1,draw,canal) {
    const carte=canal?voies:grid;
    for (let j=Math.floor(z0/G); j<=Math.floor(z1/G); j++) for (let i=Math.floor(x0/G); i<=Math.floor(x1/G); i++) {
      const k = key(i,j);
      if (!carte.has(k)) carte.set(k,[]);
      carte.get(k).push(d);
    }
    if (!draw) return;
    for (let z=Math.max(g.z0,z0); z<Math.min(g.z1,z1); z++) for (let x=Math.max(g.x0,x0); x<Math.min(x1Carte,x1); x++) {
      const k = ((z-g.z0)*w+x-g.x0)*2+canal;
      pixels[k] = Math.max(pixels[k], Math.min(255, Math.round(128-50*d(x+.5,z+.5))));
    }
  }
  for (let i=0; i<N; i++) {
    const j = (i+1)%N;
    // Le tablier, l'aire et la cour sont déjà modélisés.
    const draw = i<333 || (i>=335 && i<827) || i>=848;
    segment(TOUR[2*i],TOUR[2*i+1],TOUR[2*j],TOUR[2*j+1],largeur[i],largeur[j],draw);
  }
  for (const [width,line,profil] of acces) for (let i=1;i<line.length;i++)
    segment(...line[i-1],...line[i],profil?.[i-1]??width,profil?.[i]??width,line!==accesClub);
  // Petits élargissements sur le même support que le chemin, sans
  // superposer un rectangle de béton au gazon de la pente.
  for(const [x,z,a,dossier] of bancsTour){
    const u=.88*Math.cos(a),v=.88*Math.sin(a),l=dossier?1.84:1.45;
    segment(x-u,z-v,x+u,z+v,l,l);
  }
  // Canal vert pour la chaussée. Même projection sur le relief que le
  // chemin, mais incidence indépendante sur la marche et les arbres.
  for(const [largeur,ligne] of rues)for(let i=1;i<ligne.length;i++)
    segment(...ligne[i-1],...ligne[i],largeur,largeur,true,1);
  for (const p of [...cours,squareSud]) {
    const xs=p.map(a=>a[0]),zs=p.map(a=>a[1]);
    inscrire((x,z)=>distanceContour(x,z,p),Math.floor(Math.min(...xs))-3,Math.floor(Math.min(...zs))-3,
      Math.ceil(Math.max(...xs))+3,Math.ceil(Math.max(...zs))+3,p!==squareSud,1);
  }
  const tex = new T.DataTexture(pixels,w,h,T.RGFormat);
  tex.minFilter = tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  function surChemin(x,z,marge=0,carte=grid) {
    const list = carte.get(key(Math.floor(x/G),Math.floor(z/G)));
    if (list) for (const d of list) if (d(x,z)<marge) return true;
    return false;
  }
  // Pour les houppiers, chercher le bord le plus proche jusque dans
  // les cases voisines. Réserver la requête rapide au placement des brins.
  function bordProche(x,z) {
    const p = {distance: Infinity}, i = Math.floor(x/G), j = Math.floor(z/G);
    for (let b=j-1; b<=j+1; b++) for (let a=i-1; a<=i+1; a++) {
      const list = grid.get(key(a,b));
      if (list) for (const d of list) d(x,z,p);
    }
    return p;
  }
  const surRue=(x,z)=>surChemin(x,z,.17,voies);
  return {tex,rect: new T.Vector4(g.x0,g.z0,w,h),surChemin,bordProche,surRue};
}
