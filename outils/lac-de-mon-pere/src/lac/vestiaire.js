// Une garde-robe par squelette, un nuancier par personne. Les variantes
// d'une même coupe partagent leurs tampons GPU et les trois pièces se
// déforment avec la même palette d'os. Pas d'animation supplémentaire.
import * as T from 'three';
import {textile,NB_FILS} from './voyageurs/patron.js';
import {confection} from './voyageurs/tenues.js';
import {visage,carnation,accessoires} from './voyageurs/visages.js';

const patrons=new WeakMap();
const tons=['#d19c7e','#edbc99','#bc8264','#976344','#754935','#c48a66','#e4ae92'];
const cheveux=['#4b3023','#262120','#9b6a36','#d1ac69','#231c18','#68391e','#ae532b','#39241e'];
const grisonnants=['#978e87','#d8cfc0','#76736e','#c5bdb3','#514c47'];
// Maillot, pantalon, liseré, panneaux, chaussures.
const sport=[
  ['#1a8b8b','#1c2531','#fae958','#143753','#203344'],
  ['#d74a4a','#202431','#faf2d7','#822135','#df614a'],
  ['#cedc42','#242b32','#e6fb99','#3b4949','#51624a'],
  ['#4359a6','#202744','#79ded1','#213467','#212d50'],
  ['#f18139','#2e3335','#f9e3cb','#453934','#eb7637'],
  ['#532753','#271d2d','#ffe9b7','#ad597a','#d7cdc9'],
  ['#dae6e4','#313952','#a5d830','#2e4967','#b8e63e'],
  ['#2d3340','#191d2a','#fb7656','#697277','#e77265']
];
const promenade=[
  ['#54798c','#313e58','#d4e5e3','#203748','#654738'],
  ['#7a3847','#4b4d52','#c79668','#d0bfa4','#673e34'],
  ['#e7ce9d','#4c6481','#f5eede','#334358','#e9e3d8'],
  ['#cd8840','#304057','#f1e4c4','#613f30','#705035'],
  ['#295853','#b59e79','#d7af57','#1d3437','#403127'],
  ['#7d95bb','#2f343d','#e4e6ec','#325078','#34476b'],
  ['#444451','#675e56','#ea9853','#bbb5a2','#eee9db'],
  ['#b26268','#465673','#ffe8d6','#733f53','#d8c7ad'],
  ['#8c9772','#514b3c','#e9d39f','#444939','#514137']
];

export function choisirTenue(nom,role,{enfant=false,hiver=false,pluie=false,age=false,casque=false}={},alea=Math.random) {
  const choix=liste=>liste[Math.floor(alea()*liste.length)];
  const coureur=role==='course', cycliste=role==='vtt', sportif=coureur||cycliste;
  const modele=sportif?(hiver||pluie?choix(['coupevent','collant']):cycliste?'cycliste':
    choix(['debardeur','maillot','collant','maillot'])):
    hiver||pluie?choix(['anorak','polaire','sweat','balade']):
    age?choix(['polo','pull','polaire','balade']):
    choix(['polo','bermuda','pull','sweat','balade','polo']);
  const coiffe=casque?'aucune':hiver&&alea()<.53?'bonnet':
    choix(['aucune','court','casquette',...(nom==='arlen'?['chignon','queue','volume']:
      [enfant?'court':'barbe','volume','court'])]);
  const taille=enfant?1:age?.941+.07*alea():nom==='aventurier'?.966+.138*alea():.919+.128*alea();
  return {modele,taille,coiffe,casque,profil:choix([-1,0,1]),gabarit:choix(sportif||enfant?[0,1,1]:[0,1,1,2]),
    lunettes:!enfant&&!hiver&&!pluie&&alea()<.255,cheveux:choix(age?grisonnants:cheveux),teint:choix(tons),
    couleurs:choix(sportif?sport:promenade)};
}

export function vestiaire(H) {
  const source=H.mesh.geometry;
  if(!patrons.has(source))patrons.set(source,new Map());
  const cache=patrons.get(source);
  const piece=(cle,fabriquer)=>{
    if(!cache.has(cle))cache.set(cle,fabriquer());
    return cache.get(cle);
  };
  const nuancier=Array.from({length:NB_FILS},()=>new T.Color());
  const mat=textile(nuancier);
  carnation(H,nuancier);
  const sphere=new T.Sphere(new T.Vector3(0,.84,.114),1.32);
  function ajouter(nom){
    const m=new T.SkinnedMesh(undefined,mat);
    m.name=nom; m.visible=false; m.castShadow=H.mesh.castShadow; m.receiveShadow=true;
    m.bind(H.mesh.skeleton,H.mesh.bindMatrix);
    m.boundingSphere=sphere;
    H.groupe.add(m);
    return m;
  }
  const corps=ajouter('Tenue'), tete=ajouter('Coiffure et lunettes');
  function changer(t){
    const {modele,gabarit,profil,lunettes,coiffe}=t;
    const [haut,bas,accent,pan,toile]=t.couleurs;
    const palette=[haut,bas,accent,pan,t.teint,'#efece6',toile,t.cheveux,'#29292d','#bac1c4','#35495b','#11171c','#904f2f',t.gilet??pan];
    palette.forEach((v,i)=>nuancier[i].set(v));
    const flotte=t.gilet!=null;
    corps.geometry=piece(modele+gabarit+(flotte?'-nautique':''),()=>confection(H,modele,gabarit,flotte));
    corps.visible=true;
    const forme=t.casque?'plaque':['court','barbe'].includes(coiffe)?'court':
      coiffe==='volume'?coiffe:['bonnet','casquette','chignon','queue'].includes(coiffe)?'plaque':'standard';
    H.mesh.geometry=piece('visage'+forme+profil,()=>visage(H,source,forme,profil));
    tete.visible=lunettes||!['aucune','court','volume'].includes(coiffe);
    if(tete.visible)tete.geometry=piece('coiffe'+coiffe+lunettes,()=>accessoires(H,coiffe,lunettes));
  }
  return {changer,corps,tete};
}

// Identité du joueur conservée à pied, sur sa monture et à bord.
export function tenueJoueur(casque=false) {
  return {modele:'polaire',taille:1,gabarit:1,coiffe:'aucune',profil:0,casque,
    cheveux:'#874c29',teint:'#cc947e',couleurs:['#26406a','#3a5578','#dfdbce','#1b2c47','#584a41']};
}
