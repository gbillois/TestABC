// Le bâtiment d'accueil fait partie de la limite. Le polygone OSM
// du bâtiment seul ne décrit pas l'enceinte du centre aquatique.
// Est et sud d'après © les contributeurs d'OpenStreetMap, way 791456249
// (ODbL). Ouest et bord du lac estimés sur la BD ORTHO de l'IGN.
import * as T from 'three';
import {mobilier,teinteFer} from './mobilier.js';
import {distanceContour} from './contour.js';
import {BATIMENTS} from './ludolac-modele.js';

const rive=[
  [573.16,554.32],[565.4,551.38],[554.6,550.93],[531.3,553.62],[514.6,554.6],
  [507.4,554.1],[501,552.37],[495.45,549.61],[490.6,545.23],[485.4,538.55],
  [480.8,528.97],[476.25,517.18],[474.3,498.64],[480.2,491.41],[490.8,490.75],
  [513,497.8],[533,499.4],[543,498.61],[550,497.3],[571,490.71],[582.5,486.2],
  [601.1,479.55],[619,474.37],[637,471.99],[652,473.5],[670,479.2],[686.3,484.91],
  [698.35,493.44],[698.44,508.34],[700.95,513.8],[698.9,516.71],[695,517.2],
];
const avenue=[
  [694.2,521.7],[687,521.4],[681,523.4],[678.4,535.8],[673.2,545.9],[670.6,546.3],
  [667.3,543.8],[662.5,548.7],[664.1,552.6],[664.1,556.8],[663.1,563.2],[659.7,569.8],
  [650.8,581.7],[641.9,587.3],[634.8,589.2],[629,588.9],[620.3,587.5],[611.1,583.7],
];
const seuil=[605.3,582.62];
export const limite=[...rive,...avenue,seuil,[594.6,572.8],[585,564.5]];
export const devantParc={x:631.3,z:468.35,heading:204,pitch:-6,fov:61};
export const entreeParc={x:593.63,z:512.08,heading:68,pitch:-1.6,fov:64};
export function accesParc(x,z){
  if(x<464||x>709||z<466||z>596)return;
  const d=distanceContour(x,z,limite);
  const a=x>566&&x<616&&z>543&&distanceContour(x,z,BATIMENTS.A)<5.4;
  if(d>=0){
    if(d<=5.4||a)return {type:'entrer',texte:'Entrer dans le Ludolac'};
  }else if(d>=-5.4||a||x>646&&z>505&&distanceContour(x,z,BATIMENTS.B)<5.4){
    return {type:'sortir',texte:'Sortir du Ludolac'};
  }
}

function enseigne(groupe,p,angle,low){
  const c=document.createElement('canvas');
  c.width=512;c.height=192;
  const g=c.getContext('2d');
  g.fillStyle='#efece3';g.fillRect(0,0,c.width,c.height);
  g.fillStyle='#115971';g.fillRect(6,6,500,180);
  g.fillStyle='#ffffff';g.font='italic 800 78px sans-serif';g.textAlign='center';
  g.fillText('Ludolac',256,91);
  g.font='500 33px sans-serif';
  g.fillText('Vesoul • Vaivre',256,157);
  g.strokeStyle='#7eddda';g.lineWidth=5;g.beginPath();
  for(let i=0;i<426;i++)g.lineTo(43+i,109+4*Math.sin(i*.039));
  g.stroke();
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=low?2:4;
  const m=new T.Mesh(new T.PlaneGeometry(1.33,.499),
    new T.MeshStandardMaterial({map:t,roughness:.64}));
  m.position.set(...p);m.rotation.y=angle;
  m.receiveShadow=true;m.name='Ludolac • enseigne';groupe.add(m);
}

export function entourerParc(data,low){
  const {m,groupe,point,repere,obstacle,poteau,panneau,cloture,finir}=mobilier(data,low,'grille-ludolac');
  cloture(rive,1.81,'rigide');cloture(avenue,1.81,'rigide');
  // Portes d'entretien à deux vantaux. Le visiteur n'a pas à chercher
  // ces deux passages, l'invite fonctionne depuis toute la clôture.
  function portail(a,b){
    const u=point(a),v=point(b);
    const p=(t,h)=>[u[0]+t*(v[0]-u[0]),u[1]+t*(v[1]-u[1])+h,u[2]+t*(v[2]-u[2])];
    for(const q of [a,b])poteau(...q,.067,1.99);
    for(const j of [0,.5]){
      const deb=j+.008,fin=j+.492;
      panneau(p(deb,0),p(fin,0),.084,1.87);
      for(const h of [.082,.91,1.87])m.cylinder(p(deb,h),p(fin,h),.034,teinteFer,'trim',7);
      for(const k of [deb,fin])m.cylinder(p(k,.06),p(k,1.91),.036,teinteFer,'trim',7);
      m.cylinder(p(deb,j?1.87:.082),p(fin,j?.082:1.87),.022,teinteFer,'trim',6);
    }
    m.cylinder(p(.462,1.07),p(.539,1.07),.022,0xb6b8af,'chrome',8);
    obstacle(u,v,1.92,.109,'portail du Ludolac');
  }
  portail(rive.at(-1),avenue[0]);portail(avenue.at(-1),seuil);
  const a=-.1315, x=629.54,z=472.976;
  const p=repere(x,z,a);
  for(const s of [-1,1])poteau(x+s*.571*Math.cos(a),z+s*.571*Math.sin(a),.034,1.81);
  m.box(p(0,1.42,-.084),[1.36,.522,.063],0xd4d7ce,'trim',.009,[0,-a,0]);
  enseigne(groupe,p(0,1.42,-.118),Math.PI-a,low);
  return finir();
}
