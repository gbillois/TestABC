// Abords du sommet. Les terrassements et clôtures suivent les relevés
// horizontaux. Les dimensions du mobilier sont estimées sur les panoramas.
import * as T from 'three';
import {model} from './models.js';
import {traces,PARVIS} from './relief-motte.js';
import {distanceContour} from './contour.js';
import {seeded} from './props/outils.js';
import {soutenirGrotte} from './grotte.js';

const {sin,cos,hypot,PI}=Math;
const fer=0x465755,zinc=0x91968e,pierre=0xb3aa96;
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const blanc=0xdbdcd7;
const H=PARVIS+.058;

// Une table émaillée en arc de cercle. Sous les graduations, les azimuts
// sont dans le même repère que la boussole (z décroît vers le nord).
function cadran(centre,low){
  const n=low?512:1024, canvas=document.createElement('canvas');
  canvas.width=canvas.height=n;
  const c=canvas.getContext('2d');
  c.translate(n/2,n/2);c.scale(n/1024,n/1024);
  c.fillStyle='#cec99f';c.fillRect(-512,-512,1024,1024);
  c.lineWidth=3;c.strokeStyle='#756f50';
  c.textAlign='center';
  for(const r of [241,264,427,488,505]){
    c.beginPath();c.arc(0,0,r,0,2*PI);c.stroke();
  }
  for(let k=0;k<360;k++){
    c.save();c.rotate(k*PI/180);
    c.fillStyle='#374337';c.fillRect(-1,-485,2,k%5===0?25:10);
    if(k%10===0){c.font='19px serif';c.fillText(k+'°',0,-436);}
    if(k%45===0){
      c.font='bold 33px serif';
      c.fillText(['N','NE','E','SE','S','SO','O','NO'][k/45],0,-276);
    }
    c.restore();
  }
  for(const [a,nom] of [[11,'Luxeuil'],[48,'Vosges'],[91,'Lure'],[125,'Vesoul'],
    [161,'Jura'],[191,'Besançon'],[237,'Saône'],[278,'Lac de Vaivre']]){
    c.save();c.rotate(a*PI/180);
    c.fillStyle='#38453c';c.font='bold 27px serif';c.fillText(nom,0,-386);
    c.fillRect(-1,-381,2,39);c.restore();
  }
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
  tex.anisotropy=4;
  const face=new T.Mesh(new T.RingGeometry(.526,1.119,low?48:96,1,-.938*PI,1.63*PI),
    new T.MeshStandardMaterial({map:tex,roughness:.52}));
  face.rotation.x=-PI/2;face.position.set(centre[0],H+.969,centre[1]);
  return face;
}

function table(m,scene,data,low){
  // La pointe du belvédère porte sur le mur, au-dessus du talus.
  const pol=traces.table;
  const g=new T.BufferGeometry(),pts=[];
  for(const [x,z] of pol)pts.push(x,H,z,x,H-8.99,z);
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3));
  g.setIndex([0,4,2,0,6,4,0,2,1,1,2,3,2,4,3,3,4,5,4,6,5,5,6,7,6,0,7,7,0,1]);
  // Séparer les normales de la dalle de celles de la maçonnerie.
  const b=g.toNonIndexed();b.computeVertexNormals();m.add(b,0xa99f8d,'tissu');
  for(let i=0;i<3;i++){
    const [xa,za]=pol[i],[xb,zb]=pol[i+1],dx=xb-xa,dz=zb-za;
    const L=hypot(dx,dz),yaw=-Math.atan2(dz,dx);
    const A=(u,y,v)=>[xa+u*dx/L+v*dz/L,H-y,za+u*dz/L-v*dx/L];
    m.box(A(.5*L,.148,.014),[L+.095,.263,.236],0xc6bca7,'tissu',0,[0,yaw,0]);
    for(let k=0;k<23;k++){
      const n=k%2===0?8:9;
      for(let j=0;j<n;j++){
        const w=L/n, p=A(w*(j+.5),.44+k*.328,.014);
        if(p[1]<data.heightAt(p[0],p[2])-.27)continue;
        m.box(p,[w-.012,.316,.105],new T.Color(pierre).multiplyScalar(.702+.138*sin(47*k+36*j+19*k*j)),'tissu',0,[0,yaw,0]);
      }
    }
    const p0=A(0,8.9,.05),p1=A(L,8.9,.05);
    const pose=new T.Matrix4().makeRotationY(yaw).setPosition(...lerp(p0,p1,.5));
    data.contacts.boite(pose,[0,4.42,0],[L,8.84,.12],'soutènement du belvédère');
  }
  for(const [x,z] of [[2667.84,525.74],[2665.04,530.78]]){
    m.box([x,H+.074,z],[.32,.152,.19],0x777e70,'trim',0,[0,1.08,0]);
    m.box([x,H+.152,z],[.271,.012,.147],0xb8ab87,'lens',0,[0,1.08,0]);
  }
  const centre=[2669.47,529.91], [x,z]=centre;
  const table=cadran(centre,low);
  scene.add(table);
  // L'ouverture est tournée vers la chapelle.
  const a=-.938*PI,amplitude=1.63*PI;
  const arc=(r,y)=>Array.from({length:65},(_,i)=>{
    const t=a+amplitude*i/64;return [x+r*cos(t),H+y,z-r*sin(t)];
  });
  const haut=arc(.856,.905);
  for(let i=0;i<64;i+=8){
    const [u,,v]=haut[i+4];
    m.cylinder([u,H-.03,v],[u,H+.892,v],.118,pierre,'tissu',14);
    m.cylinder([u,H-.03,v],[u,H+.118,v],.167,0x928977,'tissu',14);
    data.contacts.tronc(u,H,v,.37,1,'table');
  }
  for(const r of [.514,1.13]){
    m.line(arc(r,.949),.027,0x665d46,'trim',7);
    m.line(arc(r,.877),.048,0x989283,'tissu',6);
  }
  // Exclure les secteurs vides du plateau et de son chant.
  const contour=arc(1.13,.91).concat(arc(.51,.91).reverse());
  const s=new T.Shape(contour.map(([x,,z])=>new T.Vector2(x,-z)));
  m.add(new T.ExtrudeGeometry(s,{depth:.115,bevelEnabled:false}).rotateX(-PI/2).translate(0,H+.853,0),0x837c68,'tissu');
}

function protections(m,data,barre,low){
  const {parvis,cloture}=traces;
  function rambarde(p,q,style){
    const bois=style==='bois',balcon=style==='balcon';
    const long=hypot(q[0]-p[0],q[1]-p[1]), n=Math.ceil(long/(bois?2.36:1.75));
    const pt=t=>{const [x,z]=lerp(p,q,t);return [x,bois?data.heightAt(x,z):balcon?H:PARVIS,z];};
    const haut=([x,y,z],h)=>[x,y+h,z],couleur=bois?0x847258:balcon?0x394244:fer;
    for(let i=0;i<=n;i++){
      const a=pt(i/n);
      m.cylinder(haut(a,-.28),haut(a,1.092),bois?.068:.035,couleur,bois?'tissu':'trim',8);
      if(!bois)m.cylinder(haut(a,-.025),haut(a,.105),.068,0x545450,'trim',8);
      if(i===n)break;
      const b=pt((i+1)/n);
      barre(a,b,1.07,bois?.132:.079,'garde-corps');
      for(const h of bois?[.51,.94]:balcon?[.132,1.061]:[.291,.677,1.044]){
        m.cylinder(haut(a,h),haut(b,h),bois?.057:h>1?.03:.02,couleur,bois?'tissu':'trim',7);
      }
      if(balcon){
        const N=Math.ceil(long/n/.146);
        for(let j=1;j<N;j++){
          const r=lerp(a,b,j/N);
          m.cylinder(haut(r,.129),haut(r,1.06),.0118,couleur,'trim',4);
        }
      }
      if(!bois&&!low)m.cylinder(haut(a,1.079),haut(a,1.107),.041,0x767367,'trim',8);
    }
  }
  for(let i=0;i<parvis.length;i++){
    if(i===2)continue; // arrivée par le chemin du nord
    rambarde(parvis[i],parvis[(i+1)%parvis.length],i>=7&&i<=9?'balcon':'parvis');
  }
  for(let i=1;i<cloture.length;i++)rambarde(cloture[i-1],cloture[i],'bois');
}

// D'après le bâtiment de service et le mât au nord-est du panorama.
// Deux lots séparent les détails de proximité de la silhouette lointaine.
function relais(m,data,low){
  const [x,z]=traces.pylone, y=data.heightAt(x,z);
  const u=2702,v=499.4,b=155.86;
  const mur=0xb2aa94;
  const volume=(dx,h,dz,taille,c,mat='tissu')=>m.box([u+dx,b+h,v+dz],taille,c,mat,0,[0,.064,0]);
  volume(0,1.4,0,[6.34,4.52,6.54],mur);
  volume(0,3.55,0,[6.57,.246,6.78],0x7d817d);
  volume(.99,4.03,-.57,[2.49,.89,2.4],0xaead9c);
  volume(.99,4.53,-.57,[2.67,.132,2.6],zinc,'trim');
  volume(-.561,1.1,3.31,[1.44,2.26,.077],0x515557);
  for(let i=0;i<11;i++)volume(1.635,2.34+.055*i,3.187,[1.04,.041,.09],0x545d5c);
  const pt=(i,h)=>[x+(.94-.026*h)*sin(i*2*PI/3),y+h,z+(.94-.026*h)*cos(i*2*PI/3)];
  for(let i=0;i<3;i++){
    m.cylinder(pt(i,-.78),pt(i,22.4),.065,zinc,'trim',7);
    for(let j=0;j<14;j++){
      const h=j*1.6;
      m.cylinder(pt(i,h),pt(i+1,h),.037,zinc,'trim',5);
      m.cylinder(pt(i,h),pt(i+1,h+1.6),.028,zinc,'trim',5);
      if(!low)m.cylinder(pt(i,h+1.6),pt(i+1,h),.025,zinc,'trim',4);
    }
    for(const h of [14.2,17.92,21.21]){
      const [a,t,d]=pt(i,h),dx=sin(i*2*PI/3),dz=cos(i*2*PI/3);
      m.cylinder([a,t,d],[a+.632*dx,t,d+.632*dz],.053,zinc,'trim',5);
      m.box([a+.62*dx,t,d+.62*dz],[.328,h===14.2?1.12:1.89,.21],blanc,'tissu',0,[0,i*2*PI/3,0]);
    }
  }
  data.contacts.tronc(x,y-1,z,1.24,6,'antenne');
  m.cylinder([x,y+21.4,z],[x,y+23.4,z],.05,fer,'trim',6);
  m.add(new T.SphereGeometry(.55,14,9).scale(.26,1,1),blanc,'tissu',[x-1.11,y+10.2,z],[0,.16,.068]);
  const antenne=m.finish('relais-motte');
  antenne.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true;});
  return antenne;
}

// Grain commun au soutènement, à la terrasse et aux rondins, en mètres.
// Fusion par matériau, aucune texture supplémentaire à télécharger.
function matiere(o,shared){
  const mat=o.material=o.material.clone();
  mat.customProgramCacheKey=()=>'belvedere-grain';
  mat.onBeforeCompile=sh=>{
    sh.uniforms.grainMur=shared.gritMap;
    sh.vertexShader='varying vec3 vMur;\n'+sh.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n vMur = position;');
    sh.fragmentShader='varying vec3 vMur;uniform sampler2D grainMur;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 n=abs(cross(dFdx(vMur),dFdy(vMur)));
      vec2 uv=n.y>max(n.x,n.z)?vMur.xz:vec2(n.x>n.z?vMur.z:vMur.x,vMur.y);
      vec3 grain=texture2D(grainMur,uv*.272).rgb;
      vec3 pores=texture2D(grainMur,uv*.91).rgb;
      diffuseColor.rgb*=.504+.581*grain.r+.429*pores.b-.324*grain.g;
    `);
  };
}

function repos(m,data,barre,low){
  const x=2678.2,z=510,y=data.heightAt(x,z);
  const sol=0x3e4543;
  for(const s of [-1,1]){
    for(const d of [-1,1])m.cylinder([x+1.81*s,y-.4,z+d*1.29],[x+s*1.81,y+2.42,z],.05,fer,'trim',8);
    barre([x+s*1.81,y-.4,z-1.28],[x+s*1.81,y-.4,z+1.28],2.65,.108,'portique');
  }
  m.cylinder([x-1.96,y+2.41,z],[x+1.96,y+2.41,z],.064,zinc,'trim',8);
  m.add(new T.TorusGeometry(.527,.063,7,30).rotateX(PI/2),sol,'rubber',[x,y+.494,z]);
  for(let j=0;j<4;j++){
    const dx=j%2?1:-1,dz=j<2?1:-1;
    m.cylinder([x+.69*dx,y+2.415,z],[x+dx*.38,y+.51,z+.378*dz],.014,sol,'rubber',5);
  }
  for(let i=-6;i<=6;i++){
    const a=i/13,l=Math.sqrt(.243-a*a);
    for(let j=0;j<2;j++)m.cylinder([x+(j?a:l),y+.49,z+(j?l:a)],[x+(j?a:-l),y+.49,z+(j?-l:a)],.008,sol,'rubber',4);
  }
  data.contacts.tronc(x,y,z,.587,1,'portique');
  // Bancs à l'écart de l'enrobé et de la montée de la chapelle.
  for(const [a,b,t] of [[2641.9,517.79,-.56],[2650.9,505.23,.52],[2673.43,557.2,.25]]){
    const c=cos(t),s=sin(t),h=data.heightAt(a,b);
    const p=(u,v,w)=>[a+u*c+w*s,h+v,b-u*s+w*c];
    for(let i=-1;i<=1;i++)m.box(p(0,.485,.151*i),[1.82,.05,.14],0x8c704e,'tissu',0,[0,t,0]);
    for(const u of [-.68,.68]){
      for(const w of [-.16,.16])m.cylinder(p(u,-.265,w),p(u,.46,w),.038,fer,'trim',7);
      m.cylinder(p(u,.427,-.216),p(u,.427,.216),.042,fer,'trim',7);
      m.cylinder(p(u,.421,.18),p(u,.93,.335),.03,fer,'trim',7);
    }
    for(const v of [.713,.857])m.box(p(0,v,.226+(v-.7)*.29),[1.82,.129,.044],0x99805b,'tissu',0,[.29,t,0,'YXZ']);
    barre(p(-.91,0,.03),p(.91,0,.03),.78,.53,'banc');
  }
}

export function creerBelvedere(scene,data,low,shared){
  const antenne=relais(model(low),data,low);scene.add(antenne);
  let groupe;
  const {contacts}=data;
  function barre(a,b,h,e,nom){
    const dx=b[0]-a[0],dz=b[2]-a[2],dy=Math.abs(b[1]-a[1]);
    const [x,y,z]=lerp(a,b,.5);
    const pose=new T.Matrix4().makeRotationY(-Math.atan2(dz,dx)).setPosition(x,y+h/2,z);
    contacts.boite(pose,[0,0,0],[hypot(dx,dz),h+dy,e],nom);
  }
  const terrasse=traces.table;
  data.motte.dalle=(x,z)=>{
    if(x>=2664&&x<2674&&z>=525&&z<534&&distanceContour(x,z,terrasse)<=0)return H;
    if(Math.abs(x-2654.9)<2.13&&z>=540.22&&z<=541.99)
      return 153.18+.161*Math.ceil((541.99-z)/.354);
    return null;
  };
  function construire(){
    const m=model(low);
    const groupe=new T.Group();groupe.name='promenade-motte';
    protections(m,data,barre,low);
    table(m,groupe,data,low);
    soutenirGrotte(m,groupe,data,barre,seeded(90112),low);
    repos(m,data,barre,low);
    const ouvrage=m.finish('ouvrages-motte');
    ouvrage.traverse(o=>{
      if(!o.isMesh)return;
      if(o.name==='tissu')matiere(o,shared);
      o.castShadow=o.receiveShadow=true;
    });
    groupe.add(ouvrage);scene.add(groupe);
    return groupe;
  }
  return p=>{
    const d2=(p.x-2658)**2+(p.z-524)**2;
    if(d2<540**2)groupe??=construire();
    if(groupe)groupe.visible=d2<498**2;
    antenne.visible=d2<3300**2;
  };
}
