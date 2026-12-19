// Square de la rive sud, côté pharmacie. Implantation BD ORTHO et
// observations depuis les deux rues en août 2022. Les petites pièces,
// les teintes et l'occupation du parking sont indicatives.
import * as T from 'three';
import {mobilier,teinteFer} from './mobilier.js';
import {jeux} from './sols-sud.js';
import {model} from './models.js';
import {van,vehiculeGare} from './vehicles.js';
const {cos,sin,PI}=Math;
const tube=0x9ea3a0,alu=0xbec1bf,rouge=0xb83432,bois=0xab743b,bleu=0x345693;
const sombre=0x292f32,vert=0x6a9c46;
const boule=(m,p,r,c)=>m.add(new T.SphereGeometry(r,8,5),c,'trim',p);

function toboggan(B,low){
  const {m,repere,obstacle}=B,a=2.52,p=repere(...jeux.glissiere,a);
  const boite=(x,y,z,taille,c,mat='tissu',r=0)=>m.box(p(x,y,z),taille,c,mat,r,[0,-a,0]);
  const tubeD=(a,b,r,c)=>m.cylinder(p(...a),p(...b),r,c,'trim',8);
  const H=.978;
  for(const s of [-1,1]){
    for(const t of [-1,1]){
      const x=s*.511,z=t*.542;
      tubeD([x,-.06,z],[x,1.98,z],.061,rouge);
      tubeD([x,-.06,z],[x,.183,z],.072,0x652f31);
      boule(m,p(x,1.985,z),.072,rouge);
    }
    const arceau=[];
    for(let i=0;i<=16;i++)arceau.push(p(.511*cos(PI*i/16),1.98+.488*sin(PI*i/16),.542*s));
    m.line(arceau,.06,rouge,'trim',8);
    for(const v of [1.035,1.784])tubeD([s*.497,v,-.543],[s*.497,v,.543],.031,bois);
    boite(s*.507,1.353,0,[.048,.61,.963],s===1?0x832d58:0xc5852e,'trim',.019);
    for(let k=0;k<4;k++){
      const v=-.36+.24*k;
      tubeD([s*.488,1.673,v],[s*.556,1.673,v],.026,0xf5c759);
    }
    tubeD([s*.389,.102,-1.92],[s*.389,H,-.509],.064,bois);
    tubeD([s*.464,-.024,-1.88],[s*.464,.804,-1.88],.039,rouge);
    tubeD([s*.464,.804,-1.88],[s*.464,1.724,-.513],.033,rouge);
    for(const t of [-1,1])tubeD([s*.345,1.024,.546*t],[s*.345,1.561,.546*t],.023,alu);
  }
  for(let i=0;i<8;i++)boite(0,H-.046,(i-3.5)*.136,[1.044,.086,.129],bois);
  for(let j=1;j<=6;j++)boite(0,H*j/7-.02,-1.983+j*.224,[.868,.068,.254],0xc48e41);
  // Tôle continue, arrondie au départ et au freinage, lèvres repliées.
  const section=[[-.327,.149],[-.306,.165],[-.28,.157],[-.267,.034],[-.22,0],
    [.22,0],[.267,.034],[.28,.157],[.306,.165],[.327,.149],[.312,-.045],[-.312,-.045],[-.327,.149]];
  const path=[[.515,H],[.723,H-.012],[.917,H-.064],[1.281,.683],[1.947,.289],[2.125,.202],[2.514,.18],[2.689,.16]];
  const pts=[],idx=[];
  for(const [z,y] of path){
    const l=section.length,k=pts.length/3;
    for(const [x,v] of section)pts.push(...p(x,y+v,z));
    if(k)for(let i=0;i<l-1;i++)idx.push(k+i-l,k+i,k+i+1,k+i+1,k+i+1-l,k+i-l);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
  geo.setIndex(idx);geo.computeVertexNormals();m.add(geo,alu,'trim');
  boite(0,.137,2.676,[.624,.058,.044],alu,'trim');
  for(const t of [-1,1]){
    tubeD([.217*t,-.04,2.443],[.217*t,.159,2.443],.031,tube);
    tubeD([.257*t,-.035,1.451],[.257*t,.574,1.451],.026,tube);
  }
  obstacle(p(0,0,-1.98),p(0,0,.58),1.9,1.079,'toboggan');
  obstacle(p(0,0,.58),p(0,0,2.625),.56,.64,'glissière');
}

function ressort(B,pos,i){
  const {m,repere,obstacle}=B;
  const a=[-.43,2.86,1.22][i],p=repere(...pos,a);
  const c=[0xb8302d,0xcf8731,0xc83532][i];
  const tubeD=(a,b,r,c)=>m.cylinder(p(...a),p(...b),r,c,'trim',8);
  const s=[];
  for(let j=0;j<=60;j++){
    const u=j/60;
    s.push(p(.108*cos(u*PI*10),.044+u*.396,.108*sin(u*PI*10)));
  }
  m.line(s,.019,0x7d3434,'trim',6);
  for(const h of [.035,.439])tubeD([0,h-.021,0],[0,h+.016,0],.146,tube);
  m.box(p(0,.486,-.036),[.354,.09,.563],c,'trim',.04,[0,-a,0]);
  m.box(p(0,.536,-.074),[.31,.04,.32],sombre,'rubber',.014,[0,-a,0]);
  // Les poignées et les repose-pieds sont pris dans le panneau latéral.
  for(const side of [-1,1]){
    const x=side*.128;
    const profil=[[.026,.472],[.101,.831],[.166,.89],[.28,.852],[.352,.704],[.314,.658],[.227,.673],[.23,.491]];
    const g=new T.ExtrudeGeometry(new T.Shape(profil.map(([z,y])=>new T.Vector2(z,y))),
      {depth:.024,bevelEnabled:false}).rotateY(-PI/2);
    m.add(g,c,'trim',p(x,.004,0),[0,-a,0]);
    tubeD([x,.787,.239],[x+side*.031,.787,.239],.022,sombre);
    tubeD([x,.457,.175],[x,.256,.241],.019,alu);
    for(const [v,w] of [[.267,.242],[.744,.139]])
      tubeD([x,v,w],[side*.263,v,w],.027,sombre);
  }
  obstacle(p(0,0,-.303),p(0,0,.355),.812,.36,'ressort');
}

function balancoires(B,low){
  const {m,repere,groupe,obstacle}=B;
  const a=-.198,p=repere(...jeux.balancoires,a),h=2.39;
  const tubeD=(a,b,r,c)=>m.cylinder(p(...a),p(...b),r,c,'trim',8);
  tubeD([0,-.084,0],[0,h,0],.118,tube);
  m.box(p(0,h,0),[4.311,.121,.137],alu,'trim',0,[0,-a,0]);
  const sieges=[];
  for(const s of [-1,1]){
    const moteur=model(low);
    const x=s*1.235;
    tubeD([0,h-.374,0],[s*.585,h,0],.056,tube);
    for(const t of [-1,1]){
      const u=x+t*.216;
      tubeD([u,h,-.099],[u,h,.099],.067,sombre);
      moteur.cylinder([t*.216,0,0],[t*.202,-1.927,0],.01,tube,'trim',6);
      if(!low)for(let j=1;j<=31;j++){
        moteur.add(new T.TorusGeometry(.016,.004,4,7).scale(1,1.76,1),
          j%2?tube:sombre,'trim',[t*(.216-.014*j/32),-.057*j,0],[0,j%2*PI/2,0]);
      }
    }
    moteur.box([0,-1.914,0],[.491,.066,.213],sombre,'rubber',.026);
    const siege=moteur.finish('balançoire');
    siege.position.set(...p(x,h,0));siege.rotation.order='YXZ';
    siege.rotation.y=-a;
    siege.children.forEach(o=>o.castShadow=o.receiveShadow=true);
    groupe.add(siege);sieges.push(siege);
    obstacle(p(x-.25,0,0),p(x+.25,0,0),.55,.212,'balançoire');
  }
  obstacle(p(-.07,0,0),p(.07,0,0),h,.219,'portique');
  return (t,vent)=>{
    sieges[0].rotation.x=(.012+.013*vent)*sin(t*2.235);
    sieges[1].rotation.x=(.008+.015*vent)*sin(t*2.203+2.446);
  };
}

function cordages(B,low){
  const {m,repere,obstacle}=B,p=repere(...jeux.cordage,-.744);
  const f=(t,s)=>p(s*(1.456-.885*t)-.47*sin(t*PI),.075+t*2.289,.582*s*cos(t*PI));
  for(const s of [-1,1]){
    const courbe=[];
    for(let j=0;j<=16;j++)courbe.push(f(j/16,s));
    m.line(courbe,.056,s<0?alu:bleu,'trim',8);
    m.cylinder(f(0,s),f(.08,s),.066,sombre,'rubber',8);
  }
  const arc=[];
  for(let i=0;i<=16;i++){
    const a=PI*i/16;arc.push(p(.571*cos(a),2.364+.445*sin(a),-.582*cos(a)));
  }
  m.line(arc,.052,bleu,'trim',8);
  const filet=(i,j)=>{
    const t=j/8,a=f(t,-1),b=f(t,1),v=i/6;
    return a.map((q,k)=>q+v*(b[k]-q)-(k===1?.101*sin(PI*v):0));
  };
  for(let j=1;j<8;j++){
    m.line(Array.from({length:7},(_,i)=>filet(i,j)),.016,0x495366,'rubber',5);
    if(!low)for(let i=1;i<6;i++)boule(m,filet(i,j),.033,bleu);
  }
  for(let i=1;i<6;i++)m.line(Array.from({length:9},(_,j)=>filet(i,j)),.013,bleu,'rubber',5);
  obstacle(f(0,-1),f(0,1),1.94,.277,'cordages');
}

function fitness(B){
  const {m,poteau,repere,obstacle}=B;
  for(const [x,z,a,type] of [
    [-303.31,331.22,.55,0],[-306.77,328.10,.395,1],[-312.88,326.44,.38,0],
    [...jeux.abdos,.174,2],[...jeux.barres,.317,3]
  ]){
    const p=repere(x,z,a);
    const barre=(u,v,r,c=tube)=>m.cylinder(p(...u),p(...v),r,c,'trim',8);
    if(type<2){
      const h=type?1.595:1.249;
      poteau(x,z,.094,h,tube);
      m.cylinder(p(0,h,0),p(0,h+.033,0),.102,vert,'trim',8);
      for(const s of [-1,1]){
        const v=type?.747:.651;
        barre([0,h-.232,0],[s*v,h-.232,0],.047);
        barre([s*v,h-.32,-.268],[s*v,h-.32,.268],.026,vert);
        for(const t of [-1,1]){
          const u=t*.241;
          barre([s*v,h-.32,u],[s*v,h-.192,u],.024,vert);
          barre([s*v,h-.192,u],[s*v,h-.192,0],.024,vert);
          if(type===1){
            barre([s*v,h-.243,u],[s*(v-.128),.219,u],.028,vert);
            m.box(p(s*(v-.128),.205,u),[.282,.037,.145],vert,'trim',.01,[0,-a,0]);
          }
        }
        if(type===0){
          barre([0,.126,0],[s*v,.126,0],.056);
          barre([s*v,.134,0],[s*v,.182,0],.262,vert);
        }
      }
      obstacle(p(-.734,0,0),p(.734,0,0),1.11,.447,'agrès');
    }else if(type===2){
      const inclinaison=-.291;
      for(const v of [-.333,.333])barre([-.97,.255,v],[.96,.831,v],.05,bleu);
      m.box(p(0,.558,0),[1.839,.081,.66],0x526378,'rubber',.014,[0,-a,-inclinaison,'YXZ']);
      for(const v of [-.281,.281]){
        barre([.789,0,v],[.789,.851,v],.049,tube);
        barre([-.811,0,v],[-.811,.364,v],.048,tube);
      }
      barre([.81,.972,-.475],[.81,.972,.475],.065,bleu);
      barre([.81,.771,0],[.81,.962,0],.031,tube);
      obstacle(p(-1,0,0),p(1,0,0),.825,.69,'banc de sport');
    }else{
      for(const v of [-.435,.435]){
        const chemin=[[-1,-.04,v],[-1,.81,v],[-.923,.927,v],[-.81,.953,v],[.81,.953,v],[.923,.927,v],[1,.81,v],[1,-.04,v]];
        m.line(chemin.map(q=>p(...q)),.047,rouge,'trim',8);
        obstacle(p(-1,0,v),p(1,0,v),.94,.075,'barre');
      }
    }
  }
}

function panneauInfo(B,x,z,a){
  const {m,poteau,repere}=B,p=repere(x,z,a);
  poteau(x,z,.031,1.688,alu);
  for(const [y,l,h,c,d] of [[1.483,.577,.517,0xe2e1d5,0],[1.658,.513,.079,teinteFer,.026],
    [1.476,.127,.097,0xc96b44,.027],[1.334,.457,.035,0x717e7b,.028]]){
    m.box(p(0,y,-.041-d),[l,h,.034],c,'tissu',0,[0,-a,0]);
  }
}

export function amenagerSquare(groupe,data,low,places){
  const B=mobilier(data,low,'square-sud');
  const {banc,cloture,poubelle,haie,finir}=B;
  // Deux portillons opposés et une clôture basse à mailles soudées.
  cloture([[-312.45,323.54],[-301.3,328.1],[-297,330.2],[-296.9,335.5],[-315.58,350.43]],.937);
  cloture([[-317.54,350.58],[-325.6,350.7],[-328.6,345.2],[-328,324.5],[-323.8,321],
    [-317.7,321.3],[-314.64,322.61]],.938);
  for(const [x,z,a] of [[-314.64,322.61,1.726],[-317.54,350.58,-1.272]]){
    const b=[x+1.512*cos(a),z+1.512*sin(a)];
    cloture([[x,z],b],.978,'rigide');
    panneauInfo(B,x+.04,z+.537,a);
  }
  haie([[-328.62,325.7],[-328.73,331.17],[-329.06,338.72],[-329.06,344.6]],1.246,.531);
  banc(-317.76,322.98,.342);banc(-308.67,326.32,.366);
  banc(-302.11,337.62,2.48);banc(-326.81,337.92,-1.519);
  poubelle(-315.69,322.87);poubelle(-300.28,330.13);
  panneauInfo(B,-326.96,329.43,1.48);
  toboggan(B,low);cordages(B,low);
  for(const [i,r] of jeux.ressorts.entries())ressort(B,r,i);
  fitness(B);
  const animer=balancoires(B,low);
  const square=finir();groupe.add(square);

  const A=mobilier(data,low,'anse-breuil');
  A.cloture([[-223.14,294.61],[-223.05,291.49],[-208.19,290.96],[-189.9,290.24],[-180.73,290.22],[-175.35,292.03]],1.008,'bois');
  A.cloture([[-172.82,292.92],[-166.62,293.92],[-148.1,289.02]],.968,'bois');
  for(const [x,z,a] of [[-197.96,314.52,.88],[-240.97,350.69,.85],[-266.66,374.23,.73]]){
    const y=A.poteau(x,z,.049,2.31,0xb7bbb4);
    // Panneau de danger et pictogramme de traversée.
    const p=A.repere(x,z,a,y);
    for(const [r,d,c] of [[.512,0,rouge],[.396,.013,0xf2eee3]]){
      const f=new T.Shape([new T.Vector2(0,r),new T.Vector2(-.866*r,-.5*r),new T.Vector2(.866*r,-.5*r)]);
      A.m.add(new T.ShapeGeometry(f),c,'tissu',p(0,2.179,.073+d),[0,-a,0]);
    }
    const f=(u,v)=>p(u,2.19+v,.111);
    boule(A.m,f(.019,.121),.034,sombre);
    for(const [u,v,w,t] of [[.019,.084,-.014,-.029],[-.014,-.029,-.094,-.139],[-.014,-.029,.073,-.137],
      [.014,.061,-.09,.025],[.014,.06,.09,.003],[-.178,-.161,.178,-.161]])
      A.m.cylinder(f(u,v),f(w,t),.016,sombre,'rubber',5);
  }
  for(const [x,z,a] of [[-219.47,332.6,2.58],[-165.3,294.46,2.91],[-149.7,290.2,2.92]]){
    const y=A.poteau(x,z,.063,5.962,0x69716c);
    const p=A.repere(x,z,a,y);
    A.m.line([p(0,5.92,0),p(0,6.53,0),p(0,7.23,-.27),p(0,7.65,-1),p(0,7.68,-1.602)],.042,0x7d8480,'trim',7);
    A.m.add(new T.SphereGeometry(.262,10,6).scale(.617,.422,1.38),0xa7a79e,'tissu',p(0,7.637,-1.529),[0,-a,0]);
  }
  // Deux camping-cars le long de la lisse, pas sur la promenade.
  for(const [x,z,a,type] of [[-210.27,293.22,-.049,'profilé'],[-181.95,292.72,3.21,'capucine']]){
    const o=van(type,0xf2f1e8,type==='profilé'?0x485d7a:0x984134),c=cos(a),s=sin(a);
    const y=(u,v)=>data.groundAt(x+u*c-v*s,z+u*s+v*c);
    const {axes:[u,v]}=o.userData.appuis;
    const h=t=>(y(t,.881)+y(t,-.881))*.5;
    const dy=(h(v)-h(u))/(v-u);
    o.position.set(x,h(u)-dy*u+.003,z);
    o.rotation.set(-Math.atan((y(0,.881)-y(0,-.881))/1.762),-a,Math.atan(dy),'YXZ');
    o.name='fourgon-breuil';vehiculeGare(data,o);places.fourgon(o);
    A.groupe.add(o);
  }
  const anse=A.finir();groupe.add(anse);
  return (t,camera,vent)=>{
    const p=camera.position;
    const d=(p.x+314)**2+(p.z-335)**2;
    square.visible=d<342**2;
    anse.visible=(p.x+204)**2+(p.z-310)**2<405**2;
    if(d<80**2)animer(t,Math.min(4,vent||0));
  };
}
