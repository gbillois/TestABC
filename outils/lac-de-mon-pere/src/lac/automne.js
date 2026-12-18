import * as T from 'three';
import {seeded} from './props/outils.js';
import {appui} from './berge.js';
import {weatherUniforms} from './precip.js';
import {TOUR,largeur} from './chemin.js';
import {deckAt} from './dock.js';

// Teintes en lumière linéaire. Les formations des rives sont documentées
// dans le cahier LPO de Vesoul-Vaivre (2008, p. 6). L'essence de chaque
// sujet et son avancement individuel restent estimés. Même couleur dans
// le feuillage détaillé, les cimes lointaines, leur reflet et la litière.
const teintes = {
  aulne:    [.051,.086,.036, .118,.132,.055], // feuilles encore vertes à la chute
  saule:    [.119,.149,.076, .279,.241,.084],
  peuplier: [.197,.191,.054, .444,.301,.058],
  frene:    [.084,.122,.043, .325,.263,.083],
  negundo:  [.135,.159,.048, .322,.263,.102],
  tilleul:  [.141,.159,.047, .383,.252,.047],
  cerisier: [.235,.117,.037, .373,.083,.036],
  rond:     [.105,.134,.043, .359,.209,.048],
  grand:    [.114,.123,.051, .262,.147,.053],
};
teintes['aulne-cepee']=teintes.aulne;
teintes['saule-retombant']=teintes.saule;
teintes.peuplier2=teintes.peuplier;

// Une composante commune aux sujets d'un même bosquet et une autre par
// arbre. Calcul à l'implantation pour ne pas tester l'essence par pixel.
export function teinteAutomne(nom,seed,x,z) {
  const p=teintes[nom]??teintes.grand;
  const groupe=.5+.24*Math.sin(.046*x+.029*z)+.26*Math.cos(.067*z-.021*x);
  const maturite=T.MathUtils.smoothstep(.71*seed+.29*groupe,.07,.94);
  const gain=.84+.26*((seed*13.7)%1);
  return new T.Color(...[0,1,2].map(i=>gain*(p[i]+(p[i+3]-p[i])*maturite)));
}

// Groupes de feuilles incurvées sous les vrais houppiers. Le tirage est
// attaché au tronc. Une cellule quittée et retrouvée donne le même motif.
export function sousBois(data,arbres,atlas,low) {
  const group=new T.Group();
  group.name='Feuilles au sol';
  const taille=16, limite=low?24:37, cases=new Map(),lots=new Map();
  const cle=(i,j)=>i*8192+j;
  for(const a of arbres){
    if(a.h<2.8)continue;
    const k=cle(Math.floor(a.x/taille),Math.floor(a.z/taille));
    if(!cases.has(k))cases.set(k,[]);
    cases.get(k).push(a);
  }
  // Dépôts déplacés par le vent sur les deux accotements. Évaluer
  // la proximité réelle des arbres, pour laisser les clairières libres.
  for(let i=0;i<TOUR.length;i+=2){
    const j=(i+2)%TOUR.length,x=TOUR[i],z=TOUR[i+1];
    const a=Math.floor(x/taille),b=Math.floor(z/taille);
    let proche=Infinity,voisin;
    for(let u=a-1;u<=a+1;u++)for(let v=b-1;v<=b+1;v++){
      const arbres=cases.get(cle(u,v));
      if(arbres)for(const t of arbres)if(!t.axe){
        const distance=Math.hypot(x-t.x,z-t.z)-t.rayonRendu;
        if(distance<proche){proche=distance;voisin=t;}
      }
    }
    if(proche>12)continue;
    const k=cle(a,b);
    if(!cases.has(k))cases.set(k,[]);
    cases.get(k).unshift({x,z,axe:true,dx:TOUR[j]-x,dz:TOUR[j+1]-z,
      automne:voisin.automne,demi:largeur[i/2]*.5,abri:Math.max(.09,Math.min(1,1.05-proche*.107)),seed:((i+83)*.15187)%1});
  }
  const geo=new T.PlaneGeometry(1,1,2,2);
  geo.rotateX(-Math.PI/2);
  const pts=geo.attributes.position;
  for(let i=0;i<pts.count;i++){
    const x=pts.getX(i),z=pts.getZ(i);
    pts.setY(i,.23*x*x+.14*z*z+.14*x*z);
  }
  geo.computeVertexNormals();
  const mat=new T.MeshStandardMaterial({map:atlas,roughness:.89,alphaTest:.49,alphaToCoverage:true,side:T.DoubleSide});
  const densite={value:0};
  mat.onBeforeCompile=shader=>{
    shader.uniforms.quantite=densite;
    shader.vertexShader='uniform float quantite;\n'+shader.vertexShader
      .replace('#include <uv_vertex>',`#include <uv_vertex>
        float tirage=fract(instanceColor.g*489.17+instanceColor.r*83.1);
        vMapUv.x=.25*(vMapUv.x+floor(fract(instanceColor.r*503.13)*4.));`)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        float d=distance(cameraPosition,instanceMatrix[3].xyz);
        transformed*=smoothstep(.0,.21,quantite*1.21-tirage)*(1.-smoothstep(${limite-10}.,${limite}.,d));`);
  };
  const temp=new T.Object3D(),couleur=new T.Color(),brun=new T.Color(.29,.133,.038),up=new T.Vector3(),normale=new T.Vector3();
  up.set(0,1,0);
  function creer(k,arbres){
    const max=low?680:1210;
    const lot=new T.InstancedMesh(geo,mat,max);
    lot.name='Litière de feuillus';lot.layers.set(1);
    lot.receiveShadow=true;
    let n=0;
    for(const a of arbres){
      const rnd=seeded(1+Math.floor(a.seed*1000000)),v=(a.seed*13.7)%1;
      const r=a.axe?Math.hypot(a.dx,a.dz):Math.min(9,Math.max(3.1,a.rayonRendu+2.6));
      const nombre=a.axe?Math.ceil(a.abri*r*(low?4.8:8.8)):
        Math.min(Math.ceil(max/arbres.length),Math.floor((low?5.4:9)*r*r));
      for(let j=0;j<nombre&&n<max;j++){
        const t=rnd()*Math.PI*2,l=.5+r*Math.sqrt(rnd());
        let x=a.x+Math.sin(t)*l+1.15,z=a.z+Math.cos(t)*l-.46;
        if(a.axe){
          const u=rnd(),cote=rnd()>.5?1:-1;
          const v=cote*(rnd()<.71?a.demi-.05+.44*(rnd()-.5):rnd()*a.demi)/r;
          x=a.x+a.dx*u-a.dz*v;z=a.z+a.dz*u+a.dx*v;
        }
        const voie=data.surChemin(x,z,0);
        const bord=!voie&&data.surChemin(x,z,.62);
        if((!a.axe&&voie&&rnd()<.51)||data.surRoute(x,z)&&rnd()<(a.axe?.64:.92)||data.inBuilding(x,z)||
           data.surDalle(x,z,.12)||data.niveauRiviere(x,z)!=null||deckAt(x,z)!=null)continue;
        const amas=a.axe?(rnd()<.21?6:1):bord&&rnd()<.55?4:1;
        for(let i=0;i<amas&&n<max;i++){
          const X=i?x+(rnd()-.5)*.51:x,Z=i?z+(rnd()-.5)*.51:z;
          const h=appui(data,X,Z);
          if(h<.13||data.dansBassin(X,Z,.25))continue;
          const u=h-appui(data,X+.11,Z),w=h-appui(data,X,Z+.11);
          if(Math.abs(u)+Math.abs(w)>.11)continue;
          temp.position.set(X,h+.009+.011*rnd()+i*.002,Z);
          temp.quaternion.setFromUnitVectors(up,normale.set(u,.11,w).normalize());
          temp.rotateY(rnd()*Math.PI*2);temp.rotateX((rnd()-.5)*.18);
          const s=.126+.134*rnd();
          temp.scale.set(s,s*(.63+rnd()),s*(.86+.44*rnd()));
          temp.updateMatrix();lot.setMatrixAt(n,temp.matrix);
          const c=rnd()<.73?v:rnd();
          // En séchant, les feuilles tirent vers l'ocre et le brun.
          couleur.copy(a.automne).lerp(brun,.34+.43*c).multiplyScalar(.59+.85*rnd());
          lot.setColorAt(n++,couleur);
        }
      }
    }
    lot.count=n;
    if(n){lot.computeBoundingSphere();group.add(lot);}
    lots.set(k,lot);
  }
  const voisins=[];
  function update(camera,taux) {
    densite.value=taux*(1-weatherUniforms.snowCover.value);
    group.visible=densite.value>.002&&camera.position.y<limite;
    if(!group.visible)return;
    const {x,z}=camera.position;
    const i=Math.floor(x/taille),j=Math.floor(z/taille),r=Math.ceil((limite+10)/taille);
    voisins.length=0;
    for(let b=j-r;b<=j+r;b++)for(let a=i-r;a<=i+r;a++){
      const k=cle(a,b),d=(x-(a+.5)*taille)**2+(z-(b+.5)*taille)**2;
      if(d>(limite+20)**2||!cases.has(k)||lots.has(k))continue;
      voisins.push({k,d});
    }
    voisins.sort((a,b)=>a.d-b.d);
    const fin=performance.now()+1.6;
    for(const {k} of voisins){
      creer(k,cases.get(k));
      if(performance.now()>=fin)break;
    }
    for(const [k,lot] of lots){
      const a=Math.round(k/8192),b=k-a*8192;
      if(Math.abs(i-a)>r+1||Math.abs(j-b)>r+1){group.remove(lot);lot.dispose();lots.delete(k);}
    }
  }
  return {group,update};
}
