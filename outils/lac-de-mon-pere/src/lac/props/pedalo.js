// Blumarine de la grève et pédalos de location (IMG_6501 et IMG_6511).
// +X vers le nez, +Z à tribord. Les mesures du moulage et du mécanisme
// sont estimées, en mètres. Même coque sur la grève et en navigation.
import * as T from 'three';
import {model,V} from '../models.js';
import {loft,bar,textTexture} from './outils.js';

const acier=0xb9c0c3, inox=0xd9dbe0, joint=0x34383b;
const cx=.548,cy=.595,rayon=.111;
const nuance=(c,f)=>new T.Color(c).multiplyScalar(f);
const melange=T.MathUtils.lerp;
const puissance=(x,q)=>Math.sign(x)*Math.abs(x)**q;

// Le dessus du plat-bord descend jusqu'au marchepied, puis se relève
// en deux joues autour du pontage. Le retour extérieur dessine le liston.
function francBord(m,s,hull,detail){
  const profil=[
    [-1.311,.548],[-1.274,.605],[-1.14,.654],[-.728,.676],[-.604,.688],
    [-.529,.731],[-.461,.859],[-.404,.897],[-.339,.906],[-.277,.879],
    [-.126,.683],[-.046,.611],[.003,.586],[.073,.507],
    [.184,.498],[.432,.499],[.503,.534],[.586,.658],[.744,.717],[1.13,.77],[1.28,.76],[1.34,.72],
  ];
  const galbe=new T.CatmullRomCurve3(profil.map(([x,y])=>V(x,y,0)));
  const bord=[[-.091,.275],[-.091,.36],[-.082,-.071],[-.078,-.027],[-.07,-.009],[-.053,0],
    [.041,0],[.054,-.004],[.065,-.013],[.073,-.044],[.083,-.095],[.086,.375],[.087,.314]];
  const n=detail?87:50;
  const g=m.grid((u,v)=>{
    const {x,y}=galbe.getPoint(u),[z,d]=bord[Math.round(v*(bord.length-1))];
    const retrait=.105*Math.max(0,(Math.abs(x)-1.12)/.245)**2;
    return V(x,d<=0?y+d:d,s*(.689+z-retrait));
  },n,bord.length-1,[0,1,0],hull,'body');
  const palette=[.48,.65,.82,.93,.97,1,1,.995,.99,.96,.93,.84,.73].map(f=>nuance(hull,f));
  const {color}=g.attributes;
  for(let i=0;i<color.count;i++){
    const a=palette[Math.floor(i/(n+1))];
    color.setXYZ(i,a.r,a.g,a.b);
  }
  // Rampe inox rentrée dans l'oreille moulée, plutôt qu'une poignée suspendue.
  m.line([[-1.237,.584,s*.682],[-1.184,.716,s*.681],[-1.103,.776,s*.683],
    [-.91,.794,s*.683],[-.398,.828,s*.683]],.017,inox,'chrome',8);
  m.cylinder([-.493,.821,s*.683],[-.458,.825,s*.683],.028,acier,'chrome');
  m.cylinder([-.49,.821,s*.683],[-.484,.822,s*.683],.0285,joint,'rubber');
  m.box([.29,.419,s*.64],[.567,.116,.232],hull,'body',.046);
  if(detail){
    for(let i=0;i<6;i++)m.box([.136+.053*i,.502,s*.691],[.022,.013,.101],nuance(hull,.89),'trim',.005);
    for(const x of [-1.04,-.548,-.064,.587,.964])
      m.cylinder([x,.399,s*.782],[x,.399,s*.799],.006,inox,'chrome',7);
  }
}

function coque(m,hull,detail){
  const n=detail?54:31,k=detail?34:18;
  for(const s of [-1,1]){
    // La cavité des pieds est sous la ligne du plat-bord. Les flotteurs
    // se ferment au-dessous, sans surface pleine passant dans les talons.
    const bas=m.grid((u,v)=>{
      const x=u*2-1,t=v*Math.PI*2-Math.PI/2;
      const bout=Math.sqrt(Math.max(0,1-Math.abs(x)**10));
      const levee=.147*Math.max(x,0)**5+.058*Math.max(-x,0)**4;
      const hauteur=.155-.4*levee;
      return V(1.429*x,.161+.66*levee+bout*hauteur*puissance(Math.sin(t),.648),
        s*(.464-.062*x*x+.326*bout*puissance(Math.cos(t),.593)));
    },n,k,[0,1,0],hull,'body');
    const {position,color}=bas.attributes, sombre=new T.Color(0x706d45),teinte=new T.Color();
    for(let i=0;i<position.count;i++){
      const y=position.getY(i),x=position.getX(i);
      const ligne=T.MathUtils.smoothstep(y+.006*Math.sin(x*11),.072,.166);
      teinte.set(hull).multiplyScalar(.624+.309*ligne).lerp(sombre,.12*(1-ligne));
      color.setXYZ(i,teinte.r,teinte.g,teinte.b);
    }
    francBord(m,s,hull,detail);
    m.box([0,.323,s*.707],[2.696,.202,.171],hull,'body',.073);
    m.box([-.003,.39,s*.731],[2.65,.056,.136],nuance(hull,.9),'trim',.027);
    // Assises creusées, joint des dossiers, retenues dans la baignoire.
    m.box([-.193,.454,s*.337],[.62,.321,.567],hull,'body',.075);
    m.box([-.20,.606,s*.337],[.463,.041,.469],nuance(hull,.868),'trim',.02);
    m.box([-.489,.758,s*.339],[.152,.455,.54],hull,'body',.071,[0,0,.209]);
    m.box([-.42,.798,s*.339],[.032,.294,.443],nuance(hull,.922),'trim',.016,[0,0,.209]);
    m.box([.511,.318,s*.352],[.84,.041,.588],nuance(hull,.561),'trim',.02);
    if(detail){
      m.box([.547,.336,s*.343],[.691,.016,.432],nuance(hull,.45),'rubber',.007);
      for(let j=0;j<12;j++)m.box([.244+.055*j,.346,s*.343],[.018,.01,.393],nuance(hull,.82),'trim');
    }
    m.box([cx,.483,s*.646],[.155,.29,.098],hull,'body',.04);
  }
  m.box([-.004,.241,0],[2.77,.136,1.482],hull,'body',.067);
  m.box([-.938,.447,0],[.843,.325,1.486],hull,'body',.092);
  m.box([.233,.484,0],[1.719,.461,.17],hull,'body',.063);
  m.box([.492,.666,0],[.624,.129,.156],hull,'body',.054);
}

function etrave(m,hull,detail){
  // Deux puits d'amarrage en cuvette, l'œil d'inox, le taquet et sa bosse.
  m.box([1.116,.467,0],[.568,.422,1.462],hull,'body',.084);
  m.box([1.337,.672,0],[.157,.112,1.308],hull,'body',.046);
  m.line([[1.214,.689,-.656],[1.339,.718,-.582],[1.356,.731,-.348],
    [1.356,.731,.347],[1.339,.718,.581],[1.214,.689,.656]],.026,hull,'body',8);
  if(!detail)return;
  for(const z of [-.333,.333]){
    const cirque=m.grid((u,v)=>{
      const a=u*Math.PI*2,r=.041+.14*v;
      return V(1.094+r*Math.sin(a)*.95,.678+.048*Math.sin(Math.PI*v)**1.11,z+r*Math.cos(a));
    },28,10,[0,1,0],hull,'body');
    const {color}=cirque.attributes;
    for(let i=0;i<color.count;i++){
      const c=nuance(hull,.45+.55*T.MathUtils.smoothstep(i/29,0,4.7));
      color.setXYZ(i,c.r,c.g,c.b);
    }
    m.cylinder([1.094,.671,z],[1.094,.682,z],.05,joint,'rubber',21);
    m.add(new T.TorusGeometry(.041,.006,6,24),acier,'chrome',[1.094,.688,z],[Math.PI/2,0,0]);
    m.cylinder([1.094,.683,z-.032],[1.094,.705,z+.035],.009,acier,'chrome');
  }
  m.box([1.291,.736,-.536],[.069,.017,.108],acier,'chrome',.008);
  for(const z of [-.57,-.502])m.cylinder([1.291,.74,z],[1.292,.775,z],.012,acier,'chrome');
  m.cylinder([1.29,.775,-.626],[1.29,.775,-.446],.013,acier,'chrome');
  const bout=[[.872,.527,-.569],[.933,.711,-.592],[1.037,.754,-.619],[1.163,.742,-.597],
    [1.289,.752,-.592],[1.32,.759,-.526],[1.27,.76,-.476],[1.268,.767,-.524],[1.333,.789,-.587],
    [1.401,.699,-.598],[1.429,.516,-.604],[1.458,.236,-.593]];
  m.line(bout,.012,0xc0ad8e,'tissu',8);
  // Deux torons plus clairs le long de la bosse, avec un pas constant.
  const chemin=new T.CatmullRomCurve3(bout.map(b=>V(...b)));
  const repere=chemin.computeFrenetFrames(176,false);
  for(const s of [-1,1]){
    const spire=[];
    for(let i=0;i<=176;i++){
      const a=i/176*Math.PI*44;
      const p=chemin.getPointAt(i/176).addScaledVector(repere.normals[i],s*.009*Math.cos(a))
        .addScaledVector(repere.binormals[i],s*.009*Math.sin(a));
      spire.push(p);
    }
    m.line(spire,.0042,0xd3c5a9,'tissu',4);
  }
}

// Le numéro se lit depuis l'arrière. Le dosseret est fermé aux deux bouts.
function capot(m,hood,detail,number){
  const hx=-.958,hy=.602,R=.411,W=1.264;
  const point=(t,v,d=0)=>V(hx+(R+d)*Math.sin(t),hy+(R+d)*Math.cos(t),v);
  const demi=Math.PI*.5;
  m.grid((u,v)=>point(melange(-demi,demi,u),(v-.5)*W),detail?39:19,4,[0,1,0],hood,'body');
  for(const s of [-1,1]){
    m.grid((u,v)=>{
      const p=point(Math.PI*(u-.5),s*W/2);
      return V(hx+v*(p.x-hx),hy+(p.y-hy)*v,p.z);
    },detail?34:18,2,[0,0,s],nuance(hood,.95),'body');
    m.grid((u,v)=>point(Math.PI*(u-.5),s*(W/2-.022+.015*v),.0019),
      detail?37:30,1,[0,1,0],nuance(hood,.81),'body');
    m.box([hx,.624,s*.597],[.845,.058,.081],hood,'body',.028);
    if(detail){
      m.box([-1.347,.611,s*.45],[.066,.045,.112],joint,'rubber',.011);
      m.cylinder([-1.347,.623,s*.401],[-1.347,.623,s*.499],.019,acier,'chrome');
      for(const x of [hx-.274,hx+.244])
        m.cylinder([x,hy+.072,s*.626],[x,hy+.072,s*.638],.008,acier,'chrome');
    }
  }
  if(number==null)return null;
  const tex=textTexture((c,w,h)=>{
    c.fillStyle='#efece5';c.fillRect(0,0,w,h);
    c.fillStyle='#171d28';c.textAlign='center';c.textBaseline='middle';
    c.font='900 151px Arial';c.fillText(String(number),w/2,h*.536,w*.81);
  },192,192);
  const label=loft((u,v)=>point(-.739+v*.93,(u-.5)*.352,.0037),5,24,[.5,.5,V(0,1,0)],true);
  return new T.Mesh(label,new T.MeshStandardMaterial({map:tex,side:T.DoubleSide,roughness:.48}));
}


// L'axe est interrompu devant la semelle. Deux coudes latéraux rejoignent
// chaque axe de pédale. La paire voisine est entraînée par le même arbre.
function transmission(m,pilot,detail,phaseRepos) {
  const arbre=pilot?model():m;
  const x=pilot?0:cx,y=pilot?0:cy;
  const manivelle=pilot?0:-phaseRepos;
  const pedales=[];
  const pied=(a)=>.448+.235*Math.sin(a)-.093*Math.cos(a);
  for(const s of [-1,1]){
    for(const z of [.096,.591]){
      m.cylinder([cx,cy,s*(z-.014)],[cx,cy,s*(z+.014)],.039,joint,'rubber');
      m.cylinder([cx,cy,s*(z-.015)],[cx,cy,s*(z+.015)],.03,acier,'chrome');
    }
    arbre.cylinder([x,y,s*.081],[x,y,s*.122],.013,acier,'chrome');
    arbre.cylinder([x,y,s*.284],[x,y,s*.392],.013,acier,'chrome');
    arbre.cylinder([x,y,s*.554],[x,y,s*.632],.013,acier,'chrome');
    for(const [i,z] of [.203,.473].entries()){
      const signe=i===0?-1:1;
      const px=x+signe*rayon*Math.cos(manivelle),py=y+signe*rayon*Math.sin(manivelle);
      for(const q of [-1,1]){
        const bord=s*(z+.081*q);
        arbre.cylinder([x,y,bord],[px,py,bord],.012,acier,'chrome',8);
        if(detail)arbre.cylinder([px,py,bord-.009],[px,py,bord+.009],.016,inox,'chrome',8);
      }
      arbre.cylinder([px,py,s*(z-.081)],[px,py,s*(z+.081)],.01,acier,'chrome',8);
      if(!pilot){
        m.box([px,py,s*z],[.103,.044,.127],joint,'rubber',detail?.013:0,[0,0,pied(manivelle+(1-i)*Math.PI)]);
        continue;
      }
      const patin=model();
      patin.box([0,0,0],[.103,.036,.127],joint,'rubber',.012);
      for(const k of [-2,-1,0,1,2])patin.box([.019*k,.018,0],[.008,.008,.109],0x383c40,'rubber');
      for(const d of [-1,1])patin.box([.051*d,0,0],[.004,.012,.089],0xb3772a,'rubber');
      const piece=patin.finish('Pédale');
      piece.position.set(px,py,s*z);
      pedales.push({point:V(),angle:0,piece,offset:(1-i)*Math.PI});
    }
  }
  if(!pilot)return;
  const axe=arbre.finish('Pédalier');
  axe.position.set(cx,cy,0);
  for(const p of pedales)axe.add(p.piece);
  const levier=model();
  levier.cylinder([0,0,0],[0,.134,0],.022,joint,'rubber');
  levier.line([[0,.085,0],[-.021,.182,.014],[-.081,.228,.045],[-.249,.232,.052]],.016,acier,'chrome',10);
  levier.cylinder([-.185,.232,.052],[-.35,.232,.052],.027,0xe29d1c,'trim',16);
  for(const a of [-.35,-.19])levier.cylinder([a,.232,.052],[a+.006,.232,.052],.029,joint,'rubber');
  const gouvernail=levier.finish('Barre du pédalo');
  gouvernail.position.set(.402,.709,0);
  const prise=V();
  const spin=(phase,rudder=0)=>{
    // En marche avant, le haut de la manivelle se dirige vers l'étrave.
    axe.rotation.z=-phase;
    for(const p of pedales){
      p.point.copy(p.piece.position).applyEuler(axe.rotation).add(axe.position);
      p.angle=pied(p.offset-phase);
      p.piece.rotation.z=p.angle+phase;
    }
    gouvernail.rotation.y=-.17*rudder;
    prise.set(-.279,.236,.052).applyEuler(gouvernail.rotation).add(gouvernail.position);
  };
  spin(0);
  return {axe,gouvernail,appuis:{spin,prise,pedales:pedales.slice(0,2)}};
}


function fanion(g){
  const hampe=new T.Group();
  hampe.position.set(1.147,.683,.649);
  hampe.rotation.x=-.205;
  const m=model();
  m.add(bar(V(0,0,0),V(0,1.416,0),.0105),acier,'chrome');
  m.cylinder([0,0,0],[0,.106,0],.024,acier,'chrome');
  for(const a of [.728,1.393,1.418])m.cylinder([0,a,0],[0,a+.016,0],.016,joint,'rubber');
  hampe.add(m.finish('Hampe'));
  const couleurs=textTexture((c,w,h)=>{
    c.fillStyle='#eeeae1';c.fillRect(0,0,w,h);
    c.fillStyle='#b4222c';c.beginPath();c.moveTo(0,.248*h);c.lineTo(w,.61*h);c.lineTo(0,.695*h);c.fill();
    c.strokeStyle='#877e70';c.lineWidth=2;c.strokeRect(3,3,w-6,h-6);
    c.strokeStyle='#a49989';c.setLineDash([6,4]);c.strokeRect(6,6,w-12,h-12);
  },160,320);
  const forme=loft((u,v)=>V(-u*.26,.728+.665*v,0),12,19,null,true);
  const tissu=new T.Mesh(forme,new T.MeshStandardMaterial({map:couleurs,side:T.DoubleSide,roughness:.92}));
  tissu.name='Fanion';hampe.add(tissu);g.add(hampe);
  // Les deux œillets restent sur la hampe. Le bord libre retombe quand
  // le vent apparent s'annule, et se déploie dans son véritable sens.
  let temps=0,cap=-2.58;
  const {position,uv}=forme.attributes;
  g.userData.vent=(dt,meteo,yaw,vitesse=0)=>{
    if(!meteo)return;
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const x=(meteo.dir.x*c-meteo.dir.y*s)*meteo.U-vitesse,z=(meteo.dir.x*s+meteo.dir.y*c)*meteo.U;
    const vitesseAir=Math.hypot(x,z),force=1-Math.exp(-vitesseAir*.32);
    const dir=Math.atan2(z,x)-cap;
    cap+=Math.atan2(Math.sin(dir),Math.cos(dir))*(1-Math.exp(-dt*5*force));
    temps+=dt*(2+11*force);
    for(let i=0;i<position.count;i++){
      const u=uv.getX(i),v=uv.getY(i),f=pli(u,v,temps,force);
      const longueur=u*(.285-.178*v);
      const a=cap+f;
      const d=longueur*(.46+.47*force);
      position.setXYZ(i,d*Math.cos(a),.728+.665*v-longueur*(.656-.589*force+.091*Math.sin(a+temps)),d*Math.sin(a));
    }
    position.needsUpdate=true;
    forme.computeVertexNormals();
  };
  function pli(u,v,t,f){
    return (.23+.12*f)*Math.sin(7*u+v*1.6-t)+u*.167*Math.sin(v*8.6-u*3-t*1.41);
  }
  const marque=textTexture((c,w,h)=>{
    c.fillStyle='#253851';c.textAlign='center';c.font='46px Arial';
    c.fillText('Blumarine',w/2,h*.75,w*.91);
    c.fillRect(w*.122,h*.835,w*.762,1.7);
  },244,72);
  for(const s of [-1,1]){
    const badge=new T.Mesh(new T.PlaneGeometry(.326,.086),
      new T.MeshStandardMaterial({map:marque,alphaTest:.32,roughness:.56}));
    badge.position.set(.9,.565,s*.779);
    badge.rotation.set(.118*s,s===1?0:Math.PI,0,'XYZ');
    g.add(badge);
  }
}

export function createPedalo({hull=0xf2f1ec,hood=0xc8202c,number=null,flag=false,detail=true,pilot=false}={}){
  const m=model();
  coque(m,hull,detail);
  etrave(m,hull,detail);
  const numero=capot(m,hood,detail,number);
  const tr=transmission(m,pilot,detail,number==null?.39:number*1.923);
  if(!pilot){
    m.line([[.402,.676,0],[.4,.856,.014],[.32,.937,.045],[.156,.941,.052]],.016,acier,'chrome',8);
    m.cylinder([.216,.941,.052],[.052,.941,.052],.027,0xe29d1c,'trim',12);
  }
  const g=m.finish('pédalo');
  if(numero)g.add(numero);
  if(flag)fanion(g);
  if(tr){
    g.add(tr.axe,tr.gouvernail);
    Object.assign(g.userData,tr.appuis);
  }
  g.userData.size={halfL:1.43,halfW:.799};
  return g;
}
