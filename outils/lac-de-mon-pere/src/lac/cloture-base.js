// Enceinte terrestre du club. Les murs des hangars tiennent lieu de
// clôture. Les raccords sous les houppiers sont estimés. Les mises à
// l'eau et le chemin de tour du lac restent dégagés.
import * as T from 'three';
import {versJeu} from './basevoile.js';
import {model} from './models.js';
import {nord as a,sud as d,parc,refoulement,largeur,centre} from './entree-voile.js';

const acier=0x5c686b, hauteur=1.62;
const milieu=(a,b)=>a.map((v,k)=>(v+b[k])/2);

export function grillage(pos,uv) {
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.computeVertexNormals();
  const mat=new T.MeshStandardMaterial({color:0x515c60,roughness:.48,metalness:.27,
    transparent:true,depthWrite:false,side:T.DoubleSide});
  mat.forceSinglePass=true;
  // Fils de 4 mm. En dessous du pixel on intègre la couverture des
  // mailles au lieu de faire clignoter une succession de barreaux.
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 maille;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\n maille=uv;');
    shader.fragmentShader='varying vec2 maille;\n'+shader.fragmentShader
      .replace('#include <alphamap_fragment>',`
        vec2 periode=vec2(.055,.175);
        vec2 largeur=.0042/periode;
        vec2 q=maille/periode, px=max(vec2(.0001),fwidth(q));
        vec2 t=max(px,largeur);
        vec2 f=(1.-smoothstep(.15*t,.8*t,abs(fract(q+.5)-.5)))*largeur/t;
        f=mix(f,largeur,smoothstep(.35,1.,px));
        diffuseColor.a=1.-(1.-f.x)*(1.-f.y);
      `);
  };
  const mesh=new T.Mesh(geo,mat);
  mesh.name='mailles-galvanisees';
  return mesh;
}

export function clotureBase(data, portes) {
  const pos=[], uv=[], b=model(), troncons=[], poteaux=new Set();
  const sol=(x,z)=>Math.max(-.12,data.groundAt(x,z),data.surfaceAt(x,z));
  function poteau([x,z],fort=false) {
    const id=x.toFixed(2)+'/'+z.toFixed(2);
    if (poteaux.has(id)) return;
    poteaux.add(id);
    const r=fort?.122:.064, y=sol(x,z), h=hauteur+(fort?.15:.04);
    b.box([x,y+h/2-.08,z],[r,h+.16,r],acier);
    b.box([x,y+h,z],[r+.014,.032,r+.014],0x384043);
    b.box([x,y-.018,z],[r+.09,.15,r+.09],0x928e84);
  }
  function panneaux(...p) {
    for(let i=1;i<p.length;i++){
      const [x,z]=p[i-1], dx=p[i][0]-x, dz=p[i][1]-z;
      const L=Math.hypot(dx,dz), n=Math.ceil(L/2.42);
      troncons.push([x,z,dx,dz,1/(L*L)]);
      let a;
      for (let j=0;j<=n;j++){
        const u=x+dx*j/n,v=z+dz*j/n,y=sol(u,v);
        const q=[u,y,v,L*j/n];
        poteau([u,v],j===0||j===n);
        if (a) {
          for (const h of [.128,1.21,hauteur-.017]) b.cylinder([a[0],a[1]+h,a[2]],[u,y+h,v],h===1.21?.008:.015,acier,'trim',6);
          for(const [w,h] of [[a,.072],[q,.072],[q,hauteur],[a,.072],[q,hauteur],[a,hauteur]]) {
            pos.push(w[0],w[1]+h,w[2]); uv.push(w[3],h);
          }
        }
        a=q;
      }
    }
  }
  function grille(hinge,end,dedans,nom) {
    const y=Math.max(...[hinge,milieu(hinge,end),end].map(p=>sol(...p)));
    portes.push({hinge,end,dedans,nom,y,style:'grille',hauteur:hauteur-.08,angle:1.55});
    poteau(hinge,true); poteau(end,true);
  }
  function eau([x,z],dx,dz) {
    // Arrêter le dernier poteau juste après la ligne d'eau visible.
    for (let i=0;i<100 && data.groundAt(x,z)>-.17;i++) { x+=.24*dx; z+=.24*dz; }
    return [x,z];
  }
  const y=Math.max(...[a,d,centre,refoulement].map(q=>sol(...q)));
  portes.push({hinge:a,end:d,dedans:parc(0,2),nom:'grille-base',y,style:'portail-club',hauteur:1.635});
  const point=(s,r,h)=>{
    const [x,z]=parc(s,r);
    return [x,y+h,z];
  };
  for(const s of [-.045,largeur+.085]) {
    const reception=s<0;
    poteaux.add(parc(reception?0:largeur).map(v=>v.toFixed(2)).join('/'));
    b.box(point(s,0,.776),[.135,1.975,.135],reception?0xf9f6e8:0x31564f);
    b.box(point(s,0,1.771),[.151,.034,.151],0x52605c);
    b.box(point(s,0,.02),[.239,.045,.244],0x5d6460);
    b.box(point(s,.15,1.73),[.12,.047,.373],0x6a7774);
    for(const r of [.107,.25])b.cylinder(point(s,r,1.547),point(s,r,1.717),.025,0x444a47,'trim',9);
  }
  for(const [h,r,c] of [[-.007,.026,0x777871],[.009,.008,0xb7b8ab]])
    b.cylinder(point(-.05,.179,h),point(largeur*2+.23,.179,h),r,c,'trim',8);
  b.box(point(2*largeur+.26,.179,.088),[.132,.19,.138],0x3f4545);
  panneaux(a,versJeu(1.35,15.1),versJeu(11.9,15.1),versJeu(12.62,13.04));
  const sud=versJeu(-19.48,-9.6);
  panneaux(d,refoulement,versJeu(-19.48,7.5),sud,eau(sud,.798,.602));
  for(const [p,q] of [[d,refoulement],[refoulement,versJeu(-19.48,7.5)],[versJeu(-19.48,7.5),sud]]) {
    for(const t of [0,1]){
      const f=t?.84:.16,x=p[0]*(1-f)+q[0]*f,z=p[1]*(1-f)+q[1]*f;
      const [u,v]=t?q:p;
      b.cylinder([u,sol(u,v)+1.3,v],[x,sol(x,z)+.024,z],.024,acier,'trim',8);
    }
  }
  grille(versJeu(37.96,13.14),versJeu(43.44,13.14),versJeu(40.65,5),'grille-ateliers');
  const nord=[-707.2,-349.9], haut=[-702.6,-346.65], anse=[-719.2,-382.1];
  grille(nord,haut,[-698,-356],'grille-nord');
  panneaux(versJeu(51.68,37.75),haut);
  panneaux(nord,[-715.9,-370.3],anse,eau(anse,.16,-1));
  const group=b.finish('cloture-base');
  for(const m of group.children) m.castShadow=m.receiveShadow=true;
  group.add(grillage(pos,uv));
  function bloque(x,z) {
    if(x< -728 || x> -672 || z< -412 || z> -243) return false;
    for(const [ax,az,dx,dz,inv] of troncons) {
      const t=T.MathUtils.clamp(((x-ax)*dx+(z-az)*dz)*inv,0,1);
      if((x-ax-dx*t)**2+(z-az-dz*t)**2<.285**2)return true;
    }
    return false;
  }
  return {group,bloque};
}
