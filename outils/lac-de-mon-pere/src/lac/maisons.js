import {normalesCompactes} from './compact.js';
// Silhouettes des rives. Relevés par bâtiment et géométrie des pans dans
// toitures-ign.js et toits.js. Les ouvertures hors vues de référence sont
// une reconstitution par travées, avec les niveaux de la BD TOPO.
import * as T from 'three';
import {relierIlots} from './tranches.js';
import {secteursFixes} from './champ.js';
import {veille,interieurGLSL} from './eclairage.js';
import {TOITURES} from './toitures-ign.js';
import {aire,longueur,interp,repere,toiture,debord} from './toits.js';

const profils=new Map(TOITURES.map(t=>[t[0],t]));
const c=h=>new T.Color(h);
const tuile=c(0x986047), anthracite=c(0x514c4c), gris=c(0x858279), creme=c(0xece7cc), ocre=c(0xd9ae73);
const blanc=c(0xecece5), pierre=c(0xbab5a8), zinc=c(0x858480), fer=c(0x444444), vitrage=c(0x495361);
const volets=[0x697b7d,0x775541,0x928775,0x6a7870,0x46525b,0xebe6d9].map(c);
const badigeon=[0xeadfc8,0xe8e5d7,0xd7cfba,0xeae6dc,0xefefeb,0xe3dac3,0xe0cbae,0xd9dad1].map(c);
const xyz=([x,z],h)=>[x,h,z];
const clamp=T.MathUtils.clamp;
const enduit=1,tuiles=2,ardoise=3,terrasse=4,vitre=5,persiennes=6,porte=7,volet=8,brique=9,garage=10;
const residence=new Set([1965,1968,2016,2028]);
// Les petits boxes sont parallèles à la voie. Leur petit côté donne
// sur le dégagement entre deux boxes, leur long côté sur la chaussée.
const boxes=new Map([[1964,1],[1966,-1],[1967,1],[1969,-1],[2015,1],[2017,-1],[2027,1],[2029,-1]]);

// Une seule matière et des groupes spatiaux, pour ne pas soumettre les
// façades de tous les quartiers à chaque passage de la caméra ou du reflet.
function materiau(){
  const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.868});
  m.shadowSide=T.BackSide;
  m.onBeforeCompile=shader=>{
    shader.uniforms.veille=veille;
    shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
      attribute vec4 pan;
      varying vec4 vPan;
      varying vec3 vPoint;`).replace('#include <begin_vertex>',`#include <begin_vertex>
      vPoint=position; vPan=pan;`);
    shader.fragmentShader=interieurGLSL+shader.fragmentShader.replace('#include <common>',`#include <common>
      varying vec4 vPan;
      varying vec3 vPoint;
      float rndMur(vec2 p){
        vec3 a=fract(vec3(p.xyx)*.1031);
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float teinteMur(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(rndMur(i),rndMur(i+vec2(1.,0.)),f.x),
                   mix(rndMur(i+vec2(0.,1.)),rndMur(i+1.),f.x),f.y);
      }`)
      .replace('#include <color_fragment>',`#include <color_fragment>
        vec2 uv=vPan.xy;
        float id=floor(vPan.z+.5),aspect=vPan.w;
        vec2 fp=fwidth(uv);
        float px=max(fp.x,fp.y);
        float lisse=.868;
        if(id==1.){
          float t=teinteMur(uv*vec2(.74,1.77));
          float f=1.-smoothstep(.02,.094,px);
          float sale=teinteMur(uv*vec2(5.,2.2));
          float pied=1.-smoothstep(.02,.64,uv.y-.18*t);
          diffuseColor.rgb*=(.9+.126*t+.057*sale+.126*(rndMur(floor(uv*96.))-.5)*f)
            *mix(1.,.683,pied);
        } else if(id==11.) {
          float trace=teinteMur(uv*vec2(4.67,2.51));
          float mouche=teinteMur(uv*67.);
          float bas=1.-smoothstep(.0,.24+.156*trace,uv.y);
          diffuseColor.rgb*=(.921+.14*trace+.187*(mouche-.5)*(1.-smoothstep(.012,.057,px)))
            *(1.-bas*(.36+.19*trace));
        } else if(id==2. || id==3.) {
          vec2 format=(id==2.?vec2(.209,.334):vec2(.319,.218));
          vec2 q=uv/format;
          q.x+=.5*mod(floor(q.y),2.);
          vec2 tu=fract(q);
          float grain=rndMur(floor(q));
          float onde=.93+.07*cos(6.283*tu.x);
          float bord=smoothstep(.011,.096,tu.y);
          float joint=smoothstep(.0,.087,tu.x);
          float relief=(.867+.237*grain)*(id==2.?onde:.982)*mix(.544,1.,bord)*mix(.731,1.,joint);
          float filtre=smoothstep(.26,1.08,max(fp.x/format.x,fp.y/format.y));
          diffuseColor.rgb*=mix(relief,.886,filtre)*(.871+.252*teinteMur(uv*.638));
          lisse=.69;
        } else if(id==4.) {
          vec2 q=abs(fract(uv*.743)-.5);
          float trace=smoothstep(.472,.5,max(q.x,q.y))*(1.-smoothstep(.08,.27,px));
          diffuseColor.rgb*=.738+.27*teinteMur(uv*1.9)-trace*.2;
        } else if(id==5.) {
          vec2 d=min(uv,1.-uv);
          vec3 n=normalize(cross(dFdx(vPoint),dFdy(vPoint)));
          vec3 r=reflect(normalize(vPoint-cameraPosition),n);
          float horiz=smoothstep(-.033,.136,r.y-.096*teinteMur(16.*r.xz));
          float ciel=.068+.3*horiz+.043*uv.y;
          float ombre=.678+.322*smoothstep(0.,.128,1.-uv.y);
          vec3 verre=vec3(.454,.604,.785)*ciel*ombre;
          float store=step(.628,aspect)*(1.-smoothstep(.13,.317,d.x));
          verre=mix(verre,vec3(.217,.205,.17),store*.58);
          vec2 e=max(.002*vec2(1.),.49*fp);
          vec2 cadre=1.-smoothstep(vec2(.064,.047)-e,vec2(.064,.047)+e,d);
          float meneau=1.-smoothstep(.021-e.x,.021+e.x,abs(uv.x-.5));
          float linteau=1.-smoothstep(.021-e.y,.021+e.y,abs(uv.y-.696));
          float s=max(max(cadre.x,cadre.y),max(meneau,linteau*step(.759,aspect)));
          vec3 fenetre=mix(verre,vec3(.729,.724,.677),s);
          diffuseColor.rgb=mix(fenetre,verre+.057,smoothstep(.154,.66,px));
          float filtre=smoothstep(.15,.64,px);
          float vitre=mix(1.-s,.716,filtre);
          totalEmissiveRadiance+=pieceEclairee(uv,aspect)*vitre*(1.-.52*store)*ombre;
          lisse=.19+.422*s;
        } else if(id==6.||id==8.||id==10.){
          float t=id==6.?12.:id==8.?19.:10.;
          float v=id==10.?uv.x:uv.y;
          float joint=smoothstep(.01,.176,fract(v*t));
          diffuseColor.rgb*=mix(.715+.285*joint,.961,smoothstep(.27,.95,px*t));
        } else if(id==7.) {
          vec2 q=min(fract(uv*vec2(1.,3.)),1.-fract(uv*vec2(1.,3.)));
          float trait=smoothstep(.016,.054,abs(min(q.x,q.y)-.116));
          diffuseColor.rgb*=mix(.58+.42*trait,1.,smoothstep(.016,.084,px));
        } else if(id==9.) {
          vec2 q=uv/vec2(.224,.082); q.x+=.5*mod(floor(q.y),2.);
          vec2 f=fract(q);
          diffuseColor.rgb*=mix(.87+.22*rndMur(floor(q))+.5*(1.-smoothstep(.014,.098,min(f.x,f.y))),
            1.,smoothstep(.04,.087,px));
        }`)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=lisse;');
  };
  return m;
}

class Ilot {
  constructor(){
    this.pos=[];this.pan=[];this.co=[];this.index=[];
    this.variante=0;
  }
  sommet(p,C,uv,id){
    this.pos.push(...p);
    this.co.push(C.r*255,C.g*255,C.b*255);
    this.pan.push(...uv,id,this.variante);
  }
  tri(a,b,c,C,id,ua,ub,uc){
    const i=this.pos.length/3;
    this.sommet(a,C,ua,id); this.sommet(b,C,ub,id); this.sommet(c,C,uc,id);
    this.index.push(i,i+1,i+2);
  }
  quad(a,b,c,d,C,id=0,l=1,h=1,v=0) {
    const i=this.pos.length/3;
    this.sommet(a,C,[0,v],id); this.sommet(b,C,[0,v+h],id);
    this.sommet(c,C,[l,v+h],id); this.sommet(d,C,[l,v],id);
    this.index.push(i,i+1,i+2,i,i+2,i+3);
  }
  // Petit volume orienté, utilisé pour les appuis, balcons et souches.
  boite(P,u,y,d,l,h,r,C,id=0) {
    const a=u-l*.5,b=u+l*.5,f=d+r*.5,g=d-r*.5;
    const A=P(a,y,f),B=P(a,y+h,f),D=P(b,y,f),E=P(b,y+h,f);
    const F=P(a,y,g),G=P(a,y+h,g),I=P(b,y,g),J=P(b,y+h,g);
    this.quad(A,B,E,D,C,id,l,h);
    this.quad(I,J,G,F,C,id,l,h);
    this.quad(F,G,B,A,C,id,r,h);
    this.quad(D,E,J,I,C,id,r,h);
    this.quad(B,G,J,E,C);
    this.quad(A,D,I,F,C);
  }
  objet(mat){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3));
    g.setAttribute('color',new T.Uint8BufferAttribute(this.co,3,true));
    g.setAttribute('pan',new T.Float32BufferAttribute(this.pan,4));
    g.setIndex(this.index);
    g.computeVertexNormals();
    g.computeBoundingBox();
    g.computeBoundingSphere();
    const mesh=new T.Mesh(g,mat);
    mesh.name='maisons-des-rives';
    return mesh;
  }
}

function cote(a,b){
  const l=longueur(a,b);
  const c=(b[0]-a[0])/l,s=(b[1]-a[1])/l;
  return (u,y,d=0)=>[a[0]+u*c+s*d,y,a[1]+u*s-c*d];
}

function couvrir(B,ring,Tt,spec){
  const {pente,couleurToit,couverture,proche,rnd,bati}=spec;
  const r=debord(ring,pente?(bati?.271:.199):.076);
  const faces=T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(...p)),[]);
  for(const ids of faces){
    Tt.pans(ids.map(i=>r[i]),(points,uv)=>{
      const p=points.map(a=>xyz(a,Tt.y(a)));
      for(let i=2;i<p.length;i++)B.tri(p[0],p[i],p[i-1],couleurToit,couverture,uv[0],uv[i],uv[i-1]);
    });
  }
  // La planche de rive suit exactement les deux pentes du pignon.
  for(let i=0;i<r.length;i++){
    const j=(i+1)%r.length;
    const b=Tt.bord(r[i],r[j]);
    for(let k=1;k<b.length;k++){
      const a=b[k-1],d=b[k],y=Tt.y(a),h=Tt.y(d);
      B.quad(xyz(a,y-.126),xyz(a,y),xyz(d,h),xyz(d,h-.126),pente?fer:zinc);
    }
    const a=ring[i],d=ring[j];
    B.quad(xyz(a,Tt.y(a)-.116),xyz(r[i],Tt.y(r[i])-.126),xyz(r[j],Tt.y(r[j])-.126),xyz(d,Tt.y(d)-.116),pierre);
    if(proche&&bati&&pente&&longueur(r[i],r[j])>3.1&&b.length===2&&Math.abs(Tt.y(r[i])-Tt.y(r[j]))<.23){
      const P=cote(r[i],r[j]),L=longueur(r[i],r[j]);
      B.boite(P,L*.5,Math.min(Tt.y(r[i]),Tt.y(r[j]))-.122,.052,L,.104,.112,zinc);
    }
  }
  if(!bati||!pente||Math.min(Tt.W,Tt.L)<2.1||spec.sansSouche)return;
  // Tester que la souche tombe sur le pan (les plans en L laissent
  // parfois le centre du rectangle englobant complètement à l'air).
  const dans=q=>{
    let oui=false;
    for(let i=0,j=ring.length-1;i<ring.length;j=i++){
      const [x,z]=ring[i],[u,v]=ring[j];
      if((z>q[1])!==(v>q[1])&&q[0]<x+(u-x)*(q[1]-z)/(v-z))oui=!oui;
    }
    return oui;
  };
  const n=spec.residence?1:Tt.L>10?2:1;
  for(let i=0;i<n;i++){
    const u=(i?-1:1)*(.285+rnd()*.293)*Tt.L,v=Tt.W*(spec.asym-.198);
    const p=Tt.monde(u,v);
    if(![[.37,.37],[-.37,.37],[-.37,-.37],[.37,-.37]].every(([x,z])=>dans([p[0]+x,p[1]+z])))continue;
    const P=cote(p,Tt.monde(u+1,v)),y=Tt.y(p),H=.877+.432*rnd();
    B.boite(P,0,y-.61,0,.543,H+.61,.442,spec.residence?creme:c(0x995640),spec.residence?enduit:brique);
    B.boite(P,0,y+H,0,.636,.085,.527,fer);
    if(proche)B.boite(P,0,y+H+.072,0,.289,.218,.221,zinc);
  }
}

function balcon(B,P,u,y,l,plein){
  const d=plein?1.37:1.04;
  B.boite(P,u,y-.189,d*.5,l,.19,d,pierre);
  const flanc=plein?.887:.34;
  B.boite(P,u,y,d-.065,l,flanc,.13,plein?ocre:blanc,enduit);
  B.boite(P,u,y+1.01,d-.058,l+.017,.05,.093,fer);
  for(const j of [-1,1]){
    B.boite(P,u+j*(l-.132)*.5,y,d*.5,.135,flanc,d,plein?ocre:blanc,enduit);
    B.boite(P,u+j*(l-.11)*.5,y+flanc,d-.091,.057,1.013-flanc,.054,fer);
    B.boite(P,u+j*(l-.11)*.5,y+1.01,d*.5,.048,.048,d,fer);
  }
  if(!plein)for(let k=1;k<10;k++)B.boite(P,u+l*(k/10-.5),y+flanc,d-.06,.032,1.011-flanc,.032,fer);
}

function murs(B,ring,Tt,spec) {
  const {sol,couleur,menuiserie,niveaux,proche,rnd,bati,residence:res,loggias}=spec;
  const solBas=sol-.81;
  for(let i=0;i<ring.length;i++){
    const a=ring[i],b=ring[(i+1)%ring.length],L=longueur(a,b);
    const P=cote(a,b), bord=Tt.bord(a,b);
    const y0=Math.min(...bord.map(Tt.y))-.048;
    const H=y0-sol;
    const frontal=(b[0]-a[0])>L*.9;
    const mur=(l,r,h1,h2,co=couleur,pat=enduit,d=0)=>{
      if(r-l<.0005||h2-h1<.0005)return;
      B.quad(P(l,h1,d),P(l,h2,d),P(r,h2,d),P(r,h1,d),co,pat,r-l,h2-h1,h1-sol);
    };
    const plancher=sol+Math.min(.283,H*.11);
    mur(0,L,solBas,plancher,pierre,11);
    if(proche&&L>1.3){
      B.boite(P,L*.5,plancher-.042,.014,L-.021,.041,.096,pierre);
    }
    // L'élévation sous rampant est découpée aux mêmes changements de
    // pente que le toit. Conserver les fenêtres des combles aménagés.
    for(let k=1;k<bord.length;k++){
      const p=bord[k-1],q=bord[k],h1=Tt.y(p)-.017,h2=Tt.y(q)-.017;
      B.quad(xyz(p,y0),xyz(p,h1),xyz(q,h2),xyz(q,y0),couleur,enduit,longueur(p,q),Math.max(h1,h2)-y0,y0-sol);
    }
    const sommet=bord.find(p=>Tt.y(p)>y0+2.01);
    if(bati&&sommet&&L>4.5&&!res) {
      const t=longueur(a,sommet),f=clamp(t,.87,L-.87);
      if(Math.min(Tt.y(interp(a,b,(f-.573)/L)),Tt.y(interp(a,b,(f+.573)/L)))>y0+1.59){
        B.quad(P(f-.455,y0+.338,.034),P(f-.455,y0+1.49,.034),P(f+.455,y0+1.49,.034),P(f+.455,y0+.338,.034),vitrage,vitre);
        if(proche)B.boite(P,f,y0+.281,.058,1.026,.061,.14,pierre);
      }
    }
    // Éviter les fausses ouvertures sur les petits retours, souches
    // rapportées, segments de mitoyenneté et garages minuscules.
    const petiteAnnexe=!bati&&!spec.residence&&L>2.91&&L<7.2&&i===0&&H>=2.28&&H<4.2;
    if(H<2.14||L<2.13||(!bati&&!petiteAnnexe&&!spec.local)){
      mur(0,L,plancher,y0);
      continue;
    }
    const etages=clamp(niveaux,1,Math.max(1,Math.floor(H/2.278)));
    const n=petiteAnnexe?1:clamp(Math.round(L/(spec.local?4.37:3.48)),1,23);
    const pas=L/n,hauteur=H/etages;
    const porteFace=i===spec.entree;
    const style=res?0:spec.style;
    const loge=spec.loges?.[i];
    if(proche&&bati&&L>5.413){
      const bas=sol-.143,h=y0-bas;
      B.boite(P,.236,bas,.073,.081,h,.094,zinc);
      B.boite(P,.236,bas,.071,.104,.818,.112,fer);
      B.boite(P,.236,y0-.304,.164,.094,.116,.324,zinc);
    }
    // Sur les façades proches, chaque ouverture ferme réellement un
    // trou dans le mur et laisse voir l'épaisseur des tableaux.
    for(let k=0;k<etages;k++){
      const f=sol+k*hauteur;
      const bas=k?f:plancher;
      const haut=f+hauteur;
      for(let j=0;j<n;j++){
        const debut=j*pas,fin=debut+pas;
        const surBalcon=k>0 && loge>=debut && loge<fin;
        const centre=surBalcon?clamp(loge,debut+1.032,fin-1.032):debut+.5*pas;
        const porteI=porteFace&&!k&&j===Math.floor(n/2);
        const terrasse=loggias&&k>0&&pas>2.85&&(j+k)%3!==0&&L>5.4&&proche;
        const grande=terrasse||surBalcon||spec.local;
        const vertical=res&&frontal&&j===n-1;
        const l=Math.min(pas-.593,petiteAnnexe?2.54:vertical?.676:grande?1.942:porteI?1.052:res?1.51:spec.largeur);
        const v=vertical?f+.539:terrasse||porteI||petiteAnnexe||surBalcon?f+.293:f+Math.min(.848,hauteur*.288);
        const h=Math.min(haut-.276,v+(porteI||terrasse||petiteAnnexe?2.069:vertical?1.615:grande?1.547:1.369));
        const l0=centre-l/2,l1=centre+l/2;
        const co=vertical?ocre:couleur;
        if(!porteI&&!grande&&!res&&rnd()<.104&&n>1){
          mur(debut,fin,bas,haut,co);
          continue;
        }
        mur(debut,l0,bas,haut);
        mur(l1,fin,bas,haut);
        mur(l0,l1,bas,v,co);
        mur(l0,l1,h,haut,co);
        const r=proche?-.131:0;
        const pat=petiteAnnexe?garage:porteI?porte:vitre;
        B.variante=rnd();
        B.quad(P(l0,v,r),P(l0,h,r),P(l1,h,r),P(l1,v,r),porteI?menuiserie:petiteAnnexe?blanc:vitrage,pat);
        if(!proche)continue;
        B.quad(P(l0,v,0),P(l0,h,0),P(l0,h,r),P(l0,v,r),pierre);
        B.quad(P(l1,v,r),P(l1,h,r),P(l1,h,0),P(l1,v,0),pierre);
        B.quad(P(l0,h,0),P(l0,h,r),P(l1,h,r),P(l1,h,0),gris);
        B.boite(P,centre,v-.082,-.006,l+.127,.084,.269,pierre);
        if(porteI){
          B.boite(P,centre,h+.071,.258,l+.444,.087,.646,fer);
          B.boite(P,l1-.174,v+1.086,-.076,.164,.028,.095,zinc);
          continue;
        }
        if(surBalcon)balcon(B,P,loge,v-.047,3.271,false);
        else if(terrasse)balcon(B,P,centre,v-.047,pas*.863,true);
        else if(style===1&&l*2.13+.21<pas){
          for(const e of [-1,1]){
            const u=centre+e*(l*.75+.043);
            B.boite(P,u,v,.052,l*.51,h-v,.058,menuiserie,persiennes);
          }
        } else if(style===2){
          const d=(h-v)*(.112+.596*rnd()**3);
          B.quad(P(l0,h-d,-.036),P(l0,h,-.036),P(l1,h,-.036),P(l1,h-d,-.036),blanc,volet,l,d);
        }
      }
    }
  }
}

// Plan de chaque corps de bâtiment décalé dans le repère du faîtage.
// On conserve le contour source pour toutes les collisions.
function rectangle(cx,cz,angle,u0,u1,v0,v1){
  const c=Math.cos(angle),s=Math.sin(angle);
  const p=(u,v)=>[cx+c*u-s*v,cz+s*u+c*v];
  return [p(u0,v0),p(u1,v0),p(u1,v1),p(u0,v1)];
}

function construire(B,ring,spec){
  if(aire(ring)<0)ring=ring.slice().reverse();
  if(Math.abs(aire(ring))<.09)return;
  const t=toiture(ring,spec);
  murs(B,ring,t,spec);
  couvrir(B,ring,t,spec);
}

// Quatre petits immeubles le long du chemin sud. Les deux pavillons
// d'extrémité portent chacun une terrasse côté jardin. Au centre, la
// toiture est décalée de 6,8 m (orthophoto et photo de l'agglomération).
function pavillons(B,index,ring,spec){
  const a=.015, {monde}=repere(ring,a),[x,z]=monde(0,0);
  const e=index===1965||index===2028?1:-1;
  const corps=(l,r,u,v,opts={})=>{
    const f=rectangle(x,z,a,e*l,e*r,u,v);
    construire(B,f,{...spec,residence:true,loggias:false,bati:true,entree:-1,couleur:creme,angle:a+Math.PI/2,
      pente:.638,croupe:0,asym:0,haut:9.33,niveaux:3,couverture:ardoise,couleurToit:anthracite,...opts});
  };
  corps(.127,6.943,-7.296,7.296,{entree:e>0?1:3});
  corps(-3.64,.127,-7.296,7.296,{pente:0,haut:4.19,couverture:terrasse,couleurToit:gris,niveaux:1,sansSouche:true});
  for(const k of [-1,1]) {
    const d=k<0?-14.921:7.31;
    corps(-6.895,.108,d,d+7.61);
    const q=k<0?-18.327:14.921;
    const front=rectangle(x,z,a,e>0?-6.895:-.108,e>0?.108:6.895,q,q+3.4);
    construire(B,front,{...spec,residence:true,couleur:creme,pente:0,couverture:terrasse,couleurToit:pierre,haut:spec.sol+2.94,niveaux:1,bati:false,entree:-1});
    for(let i=0;i<4;i++){
      const A=front[i],D=front[(i+1)%4],P=cote(A,D),l=longueur(A,D);
      B.boite(P,l/2,spec.sol+2.94,0,l,.914,.127,ocre,enduit);
      B.boite(P,l/2,spec.sol+3.854,0,l+.033,.047,.155,fer);
    }
  }
}

// Les petits volumes bas des deux cours du sud portent un acrotère,
// une retombée de zinc et une porte en retrait. La largeur des tableaux
// s'adapte aux quatre coins du relevé cadastral.
function boxCour(B,ring,sol,sens) {
  const f=aire(ring)<0?ring.slice().reverse():ring;
  const plafond=sol+2.493;
  const facades=f.map((a,i)=>{
    const b=f[(i+1)%f.length];
    return {P:cote(a,b),l:longueur(a,b),ouvrant:sens*(a[0]-b[0])>2.6};
  });
  for(const {P,l,ouvrant} of facades) {
    const u=l/2;
    const retrait=l>5?.096:0;
    if(ouvrant) {
      for (const k of [-1,1]) {
        B.boite(P,u+k*(u+1.273)/2,sol-.47,-.121,u-1.273,2.671,.242,creme,enduit);
        B.boite(P,u+k*1.257,sol-.056,-.085,.052,2.244,.065,zinc);
      }
      B.boite(P,u,sol+2.201,-.121,l,.292,.242,creme,enduit);
      B.boite(P,u,sol-.167,-.151,2.544,2.363,.071,blanc,garage);
      B.boite(P,u,sol+.916,-.078,.069,.086,.084,fer);
      B.boite(P,u,sol+.986,-.044,.254,.038,.051,fer);
      B.boite(P,u,sol-.12,.048,2.563,.15,.41,pierre);
    } else {
      B.boite(P,u,sol-.47,-.121,l-retrait,.673,.242,pierre);
      B.boite(P,u,sol+.203,-.121,l-retrait,2.29,.242,creme,enduit);
      if(l>5) {
        // Souche de descente contre le mur, coude supérieur et deux
        // petites grilles d'aération sous le bandeau.
        B.boite(P,.213,sol-.118,.058,.081,2.613,.084,zinc);
        B.boite(P,.213,sol-.125,.054,.112,.51,.121,fer);
        for(const v of [.207,.793]) {
          B.boite(P,v*l,sol+1.839,.024,.493,.276,.058,pierre);
          for(let j=0;j<5;j++)B.boite(P,v*l,sol+1.879+j*.045,.055,.426,.022,.031,fer);
        }
      }
    }
    B.boite(P,u,plafond,-.082,l-retrait,.166,.18,ocre,enduit);
    B.boite(P,u,plafond+.166,-.082,l+.049-retrait,.055,.234,zinc);
  }
  B.quad(...[f[0],f[3],f[2],f[1]].map(p=>xyz(p,plafond+.015)),gris,terrasse,3.3,5.86);
}

// Au droit de l'anse, l'emprise de 82 sommets englobe trois ensembles
// et les liaisons plus basses. Découpage d'après les lignes du MNH.
function residenceAnse(B,spec){
  const a=-58*Math.PI/180;
  const volumes=[
    [-52.93,-45.745,-19.26,-9.285,9.37],[-45.745,-37.26,-21.24,-2.065,12.77],
    [-37.26,-33.114,-17.94,-2.065,12.76],[-33.114,-24.702,-17.94,1.184,12.76],
    [-24.702,-17.549,-10.709,-.664,12.58],[-17.549,-10.394,-3.641,6.352,12.6],
    [-10.394,-1.937,-5.665,13.521,13.83],[-1.937,2.185,-2.279,13.521,13.83],
    [2.185,10.577,-2.279,16.817,13.83],[10.577,24.859,4.92,14.921,9.26],
    [24.859,33.261,-2.258,16.911,12.63],[33.261,37.357,-2.258,13.634,12.63],
    [37.357,45.91,-5.392,13.634,12.63],[45.91,53.174,-3.34,6.589,9.28],
  ];
  // Petites saillies de 3,3 × 1,4 m de la BD TOPO. Chaque pile de
  // balcons est rattachée à l'aile correspondante et à ses portes-fenêtres.
  const coteLac=[-47.75,-41.7,-35.6,null,null,-12.43,-6.38,-.2,null,null,26.67,35.67,41.96,48.15];
  const coteRue=[null,null,-34.86,-28.64,-22.67,null,null,.5,6.61,12.71,28.76,35.,null,null];
  for(const [i,[u,v,l,r,h]] of volumes.entries()){
    // Faîtage parallèle aux grandes lignes de chaque aile. Décaler
    // l'égout du raccord pour éviter deux pans exactement superposés.
    const petit=v-u<4.4;
    const f=rectangle(-267,342,a,u,v,l,r);
    construire(B,f,{...spec,angle:a,pente:petit?.413:(r-l>14?.392:.596),croupe:0,asym:0,
      haut:petit?h-.33:h,couleur:creme,couverture:ardoise,couleurToit:anthracite,niveaux:h<11?3:5,
      loggias:false,sansSouche:petit,style:2,entree:-1,largeur:1.366,
      loges:{0:coteLac[i]==null?-1:coteLac[i]-u,2:coteRue[i]==null?-1:v-coteRue[i]}});
  }
}

export function quartiers(data,echantillon,low=false) {
  const lots=new Map();
  function ajouter(index,b,ring){
    // Deux retours triangulaires font moins de 2 m² et n'ont donc pas
    // de profil de toiture. Comme les autres saillies de l'anse, ils
    // sont déjà compris dans les garde-corps de residenceAnse.
    if(index>=2041 && index<=2061 && Math.abs(aire(ring))<7 &&
        ring.every(([x,z])=>x>-313&&x< -230&&z>295&&z<377))return true;
    const t=profils.get(index);
    // Un nouveau bake peut réordonner les polygones. Ne jamais reporter
    // les cotes d'une autre maison sur la base de l'indice seul.
    if(!t||t[1]!==b.r[0][0]||t[2]!==b.r[0][1])return false;
    ring=ring.filter((p,i)=>longueur(p,ring[(i+1)%ring.length])>.018);
    if(ring.length<3)return false;
    const surface=Math.abs(aire(ring));
    const [,,,angle,croupe,asym,pente,haut,dist,erreur,etages,matiere]=t;
    let seed=7363+index*11;
    const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
    const rep=repere(ring,angle),[x,z]=rep.monde(0,0);
    const cle=Math.floor(x/141)*65536+Math.floor(z/141);
    if(!lots.has(cle))lots.set(cle,new Ilot());
    const B=lots.get(cle);
    const sol=Math.min(...ring.map(p=>data.heightAt(...p)));
    const local=b.u==='Industriel'||b.u==='Commercial et services'||b.u==='Sportif';
    const bati=!local&&surface>31&&b.u!=='Annexe'&&(b.u==='Résidentiel'||b.h>3.74);
    const proche=dist<124 && surface>22;
    const base=erreur>=0?haut:b.h+Math.max(sol-.33,b.z);
    const refait=erreur<0&&bati&&surface<566;
    const cible=b.hmax?b.hmax-data.meta.waterLevel:base+2.4;
    const penteEstimee=clamp((cible-base)/Math.max(2.4,rep.W),0,.821);
    const p=refait?penteEstimee>.182?penteEstimee:0:pente;
    const toit=echantillon(x,z,new T.Color());
    // L'orthophoto renseigne la couleur et la BD TOPO le matériau.
    // Les tuiles peuvent être anthracite. Ne pas rougir tout le quartier.
    const rouge=toit.r-toit.b>.033 && toit.r>1.111*toit.g;
    const ardoises=!rouge&&(matiere===1||matiere===40||toit.r+toit.g+toit.b<.336);
    const pig=p>0?(ardoises?anthracite:rouge?tuile:c(0x75635c)):gris;
    const spec={
      sol,angle,croupe:refait&&rep.L>8&&rep.W>5?1:croupe,asym,pente:p,
      haut:Math.max(sol+1.963,base),rnd,bati,proche,local,
      niveaux:clamp(etages||Math.round((base-sol)/2.785),1,7),
      couleur:badigeon[Math.floor(rnd()*badigeon.length)],menuiserie:volets[Math.floor(rnd()*volets.length)],
      couleurToit:pig.clone().lerp(toit,.18).multiplyScalar(.869+.247*rnd()),
      couverture:p>0?(ardoises?ardoise:tuiles):terrasse,
      largeur:1.052+.398*rnd(),style:Math.floor(3*rnd()),loggias:bati&&b.h>8&&surface>158,
      entree:ring.reduce((j,p,i)=>longueur(p,ring[(i+1)%ring.length])>longueur(ring[j],ring[(j+1)%ring.length])?i:j,0),
    };
    if(residence.has(index))pavillons(B,index,ring,spec);
    else if(boxes.has(index))boxCour(B,ring,sol,boxes.get(index));
    else if(index===1987)residenceAnse(B,spec);
    else construire(B,ring,spec);
    return true;
  }
  function ajouterAuGroupe(groupe){
    const mat=materiau(),ilots=[];
    for(const cle of Array.from(lots.keys()).sort((a,b)=>a-b)){
      const B=lots.get(cle);
      if(B.pos.length)ilots.push(B.objet(mat));
      lots.delete(cle);
    }
    if(low)for(const o of ilots)normalesCompactes(o.geometry);
    relierIlots(ilots.map(o=>o.geometry));
    secteursFixes(ilots);
    for(const o of ilots)groupe.add(o);
  }
  return {ajouter,ajouterAuGroupe};
}
