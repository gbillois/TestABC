// Petits jeux mentionnés dans le guide de la maquette. Les cinq
// implantations et les emplacements des trois lances viennent du GLB.
// Un lot de résine colorée, un lot pour les jets quel que soit le profil.
import * as T from 'three';
import {model} from './models.js';
import {canons,jeux} from './baignade-ludolac.js';

export function sculptures(parent,low,jet){
  const m=model(low);
  const gris=0x70abbf,bleu=0x1784be,jaune=0xf4bc39,rouge=0xdf5642,vert=0x79a54f;
  const blanc=0xe6eee8,noir=0x203747;
  const {sin,cos,PI}=Math;
  const forme=new T.SphereGeometry(1,low?10:17,low?7:11);
  const oeil=new T.SphereGeometry(1,low?6:9,low?4:6);
  function piece(x,z,a){
    // L'axe du jeu fait face au centre du bassin.
    const p=(u,h,v)=>[x+cos(a)*u+sin(a)*v,h,z-sin(a)*u+cos(a)*v];
    function o(u,h,v,rx,ry,rz,c,t=0,k=0){
      const g=(rx<.113?oeil:forme).clone().scale(rx,ry,rz);
      m.add(g,c,'body',p(u,h,v),[t,a,k,'YXZ']);
    }
    function tube(j,k,r,c){
      m.cylinder(p(...j),p(...k),r,c,'body',12);
    }
    const arc=(points,r,c)=>m.line(points.map(q=>p(...q)),r,c,'body',8);
    const yeux=(b,h,v,r)=>{
      for(const s of [-1,1]){
        o(s*b,h,v,r,r,r,blanc);
        o(s*b,h,v+r*.66,r*.57,r*.62,r*.49,noir);
      }
    };
    return {p,o,tube,arc,yeux};
  }
  for(const [x,z] of canons){
    const a=Math.atan2(599-x,525.8-z);
    const {p,o,tube,arc}=piece(x,z,a);
    tube([0,-.89,0],[0,-.784,0],.255,gris);
    tube([0,-.81,0],[0,.91,0],.104,bleu);
    for(const y of [-.753,-.19,.697,.872])tube([0,y,0],[0,y+.045,0],.119,gris);
    o(0,.935,0,.159,.165,.177,rouge);
    tube([0,.925,-.168],[0,1.022,.588],.114,jaune);
    for(const t of [.47,.556])tube([0,1.004,t],[0,1.021,t+.042],.123,rouge);
    tube([0,1.022,.581],[0,1.028,.617],.074,noir);
    for(const s of [-1,1])arc([[s*.044,.988,-.056],[s*.222,.973,-.102],[s*.216,.787,-.205],
      [s*.103,.784,-.077]],.023,rouge);
    jet(p(0,1.032,.62),p(0,-.086,2.95),.445,.029);
  }

  for(const [i,[x,z]] of jeux.entries()){
    const a=Math.atan2(626.35-x,557.9-z);
    const {p,o,tube,arc,yeux}=piece(x,z,a);
    tube([0,-.49,0],[0,.18,0],.161,gris);
    tube([0,-.47,0],[0,-.385,0],.388,bleu);
    o(0,-.055,0,.429,.169,.453,bleu);
    if(i===0){
      // Éléphant d'eau, trompe recourbée.
      o(0,.295,0,.403,.404,.521,gris);
      o(0,.683,.127,.369,.348,.344,gris);
      for(const s of [-1,1]){
        o(s*.37,.707,.119,.225,.261,.115,bleu);
        o(s*.373,.717,.21,.156,.191,.056,0xe68c88);
        for(const v of [-.221,.275])o(.229*s,.146,v,.125,.211,.144,gris);
      }
      yeux(.151,.76,.422,.054);
      arc([[0,.634,.38],[0,.438,.552],[0,.483,.768],[0,.867,.78]],.091,gris);
      o(0,.865,.786,.11,.088,.105,gris);
      jet(p(0,.933,.79),p(0,-.092,2),1.01,.021);
    }else if(i===1){
      // Dauphin au-dessus des petites vagues.
      o(0,.589,.043,.245,.242,.578,bleu,-.527);
      o(0,.777,.359,.24,.231,.277,bleu);
      o(0,.507,.178,.187,.163,.449,blanc,-.529);
      o(0,.745,.614,.132,.093,.198,bleu);
      o(0,.764,-.254,.041,.197,.082,gris,-.67);
      for(const s of [-1,1]){
        o(s*.248,.444,.151,.22,.076,.114,gris,.074,-s*.56);
        o(s*.149,.271,-.37,.251,.049,.097,bleu);
        o(s*.179,.819,.535,.026,.031,.028,noir);
      }
      jet(p(0,.981,.29),p(.19,-.09,2.3),.932,.024);
    }else if(i===2){
      // Deux arches du serpent renouent avec le fond.
      const jauneVert=0xb1c446;
      for(const [u,v] of [[-.35,-.3],[.345,.3]]){
        const l=[];
        for(let j=0;j<=12;j++){
          const t=j*PI/12;
          l.push([u,.03+.564*sin(t),v-.456*cos(t)]);
        }
        arc(l,.122,vert);
        for(const j of [0,12])tube([u,-.46,l[j][2]],l[j],.12,vert);
        for(const j of [3,6,9])o(u,l[j][1],l[j][2],.131,.134,.137,jauneVert);
      }
      tube([0,-.11,0],[0,.72,0],.146,vert);
      o(0,.788,.056,.254,.198,.263,vert);
      o(0,.743,.235,.215,.119,.19,jaune);
      yeux(.115,.889,.232,.064);
      jet(p(0,.746,.414),p(0,-.079,2.52),.57,.026);
    }else if(i===3){
      // Tortue à quatre nageoires.
      o(0,.24,0,.467,.296,.498,0x327968);
      for(let j=0;j<6;j++){
        const a=j*PI/3;
        o(.283*sin(a),.455,.306*cos(a),.124,.057,.118,vert,.406*cos(a),-.407*sin(a));
      }
      o(0,.523,0,.163,.052,.175,vert);
      for(const s of [-1,1])for(const d of [-1,1])
        o(s*.415,.159,d*.245,.227,.072,.143,vert,.08,s*.13);
      o(0,.398,.533,.206,.191,.229,vert);
      yeux(.124,.466,.681,.046);
      jet(p(0,.361,.75),p(0,-.076,2.05),.618,.018);
    }else{
      // Clown à collerette, dôme et deux mains douchettes.
      o(0,.288,0,.277,.406,.25,bleu);
      for(let j=0;j<10;j++)o(.217*sin(j*.628),.562,.211*cos(j*.628),.094,.05,.094,jaune);
      for(const s of [-1,1]){
        arc([[s*.159,.404,0],[s*.361,.334,0],[s*.461,.656,.134]],.082,rouge);
        o(s*.462,.681,.135,.097,.119,.1,blanc);
        o(s*.232,.897,.005,.093,.119,.142,rouge);
        jet(p(s*.465,.789,.16),p(s*.384,-.088,1.9),.677,.018);
      }
      o(0,.864,0,.244,.25,.24,blanc);
      yeux(.091,.924,.214,.037);
      o(0,.843,.251,.066,.059,.059,rouge);
      arc([[-.1,.781,.19],[0,.742,.212],[.1,.781,.19]],.014,rouge);
      o(0,1.085,0,.259,.039,.249,jaune);
      o(0,1.139,0,.173,.166,.174,rouge);
    }
  }
  const statique=m.finish('Ludolac • jeux de bassin');
  statique.userData.sansContact=true;
  for(const o of statique.children)o.castShadow=o.receiveShadow=true;
  parent.add(statique);
}
