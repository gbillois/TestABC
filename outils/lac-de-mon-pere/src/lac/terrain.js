import {normalesDuRelief} from './compact.js';
import {indexCommun} from './tranches.js';
import {sudGLSL} from './sols-sud.js';
import {prairie,prairieGLSL} from './prairie.js';
import {ombrageGLSL} from './ombrage.js';
// Relief IGN (RGE ALTI) drapé de l'orthophoto IGN (BD ORTHO), en trois niveaux emboîtés :
// lac (2 m), environs (4 m sur 4 km), lointain (30 m sur 24 km).
import * as T from 'three';
import {veille,eclairement,horloge,cheminNuitGLSL} from './eclairage.js';
import {weatherUniforms} from './precip.js';
import {GRAVIER_BASE} from './base.js';
import {soilGLSL,soilMap,shoreDetail} from './soil.js';
import {litGLSL,litRiviere} from './lit.js';
import {carteAssises,ombrePiedGLSL} from './assises.js';
import {aggregate,pavementGLSL} from './surfaces.js';
import {dansBassin} from './ludolac-modele.js';
import {reliefMotte} from './sol-motte.js';
import {surMotte} from './relief-motte.js';
import {raccordPlage} from './dock.js';
import {blocsNord,pierresNord,pierresNordGLSL} from './calcaire.js';
import {COTE_TUILE,maillesLointaines} from './mailles.js';

const order = ['lake', 'near', 'far'];

// Grèves de terre et de galets sans herbe, vues sur les photos (x, z, rayon en m).
// IMG_6501 : sous la Louisette, terre sombre couverte de paille, galets calcaires rose-gris, pas de pelouse.
// p : part de plaques de galets (1 : un tiers de la grève ; 0 : terre seule).
// IMG_3092 : rive sud, berge de terre tassée et feuilles mortes, dalle calcaire au bord de l'eau, sans galets.
// p > 1 : gravier continu (IMG_6501 : le premier plan gauche, aux pieds du photographe, est tout en gravier rose-gris).
export const GREVES = [{x: -698.6, z: -258.6, r: 6.5, p: 1}, {x: -367.6, z: 297.2, r: 7, p: 0}, {x: -699.4, z: -259.9, r: 1.9, p: 2}, {x: -556.3, z: 254.1, r: 2.45, p: 1.38},
  // plage de gravier de la face nord de la base de voile (parc à catamarans, base.js)
  ...GRAVIER_BASE];
export function inGreve(x, z, margin = 0) {
  for (const g of GREVES) if (Math.hypot(x - g.x, z - g.z) < g.r * .82 + margin) return true;
  return false;
}

// Bandes où l'orthophoto montre des bateaux blancs garés sur la rive (pédalos de la base de voile) : leur blanc n'est pas
// de l'enrobé (vérificateur, vue photo1). Segments [x0, z0, x1, z1] et demi-largeur (m).
export const NOPAVE = [[-680, -307, -693, -261.4, 3.5], [-694, -293, -701, -263, 9.47], [-666, -335, -654, -315, 6.7], [-725,-239,-742,-205,11], [-718.6,-254.1,-725,-239,8.5]];
export function noPave(x, z) {
  if(x>-739 && x< -638 && z> -382 && z< -234) return true;
  for (const [x0, z0, x1, z1, r] of NOPAVE) {
    const dx = x1 - x0, dz = z1 - z0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz)));
    if (Math.hypot(x - x0 - t * dx, z - z0 - t * dz) < r) return true;
  }
  return false;
}

// Grève de galets sur la rive ouest (IMG_6501), à la plage et sur
// l'anse nord (BD ORTHO). Terre et herbe au sud (IMG_3092, IMG_8184).
export function gravelAt(x, z) {
  const ss=T.MathUtils.smoothstep;
  return Math.min(1,1-ss(x,-620,-590)+1-ss(Math.hypot(x-790,z-470),140,180)+pierresNord(x,z));
}

export function buildGrid(g, stride, skirt, inner, low, accotements=null) {
  const w = Math.floor((g.w - 1) / stride) + 1, h = Math.floor((g.h - 1) / stride) + 1;
  const extra = skirt ? 2 * (w + h) : 0;
  // Raffinement local de la grève. Les côtés partagés gardent leurs hauteurs.
  const refine=low?2:4;
  const shore=new Uint8Array(w*h);
  let subdivide=0,talus=0;
  if(stride===1)for(let j=0;j<h-1;j++)for(let i=0;i<w-1;i++){
    const k=j*w+i,a=g.y[k],b=g.y[k+1],c=g.y[k+w],d=g.y[k+w+1];
    if(accotements?.affiner(g.x0+(i+.5)*g.cell,g.z0+(j+.5)*g.cell)){shore[k]=2;talus++;}
    else if(g.berges?.masque[k]){shore[k]=3;subdivide++;}
    else if(Math.min(a,b,c,d)<.096&&Math.max(a,b,c,d)>-.121||
      g.x0+i*g.cell>763&&g.x0+i*g.cell<777&&g.z0+j*g.cell>395&&g.z0+j*g.cell<411){shore[k]=1;subdivide++;}
  }
  const pas=accotements?.n ?? 1;
  // La grille de relief sous la dalle masquait les jambes des nageurs.
  // Ouvrir les quatre cuves dans les deux niveaux du lac sans ajouter
  // de discard au shader du paysage. Un bord de maille de 50 cm reste
  // entièrement sous la dalle, y compris au petit côté du grand bassin.
  const maille=stride*g.cell, pieces=Math.round(maille/.5);
  let margelles=0;
  if(!inner)for(let j=0;j<h-1;j++){
    const z=g.z0+(j+.5)*maille+g.cell*.5;
    if(z<480||z>573)continue;
    for(let i=0;i<w-1;i++){
      const x=g.x0+(i+.5)*maille+g.cell*.5;
      if(x<586||x>655||!dansBassin(x,z,maille*.708))continue;
      const k=j*w+i;
      if(dansBassin(x,z,-maille*.708)){shore[k]=5;continue;}
      shore[k]=4;margelles++;
    }
  }
  const cap=w*h+extra+subdivide*(refine+1)**2+talus*(pas+1)**2+margelles*(pieces+1)**2;
  const pos = new Float32Array(cap * 3);
  // Conserver l'index des seules mailles détaillées de la rive. Le joueur
  // prend appui sur les triangles affichés, y compris les petites bosses
  // de la grève et les coupes différentes du profil léger.
  const appuis=g.berges&&stride===1?new Map():null;
  if(appuis)g.grève=(x,z)=>{
    const u=(x-g.x0)/maille-.5,v=(z-g.z0)/maille-.5;
    if(u<0||v<0||u>=w-1||v>=h-1)return null;
    const i=Math.floor(u),j=Math.floor(v),debut=appuis.get(i+j*w);
    if(debut==null)return null;
    const fx=(u-i)*refine,fz=(v-j)*refine,ix=Math.floor(fx),iz=Math.floor(fz);
    const rx=fx-ix,rz=fz-iz,a=3*(debut+ix+iz*(refine+1))+1,c=a+3*(refine+1);
    return rx+rz<=1?pos[a]+rx*(pos[a+3]-pos[a])+rz*(pos[c]-pos[a]):
      pos[c+3]+(1-rx)*(pos[c]-pos[c+3])+(1-rz)*(pos[a+3]-pos[c+3]);
  };
  let k = 0;
  const put = (i, j, drop) => {
    const x = g.x0 + (i + .5) * g.cell, z = g.z0 + (j + .5) * g.cell;
    // sous un niveau plus fin : enfoncé (voir le shader, plus de discard)
    const under = inner && x > inner.x0 + inner.cell && x < inner.x1 - inner.cell && z > inner.z0 + inner.cell && z < inner.z1 - inner.cell ? .6 : 0;
    pos[k * 3] = x; pos[k * 3 + 1] = g.y[i + j * g.w] - drop - under; pos[k * 3 + 2] = z;
    return k++;
  };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(i * stride, j * stride, 0);
  const index = new Uint32Array((w - 1) * (h - 1) * 6 + extra * 6 + subdivide*6*(refine*refine-1)+talus*6*(pas*pas-1)+margelles*6*(pieces*pieces-1));
  let q = 0;
  // (face avant vue d'en haut : le matériau du sol est en face unique, le dessous n'est plus dessiné)
  function tri(a,b,c,d,e,f){
    index[q++]=a;index[q++]=b;index[q++]=c;
    index[q++]=d;index[q++]=e;index[q++]=f;
  }
  // Le bord d'un trottoir demande un échantillon tous les 12,5 cm,
  // mais souvent les trois quarts de la maille sont presque plans.
  // Garder tous les sommets du contour, y compris au contact d'une
  // maille plus détaillée. Aucun raccord ne dépend de la caméra.
  function triangulerTalus(debut,cote,p){
    if(cote===2){
      for(let j=0;j<2;j++)for(let i=0;i<2;i++){
        const a=debut+j*p+i,b=a+p;
        tri(a,b,a+1,a+1,b,b+1);
      }
      return;
    }
    const h=pos[3*debut+1];
    const dx=(pos[3*(debut+cote)+1]-h)/cote;
    const dz=(pos[3*(debut+cote*p)+1]-h)/cote;
    const demi=cote/2;
    for(let j=0;j<=cote;j++)for(let i=0;i<=cote;i++){
      if(Math.abs(pos[3*(debut+j*p+i)+1]-(h+i*dx+j*dz))<=.001)continue;
      triangulerTalus(debut,demi,p);triangulerTalus(debut+demi,demi,p);
      triangulerTalus(debut+demi*p,demi,p);triangulerTalus(debut+demi*(1+p),demi,p);
      return;
    }
    const centre=debut+demi*(1+p),fin=debut+cote*(1+p);
    for(let i=0;i<cote;i++){
      tri(centre,debut+i*p,debut+(i+1)*p,centre,fin-i*p,fin-(i+1)*p);
      tri(centre,debut+i+1,debut+i,centre,fin-i-1,fin-i);
    }
  }
  // Découpage spatial pour que le GPU ne traite pas la moitié du lac
  // derrière la caméra. Les indices et les volumes sont propres à la tuile,
  // les sommets et normales restent partagés jusqu'au raccord.
  const tiles=[],size=!inner?COTE_TUILE:skirt?40:104;
  const raccords=new Map();
  for(let z0=0;z0<h-1;z0+=size)for(let x0=0;x0<w-1;x0+=size){
    const from=q,x1=Math.min(x0+size,w-1),z1=Math.min(z0+size,h-1);
    let ymin=Infinity,ymax=-Infinity;
    for(let j=z0;j<z1;j++)for(let i=x0;i<x1;i++){
      const a=i+j*w,b=a+1,c=a+w,d=c+1;
      if(g.motte&&surMotte(pos[a*3],pos[a*3+2])&&surMotte(pos[d*3],pos[d*3+2])){shore[a]=5;continue;}
      if(inner&&pos[a*3]>inner.x0+inner.cell&&pos[d*3]<inner.x1-inner.cell&&
        pos[a*3+2]>inner.z0+inner.cell&&pos[d*3+2]<inner.z1-inner.cell){shore[a]=5;continue;}
      const A=pos[a*3+1],B=pos[b*3+1],C=pos[c*3+1],D=pos[d*3+1];
      ymin=Math.min(ymin,A,B,C,D);ymax=Math.max(ymax,A,B,C,D);
      if(!shore[a]){tri(a,c,b,b,c,d);continue;}
      if(shore[a]===5)continue;
      // Reprendre à l'identique les petites mailles des margelles et
      // celles qui touchent un autre lot, même à la limite du détail.
      const bord=i===x0||j===z0||i===x1-1||j===z1-1;
      const start=k, trottoir=shore[a]===2, piscine=shore[a]===4, parts=piscine?pieces:trottoir?pas:refine;
      const copie=piscine?{debut:q,fin:0}:null;
      if(piscine)raccords.set(a,copie);
      else if(bord)raccords.set(a,{debut:start,parts});
      if(appuis&&!piscine&&!trottoir)appuis.set(a,start);
      for(let nz=0;nz<=parts;nz++)for(let nx=0;nx<=parts;nx++){
        const u=nx/parts,v=nz/parts, x=pos[a*3]+u*maille,z=pos[a*3+2]+v*maille;
        const y=(1-v)*(A+(B-A)*u)+v*(C+(D-C)*u);
        const noise=.037*Math.sin(6*x+4*z)+.028*Math.cos(11*x-8*z)+.02*Math.sin(3*x+z*2);
        pos[k*3]=x;
        if(piscine)pos[k*3+1]=y;
        else if(shore[a]===3){
          const lit=g.berges.fin;
          pos[k*3+1]=lit.y[Math.round((z-lit.z0)*2-.5)*lit.w+Math.round((x-lit.x0)*2-.5)];
        } else pos[k*3+1]=trottoir?accotements.talus(x,z):y+noise*(1-T.MathUtils.smoothstep(Math.abs(y),.025,.095));
        if(appuis)pos[k*3+1]=raccordPlage(x,z,pos[k*3+1]);
        ymin=Math.min(ymin,pos[k*3+1]);ymax=Math.max(ymax,pos[k*3+1]);
        pos[k*3+2]=z;
        k++;
      }
      if(trottoir&&parts>=2&&(parts&(parts-1))===0){
        triangulerTalus(start,parts,parts+1);
        continue;
      }
      for(let dz=0;dz<parts;dz++)for(let dx=0;dx<parts;dx++){
        const r=start+dx+dz*(parts+1),t=r+parts+1;
        if(piscine&&dansBassin(pos[r*3]+.25,pos[r*3+2]+.25,.36))continue;
        tri(r,t,r+1,r+1,t,t+1);
      }
      if(copie)copie.fin=q;
    }
    if(q>from){
      const lo=new T.Vector3(pos[x0*3],ymin-.13,pos[z0*w*3+2]);
      const hi=new T.Vector3(pos[x1*3],ymax+.13,pos[z1*w*3+2]);
      const bounds=new T.Box3(lo,hi);
      tiles.push({from,to:q,bounds,sphere:bounds.getBoundingSphere(new T.Sphere()),x0,x1,z0,z1});
    }
  }
  const last=q;
  if (skirt) {
    // Jupe verticale : masque les fentes entre deux niveaux de détail.
    const edge = (list) => {
      const top = list.map(([i, j]) => i + j * w);
      const low = list.map(([i, j]) => put(i * stride, j * stride, skirt));
      for (let n = 0; n < list.length - 1; n++) tri(top[n], low[n], top[n + 1], top[n + 1], low[n], low[n + 1]);
    };
    const range = n => Array.from({length: n}, (_, i) => i);
    edge(range(w).map(i => [i, 0]));
    edge(range(w).map(i => [w - 1 - i, h - 1]));
    edge(range(h).map(j => [0, h - 1 - j]));
    edge(range(h).map(j => [w - 1, j]));
  }
  const geo = new T.BufferGeometry();
  const pre=new Uint8Array(k);
  if(!inner)for(let i=0;i<k;i++){
    const x=pos[i*3],z=pos[i*3+2];
    if(x>14&&x<441&&z>139&&z<416)pre[i]=Math.round(255*prairie(x,z));
  }
  geo.setAttribute('pre',new T.BufferAttribute(pre,1,true));
  geo.setAttribute('position', new T.BufferAttribute(pos.subarray(0, k * 3), 3));
  geo.setIndex(new T.BufferAttribute(index.subarray(0, q), 1));
  geo.computeVertexNormals();
  // Au premier plan les subdivisions de rive emploient leurs propres
  // sommets. La grille de base n'a donc parfois aucune face incidente.
  // En déduire la normale par différences centrées avant de la partager
  // avec le lointain, sinon le calcul de lumière produit des taches noires.
  if(!inner){
    const n=geo.attributes.normal,v=new T.Vector3();
    for(let i=0;i<w*h;i++){
      if(n.getY(i)!==0)continue;
      const a=i%w?i-1:i,b=i%w<w-1?i+1:i;
      const c=i>=w?i-w:i,d=i<w*(h-1)?i+w:i;
      v.set((g.y[a]-g.y[b])/((b-a)*maille),1,(g.y[c]-g.y[d])*w/((d-c)*maille)).normalize();
      n.setXYZ(i,v.x,v.y,v.z);
    }
  }
  if(q>last){
    geo.computeBoundingSphere();tiles.push({from:last,to:q,sphere:geo.boundingSphere});
  }
  function geometrie({bounds,sphere},faces){
    const mesh=new T.BufferGeometry();
    for(const [key,value] of Object.entries(geo.attributes))mesh.setAttribute(key,value);
    mesh.setIndex(new T.BufferAttribute(faces,1));
    mesh.boundingSphere=sphere;
    if(bounds)mesh.boundingBox=bounds;
    return mesh;
  }
  // Le niveau intermédiaire recouvre les collines et les quartiers.
  // Les indices font référence à la grille réellement affichée (un point
  // sur deux ou trois) et non à la grille IGN d'origine. Les évidements
  // du lac et de la Motte gardent leur découpe, même à grande distance.
  const collines=inner&&skirt;
  let grille=g;
  if(collines){
    const y=new Float32Array(w*h);
    for(let i=0;i<y.length;i++)y[i]=pos[3*i+1];
    grille={w,h,y};
  }
  function simplifier(tolerance){
    if(inner&&!collines)return null;
    const adapter=maillesLointaines(grille,shore,pre,raccords,index,tolerance,size);
    return tiles.map(t=>t.bounds?geometrie(t,adapter(t)):null);
  }
  return {
    tiles:tiles.map(t=>geometrie(t,index.subarray(t.from,t.to))),
    simples:simplifier(collines?(low?.38:.23):(low?.112:.083)),
    distantes:collines?null:simplifier(low?.25:.17)
  };
}

// Une tuile peut contenir tout le trottoir de l'avenue ou plusieurs
// bras d'eau à la maille de 50 cm. Pour ces seuls premiers plans,
// répartir les triangles en petits lots indépendants du tri à distance.
function lotsProches(geo){
  const index=geo.index.array;
  if(index.length<3*66000||!geo.boundingBox)return [geo];
  const n=index.length>3*190000?4:2;
  const {min,max}=geo.boundingBox,p=geo.attributes.position;
  const sx=n/(max.x-min.x),sz=n/(max.z-min.z);
  const lots=Array.from({length:n*n},()=>({boite:new T.Box3(),taille:0}));
  const ordre=new Uint8Array(index.length/3);
  for(let i=0;i<index.length;i+=3){
    const a=index[i];
    const u=Math.min(n-1,Math.floor((p.getX(a)-min.x)*sx));
    const v=Math.min(n-1,Math.floor((p.getZ(a)-min.z)*sz));
    const k=ordre[i/3]=u+n*v;
    lots[k].taille+=3;
  }
  const point=new T.Vector3();
  for(const l of lots){
    l.faces=new Uint32Array(l.taille);
    l.taille=0;
  }
  for(let i=0;i<index.length;i+=3){
    const lot=lots[ordre[i/3]];
    for(let j=i;j<i+3;j++){
      const a=lot.faces[lot.taille++]=index[j];
      lot.boite.expandByPoint(point.fromBufferAttribute(p,a));
    }
  }
  return lots.filter(l=>l.taille).map(({faces,boite})=>{
    const g=new T.BufferGeometry();
    for(const [nom,a] of Object.entries(geo.attributes))g.setAttribute(nom,a);
    g.setIndex(new T.BufferAttribute(faces,1));
    g.boundingBox=boite.expandByScalar(.04);
    g.boundingSphere=boite.getBoundingSphere(new T.Sphere());
    return g;
  });
}

// Distance horizontale (m) à l'eau sur la grille du lac, par chanfrein 3-4 : sert à poser une grève
// de largeur constante le long de la rive (photo n° 1 : 1,5 m de galets entre l'eau et l'herbe).
function shoreTexture(g, lake) {
  const {w, h, cell} = g, d = new Float32Array(w * h);
  // Masque d'eau : contour officiel du lac (BD TOPO) rastérisé sur la grille, îles exclues.
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d', {willReadFrequently: true});
  const ring = r => { ctx.beginPath(); r.forEach(([x, z], k) => ctx[k ? 'lineTo' : 'moveTo']((x - g.x0) / cell, (z - g.z0) / cell)); ctx.closePath(); };
  ctx.fillStyle = '#fff'; ring(lake.outline); ctx.fill();
  ctx.fillStyle = '#000'; for (const r of lake.islands) { ring(r); ctx.fill(); }
  const px = ctx.getImageData(0, 0, w, h).data;
  for (let i = 0; i < d.length; i++) d[i] = px[i * 4] > 127 ? 0 : 1e6;
  const a = cell, b = cell * Math.SQRT2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = i + j * w;
    if (i > 0) d[k] = Math.min(d[k], d[k - 1] + a);
    if (j > 0) { d[k] = Math.min(d[k], d[k - w] + a); if (i > 0) d[k] = Math.min(d[k], d[k - w - 1] + b); if (i < w - 1) d[k] = Math.min(d[k], d[k - w + 1] + b); }
  }
  for (let j = h - 1; j >= 0; j--) for (let i = w - 1; i >= 0; i--) {
    const k = i + j * w;
    if (i < w - 1) d[k] = Math.min(d[k], d[k + 1] + a);
    if (j < h - 1) { d[k] = Math.min(d[k], d[k + w] + a); if (i < w - 1) d[k] = Math.min(d[k], d[k + w + 1] + b); if (i > 0) d[k] = Math.min(d[k], d[k + w - 1] + b); }
  }
  const signed = new Float32Array(w * h), out = new Uint16Array(w * h);
  // Sur les talus, utiliser le même bord oblique que le relief. Une
  // maille binaire de 2 m laissait des carrés de gravier et de gazon.
  for(const [k,q] of g.traitRive){
    const a=d[k]===0?-cell/2:d[k]-cell/2;
    d[k]=cell/2+Math.max(-cell/2,a+q.influence*(q.d-a));
  }
  for (let i = 0; i < d.length; i++) {
    signed[i] = Math.min(60, d[i] === 0 ? -cell / 2 : d[i] - cell / 2);
    out[i] = T.DataUtils.toHalfFloat(signed[i]);
  }
  const tex = new T.DataTexture(out, w, h, T.RedFormat, T.HalfFloatType);
  tex.minFilter = tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  // Même distance côté processeur (pour poser l'herbe en 3D hors de la grève).
  const at = (x, z) => {
    const fx = (x - g.x0) / cell - .5, fz = (z - g.z0) / cell - .5;
    if (fx < 0 || fz < 0 || fx > w - 2 || fz > h - 2) return 60;
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, k = i + j * w;
    return (signed[k] * (1 - u) + signed[k + 1] * u) * (1 - v) + (signed[k + w] * (1 - u) + signed[k + w + 1] * u) * v;
  };
  return {tex, at};
}

export function createTerrain(data, {low, loader, anisotropy, chemin}) {
  const L = data.levels.lake;
  const shore = shoreTexture(L, data.lacEtBras);
  data.rive=shore.at;
  data.solPieton=(x,z)=>L.grève?.(x,z)??data.groundAt(x,z);
  const group = new T.Group();
  group.name = 'terrain';
  const shared = {
    ...data.ombrage.uniforms, assises:{value:null}, veille,eclairement,
    gritMap:{value:aggregate()},
    ...litRiviere(L),
    lakeTint: {value: new T.Color(0x1c2117)},
    plongee:{value:-1},
    soilMap: {value: soilMap(low)},
    shoreMap: {value: shore.tex},
    cheminMap: {value: chemin.tex},
    cheminRect: {value: chemin.rect},
    plageMap: {value: data.plage.tex},
    plageRect: {value: data.plage.rect},
    sudMap:{value:data.sud.tex},
    ouestMap: {value: data.ouest.tex},
    ouestRect: {value: data.ouest.rect},
    marquesMap: {value: data.ouest.peinture.tex},
    marquesRect: {value: data.ouest.peinture.rect},
    shoreRect: {value: new T.Vector4(L.x0, L.z0, L.x1 - L.x0, L.z1 - L.z0)},
    // 1 pendant la passe du reflet du lac (main.js) : on y saute le détail de près.
    inMirror: {value: 0},
  };
  const paires = [];
  const voisin = data.levels.near;
  const orthoVoisine = loader.load(data.url(low ? 'near_ortho_small.jpg' : 'near_ortho.jpg'));
  order.forEach((name, n) => {
    const g = data.levels[name];
    const inner = n > 0 ? data.levels[order[n - 1]] : null;
    const stride = name === 'far' ? (low ? 5 : 3) : name === 'near' ? (low ? 3 : 2) : 1;
    g.motte?.raccorder(stride);
    const {tiles,simples,distantes}=buildGrid(g,stride,name==='far'?0:name==='lake'?4:12,inner,low,
      name==='lake'?data.accotements:null);
    if(low)normalesDuRelief({tiles,simples,distantes});
    // Chaque niveau utilise les mêmes sommets et la même matière.
    // Les lots de premier plan du lac restent indépendants.
    if(inner)indexCommun(tiles);
    indexCommun(simples);
    indexCommun(distantes);
    const map = name === 'near' ? orthoVoisine : loader.load(data.url(`${name}_ortho${low ? '_small' : ''}.jpg`));
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = anisotropy;
    // Face unique (le double face dessinait aussi le dessous du sol : un tiers du temps de rendu de la vue).
    const mat = new T.MeshStandardMaterial({map, roughness: .96, metalness: 0, side: T.FrontSide});
    // Un niveau grossier est masqué là où un niveau plus fin le recouvre.
    const hole = inner ? new T.Vector4(inner.x0 + inner.cell, inner.z0 + inner.cell, inner.x1 - inner.cell, inner.z1 - inner.cell)
      : new T.Vector4(1, 1, -1, -1);
    mat.onBeforeCompile = shader => {
      // L'ortho est une projection affine XZ. L'extension ouest du
      // relief commence avant la photo du lac. Garder son origine propre.
      const ortho=g.ortho??g;
      shader.uniforms.cadreSol={value:new T.Vector4(ortho.x0,g.z0,ortho.x1-ortho.x0,ortho.z1-ortho.z0)};
      shader.uniforms.hole = {value: hole};
      shader.uniforms.orthoVoisine = {value:orthoVoisine};
      shader.uniforms.orthoRect = {value:new T.Vector4(voisin.x0,voisin.z0,voisin.x1-voisin.x0,voisin.z1-voisin.z0)};
      shader.uniforms.bornes = {value:new T.Vector2(L.ortho.x0,L.ortho.x1)};
      shader.uniforms.gravelBand = {value: name === 'lake' ? 1 : 0};
      shader.uniforms.greves = {value: GREVES.map(g => new T.Vector4(g.x, g.z, g.r, g.p))};
      shader.uniforms.nopave = {value: NOPAVE.map(([a, b, c, d]) => new T.Vector4(a, b, c, d))};
      shader.uniforms.nopaveR = {value: NOPAVE.map(n => n[4])};
      Object.assign(shader.uniforms, shared);
      shader.fragmentShader=pierresNordGLSL+'uniform float plongee;varying float vPrairie;\n'+shader.fragmentShader;
      shader.uniforms.saison = weatherUniforms.saison;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vLand;attribute float pre;varying float vPrairie;uniform vec4 cadreSol;')
        .replace('#include <uv_vertex>', `#include <uv_vertex>
          vec2 solUV=(position.xz-cadreSol.xy)/cadreSol.zw;
          vMapUv=(mapTransform*vec3(solUV.x,1.-solUV.y,1.)).xy;`)
        .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvPrairie=pre;vLand=(modelMatrix*vec4(transformed,1.)).xyz;');
      shader.fragmentShader = (low?ombrageGLSL:"")+horloge+cheminNuitGLSL+pavementGLSL +ombrePiedGLSL+litGLSL+sudGLSL+'uniform sampler2D ouestMap,marquesMap;\nuniform vec4 ouestRect,marquesRect;\n' + shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vLand;\nuniform vec4 hole;\nuniform float inMirror;\nfloat wetFilm=0.;\nuniform vec4 saison;\nuniform vec3 lakeTint;\nuniform float gravelBand;\nuniform sampler2D shoreMap;\nuniform sampler2D orthoVoisine;\nuniform vec4 orthoRect;\nuniform vec2 bornes;\nuniform sampler2D plageMap;\nuniform vec4 plageRect;\nuniform sampler2D cheminMap;\nuniform vec4 cheminRect;\nuniform vec4 shoreRect;\nuniform vec4 greves[' + GREVES.length + '];\nuniform vec4 nopave[' + NOPAVE.length + '];\nuniform float nopaveR[' + NOPAVE.length + '];\nfloat th(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}\nfloat vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(th(i),th(i+vec2(1.,0.)),f.x),mix(th(i+vec2(0.,1.)),th(i+vec2(1.,1.)),f.x),f.y);}' + soilGLSL)
        // (plus de discard pour le trou d'un niveau grossier : sa seule présence dans le shader coupait le test de
        // profondeur précoce, et chaque pixel du sol était calculé jusqu'à trois fois. Les sommets d'un niveau grossier qui
        // tombent sous un niveau plus fin sont enfoncés de 60 cm (buildGrid) : le niveau fin l'emporte à la profondeur.)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n  roughnessFactor=mix(roughnessFactor,.2,wetFilm);')
        .replace('#include <map_fragment>', `#include <map_fragment>
          float marge=min(vLand.x-bornes.x,bornes.y-vLand.x);
          if(gravelBand>.5 && marge<4.){
            vec2 uvEst=(vLand.xz-orthoRect.xy)/orthoRect.zw;
            vec3 autre=texture2D(orthoVoisine,vec2(uvEst.x,1.-uvEst.y)).rgb;
            diffuseColor.rgb=mix(autre,diffuseColor.rgb,smoothstep(0.,4.,marge));
          }
          // L'orthophoto est prise d'avion à travers la brume : couleurs ternes. On les ravive.
          float groundRelief=0.;
          float lum0=dot(diffuseColor.rgb,vec3(.3,.59,.11));
          vec3 raw=diffuseColor.rgb;
          diffuseColor.rgb=max(vec3(0.),mix(vec3(lum0),diffuseColor.rgb,1.45))*1.12;
          // Ombres de l'orthophoto teintées de bleu violet (ciel, brume, compression) : sur le sol elles faisaient des taches
          // violettes (vérificateur, Ludolac et vues du dessus) ; on les ramène à une ombre de sous-bois vert sombre.
          float violet=smoothstep(.0,.07,raw.b-max(raw.g,raw.r*.9))*(1.-smoothstep(.22,.42,lum0));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.1,.05)*(.7+1.6*lum0),violet*.85);
          // La végétation de l'ortho lointaine se dessèche aussi. Préserver les toits et l'enrobé.
          float herbeOrtho=smoothstep(.004,.045,raw.g-max(raw.r*.93,raw.b));
          diffuseColor.rgb=mix(diffuseColor.rgb,lum0*vec3(1.14,1.05,.64),herbeOrtho*.56*saison.z);
          // Sous l'eau, l'orthophoto montre la surface du lac : on la remplace par
          // un fond de vase et de sable, plus clair près des rives.
          // fond du lac seulement dans le lac (carte des rives : négatif dans l'eau) : derrière la digue nord, les prés et les
          // bois plus bas que le niveau du lac gardent leur couleur (ils étaient noirs, vue aérienne)
          float lakeIn=gravelBand>.5?1.-smoothstep(-.6,.4,texture2D(shoreMap,(vLand.xz-shoreRect.xy)/shoreRect.zw).r):0.;
          float under=(1.-smoothstep(-.12,.02,vLand.y))*lakeIn;
          // Fond de vase sombre dès 15 cm d'eau (eau turbide : on ne voit plus le fond au-delà).
          vec3 bed=mix(diffuseColor.rgb*.75,lakeTint,smoothstep(.0,.3,-vLand.y));
          diffuseColor.rgb=mix(diffuseColor.rgb,bed,under);
          // Détail de près : grève de galets ronds au bord de l'eau, pelouse ailleurs.
          // (pas de détail dans le reflet du lac : on n'y distingue ni galet ni brin, et il coûtait autant que l'image)
          float distVue=distance(cameraPosition,vLand);
          float occlusion=0.;
          if(distVue<302.)occlusion=ombrePied(vLand.xz)*(1.-smoothstep(148.,302.,distVue));
          float near=(1.-smoothstep(6.,120.,distVue))*(1.-inMirror);
          // La piste reste lisible là où l'orthophoto est masquée par les
          // arbres, même après la fin des textures de détail et dans le reflet.
          // Filtrage métrique des limites naturelles, stable en avançant.
          // Le sable et le stabilisé débordent par petites plaques. Les
          // dalles de la place et les bordures construites restent nettes.
          float taillePixelSol=length(fwidth(vLand.xz));
          vec2 grainLimite=vec2(vn(vLand.xz*2.7),vn(vLand.zx*5.4+7.))-.5;
          vec2 naturel=vLand.xz+grainLimite*.219*near;
          vec2 uvPlage=(vLand.xz-plageRect.xy)/plageRect.zw;
          vec4 solPlage=vec4(0.), solOuest=vec4(0.);
          float peinture=texture2D(marquesMap,(vLand.xz-marquesRect.xy)/marquesRect.zw).r*(1.-under);
          if(all(equal(uvPlage,clamp(uvPlage,0.,1.)))){
            vec4 brut=textureLod(plageMap,uvPlage,log2(max(1.,4.*taillePixelSol)));
            vec4 doux=textureLod(plageMap,(naturel-plageRect.xy)/plageRect.zw,log2(max(2.05,4.*taillePixelSol)));
            float dur=brut.a+doux.a-brut.r-brut.b-doux.r-doux.b;
            solPlage=mix(doux,brut,smoothstep(.03,.31,dur))*(1.-under);
          }
          vec2 uvOuest=(naturel-ouestRect.xy)/ouestRect.zw;
          if(all(equal(uvOuest,clamp(uvOuest,0.,1.)))){
            solOuest=textureLod(ouestMap,uvOuest,log2(max(2.58,6.*taillePixelSol)))*(1.-under);
            diffuseColor.rgb=diffuseColor.rgb*(1.-solOuest.a)+solOuest.r*vec3(.39,.362,.312)
              +solOuest.g*vec3(.119,.116,.11)+solOuest.b*vec3(.25,.227,.195);
          }
          float dalle=max(0.,solPlage.a-dot(solPlage.rgb,vec3(1.)));
          vec3 plageLoin=solPlage.r*vec3(.39,.362,.312)+solPlage.g*vec3(.119,.116,.11)
            +solPlage.b*vec3(.605,.511,.354)+dalle*vec3(.447,.401,.338);
          diffuseColor.rgb=diffuseColor.rgb*(1.-solPlage.a)+plageLoin;
          vec4 sud=solSud(vLand.xz,distVue);
          vec2 champs=(128.-255.*texture2D(cheminMap,(vLand.xz-cheminRect.xy)/cheminRect.zw).rg)*.02;
          float bord=champs.r;
          float largeurRue=clamp(.65*fwidth(champs.g),.108,.73);
          float voie=(1.-smoothstep(-largeurRue,largeurRue,champs.g))*(1.-smoothstep(185.,367.,distVue))*(1.-under);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.161,.149,.143),voie);
          float aa=clamp(.72*fwidth(bord),.296,.84);
          float fondPiste=(1.-smoothstep(-aa,aa,bord))*(1.-smoothstep(160.,380.,distVue))*(1.-under);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.333,.303,.256),fondPiste);
          // Grève mouillée au ras de l'eau (Sierra Water, landscape.js : film d'eau sombre et brillant) : le reflet du ciel
          // continue sur la berge au lieu de s'arrêter net sur la ligne d'eau.
          float wetGrain=vn(vLand.xz*3.7);
          vec4 r=vec4(0.);
          if(gravelBand>.5&&distVue<186.&&vLand.y<1.6)r=litLocal(vLand.xz);
          float relatif=vLand.y-r.y*r.w;
          wetFilm=(1.-smoothstep(.025,.246,relatif+.077*(wetGrain-.5)))*smoothstep(-.186,-.019,relatif);
          // Au ras de l'eau, le miroir voyait le violet de l'ortho brute
          // sous la grève. Donner au reflet la couleur moyenne des granulats
          // et de la bande d'herbe qui les surplombe, y compris au téléobjectif.
          if(inMirror>.5 && gravelBand>.5 && relatif<1.6){
            float berge=texture2D(shoreMap,(vLand.xz-shoreRect.xy)/shoreRect.zw).r;
            float grevesClaires=max(1.-smoothstep(-638.,-579.,vLand.x),pierresNord(vLand.xz));
            float sec=smoothstep(.12,1.42,berge+.27*(wetGrain-.5));
            vec3 rive=mix(vec3(.108,.083,.051),vec3(.243,.196,.137),grevesClaires);
            rive=mix(rive,vec3(.095,.132,.052),sec)*(.74+.56*wetGrain);
            float libre=1.-max(max(solPlage.a,solOuest.a),max(voie,fondPiste));
            diffuseColor.rgb=mix(diffuseColor.rgb,rive,(1.-smoothstep(1.44,3.,berge))*libre*(1.-smoothstep(1.,1.6,relatif)));
          }
          diffuseColor.rgb*=1.-.45*wetFilm;
          if(near>0.&&relatif>-.51){
            vec2 q=vLand.xz;
            // Deux échelles de terre et de gravillon. Hauteur et couleur sont corrélées.
            vec4 earth=texture2D(soilMap, q*.34);
            vec4 grain=texture2D(soilMap,mat2(.8,.6,-.6,.8)*q*.925);
            float crumbs=.36+.38*earth.b+.33*grain.g+.36*grain.b+.48*grain.a;
            // (les galets — une cellule de Voronoï par pixel — ne sont calculés que sur la grève, plus bas)
            vec3 stones=vec3(-1.,0.,0.);
            // Bruits lissés : plus de mosaïque de petits carrés sous les brins d'herbe.
            float n1=vn(q*2.3);
            float n2=vn(q*6.1+7.);
            float blot=.5+.5*sin(q.x*.21+sin(q.y*.17)*2.)*sin(q.y*.23);
            // Le grain fin et la terre sont déjà filtrés et tournés
            // l'un par rapport à l'autre. Leur croisement remplace les
            // quatre bruits étirés qui dessinaient des stries parallèles.
            float fw=taillePixelSol;
            float fine=1.-smoothstep(.006,.03,fw);
            float mid=1.-smoothstep(.03,.12,fw);
            float n3=mix(.5,.53*grain.r+.47*earth.b-.018,fine);
            float n4=mix(.5,.71*earth.r+.29*grain.g,mid);
            float paille=.61*earth.g+.39*grain.b;
            float dry=mix(.072,smoothstep(.625,.773,paille),fine);
            vec3 lawn=mix(vec3(.07,.11,.022),vec3(.16,.2,.048),n1*.5+blot*.5)*mix(.62,1.32,n3)*mix(.85,1.12,n4)*mix(.85,1.12,n2);
            lawn=mix(lawn,vec3(.3,.28,.1)*mix(.7,1.2,n3),dry*.75);
            // Saisons : pelouse plus tendre au printemps, jaunie et terne en hiver (gel, herbe sèche), un peu à l'automne.
            {float lumL=dot(lawn,vec3(.3,.59,.11));
             vec3 winterL=mix(vec3(lumL),lawn,.2)*vec3(1.3,1.12,.7);
             vec3 foin=vec3(1.11,.99,.54)*lumL;
             vec3 automne=mix(lawn,foin,.48+.41*n1)*.84;
             lawn=lawn*saison.y+lawn*vec3(1.04,1.12,.8)*saison.x+automne*saison.z+winterL*saison.w;}
            float grassy=smoothstep(.02,.12,diffuseColor.g-diffuseColor.b*.9)*(1.-under);
            // Enrobé et béton (chemin du bord, allées, parkings) : gris clair peu saturé sur l'orthophoto. On les garde,
            // avec un grain fin de gravillons, au lieu de les couvrir de pelouse (vérificateur, vue du chemin).
            float mx=max(raw.r,max(raw.g,raw.b)),mn=min(raw.r,min(raw.g,raw.b));
            float paved=(1.-smoothstep(.085,.24,(mx-mn)/max(mx,1e-3)))*smoothstep(.27,.49,lum0)*(1.-under);
            for(int k=0;k<${NOPAVE.length};k++){
              vec2 a=nopave[k].xy,ab=nopave[k].zw-a;
              float t=clamp(dot(vLand.xz-a,ab)/dot(ab,ab),0.,1.);
              paved*=smoothstep(nopaveR[k]*.8,nopaveR[k],length(vLand.xz-a-t*ab));
            }
            // La bande BD ORTHO disparaît sous les arbres et déborde sur les
            // accotements. À proximité du tracé mesuré, seul celui-ci fait foi.
            paved*=smoothstep(.4,1.22,bord);
            paved*=smoothstep(.44,2.34,champs.g);
            vec2 ouestDist=abs(q-vec2(-688.5,-308.))-vec2(50.5,74.);
            paved*=smoothstep(0.,8.,max(ouestDist.x,ouestDist.y));
            // Dans le jardin, l'ombre du toit et la carrosserie du
            // camping-car de la photo ne sont pas des traces au sol.
            vec2 jardin=abs(mat2(.975168,-.221467,.221467,.975168)*(q+vec2(785.875,248.05))-vec2(7.,7.))-vec2(16.1,13.3);
            paved*=smoothstep(0.,1.5,max(jardin.x,jardin.y));
            // Le sol du parvis, des cabines et des jeux suit les contours
            // du dossier Plage. Ne pas recopier le halo blanc de la photo.
            vec2 plageDist=abs(q-vec2(820.,497.))-vec2(45.,51.);
            paved*=smoothstep(0.,9.,max(plageDist.x,plageDist.y));
            float grit=mix(.5,.6*vn(q*90.)+.4*th(floor(q*140.)),fine);
            // L'orthophoto surexpose l'enrobé : teintes d'après IMG_1673 (enrobé sRGB 90 à 135 au soleil), un peu plus claires
            // là où l'orthophoto l'est ; les pixels de bord, mêlés d'herbe, restent de la pelouse (pas de liseré sombre).
            vec3 asphalt=mix(vec3(.08,.08,.082),vec3(.17,.166,.158),smoothstep(.45,.95,lum0))*mix(.82,1.12,grit)*mix(.92,1.06,n2);
            // Les chemins de promenade (tour du lac) sont en gravillons clairs, plus clairs et un peu plus chauds que l'enrobé
            // sur l'orthophoto (vues aériennes du propriétaire) : beige clair, grain de gravillons.
            float gravillon=smoothstep(.5,.62,lum0)*smoothstep(-.005,.03,raw.r-raw.b);
            vec3 gravC=vec3(.44,.39,.31)*mix(.84,1.12,grit)*mix(.93,1.06,n2);
            asphalt=mix(asphalt,gravC,gravillon);
            vec3 grass=mix(diffuseColor.rgb,lawn,max(grassy,.93)*(1.-under));
            grass=mix(grass,asphalt,paved)*mix(.74,1.26,earth.g)*crumbs;
            float sd=texture2D(shoreMap,(vLand.xz-shoreRect.xy)/shoreRect.zw).r+.25*(n1-.5);
            float nord=pierresNord(q);
            float gw=min(1.,(1.-smoothstep(-620.,-590.,q.x))+(1.-smoothstep(140.,180.,distance(q,vec2(790.,470.))))+nord*(.69+.31*n2));
            float shore=gravelBand*(1.-smoothstep(mix(.07,.74,gw),mix(.62,1.56,gw),sd+.14*(grain.g-.5)))*smoothstep(-1.6,-1.2,sd);
            // Eau turbide : sous 25 cm d'eau, plus de galets visibles, seulement la vase (vérificateur, vue colvert).
            shore*=smoothstep(-.25,-.05,vLand.y);
            if(shore>.001)stones=clasts(q*22.,earth.rgb,fw*22.);
            vec3 pebble=mix(vec3(.24,.18,.092),vec3(.54,.447,.29),stones.y)*(.24+.78*stones.z)*crumbs;
            pebble*=mix(.4,1.,smoothstep(-.12,.05,vLand.y))*mix(vec3(1.),vec3(1.,1.04,1.19),nord);
            // Hors des grèves de galets (gravelAt) : berge de terre humide et de vase, étroite, au ras de l'eau.
            vec3 bankMud=mix(vec3(.1,.085,.058),vec3(.17,.145,.1),vn(q*2.9))*mix(.8,1.15,n2);
            // terre mêlée d'herbe rase vers le haut de la berge
            bankMud=mix(bankMud,lawn*.85,smoothstep(.1,.45,sd+.3*(vn(q*1.7)-.5))*(1.-gw));
            pebble=mix(bankMud,pebble,gw);
            // Ligne mouillée au ras de l'eau : galets plus sombres et plus bruns.
            float wet=1.-smoothstep(.0,.194,vLand.y+.05*(earth.g-.5));
            pebble*=mix(vec3(1.),vec3(.55,.5,.45),wet);
            diffuseColor.rgb=mix(diffuseColor.rgb,mix(grass,pebble,shore),near);
            float relief=.00195*grain.b+.0026*earth.b+.0052*earth.g+.003*earth.r;
            groundRelief=near*(relief+.007*stones.z*shore*gw);
            if(voie>.001){
              float rigole=1.-smoothstep(.031,.129+largeurRue,abs(champs.g+.204));
              vec3 enrobe=vec3(.153,.147,.14)*(.739+.39*grit+.18*earth.g+.14*(n1-.5))*(1.-.119*rigole);
              enrobe*=mix(vec3(1.),aggregate(q),.81);
              diffuseColor.rgb=mix(diffuseColor.rgb,enrobe,voie*near);
              groundRelief=mix(groundRelief,.00171*grain.b*near,voie);
            }
            // Grèves de terre (IMG_6501) : terre sombre, paille couchée, galets calcaires rose-gris.
            for(int k=0;k<${GREVES.length};k++){
              float gd=distance(vLand.xz,greves[k].xy)/greves[k].z+.18*(n1-.5)+.12*(n2-.5);
              float gm=(1.-smoothstep(.78,1.,gd))*(1.-under);
              if(gm>0.){
                if(stones.x<0.)stones=clasts(q*22.,earth.rgb,fw*22.);
                vec3 mud=mix(vec3(.06,.052,.035),vec3(.12,.105,.062),vn(q*3.7))*mix(.8,1.15,n2);
                // Berge sans galets (IMG_3092) : terre tassée sèche, brun gris clair (sRGB 125 à 150, 110 à 128, 88 à 100).
                mud=mix(mix(vec3(.17,.14,.1),vec3(.26,.21,.15),vn(q*3.7))*mix(.85,1.1,n2),mud,min(greves[k].w,1.));
                // Paille : brins fins couchés dans tous les sens (deux réseaux croisés).
                float st1=smoothstep(.93,.99,vn(q*vec2(3.,60.)+vec2(0.,vn(q*1.3)*8.)));
                float st2=smoothstep(.93,.99,vn(mat2(.6,.8,-.8,.6)*q*vec2(3.,55.)+11.));
                mud=mix(mud,vec3(.36,.29,.15)*mix(.7,1.1,n3),max(st1,st2)*fine*.9);
                mud*=(.355+.46*earth.g+.29*grain.r+.31*earth.r)*crumbs;
                vec3 peb=mix(vec3(.132,.12,.099),vec3(.32,.273,.245),stones.y);
                peb*=mix(vec3(1.),vec3(1.14,.91,.93),step(.7,fract(stones.y*7.))*fine);
                peb*=(.45+.73*stones.z)*crumbs*(.55+.81*earth.g);
                float blend=vn(q*.7+31.)*.44+vn(q*2.3+7.)*.2+.2*earth.g+.16*grain.g;
                float plaque=clamp(smoothstep(.51,.68,blend)*min(greves[k].w,1.)+max(0.,greves[k].w-1.),0.,1.);
                vec3 bank=mix(mud,mix(mud*.62,peb,stones.x),plaque)*mix(1.,.52,wet);
                groundRelief=mix(groundRelief,near*(relief+.0015*grain.r+.0069*stones.z*plaque),gm);
                diffuseColor.rgb=mix(diffuseColor.rgb,bank,gm*near);
              }
            }
            if(solOuest.a>.001){
              float galets=solOuest.b;
              if(galets>.001 && stones.x<0.)stones=clasts(q*22.,earth.rgb,fw*22.);
              // Placettes et cales. La trame d'usure de plusieurs mètres
              // survit à la réduction de résolution. Granulats et fissures
              // restent fins et se fondent progressivement à distance.
              vec2 ruban=mat2(.806,-.592,.592,.806)*q;
              float passe=.54*vn(ruban*vec2(.79,.148))+.26*vn(q*.264+2.42)+.20*earth.r;
              float poussiere=smoothstep(.174,.911,passe+.141*(n1-.43)+.157*(earth.g-.5));
              float pied=smoothstep(.042,.49,occlusion+.18*(grain.g-.5));
              vec3 pierre=texture2D(gritMap,q*.274).rgb;
              vec3 fin=texture2D(gritMap,ruban*.118+vec2(.811,.516)).rgb;
              float fente=fin.g*(.19+.45*poussiere)+.246*pierre.g;
              float grainSec=(pierre.r-.5)*.436+(fin.r-.5)*.419+.378*(fin.b-.083);
              float sable=1.-smoothstep(.007,.061,fw);
              float lave=smoothstep(.49,.81,earth.g*.63+.37*blot+.28*pied);
              vec3 clair=mix(vec3(.205,.186,.155),vec3(.339,.307,.271),.14+.818*poussiere);
              clair*=.614+.224*grit+.171*earth.r+.259*grain.b+.076*n2+.038*lave;
              clair*=1.+grainSec+.191*(n1-.48)-.51*fente;
              clair=mix(clair,clair*vec3(.57,.52,.408),pied*(.46+.815*earth.g));
              if(sable>.001&&galets<.981){
                vec3 eclat=clasts(q*41.,grain.rgb,fw*41.);
                clair*=1.+sable*(.199+.29*lave)*((eclat.y-.5)+.37*(eclat.z-.71));
              }
              vec3 graviers=mix(vec3(.134,.116,.094),vec3(.38,.346,.28),stones.y)*(.56+.8*stones.z);
              vec3 voieCour=vec3(.124,.115,.106)*(.574+.106*n1+.18*earth.g+.235*grit+.261*poussiere);
              voieCour*=1.+grainSec*1.17-.657*fente-.23*pied;
              vec3 cour=solOuest.r*clair+solOuest.g*voieCour
                +galets*graviers*(1.-.39*wet);
              diffuseColor.rgb=diffuseColor.rgb*(1.-near*solOuest.a)+near*cour;
              groundRelief=mix(groundRelief,near*(.0023*earth.b+.0024*grain.b+.007*galets*stones.z+
                .0014*grainSec-.0031*fente+.0032*lave),solOuest.a);
            }
            if(solPlage.a>.001){
              // Sable peigné par le vent, petites rides au bord de l'eau.
              // Le grain mouillé est plus sombre et réfléchit davantage.
              float ride=.5+.5*sin(dot(q,vec2(38.,13.))+4.*n1+1.6*earth.g);
              float rides=mix(.5,ride,mid);
              float laisse=1.-smoothstep(.055,.37,vLand.y+.05*(n1-.5));
              vec3 sableC=mix(vec3(.496,.394,.259),vec3(.70,.606,.445),.58*blot+.42*earth.g);
              sableC*=(.65+.25*grain.r+.32*grit+.1*rides+.06*n2)*mix(vec3(1.),vec3(.49,.434,.359),laisse);
              vec3 chaux=vec3(.392,.36,.299)*(.65+.28*earth.g+.22*grit+.18*grain.b);
              vec3 voie=vec3(.127,.126,.118)*(.49+.38*earth.g+.31*grit+.29*grain.b+.095*n1);
              vec2 cour=mat2(.9532,.3024,.3024,-.9532)*(q-vec2(836.,513.));
              vec2 uvDalle=cour*vec2(1.25,2.);
              uvDalle.x+=.5*mod(floor(uvDalle.y),2.);
              vec2 dJoint=.5-abs(fract(uvDalle)-.5);
              float joint=(1.-smoothstep(.005,.016+fw,min(dJoint.x,dJoint.y)))*fine;
              vec3 pavage=vec3(.447,.401,.338)*(.68+.34*earth.g+.19*grit+.11*th(floor(uvDalle))*mid-.36*joint);
              vec3 mineral=solPlage.r*chaux+solPlage.g*voie+solPlage.b*sableC+dalle*pavage;
              diffuseColor.rgb=diffuseColor.rgb*(1.-near*solPlage.a)+near*mineral;
              float reliefPlage=solPlage.b*(.005*rides+.008*n1+.002*grain.a)+dalle*(.00085*grain.b-.0035*joint)
                +(.0012*earth.b+.0013*grain.r)*(solPlage.g+solPlage.r);
              groundRelief=groundRelief*(1.-solPlage.a)+near*reliefPlage;
            }
            // Stabilisé calcaire, un peu plus sombre et irrégulier sur les
            // bords. Même altitude et mêmes ombres que le terrain support.
            if(bord<aa+.31){
              float dust=.58*earth.r+.42*n2;
              float edge=bord+.2*(n1-.5)+.105*(grain.b-.5)+.155*(dust-.5);
              float trail=(1.-smoothstep(-aa,aa,edge))*near*(1.-under)*(1.-solOuest.a);
              float shoulder=smoothstep(-.47,.16,edge+.18*(dust-.5));
              vec3 gritColor=mix(vec3(.29,.253,.197),vec3(.445,.415,.36),dust);
              gritColor*=.64+.39*grain.b+.27*earth.b+.24*grain.a+.095*earth.g;
              gritColor*=mix(.9,1.08,grit)*(1.-.225*shoulder)*(.852+.241*vn(q*.463)+.056*blot);
              diffuseColor.rgb=mix(diffuseColor.rgb,gritColor,trail);
              groundRelief=mix(groundRelief,.0018*grain.b+.0014*grain.a+.002*earth.b,trail);
            }
          }
          ${prairieGLSL}
          // Revêtements du stade et du square. Le gravier est plus
          // grossier et plus poreux que les plages souples des agrès.
          if(sud.a>.002){
            if(near>.001){
              vec2 q=vLand.xz;
              vec3 fin=texture2D(gritMap,q*.263).rgb;
              vec4 sol=texture2D(soilMap,q*.268);
              float ton=sud.r-sud.b;
              float cailloux=smoothstep(.058,.142,ton)*(1.-smoothstep(.115,.224,abs(sud.r-sud.g)));
              float irr=1.-smoothstep(.008,.038,taillePixelSol);
              float voile=.53+.44*sol.b+.37*fin.b+.16*fin.r+.125*grainLimite.y;
              float detail=.0013*sol.b+.0017*fin.b;
              if(irr*cailloux>.01){
                vec3 sable=clasts(q*29.,fin,taillePixelSol*29.);
                voile+=cailloux*irr*(.56*(sable.y-.5)+.57*(sable.z-.55));
                detail+=.0052*cailloux*irr*sable.z;
              }
              sud.rgb*=mix(1.,voile-.29*fin.g*(1.-cailloux),near);
              groundRelief=mix(groundRelief,detail,sud.a*near);
            }
            diffuseColor.rgb=mix(diffuseColor.rgb,sud.rgb,sud.a);
          }
          // Au pied des berges, le niveau de chaque cours d'eau remplace le
          // zéro du lac, jusqu'à plusieurs mètres en dessous de la digue.
          if(r.w>0.){
            float fond=r.w*(1.-smoothstep(102.,186.,distVue))*smoothstep(-2.51,-.89,r.z);
            if(fond>.001){
              float hauteur=vLand.y-r.y;
              vec4 humus=texture2D(soilMap,vLand.xz*.61);
              float motte=.55*vn(vLand.xz*1.6)+.45*humus.r;
              float h=hauteur+.17*(motte-.5)+.043*(humus.g-.5);
              float moite=1.-smoothstep(.0,.285,h);
              float mousse=smoothstep(.03,.35,h);
              vec3 terre=mix(vec3(.058,.041,.023),vec3(.155,.12,.064),motte);
              terre=mix(terre,vec3(.106,.133,.045),mousse*.87);
              terre=mix(terre,vec3(.029,.035,.017),1.-smoothstep(-.51,.02,h));
              float force=fond*(1.-smoothstep(.17,.69,h))*(1.-fondPiste);
              vec3 terreVive=terre*(.54+.52*humus.g+.31*humus.b+.59*humus.a)*(1.-.38*moite);
              // Sous la cote du lac, enlever l'empreinte bleu gris de
              // l'orthophoto sur les versants très inclinés du bief aval.
              float encaiss=(1.-smoothstep(-.69,.16,vLand.y))*r.w*(1.-smoothstep(-3.,-1.,r.y));
              diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.086,.069,.043),vec3(.069,.099,.03),
                smoothstep(.44,1.66,h))*mix(.56,1.31,motte),encaiss);
              diffuseColor.rgb=mix(diffuseColor.rgb,terreVive,force);
              wetFilm=mix(wetFilm,moite*.69,force);
              groundRelief=mix(groundRelief,.009*humus.b+.008*humus.a+.015*motte,near*force);
            }
          }
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.755,.729,.653),(.79+.16*grainLimite.y)*peinture);
          ${low?'if(inMirror<.5)diffuseColor.rgb*=ombrage(vLand.xz,grainLimite.x+grainLimite.y);':''}
          diffuseColor.rgb*=1.-occlusion*vec3(.853,.842,.817);
          if(plongee>=0.&&gravelBand>.5&&vLand.y<.0){
            vec2 q=vLand.xz;
            vec4 fin=texture2D(soilMap,q*.602);
            vec4 lit=texture2D(soilMap,q*.097);
            float a=plongee*.71;
            vec2 rides=vec2(sin(4.3*q.x+2.7*q.y+a),sin(6.7*q.y-2.7*q.x-1.6*a));
            vec2 p=q*4.6+.417*rides;
            float croix=sin(p.x+sin(2.7*p.y+a))+cos(p.y+sin(1.94*p.x-a))+.31*sin(.82*p.x-p.y+a);
            float caustique=pow(max(0.,1.-abs(croix)*2.34),2.)*.54;
            vec3 sable=mix(vec3(.068,.086,.051),vec3(.242,.201,.105),smoothstep(.136,.876,lit.g));
            diffuseColor.rgb=sable*(.34+.67*fin.b+.41*lit.r+.43*fin.a+caustique)
              *exp(vec3(.51,.084,.013)*max(-6.,vLand.y));
            groundRelief=.008*fin.b+.016*lit.g;
          }
          totalEmissiveRadiance+=diffuseColor.rgb*reverberes(vLand);`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          normal=surfaceBump(normal, -vViewPosition, groundRelief);`);
    };
    tiles.forEach((geo, i) => {
      const proches=lotsProches(geo).map(g=>{
        const mesh=new T.Mesh(g,mat);
        mesh.name='terrain-'+name;
        group.add(mesh);
        return mesh;
      });
      if (!simples?.[i]) return;
      const loin = new T.Mesh(simples[i], mat);
      loin.name = 'terrain-'+name+'-simple';
      loin.visible = false;
      group.add(loin);
      paires.push({proches,loin,simple:simples[i],eloignee:distantes?.[i],boite:geo.boundingBox});
    });
  });
  const sommet=reliefMotte(data,group,shared,orthoVoisine,low);
  const greves=shoreDetail(data,low,shore.at);
  group.add(greves.group);
  const appuis=[];
  const galets=blocsNord(group,data,low,appuis,shared.soilMap);
  shared.assises.value=data.ombrePied=carteAssises(data,low,appuis);
  // Mesurer jusqu'au point le plus proche de la tuile. En vue plongeante
  // tenir compte aussi de l'altitude. Garder plus de détail au téléobjectif.
  function lod(camera) {
    sommet(camera.position);
    galets(camera);
    greves.lod(camera);
    const p = camera.position;
    const zoom=Math.max(1,.42*Math.abs(camera.projectionMatrix.elements[5]));
    for (const t of paires) {
      const d=t.boite.distanceToPoint(p)/zoom;
      const seuil=t.eloignee?110:590;
      const proche=d<seuil*(t.proches[0].visible?1.09:1);
      for(const o of t.proches)o.visible=proche;
      t.loin.visible=!proche;
      if(!proche&&t.eloignee)t.loin.geometry=d<(t.loin.geometry===t.simple?350:320)?t.simple:t.eloignee;
    }
  }
  return {group, shared, shoreAt: shore.at, lod};
}
