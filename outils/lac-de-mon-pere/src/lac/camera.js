// Déplacements : à pied sur les rives, sur l'eau (assis dans un bateau) ou en vol libre.
import * as T from 'three';
import {deckAt,pier,berth,entrance,passagersPlage,bordTablier} from './dock.js';
import {vessels} from './fleet.js';
import {niveauPasserelle, retrouverBord} from './circulation-ludolac.js';
import {devantParc} from './parc-ludolac.js';
import {appui,auSec,bordProche} from './berge.js';
import {dansPataugeoire,creuxPataugeoire,jeuPataugeoire} from './baignade-ludolac.js';

// Point de vue de la photo de référence n° 1 (docs/REFERENCES.md). Champ vertical 34°, soit 25,8° en largeur.
export const PHOTO1 = {x: -701.64, z: -270.91, heading: 103.67, pitch: -3.4, fov: 34};
// Position sur l'eau d'un objet vu sur la photo n° 1 : abscisse (fraction de largeur) et distance (m).
export function fromPhoto1(xFrac, dist) {
  const a = (PHOTO1.heading + (xFrac - .5) * 25.83) * Math.PI / 180;
  return [PHOTO1.x + Math.sin(a) * dist, PHOTO1.z - Math.cos(a) * dist];
}

export function createViews(data) {
  const isl = data.meta.lake.islands[0] || [[120, -300]];
  const ic = isl.reduce((a, [x, z]) => [a[0] + x / isl.length, a[1] + z / isl.length], [0, 0]);
  const dam = data.meta.works.find(w => w.nature === 'Barrage');
  const dc = dam ? dam.line.reduce((a, [x, z]) => [a[0] + x / dam.line.length, a[1] + z / dam.line.length], [0, 0]) : [1029, 192];
  // Caps : 0 = nord, 90 = est. Positions relevées sur l'orthophoto IGN.
  const summer = {date:'2026-06-20',h:16.5,sky:'cumulus',wind:3,from:270};
  return [
    // Pour le papa (interface simple) : devant la maison bleue, dans le jardin, face à sa maison ; et la fenêtre de l'étage
    // (même point que la photo IMG_0957), sans ambiance imposée : la météo reste celle choisie.
    {id:'papa',label:'Devant la maison bleue',mode:'pied',x:-771.8,z:-248.9,heading:251,pitch:14,fov:64},
    {id:'appentis',label:'Derrière la maison bleue',mode:'pied',x:-792.52,z:-255.83,heading:124,pitch:-2,fov:58},
    {id:'kiosque',label:'Le parvis de l’aire',mode:'pied',x:-735.04,z:-251.16,heading:40.74,pitch:-5.5,fov:48},
    {id:'avenue-sud',label:'L’avenue vers le stade',mode:'pied',x:-762.84,z:-178.47,heading:187,pitch:-6,fov:51},
    {id:'passage',label:'Passage piéton de l’avenue',mode:'pied',x:-749.24,z:-251.42,heading:190.2,pitch:-7.1,fov:48},
    {id:'entree-base',label:'Portail de la base de voile',mode:'pied',x:-725.55,z:-290.48,heading:97.8,pitch:-4.8,fov:51},
    {id:'fenetre',label:'Par la fenêtre de l\'étage',mode:'vol',x:-778.74,z:-246.08,above:6.42,heading:100,pitch:-8.5,fov:50},
    // (départ du jeu : au bord du lac devant la maison bleue, face à la Motte — cap 103° —, après le zoom depuis la fenêtre)
    {id:'bord',label:'Au bord du lac, devant la maison bleue',mode:'pied',x:-705.5,z:-249,heading:103,pitch:-2,fov:60},
    // (départ du jeu : regard vers la Motte, cap 105°, par-dessus les bateaux du ponton)
    // Photos du propriétaire : coucher de soleil depuis le ponton de bois de la plage (regard à l'ouest, vers la base de
    // voile et les toits de Vaivre) ; lever du soleil dans la brume, depuis la pointe de la base, vers les peupliers et la Motte.
    // (au bout à terre du ponton de bois, dans son axe : le soleil se couche droit devant, à l'équinoxe)
    {id:'ponton-plage',label:'Le ponton des pédalos',...passagersPlage(),eye:1.55,ambiance:summer},
    {id:'coucher',label:'Coucher de soleil, ponton de la plage',mode:'pied',x:771.5,z:405.8,eye:1.45,heading:268,pitch:-4,fov:58,
      ambiance:{date:'2026-03-22',h:18.75,sky:'beau',wind:0,from:225}},
    // (sur le ponton flottant de la base, au-dessus de l'enrochement)
    {id:'lever',label:'Lever du soleil dans la brume',mode:'pied',...pier.at(13,-.3),eye:1.45,heading:72,pitch:1,fov:55,
      ambiance:{date:'2026-09-02',h:7.2,sky:'aube',wind:0,from:225}},
    // (départ du jeu : au bout du ponton flottant, face à la Motte ; demande du propriétaire)
    {id:'depart',label:'Au bout du ponton de la base',mode:'pied',...pier.at(24.4,0),heading:105,pitch:-2,fov:60,ambiance:summer},
    {id:'catamarans',label:'Préparatifs sur la grève des catamarans',mode:'pied',x:-680.74,z:-362.72,heading:122,pitch:-7.5,fov:62,ambiance:summer},
    {id:'passerelle',label:'La passerelle, côté plage',mode:'pied',...pier.at(berth,entrance+1),heading:34,pitch:-7,fov:59,ambiance:summer},
    ...vessels.map(v=>({id:v.id,label:'À bord · '+v.name,mode:'bateau',pitch:-6,fov:59,ambiance:summer})),
    {id:'large',label:'La Caravelle au large',mode:'bateau',vessel:'caravelle',x:-560,z:-300,heading:0,pitch:-5,fov:66,
      ambiance:{...summer,h:15,from:225}},
    // Points de vue des photos de référence (positions GPS ou adresse géocodée), voir docs/REFERENCES.md.
    // Photo 1 : point de vue calé sur l'angle chapelle-jet d'eau (8,96°) et le bord de l'eau à 0,66 de la hauteur.
    {id: 'photo1', label: 'Rive ouest, face à la Motte', mode: 'pied', ...PHOTO1,
      ambiance: {date: '2026-06-20', h: 17.75, sky: 'cumulus', wind: 2, from: 90}},
    // Vidéo IMG_1649 (GPS) : 30 mai 2019, 20 h 16, ciel voilé, lac en miroir. iPhone X en paysage, vidéo 16:9 : 28,4° de champ vertical
    // (taille de la Motte mesurée par le vérificateur). Position : au bord de l'eau, dans les roseaux.
    {id: 'roseaux', label: 'Rive nord-ouest, les roseaux', mode: 'pied', x: -697.2, z: -452.3, heading: 112, pitch: -.7, fov: 28.4,
      ambiance: {date: '2019-05-30', h: 20.27, sky: 'voile', wind: 0, from: 225, exposure: 1.35}},
    // Vidéo IMG_8212 (GPS) : 9 novembre 2025, 11 h 54, nuageux, vent faible. iPhone 15 Pro en portrait : 70° de champ vertical.
    // Horizon à 0,51 de la hauteur et rive à 80 px sous l'horizon (vérificateur) : 7 m plus près de l'eau.
    {id: 'basevoile', label: 'Pelouse de la base de voile', mode: 'pied', x: -664.58, z: -334.97, heading: 141.86, pitch: .8, fov: 70,
      ambiance: {date: '2025-11-09', h: 11.9, sky: 'nuageux', wind: 1, from: 225, exposure: .52, secchi: .45}},
    // Photo n° 2 (IMG_8188), même sortie que IMG_8212 d'après la date : lac en miroir, cumulus. Heure À vérifier.
    // Le GPS tombait sur l'eau. Le ponton est posé d'après l'orthophoto (props.js : il longe la rive nord de la pointe) :
    // le photographe est sur cette berge, à 3 m du rocher du bras d'amarrage ; la Motte (cap 104,8°) à 0,80 de la largeur.
    // Champs : celui de l'appareil le long du grand côté de la photo (portrait : en hauteur). Grand-angle 26 mm : 69,4° sur le
    // grand côté, 54,9° sur le petit. La photo n° 2 est en portrait (EXIF : rotation 6) : la Motte à 0,80 de la largeur,
    // l'horizon à 0,47 de la hauteur.
    {id: 'ponton', label: 'Ponton de la base de voile', mode: 'pied', x: -657, z: -348.5, heading: 88, pitch: -2.4, fov: 69.4,
      ambiance: {date: '2025-11-09', h: 12.2, sky: 'bourgeonnant', wind: 0, from: 225, secchi: .45}},
    // Photos du 16 décembre 2026 (Live Photos : date et GPS lus dans la vidéo ; caps calés sur la chapelle de la Motte
    // quand elle est visible, sinon À vérifier par le vérificateur).
    // IMG_3019 : rideau de peupliers à 1,2 km. Cadrage au téléobjectif, rive à 25 % de la hauteur.
    {id: 'cygne', label: 'Le cygne dans la brume (novembre)', mode: 'pied', x: -732.9, z: -187.8, eye: 1.53, heading: 104, pitch: -4.72, fov: 18.8,
      ambiance: {date: '2021-11-12', h: 11.75, sky: 'brume', wind: 1, from: 225, secchi: .45, exposure: 1.25}},
    // IMG_3092 (paysage, grand-angle : 54,9° en hauteur) : l'île à la moitié de la largeur (cap 39,7°), l'horizon à 0,26 de la
    // hauteur ; un pas en arrière sur la berge, hors des roseaux.
    {id: 'roseauxsud', label: 'Les roseaux de la rive sud (novembre)', mode: 'pied', x: -368.5, z: 294.8, heading: 39.7, pitch: -13, fov: 54.9,
      ambiance: {date: '2021-11-13', h: 11.7, sky: 'couvert', wind: 1, from: 225, secchi: .45}},
    // IMG_1673 (iPhone X, paysage, 28 mm : 51,4° en hauteur) : le GPS tombait sur un toit. Le photographe est sur l'allée
    // goudronnée qui descend au chemin du bord, face au lac ; la bordure du chemin bétonné fuit vers 0,94 de la largeur
    // (cap du chemin 85°, soit un regard au cap 56°) et la Motte (cap 95°) est juste hors champ à droite. Horizon à 0,37.
    {id: 'chemin', label: 'Le chemin du bord du lac', mode: 'pied', x: -131, z: 287.5, heading: 57, pitch: -7, fov: 51.4,
      ambiance: {date: '2019-05-31', h: 10.3, sky: 'beau', wind: 1, from: 225}},
    // IMG_6501 (portrait, 69,4° en hauteur) : la chapelle à 0,355 de la largeur (cap 103,1°), l'horizon à 0,29 de la hauteur,
    // le canot (3,1 m) au milieu de la moitié basse.
    {id: 'louisette', label: 'La Louisette, le petit canot vert', mode: 'pied', x: -700.68, z: -259.286, heading: 110.7, pitch: -17.32, fov: 69.4,
      ambiance: {date: '2022-05-26', h: 14.95, sky: 'nuageux', wind: 1, from: 225, exposure: 1.16}},
    // IMG_6511 (portrait, 69,4° en hauteur) : le club de la base de voile de face, sur 0,72 de la largeur, à 45 m environ ;
    // sa façade sur le lac regarde au cap 121° (emprise BD TOPO), le pédalo est sur l'eau dans cet axe. Horizon à 0,52.
    // À 45 m le club couvrait 0,86 de la largeur : recul de 8 m dans l'axe (0,72).
    // Assis sur le siège gauche d'un pédalo blanc (props.js) : l'avant du pédalo affleure à 0,82 de la hauteur, soit l'œil
    // à 1,3 m au-dessus de l'eau. Plafond gris sombre et rides de vent nettes sur la photo : vent venu du large (sud-est,
    // À vérifier), le vent de sud-ouest arrivant ici après 30 à 60 m de terre seulement.
    {id: 'pedalo', label: 'La base de voile vue d\'un pédalo', mode: 'eau', x: -651, z: -272, eye: 1.36, heading: 309, pitch: .6, fov: 69.4,
      ambiance: {date: '2022-05-26', h: 15.13, sky: 'sombre', wind: 3, from: 135}},
    // Sur le trottoir côté lac, en travers de l'avenue : la chaussée, les bordures, le passage piéton et, en face, la maison
    // à étage bleu ciel (cap 286°).
    {id: 'maison', label: 'Le jardin de la maison bleue', mode: 'pied', x: -756.59, z: -240, eye: 2.46, heading: 300, pitch: -8.2, fov: 76.6,
      ambiance: {date: '2025-06-21', h: 8.52, exposure: 1.34, sky: 'beau', wind: 1, from: 225}},
    {id: 'rue', label: 'L\'avenue, en face de l\'aire de camping-cars', mode: 'pied', x: -743.2, z: -232, heading: 287, pitch: 0, fov: 50, ambiance: {date: '2025-05-20', h: 11.5, sky: 'beau', wind: 1, from: 225}},
    {id: 'avenue', label: 'L’avenue vers le virage', mode: 'pied', x: -750.9, z: -248.5, eye: 2.41, heading: 340, pitch: -5.7, fov: 47.8,
      ambiance: {date: '2025-06-21', h: 10.5, exposure: 1.18, sky: 'beau', wind: 1, from: 225}},
    {id: 'virage', label: 'Le virage', mode: 'pied', x: -745.7, z: -289.97, eye: 2.44, heading: 351, pitch: -6.1, fov: 56.9,
      ambiance: {date: '2025-06-21', h: 12.46, exposure: 1.18, sky: 'beau', wind: 1, from: 225}},
    {id: 'entree', label: 'Base de voile, côté rue', mode: 'pied', x: -731.2, z: -289.29, eye: 2.42, heading: 84.4, pitch: -2.2, fov: 49.8,
      ambiance: {date: '2025-07-12', h: 10.7, exposure: 1.28, sky: 'beau', wind: 1, from: 225}},
    {id: 'approche', label: 'Le carrefour vers la base de voile', mode: 'pied', x: -742.75, z: -289.42, eye: 2.45, heading: 90.5, pitch: -5.35, fov: 53,
      ambiance: {date: '2025-07-12', h: 10.7, exposure: 1.27, sky: 'beau', wind: 1, from: 225}},
    {id: 'parking', label: 'Base de voile, les ateliers', mode: 'pied', x: -709.6, z: -319.2, eye: 2.42, heading: 69.2, pitch: -5.3, fov: 47,
      ambiance: {date: '2025-07-12', h: 10.55, exposure: 1.16, sky: 'beau', wind: 1, from: 225}},
    {id: 'aire-haut', label: 'L’aire de camping-cars vue du ciel', mode: 'vol', x: -760, z: -209, above: 45, heading: 40, pitch: -50, fov: 68,
      ambiance: {date: '2025-06-21', h: 14.2, sky: 'beau', wind: 1, from: 225}},
    {id: 'aire', label: 'L’aire de camping-cars, vers le lac', mode: 'pied', x: -742.38, z: -252.97, heading: 126, pitch: -5.5, fov: 59, ambiance: {date: '2025-05-20', h: 11.5, sky: 'beau', wind: 1, from: 225}},
    // Vue 4:3 depuis le pignon. Recalage sur le portillon, la crête
    // du muret, les jardinières et les deux extrémités du passage piéton.
    {id: 'hauteur', label: 'En hauteur, depuis une fenêtre de l\'étage', mode: 'vol', x: -778.74, z: -246.08, above: 6.42, heading: 100, pitch: -8.5, fov: 50,
      ambiance: {date: '2019-05-31', h: 11.45, exposure: 1.07, sky: 'epars', wind: 2, from: 225}},
    // IMG_8184 (portrait, 69,4° en hauteur) : dans l'axe de la passerelle (props.js : regard au cap 10°), la rive d'en face à
    // 0,41 de la hauteur, le seuil de la passerelle à 0,70 : 20,9° sous l'horizontale, soit 4,3 m (il était à 7,5 m).
    {id: 'amarrage', label: 'Le ponton d\'amarrage (rive sud)', mode: 'pied', x: -556.65, z: 256.47, heading: 8.6, pitch: -6.4, fov: 65.2,
      ambiance: {date: '2025-11-09', h: 11.55, sky: 'bourgeonnant', wind: 0, from: 225, secchi: .45}},
    // IMG_5277 : fenêtre de la maison, focale équivalente à 120 mm.
    {id: 'nuit', label: 'Clair de lune sur la Motte', mode: 'vol', x: -778.75, z: -246.4, above: 6.37, heading: 99.87, pitch: .47, fov: 12.27,
      ambiance: {date: '2025-08-11', h: 22.277, sky: 'beau', wind: 0, from: 225}},
    // Vues de près pour juger les oiseaux : un couple de colverts à 4 m (accroupi au bord), un cygne à 13 m.
    {id: 'colvert', label: 'Un couple de colverts, tout près', mode: 'pied', x: -730, z: -200.4, eye: .8, heading: 101, pitch: -10, fov: 38,
      ambiance: {date: '2026-04-18', h: 10.5, sky: 'cumulus', wind: 1, from: 225}},
    {id: 'cygne-pres', label: 'Un cygne, de près', mode: 'pied', x: -732, z: -177, heading: 98, pitch: -8.5, fov: 21,
      ambiance: {date: '2026-05-10', h: 17, sky: 'voile', wind: 0, from: 225}},
    {id: 'eau', label: 'Au milieu du lac', mode: 'eau', x: -180, z: 40, heading: 80, pitch: -3},
    {id: 'ile', label: "Près de l'île aux hérons", mode: 'eau', x: ic[0] - 70, z: ic[1] + 60, heading: 50, pitch: -2},
    {id: 'plage', label: 'La plage', mode: 'pied', x: 790, z: 470, heading: 300, pitch: -3},
    {id:'baignade',label:'Au bord de l’eau, sur le sable',mode:'pied',x:788.5,z:449,heading:268,pitch:-9,fov:57,ambiance:summer},
    {id:'ludolac',label:'Le Ludolac',mode:'pied',...devantParc},
    {id: 'jeux', label: "L'aire de jeux, au sud du lac", mode: 'pied', x: -334, z: 356, heading: 50, pitch: -8, fov: 62},
    {id: 'pont', label: 'Le petit pont de bois, avant la plage', mode: 'pied', x: 773.6, z: 322.5, heading: 173, pitch: -6, fov: 62},
    {id:'nenuphars',label:'Les nénuphars du bras est',mode:'pied',x:775.8,z:341,heading:89,pitch:-8,fov:51},
    // (sur la berge, face au barrage, comme la photo du propriétaire)
    {id: 'barrage', label: 'Le barrage (Durgeon)', mode: 'pied', x: dc[0] - 21, z: dc[1] - 6, heading: 104, pitch: -5, fov: 62},
    {id: 'survol', label: 'Survol du lac', mode: 'vol', x: -900, z: 700, y: 180, heading: 50, pitch: -16},
    // (la chapelle au premier plan, vue de trois quarts et d'un peu haut, le lac et Vaivre au loin — capture du propriétaire)
    {id: 'motte', label: 'La chapelle de la Motte', mode: 'vol', x: 2695, z: 552, y: 177.6, heading: 305, pitch: -9.5, fov: 57},
    // Sur le parvis de la chapelle Notre-Dame de la Motte (chapelle.js), au débouché du belvédère, face à l'arc ;
    // soleil du matin sur cette face.
    {id: 'chapelle', label: 'La chapelle de la Motte', mode: 'pied', x: 2667.54, z: 530.01, heading: 296.5, pitch: 24, fov: 68,
      ambiance: {date: '2026-06-20', h: 10.5, sky: 'cumulus', wind: 2, from: 270}},
  ];
}

export function createControls(camera, dom, data, water, boat) {
  const keys = new Set();
  const s = {mode: 'pied', x: 0, z: 0, y: 2, heading: 0, pitch: 0, speed: 0, roll: 0, bob: 0, chase: false, eye: 1.65, eyeEau: 1.05};
  const touch = {forward: 0, turn: 0, scull: 0, fast: false};
  let drag = null;

  addEventListener('keydown', e => {
    if (e.target.closest?.('dialog,input,select,textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'Space' && e.target.closest?.('button')) return;
    if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
    keys.add(e.code);
  });
  addEventListener('keyup', e => keys.delete(e.code));
  function stop(){
    keys.clear();
    Object.assign(touch,{forward:0,turn:0,scull:0,fast:false});
    drag=null;
  }
  addEventListener('blur',stop);
  dom.addEventListener('pointerdown', e => { document.activeElement?.blur(); drag = {x: e.clientX, y: e.clientY, id: e.pointerId}; dom.setPointerCapture(e.pointerId); });
  dom.addEventListener('pointermove', e => {
    if (!drag || drag.id !== e.pointerId) return;
    const k = 120 / dom.clientHeight * (camera.fov / 60);
    s.heading -= (e.clientX - drag.x) * k * .9;
    s.pitch = T.MathUtils.clamp(s.pitch - (e.clientY - drag.y) * k * .9, -85, 80);
    drag.x = e.clientX; drag.y = e.clientY;
  });
  const end = e => { if (drag?.id === e.pointerId) drag = null; };
  dom.addEventListener('pointerup', end);
  dom.addEventListener('pointercancel', end);
  dom.addEventListener('wheel', e => {
    e.preventDefault();
    camera.fov = T.MathUtils.clamp(camera.fov * Math.exp(e.deltaY * .001), 12, 75);
    camera.updateProjectionMatrix();
  }, {passive: false});

  let passerelle=0;
  function go(view) {
    if(s.mode==='nage'&&view.mode!=='nage')api.nage?.quitter(view.vessel||view.id);
    stop();
    passerelle=0;
    s.maillot=!!view.maillot;
    s.entreeLudolac=view.entreeLudolac;
    Object.assign(s, {mode: view.mode, x: view.x, z: view.z, heading: view.heading, pitch: view.pitch, speed: 0, eye: view.eye ?? 1.65, eyeEau: view.eye ?? 1.05});
    // En bateau, le cap de la vue est un décalage du regard par rapport à l'axe du bateau.
    if (view.mode === 'bateau') {
      boat.enter(view.vessel || view.id, view.x, view.z, view.heading);
      // Vue de l'extérieur par défaut (juste derrière le bateau) ; la vue à bord reste au bouton Vue.
      const chase=view.chase ?? true;
      Object.assign(s,{x:boat.state.x,z:boat.state.z,heading:0,pitch:chase?(view.chase?view.pitch:-6):-5,chase});
    } else boat.moor();
    if(s.mode==='pied'&&data.rive?.(s.x,s.z)<3.5&&!auSec(data,s.x,s.z)){
      const sec=bordProche(data,s.x,s.z);
      if(sec)Object.assign(s,sec);
    }
    s.y = view.above != null ? data.heightAt(view.x, view.z) + view.above : view.y ?? 0;
    camera.near=view.mode==='bateau'||view.mode==='nage'?.075:.21;
    camera.fov = view.fov ?? 55;
    camera.updateProjectionMatrix();
  }

  const isWater = (x, z) => data.heightAt(x, z) < -.25;

  const canWalk=(x,z)=>{
    if(!bordTablier(s.x,s.z,x,z))return false;
    if(data.gardePont?.(x,z)) return false;
    if(deckAt(x,z)!=null || data.pontAt?.(x,z)!=null) return true;
    const niveau=niveauPasserelle(x,z,passerelle);
    // Sur la passerelle ou la terrasse, le mur du rez-de-chaussée
    // sous les pieds ne doit pas barrer l'accès au snack.
    if(niveau!==0) return niveau>0;
    // La pataugeoire se traverse à pied, autour des jeux.
    if(dansPataugeoire(x,z,.21)) return !jeuPataugeoire(x,z) && !data.inBuilding?.(x,z);
    return auSec(data,x,z) && !data.inBuilding?.(x,z);
  };

  const solPied=()=>passerelle>0 ? data.ludoSol+passerelle : appui(data,s.x,s.z)-creuxPataugeoire(s.x,s.z);
  // Sous-pas plus courts que le rayon du joueur, y compris au sprint,
  // en diagonale et à faible cadence. La marche guidée emprunte le même
  // passage entre un montant, le vantail en mouvement et la berge.
  function avancer(vx,vz) {
    const distance=Math.hypot(vx,vz);
    if(distance<1e-8)return;
    data.contacts?.preparer(s);
    const steps=Math.ceil(distance/.13);
    s.obstacle=null;
    for(let i=0;i<steps;i++){
      let dx=vx/steps,dz=vz/steps;
      const y=solPied();
      if(data.contacts) {
        // En montée le disque du corps survole déjà la ou les deux
        // marches suivantes. Les garde-corps restent au-dessus du seuil.
        const rampe=niveauPasserelle(s.x+dx,s.z+dz,passerelle);
        const seuil=rampe>=0 && Math.abs(rampe-passerelle)>.0001 ? .51 : .239;
        const pas=data.contacts.avancer(s.x,y,s.z,dx,dz,undefined,false,seuil);
        dx=pas.x;dz=pas.z;
        if(pas.objet)s.obstacle=pas.objet;
      }
      const nx=s.x+dx,nz=s.z+dz;
      if(canWalk(nx,nz)){s.x=nx;s.z=nz;}
      else if(Math.abs(dx)>1e-8&&canWalk(nx,s.z)&&!data.contacts?.avancer(s.x,y,s.z,dx,0).objet)s.x=nx;
      else if(Math.abs(dz)>1e-8&&canWalk(s.x,nz)&&!data.contacts?.avancer(s.x,y,s.z,0,dz).objet)s.z=nz;
      else {s.speed=0;break;}
      passerelle=Math.max(0,niveauPasserelle(s.x,s.z,passerelle));
    }
  }

  function update(dt) {
    for(const g of data.portes||[])g.update(dt,s.x,s.z);
    if (s.mode === 'autour') return;   // « Autour du lac » (autour.js) mène la caméra
    const k = c => keys.has(c);
    const fwd = T.MathUtils.clamp((k('KeyW') || k('ArrowUp') || k('KeyZ') ? 1 : 0) - (k('KeyS') || k('ArrowDown') ? 1 : 0) + touch.forward,-1,1);
    const side = (k('KeyD') ? 1 : 0) - (k('KeyA') || k('KeyQ') && s.mode !== 'vol' ? 1 : 0);
    const turn = (k('ArrowRight') ? 1 : 0) - (k('ArrowLeft') ? 1 : 0) + touch.turn;
    if (s.mode === 'bateau') {
      // Barre : flèches ou Q/A et D. Écoute : flèche haut ou Z/W pour border, flèche bas ou S pour choquer.
      boat.update(dt, {
        rudder:T.MathUtils.clamp(turn + side, -1, 1), sheet:-fwd,
        forward:fwd, scull:(k('Space') || touch.scull) ? 1 : 0,
      },camera.position);
      boat.eye(camera, s, s.chase,dt);
      Object.assign(s, {x: boat.state.x, z: boat.state.z});
      return;
    }
    boat.update(dt,null,camera.position);
    if(s.mode==='nage'){
      api.nage.actualiser(dt,fwd,turn+side,k('ShiftLeft')||k('ShiftRight')||touch.fast);
      if(s.mode==='nage')return;
      if(s.mode==='bateau'){boat.eye(camera,s,s.chase,0);return;}
    }
    s.heading += turn * dt * 79;
    const fast = k('ShiftLeft') || k('ShiftRight') || touch.fast;
    // L'allure est une commande. Ni la diagonale, ni une correction
    // de collision, ni une pente ne doivent déclencher le jogging.
    s.course=s.mode==='pied'&&fast&&fwd>0;
    const max=s.mode==='vol'?(fast?160:45):s.mode==='eau'?2.2:s.course?4.8:1.65;
    const longitudinal=s.mode==='pied'&&fwd<0?fwd*.62:fwd;
    const norme=s.mode==='pied'?Math.max(1,Math.hypot(longitudinal,side*.84)):1;
    const target=longitudinal*max/norme;
    s.speed += (target - s.speed) * Math.min(1, dt * (s.mode === 'eau' ? .8 : 9));
    const h = s.heading * Math.PI / 180;
    const dx = Math.sin(h), dz = -Math.cos(h);
    const lateral=side*max*.84/norme;
    const vx=(dx*s.speed - dz*lateral)*dt;
    const vz=(dz*s.speed + dx*lateral)*dt;
    // ni dans l'eau, ni dans un bâtiment (sol.js : emprises BD TOPO, 30 cm de marge)
    if (s.mode!=='pied') passerelle=0;
    else if(!passerelle&&data.dansBassin(s.x,s.z,.2)){
      // Une reprise dans l'eau peu profonde est licite sauf si elle
      // coince les pieds dans le socle du champignon ou d'un jeu.
      if(!dansPataugeoire(s.x,s.z,.2)||jeuPataugeoire(s.x,s.z))
        Object.assign(s,retrouverBord(data,s.x,s.z));
    }
    if(s.mode==='pied')avancer(vx,vz);
    else if(s.mode==='eau'&&!isWater(s.x+vx,s.z+vz))s.speed=0;
    else {s.x+=vx;s.z+=vz;}
    const ground = data.heightAt(s.x, s.z);
    let y;
    if (s.mode === 'pied') {
      // Hauteur de l'œil : 1,65 m debout ; une vue peut la régler (accroupi au bord de l'eau, sur un marchepied).
      // (sur l'enrobé et les trottoirs de la rue refaite, plus hauts que le relief IGN : data.surfaceAt, sol.js)
      y = solPied()+s.eye;
    } else if (s.mode === 'eau') {
      // Assis dans un dériveur : l'œil suit la houle et tangue légèrement.
      const w = water.heightAt(s.x, s.z);
      const wl = water.heightAt(s.x - dz * .8, s.z + dx * .8) - water.heightAt(s.x + dz * .8, s.z - dx * .8);
      s.bob += (w - s.bob) * Math.min(1, dt * 3);
      s.roll += (wl * .35 - s.roll) * Math.min(1, dt * 2);
      y = s.eyeEau + s.bob;
    } else {
      const up = (k('KeyE') || k('Space') ? 1 : 0) - (k('KeyC') || (k('KeyQ')) ? 1 : 0);
      s.y = Math.max(ground + 3, s.y + up * dt * max * .6);
      y = s.y;
    }
    camera.position.set(s.x, y, s.z);
    camera.rotation.set(0, 0, 0, 'YXZ');
    camera.rotation.order = 'YXZ';
    camera.rotation.y = -h;
    camera.rotation.x = s.pitch * Math.PI / 180;
    camera.rotation.z = s.mode === 'eau' ? s.roll : 0;
  }
  const api={go, update, avancer, state: s, touch, stop, keys,get niveau(){return passerelle;}};
  return api;
}
