// Montée et glissade du Ludolac. Le temps est intégré en secondes.
// L'orbite suit les mêmes virages que le baigneur, avec du recul en
// mètres sur l'axe du U. Elle ne coupe donc pas la deuxième boucle.
import * as T from 'three';
import {deg} from './props/outils.js';
import {tour,helice,marche,palier,versRampe} from './escalier-ludolac.js';
const {sin,cos,hypot,atan2,PI}=Math;
const {clamp,smoothstep:lisse,lerp}=T.MathUtils;
const v=(...p)=>new T.Vector3(...p);
const angle=a=>atan2(sin(a),cos(a));
const cap=(u,v)=>atan2(u,-v)/deg;
const point=i=>v(...helice(marche(i),tour.r,tour.h*i/tour.n));
const pied=point(0),haut=point(tour.n);
const pal=v(...palier);
const palierBas=v(...versRampe(0));

export function accesTour(c,glisse){
  if(!glisse.profil||hypot(c.x-tour.x,c.z-tour.z)>4.85)return;
  return {type:'monter',texte:'Monter au toboggan',x:c.x,z:c.z,bassin:'S'};
}

// Selon le côté par lequel on arrive, rejoindre le pied en longeant
// le cercle extérieur des poteaux par le côté le plus court.
function entree(x,z){
  const a=atan2(z-tour.z,x-tour.x),b=angle(2.732-a);
  const pts=[v(x,0,z)];
  const n=Math.max(1,Math.ceil(Math.abs(b)*4));
  for(let i=0;i<=n;i++){
    const p=v(...helice(a+b*i/n,3.187,0));
    if(p.distanceTo(pts.at(-1))>.032)pts.push(p);
  }
  pts.push(v(...helice(2.718,2.342,0)),v(...helice(2.804,1.885,0)),pied);
  return new T.CatmullRomCurve3(pts);
}

export function commencerTour(n,c,glisse,camera,sol){
  const ligne=entree(c.x,c.z);
  const duree=ligne.getLength()/1.776;
  n.tour={phase:'montee',t:0,ligne,duree,fin:duree+tour.n/2.77+1.12,
    cap:n.origine.heading,position:v(),regard:v(),initiale:camera.position.clone().sub(v(0,sol,0))};
  n.trajet=null;
  c.heading=n.origine.heading;
  glisse.utilise=true;
}

export function redescendre(n){
  const r=n?.tour;
  if(!r||!['montee','sommet'].includes(r.phase))return false;
  if(r.phase==='sommet')r.azimutRetour=r.cap;
  r.phase='retour';
  return true;
}

export function departGlisse(n){
  const r=n.tour;
  r.phase='depart';r.t=0;r.initiale.copy(r.position);
}

function monter(r,n,c,dt,vitesse,lat){
  const sens=r.phase==='retour'?-1:1;
  const sommet=r.phase==='sommet';
  if(!sommet)r.t=clamp(r.t+sens*vitesse*dt,0,r.fin);
  const t=r.t-r.duree;
  const pos=r.position,reg=r.regard;
  if(r.t<=0&&sens<0)return 'sol';
  let direction;
  if(t<0){
    const fraction=r.t/r.duree;
    const p=r.ligne.getPointAt(fraction),d=r.ligne.getTangentAt(fraction);
    direction=cap(sens*d.x,sens*d.z);
    const a=atan2(p.z-tour.z,p.x-tour.x);
    pos.set(...helice(a,5.888,2.13))
      .lerp(v(...helice(2.556,3.376,1.746)),lisse(t,-1.73,-.692))
      .lerp(v(...helice(tour.bas-.92,1.872,1.647)),lisse(t,-.732,0));
    pos.lerp(r.initiale,1-lisse(r.t,0,Math.min(.924,r.duree)));
    reg.set(p.x,1.039,p.z);
    c.x=p.x;c.z=p.z;c.speed=1.776*vitesse;
    n.hanche=0;n.modele=t<-.48?'pas':'escalier';
    const u=lisse(t,-.486,0);
    r.sens=sens;r.i=-(1-u)*.567;
    direction+=angle((cap(-sin(tour.bas)*sens,cos(tour.bas)*sens)-direction)*deg)/deg*u;
  }else if(t<tour.n/2.77){
    const i=t*2.77,a=marche(i),p=point(i);
    const u=lisse(i,29,33)*(1-lisse(i,42,46));
    direction=cap(-sin(a)*sens,cos(a)*sens);
    n.hanche=p.y;c.x=p.x;c.z=p.z;c.speed=.765*vitesse;
    r.i=i;r.sens=sens;n.modele='escalier';
    // Sous le dernier palier, l'appareil se place à hauteur du torse.
    // Les poteaux et les lisses se trouvent hors de l'axe de prise de vue.
    pos.set(...helice(a-.92,1.872,p.y+1.647-.647*u));
    reg.set(...helice(a+.139,1.755,p.y+.91));
  }else{
    const u=lisse(r.t,r.fin-1.12,r.fin);
    const p=haut.clone().lerp(pal,u);
    c.x=p.x;c.z=p.z;n.hanche=p.y;
    n.modele='pas';
    c.speed=sommet?0:1.415*sin(PI*u)*vitesse;
    direction=sens<0?262:83-118*lisse(u,.162,1);
    if(!sommet&&r.t>=r.fin&&sens>0){
      r.phase='sommet';c.heading=-35;r.cap=-35;
    }
    if(sommet){
      c.heading+=lat*dt*71;
      r.cap=direction=c.heading;
    }
    const a=sommet?c.heading*deg:
      -35*deg+angle(((r.azimutRetour??-35)+35)*deg)*lisse(u,.03,1);
    const pitch=clamp(c.pitch,-28,23)*deg;
    // Raccourcir la perche avant qu'elle ne passe derrière le mât.
    const d=1.54+.73*lisse(1-cos(a),.018,.116);
    const q=v(pal.x-d*sin(a),p.y+2.041-2*sin(pitch),pal.z+d*cos(a));
    pos.set(...helice(tour.haut-.92,1.872,p.y+1.647)).lerp(q,u);
    pos.z-=.412*sin(PI*u);
    reg.set(p.x,p.y+1.108+.83*sin(pitch),p.z);
  }
  r.cap+=angle((direction-r.cap)*deg)/deg*(-Math.expm1(-dt*13));
  c.heading=r.cap;
}

// Quelques marches entre la table d'observation et le départ du U.
const marcheDepart=7/2.43;
const attente=1.276;
const assise=.959;
function lancer(r,n,c,dt,profil){
  r.t+=dt;
  const t=r.t-attente;
  const pos=r.position,reg=r.regard;
  if(t<0){
    const u=lisse(r.t,0,attente);
    const p=pal.clone().lerp(palierBas,u);
    c.x=p.x;c.z=p.z;n.hanche=p.y;
    n.modele='pas';c.speed=1.649*sin(u*PI);
    c.heading=r.cap+angle((95-r.cap)*deg)/deg*lisse(r.t,0,.47)+85*lisse(u,.68,1);
  }else if(t<marcheDepart){
    const i=t*2.43;
    const [x,y,z]=versRampe(i);
    c.x=x;c.z=z;c.heading=180;c.speed=.776;
    n.hanche=y;n.modele='escalier';r.i=i;r.sens=1;
  }else{
    const u=lisse(t,marcheDepart,marcheDepart+assise);
    const p=v(...versRampe(7)).lerp(profil.axe(0),u);
    c.x=p.x;c.z=p.z;c.heading=180+14*u;
    n.hanche=p.y+.058*u;n.modele='assis';
    r.pente=.322*u;r.assis=u;r.virage=0;
    if(u>=1){r.phase='glisse';r.t=0;}
  }
  const depart=r.phase==='glisse'?1:lisse(t,marcheDepart-.55,marcheDepart+assise);
  pos.set(c.x-.08,n.hanche+2.72,c.z-1.748)
    .lerp(r.initiale,1-lisse(r.t,0,attente))
    .lerp(v(605.068,9.065,508.601),depart);
  reg.set(c.x,n.hanche+.954-.499*depart,c.z+.164);
}

function descendre(r,n,c,dt,profil){
  const pos=r.position,reg=r.regard;
  r.t+=dt;
  const fin=r.t-profil.duree;
  const arrivee=lisse(fin,-.09,1.48);
  const d=profil.distance(r.t)+(fin<=0?0:3.806*(1-Math.exp(-1.61*fin)));
  const p=profil.axe(d);
  const a=profil.axe(d-.49),b=profil.axe(d+.49);
  const dx=b.x-a.x,dz=b.z-a.z;
  const direction=cap(dx,dz);
  const courbe=angle((cap(b.x-p.x,b.z-p.z)-cap(p.x-a.x,p.z-a.z))*deg);
  c.heading=direction;
  c.speed=fin<0?(profil.distance(r.t)-profil.distance(r.t-.01))*100:6.11*Math.exp(-1.61*fin);
  const k=clamp(courbe*c.speed*c.speed/11.2,-.833,.833);
  r.virage+=(k-r.virage)*(-Math.expm1(-dt*6.8));
  r.pente=atan2(a.y-b.y,hypot(dx,dz));
  r.assis=1;
  const lateral=r.virage*.166;
  c.x=p.x-lateral*cos(direction*deg);c.z=p.z-lateral*sin(direction*deg);
  n.modele='assis';
  n.hanche=lerp(p.y+.058+.11*lateral*lateral,-.07,lisse(fin,-.146,0));
  // Ralentissement et gerbe à la réception. Le rail droit et le gauche
  // se terminent en aval du point où le nageur retrouve la main.
  if(fin>-.13)n.impact??={x:c.x,z:c.z,t:n.temps};
  if(fin>=0){
    n.modele='brasse';n.profondeur=.98;n.immersion=.148*sin(PI*arrivee);
    n.hanche=-.07-n.immersion;n.phase=.27+.61*fin;
    n.effort=1-arrivee;n.mouillage=n.y-n.immersion;
  }
  const ar=profil.axe(d-2.04),avant=profil.axe(d+.53);
  const virage=lisse(d,42,44)*(1-lisse(d,51,54));
  pos.set(ar.x,ar.y+1.375-.277*virage,ar.z);
  reg.set(avant.x,avant.y+.419,avant.z);
  const dir=direction*deg;
  pos.lerp(v(c.x-3.47*sin(dir),1.713,c.z+3.47*cos(dir)),arrivee);
  reg.lerp(v(c.x+.59*sin(dir),-.193,c.z-.59*cos(dir)),arrivee);
  if(fin>=1.48)return 'bassin';
}

export function avancerTour(n,c,glisse,camera,sol,dt,fwd,lateral,rapide){
  const r=n.tour;
  let fin;
  if(r.phase==='depart')lancer(r,n,c,dt,glisse.profil);
  else if(r.phase==='glisse')fin=descendre(r,n,c,dt,glisse.profil);
  else fin=monter(r,n,c,dt,rapide||fwd>.3?1.77:1,lateral);
  if(fin){
    n.tour=null;glisse.utilise=false;c.speed=0;c.pitch=-8;
    return fin;
  }
  c.y=sol+n.hanche;n.hanche+=sol;
  camera.position.copy(r.position);
  camera.position.y+=sol;
  camera.lookAt(r.regard.x,r.regard.y+sol,r.regard.z);
  if(r.phase==='glisse')camera.rotateZ(-.072*r.virage);
}

const X=v(1,0,0);
export function poseTour(){
  const o={bassin:v(),corps:new T.Quaternion(),dos:new T.Euler(),tete:new T.Euler(),serre:.19};
  for(const cote of ['G','D'])for(const cle of ['main','pole','paume','pied','genou'])o[cle+cote]=v();
  return function poser(H,dt,n){
    const r=n.tour;
    if(n.modele==='assis'){
      const u=r.assis,k=r.virage;
      o.bassin.set(.105*k,.876-.708*u,0);
      o.corps.setFromAxisAngle(X,-u*(.42+.172*r.pente));
      o.dos.set(.16*u,.054*k,.247*k);o.tete.set(.201*u,-.24*k,-.108*k);
      for(const s of [-1,1]){
        const a=s===1?'G':'D';
        o['pied'+a].set(s*(.139-.038*u),.106-.719*sin(r.pente),.776*u);
        o['genou'+a].set(.119*s,u,1-u);
        o['talon'+a]=-.958*u+r.pente;
        o['main'+a].set(s*(.275+.196*u),.921-.625*u+.041*s*k,.144*u);
        o['pole'+a].set(s*.69,-.887,-.351);
        o['paume'+a].set(-s*.41,-1,.056);
      }
    }else{
      const i=r.i,descente=r.phase==='depart';
      const pas=descente?.318:.269;
      const h=descente?-.179:tour.h/tour.n;
      const a=PI*i;
      o.bassin.set(.023*cos(a),.842+.018*cos(2*a),.038*r.sens);
      o.corps.setFromAxisAngle(X,.109+.035*r.sens);
      o.dos.set(.099,.082*cos(a),.027*sin(a));
      o.tete.set(.127,.087*sin(a),.003);
      for(const s of [-1,1]){
        const c=s===1?'G':'D',f=(i+(s>0?0:1))%2;
        const t=lisse(f,.55,1.45),u=2*t-f;
        const y=.111+u*h+.129*sin(PI*t)+Math.min(0,i)*h;
        o['pied'+c].set(.112*s,Math.max(i<0?.111:0,y),pas*r.sens*u);
        o['genou'+c].set(.12*s,.13,1);
        o['talon'+c]=.141*sin(PI*2*t)*r.sens;
        o['main'+c].set(s*.283,.822+.103*sin(a)*s,.228+.174*cos(a)*s*r.sens);
        o['pole'+c].set(.382*s,-1,-.38);
        o['paume'+c].set(-s,-.45,.063);
      }
    }
    H.poser(o,dt);
  };
}
