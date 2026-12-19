// L'autre rive, face à la base de voile : le Ludolac (centre aquatique : bâtiment rond à coupole de zinc, bassin
// olympique, bassin ludique, pataugeoire ronde, tour des toboggans verts), la plage de sable et sa zone de baignade
// (boudin rouge et bouées orange), les deux pontons de bois ; et sur la rive sud, à la mise à l'eau de la Fédération de
// pêche, des pêcheurs sur la berge et deux autres dans une barque. Positions : OpenStreetMap (loisirs-osm.js) ;
// aspect : photos du propriétaire (dôme gris aux lucarnes, toboggans verts en hélice, plage pleine en été, ponton de
// planches grises sur pieux).
import * as T from 'three';
import {petitPont} from './petit-pont.js';
import {versEau,appuiServiette,tenueBain,vacancier} from './vacanciers.js';
import {emplacementRosalie} from './garage.js';
import {capBassin,obstaclePiscine,sousPasserelle} from './circulation-ludolac.js';
import {OSM} from './loisirs-osm.js';
import {ligneBaignade, serviette} from './baignade.js';
import {parasol as toileParasol} from './parasols.js';
import {createCalcaire} from './calcaire.js';
import {plagesBassins} from './abords-ludolac.js';
import {amenagerBassins,retraitEau} from './cuves.js';
import {jeuxEau} from './jeux-eau.js';
import {entourerParc,entreeParc} from './parc-ludolac.js';
import {libreBassin} from './baignade-ludolac.js';
import {toboggan} from './glissiere.js';
import {DALLE, BASSINS, geometrieDalle, createLudolacModele} from './ludolac-modele.js';
import {creerHeros} from './voyageurs/heros.js';
import {habiller} from './equipage.js';
import {createDinghy} from './props/bateaux.js';
import {pontonsPlage} from './pontons-plage.js';

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const centre = pts => pts.reduce((a, [x, z]) => [a[0] + x / pts.length, a[1] + z / pts.length], [0, 0]);
const seeded = s => () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296;
function inPoly(x, z, poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c;
  }
  return c;
}
export function createLoisirs(data, {low, water} = {}) {
  const group = new T.Group();
  group.name = 'loisirs';
  const h = (x, z) => data.heightAt(x, z);
  // Graine des places sur la plage, désormais indépendante du grain du béton.
  const rnd = seeded(727177808);
  const anim = [];

  // ---------------------------------------------------------------- Ludolac : plage minérale et bassins encastrés
  const ludoSol = data.ludoSol;
  const remous=amenagerBassins(group,ludoSol,BASSINS);
  const glisse=toboggan(group,ludoSol,low);
  {
    plagesBassins(group,ludoSol,geometrieDalle(),DALLE,low,data.ombrePied);
    anim.push(jeuxEau(group,ludoSol,low));
    const modele = createLudolacModele(ludoSol,data.contacts,glisse);
    group.add(modele,entourerParc(data,low));
  }

  // ---------------------------------------------------------------- plage : zone de baignade, parasols, serviettes
  {
    const ligne = ligneBaignade(data, water);
    group.add(ligne.group);
    anim.push(ligne.update);
    // Chaque parasol marque une place occupée, avec une seule serviette
    // correctement orientée. Pas d'objets isolés disséminés au hasard.
  }
  const emplacements = [];
  function placeLibre(x, z, piscine) {
    if (emplacements.some(p => Math.hypot(p.x - x, p.z - z) < 3.2)) return false;
    const h0 = data.groundAt(x, z);
    for (let j = 0; j < 12; j++) {
      const px = x + 1.24 * Math.sin(j * Math.PI / 6), pz = z + 1.24 * Math.cos(j * Math.PI / 6);
      if (data.inBuilding(px, pz) || data.surChemin(px, pz, .25)) return false;
      if (piscine) {
        if (!data.surDalle(px, pz) || data.dansBassin(px, pz, .8)) return false;
      } else {
        const y = data.groundAt(px, pz);
        if (!data.plage.surSable(px,pz) || y < .3 || Math.abs(y - h0) > .115) return false;
      }
    }
    emplacements.push({x, z});
    return true;
  }
  function parasol(g, couleur, x, z, y, angle, decalage) {
    const px = x + .93 * Math.cos(angle) + decalage * Math.sin(angle);
    const pz = z - .93 * Math.sin(angle) + decalage * Math.cos(angle);
    const pied = data.groundAt(px, pz) - y;
    const toile = toileParasol(couleur);
    toile.position.set(.93, pied, decalage);
    g.add(toile);
  }

  const pontons=pontonsPlage(data,low);
  group.add(pontons.quais);
  group.add(petitPont(data));

  // ---------------------------------------------------------------- pêcheurs
  const pecheurs = [];
  {
    // Rive sud, à la mise à l'eau de la Fédération de pêche (OSM) : deux pêcheurs sur la berge, un debout, un assis sur
    // un pliant ; plus au large, une barque verte de pêche (photo : barque à fond plat, moteur, deux pêcheurs assis).
    const canne = () => {
      const g = new T.Group();
      const brin = new T.Mesh(new T.CylinderGeometry(.006, .018, 3.6, 6), new T.MeshStandardMaterial({color: 0x1d1f22, roughness: .4})); brin.position.y = 1.8;
      const moulinet = new T.Mesh(new T.CylinderGeometry(.04, .04, .05, 10), new T.MeshStandardMaterial({color: 0x9a9fa3, metalness: .6, roughness: .4})); moulinet.position.set(0, .35, .05); moulinet.rotation.z = Math.PI / 2;
      g.add(brin, moulinet);
      const fil = new T.Mesh(new T.CylinderGeometry(.002, .002, 1, 3), new T.MeshBasicMaterial({color: 0xdddddd}));
      g.userData.fil = fil;
      return g;
    };
    // point de berge au bord de l'eau près de (x, z), et cap vers le large
    const berge = (x, z) => {
      let best = [x, z], d0 = 1e9;
      for (let a = 0; a < 24; a++) for (let r = 0; r < 25; r += 1) {
        const px = x + Math.cos(a / 24 * 6.283) * r, pz = z + Math.sin(a / 24 * 6.283) * r;
        if (h(px, pz) > .25 && h(px, pz) < .8) { const near = [0, 1, 2, 3].some(k => h(px + Math.cos(k * 1.57) * 2.5, pz + Math.sin(k * 1.57) * 2.5) < -.1); if (near && r < d0) { d0 = r; best = [px, pz]; } }
      }
      const gx = h(best[0] + 3, best[1]) - h(best[0] - 3, best[1]), gz = h(best[0], best[1] + 3) - h(best[0], best[1] - 3);
      return {x: best[0], z: best[1], vers: Math.atan2(-gx, -gz)};   // rotation y du modèle (+z) vers l'eau
    };
    const places = [berge(-122, 268), berge(-112, 272)];
    places.forEach((pl, i) => {
      const g = new T.Group(); g.position.set(pl.x, h(pl.x, pl.z), pl.z); g.rotation.y = pl.vers; group.add(g);
      data.contacts?.personne(g,.315,i?.435:.132,.12);
      const c = canne(); g.add(c, c.userData.fil);
      if (i === 1) { const pliant = new T.Mesh(new T.BoxGeometry(.45, .42, .4), new T.MeshStandardMaterial({color: 0x2e4a30, roughness: .8})); pliant.position.set(0, .21, -.1); g.add(pliant); }
      const seau = new T.Mesh(new T.CylinderGeometry(.16, .14, .3, 12), new T.MeshStandardMaterial({color: 0xd9d4c8, roughness: .6})); seau.position.set(.55, .15, -.3); g.add(seau);
      creerHeros(i ? 'arlen' : 'aventurier', {base: './personnages/', mouvements: i === 0}).then(H => {
        habiller(H, {cheveux: i ? '#7d7a76' : '#4a2f1b', haut: i ? '#3f5a3a' : '#5b4a2e', bas: '#2e3a2a'});
        g.add(H.groupe);
        pecheurs.push({H, g, c, debout: i === 0});
      }).catch(() => {});
    });
    // la barque, ancrée à 35 m du bord
    const pl = places[0], bx = pl.x + Math.sin(pl.vers) * 35, bz = pl.z + Math.cos(pl.vers) * 35;
    const barque = createDinghy({L: 3.6, B: .8, color: 0x4f5e3a, inner: 0x5d6b45, motor: true, plank: true, hump: false});
    const bg = new T.Group(); bg.add(barque); bg.position.set(bx, -.02, bz); bg.rotation.y = pl.vers + 1.2; group.add(bg);
    anim.push(t => { bg.position.y = -.02 + .03 * Math.sin(t * 1.3); bg.rotation.z = .02 * Math.sin(t * .9); });
    [[-.7, 'aventurier', '#c8302a'], [.55, 'arlen', '#e8602a']].forEach(([u, nom, gilet], i) => {
      const g = new T.Group(); g.position.set(u, .32, 0); g.rotation.y = i ? Math.PI : 0; barque.add(g);
      const c = canne(); g.add(c, c.userData.fil);
      creerHeros(nom, {base: './personnages/'}).then(H => {
        habiller(H, {cheveux: i ? '#141414' : '#8a6a3a', haut: gilet, bas: '#3d4a2a'});
        g.add(H.groupe); pecheurs.push({H, g, c, debout: false, barque: true});
      }).catch(() => {});
    });
  }

  // ---------------------------------------------------------------- du monde l'été (plage et Ludolac)
  // Les places sur le sable et sur la dalle ont pour origine le milieu
  // de la serviette. Le regard des personnes assises et les pieds des
  // personnes allongées sont dirigés vers la rive la plus proche.
  const gens = [];
  {
    const bassins = Object.values(BASSINS);
    const lieux = [data.lacEtBras.outline];
    const rosalie=emplacementRosalie(data);
    const couleurs = ['#d24939', '#305688', '#d2ad54', '#328781', '#db7592', '#514778'];
    const places = [], style = seeded(937567);
    function tire(cx,cz,rr,ok,n,kinds,piscine=false) {
      for (let k=0,m=0;k<1100&&m<n;k++) {
        const x=cx+(rnd()-.5)*2*rr, z=cz+(rnd()-.5)*2*rr;
        if(!ok(x,z)||Math.hypot(x-rosalie.x,z-rosalie.z)<3.05||
           places.some(p=>Math.hypot(p.x-x,p.z-z)<(p.couche?3.04:2.33)))continue;
        if(piscine&&(obstaclePiscine(x,z,1.26)||sousPasserelle(x,z,1.29)||
          Math.hypot(x-entreeParc.x,z-entreeParc.z)<2.13))continue;
        const kind=kinds[m%kinds.length];
        const eau=kind==='nage'||kind==='bassin';
        const couche=kind==='allonge'||kind==='assis';
        if(couche&&!placeLibre(x,z,piscine))continue;
        const angle=eau?rnd()*Math.PI*2:versEau(x,z,piscine?bassins:lieux)+(rnd()-.5)*.24;
        const nom=style()<.53?'arlen':'aventurier';
        places.push({x,z,kind,angle,piscine,eau,couche,nom,ph:style()*6.28,tenue:tenueBain(nom,kind,style)});
        m++;
      }
    }
    const [px,pz]=centre(OSM.plage);
    tire(px,pz,57,(x,z)=>data.plage.surSable(x,z)&&!data.surChemin(x,z,.65)&&!data.inBuilding(x,z)&&h(x,z)>.3,
      low?6:18,['allonge','assis','allonge','debout']);
    tire(px,pz,70,(x,z)=>inPoly(x,z,OSM.baignade)&&h(x,z)<-1.08&&h(x,z)>-2.1,low?3:7,['nage']);
    // Rester entre les lignes de nage et réserver l'arrivée des toboggans
    // et la pataugeoire. Pas de nageur debout dans un rideau d'eau.
    for(const b of [BASSINS.N,BASSINS.R]) {
      const [x0,z0]=centre(b);
      tire(x0,z0,30,(x,z)=>{
        if(!inPoly(x,z,b)||!data.dansBassin(x,z,-.92))return false;
        if(b===BASSINS.N) {
          const v=(z-487.991)*Math.cos(capBassin)-(x-599.546)*Math.sin(capBassin);
          return Math.abs(v%3-1.5)<.59;
        }
        return Math.hypot(x-597.8,z-523.2)>2.35&&libreBassin('R',x,z);
      },low?3:8,['bassin'],true);
    }
    const [lx,lz]=centre(OSM.bassin2);
    tire(lx,lz,45,(x,z)=>data.surDalle(x,z)&&!data.dansBassin(x,z,1.1)&&!data.inBuilding(x,z)&&Math.hypot(x-lx,z-lz)>18,
      low?3:12,['allonge','assis','debout'],true);
    places.forEach((pl,i)=>{
      const {x,z,angle,piscine,kind,nom,eau,couche,tenue}=pl;
      const g=new T.Group();
      g.visible=false;
      g.name=(piscine?'ludolac-':'plage-')+kind;
      const y0=eau?(piscine?ludoSol-retraitEau:0):piscine?ludoSol:data.groundAt(x,z);
      g.position.set(x,y0,z);
      g.rotation.y=angle;
      if(!eau)data.contacts?.personne(g,.306,couche?.64:.1,kind==='allonge'?.66:.112,kind==='allonge'?.49:1.75);
      else g.userData.sansContact=true;
      const cadre=couche?appuiServiette(data,x,z,angle,piscine):g;
      if(couche){
        g.add(cadre,serviette(data,x,z,y0,angle,0,couleurs[(i+3)%couleurs.length],kind));
        if(!piscine&&style()<.58)parasol(g,couleurs[(i+5)%couleurs.length],x,z,y0,angle,-.36);
      }
      group.add(g);
      creerHeros(nom,{base:'./personnages/',mouvements:kind==='debout',ombre:!eau}).then(H=>{
        const animer=vacancier(H,pl);
        cadre.add(H.groupe);
        const immersion=(nom==='aventurier'?1.29:1.259)*tenue.taille;
        gens.push({...pl,g,animer,base:y0-immersion});
      }).catch(e=>console.warn('Vacancier',e));
    });
  }

  // ---------------------------------------------------------------- rochers calcaires du bord (photo du héron)
  group.add(createCalcaire(data,low));

  const e = new T.Euler(0, 0, 0, 'YXZ'), et = new T.Euler(0, 0, 0, 'YXZ');
  const positionPecheur=V();
  let t = 0;
  function update(dt, camera, weather) {
    pontons.animer(camera,water);
    t += dt;
    remous.commencer(t);
    // l'été, de 10 h à 19 h, par beau temps : du monde
    const st = weather?.state, mois = st ? st.month : 6, heure = st ? st.hours : 15;
    const ete = mois >= 5 && mois <= 7 && heure > 10 && heure < 19 && !['pluie', 'neige', 'orage', 'brume', 'couvert', 'sombre'].includes(st?.sky);
    for (const p of gens) {
      const d2=ete&&camera?camera.position.distanceToSquared(p.g.position):Infinity;
      p.g.visible=d2<300*300;
      if(!p.g.visible)continue;
      if(p.eau) {
        const clapot=p.piscine||!water?0:T.MathUtils.clamp(water.heightAt(p.x,p.z),-.085,.085);
        p.g.position.y=p.base+clapot+.034*Math.sin(t*1.74+p.ph);
        p.g.rotation.y=p.angle+.234*Math.sin(t*.41+p.ph);
        if(p.piscine)remous.signaler(p.x,p.z,p.g.rotation.y,0,p.ph,.054);
      }
      if(d2<104*104)p.animer(t,dt);
    }
    glisse.update(t,dt,ete||glisse.utilise,camera,weather);
    for (const f of anim) f(t,ete);
    const portee=Math.max(395,217*(camera?.projectionMatrix.elements[5]||1));
    for (const p of pecheurs) {
      const {H, c} = p;
      const d2=camera?camera.position.distanceToSquared(p.g.getWorldPosition(positionPecheur)):0;
      H.groupe.visible=c.visible=c.userData.fil.visible=d2<portee*portee;
      // Calculer une première pose, même si on arrive d'abord par le lac.
      if(d2>160*160&&p.pose)continue;
      p.pose=true;
      const touche = Math.sin(t * .3 + (p.debout ? 0 : 2)) > .97;      // de temps en temps, il ferre
      if (p.debout) {
        H.allure(dt, 0);
        const m = H.ou('RightHand'), m2 = H.ou('LeftHand') || m;
        c.position.copy(m).lerp(m2, .4);
      } else {
        e.set(.18, 0, 0, 'YXZ'); et.set(-.15 + .05 * Math.sin(t * .4), .2 * Math.sin(t * .23), 0, 'YXZ');
        const hy = p.barque ? .05 : .32;
        H.asseoir({bassin: V(0, H.hanche.y * .52 + hy * 0, -.05), dos: e, tete: et, jambes: 'banc',
          mainG: V(.08, H.hanche.y * .52 + .25, .38), mainD: V(-.06, H.hanche.y * .52 + .3, .3),
          poleG: V(.7, -1, -.3), poleD: V(-.7, -1, -.3), paumeG: V(0, 1, 0), paumeD: V(0, 1, 0), serre: 1.2});
        c.position.set(0, H.hanche.y * .52 + .25, .35);
      }
      // la canne : vers le large, levée de 35° (55° quand il ferre)
      c.rotation.set(Math.PI / 2 - (touche ? .95 : .62), 0, 0);
      // le fil, du scion jusqu'à l'eau, 4 m devant
      const tip = V(0, 3.6, 0).applyEuler(c.rotation).add(c.position), eau = V(0, -p.g.position.y - (p.barque ? .3 : 0) + .02, tip.z + 3.5);
      const fil = c.userData.fil, d = eau.clone().sub(tip);
      fil.position.copy(tip).lerp(eau, .5); fil.scale.set(1, d.length(), 1); fil.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
    }
  }
  // Un vacancier allongé occupe toute la longueur de sa serviette.
  // Les nageurs sont libres de passer dessous lorsque le fond le permet.
  function occupe(x,z,piscine,immersion=0){
    for(const p of gens){
      if(!p.g.visible||p.piscine!==piscine||p.eau&&immersion>1.66)continue;
      const dx=x-p.x,dz=z-p.z;
      if(Math.abs(dx)>1.49||Math.abs(dz)>1.49)continue;
      const r=p.couche?.851:p.eau?.246:0;
      const a=Math.sin(p.angle),b=Math.cos(p.angle);
      const h=T.MathUtils.clamp(dx*a+dz*b,-r,r);
      if((dx-h*a)**2+(dz-h*b)**2<(p.eau?.89:.66)**2)return true;
    }
    return false;
  }
  return {group,update,occupe,remous,glisse,installerReflets:remous.installerReflets};
}
