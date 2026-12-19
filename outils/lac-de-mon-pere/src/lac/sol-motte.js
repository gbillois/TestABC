// Une seule peau pour la prairie, les sentiers et le parvis. Aucun plan
// supplémentaire sur la pente. La végétation relit le même masque que le sol.
import * as T from 'three';
import {traces,ouest,nord,cote} from './relief-motte.js';
import {weatherUniforms} from './precip.js';
import {soilGLSL} from './soil.js';

function chemins(low){
  const n=low?1152:1728, t=n/cote;
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=n;
  const c=canvas.getContext('2d');
  c.fillStyle='#000';c.fillRect(0,0,n,n);
  c.setTransform(t,0,0,t,-t*ouest,-t*nord);
  c.lineCap=c.lineJoin='round';
  function tracer(ligne,couleur,largeur=0){
    c.beginPath();
    for(const [x,z] of ligne)c.lineTo(x,z);
    if(largeur===0){c.closePath();c.fillStyle=couleur;c.fill();}
    else{c.strokeStyle=couleur;c.lineWidth=largeur;c.stroke();}
  }
  // Rouge : stabilisé et gravier. Vert : vieil enrobé. Bleu : fauche.
  tracer(traces.prairie,'#00f');
  for(const piste of traces.sentiers)tracer(piste,'#b00',1.31);
  tracer(traces.piste,'#d00',2.08);
  tracer(traces.grotte,'#c00',1.79);
  tracer(traces.calvaire,'#f00',2.17);
  tracer(traces.enrobe,'#0f0',3.09);
  tracer(traces.acces,'#f00',2.78);
  tracer(traces.parvis.filter((p,i)=>i!==8&&i!==9),'#f00');
  tracer([[2655,540.08],[2655,543.28]],'#e00',3.65);
  tracer(traces.relais,'#f00');
  tracer(traces.relais,'#c00',1.75);
  const texture=new T.CanvasTexture(canvas);
  texture.anisotropy=4;
  const pixels=c.getImageData(0,0,n,n).data;
  const k=(x,z)=>4*(Math.floor(t*(x-ouest))+n*Math.floor(t*(z-nord)));
  function herbe(x,z){
    const i=k(x,z);
    return pixels[i]+pixels[i+1]>43?null:pixels[i+2]>100?.43:1;
  }
  return {texture,herbe};
}

function matiere(data,shared,ortho,low){
  const m=new T.MeshStandardMaterial({roughness:.97});
  let plan=null;
  const reseau={value:null};
  // Le plan local et ses lectures CPU restent absents pendant la promenade
  // au bord du lac. Il est préparé avant d'arriver en vue du sommet.
  function preparer(){
    if(!plan){
      plan=chemins(low);
      reseau.value=plan.texture;
      data.motte.herbe=plan.herbe;
    }
  }
  m.onBeforeCompile=sh=>{
    Object.assign(sh.uniforms,{
      solMotte:reseau,solVesoul:{value:ortho},saison:weatherUniforms.saison,
      soilMap:shared.soilMap,gritMap:shared.gritMap
    });
    sh.vertexShader=sh.vertexShader
      .replace('#include <common>',`#include <common>
        attribute float taillis;
        varying vec3 vMotte; varying float vAltitude;`)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vAltitude=position.y;vMotte=vec3(position.xz-vec2(${ouest}.,${nord}.),taillis);`);
    sh.fragmentShader=sh.fragmentShader
      .replace('#include <common>',`#include <common>
        varying vec3 vMotte; varying float vAltitude;
        uniform sampler2D solMotte,solVesoul,gritMap;
        uniform vec4 saison;
        float grainMotte=0.;
        float th(vec2 p){
          vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
          q+=dot(q,q.yzx+33.33);
          return fract((q.x+q.y)*q.z);
        }
        ${soilGLSL}`)
      .replace('#include <color_fragment>',`#include <color_fragment>
        vec2 st=vMotte.xy,xz=st+vec2(${ouest}.,${nord}.);
        vec2 b=min(st,${cote}.-st);
        vec3 loin=texture2D(solVesoul,(vec2(xz.x,-xz.y)+vec2(2000.,2250.))/vec2(5800.,4200.)).rgb;
        float fade=smoothstep(0.,18.,min(b.x,b.y));
        float boite=length(vViewPosition);
        float lum=dot(loin,vec3(.3,.59,.11));
        loin=max(mix(vec3(lum),loin,1.34),vec3(.0))*1.12;
        float ombre=vMotte.z;
        // Feuillus vus de loin. Éliminer la composante violacée des
        // anciennes ombres portées de l'ortho dans le sous-bois.
        vec3 total=mix(loin,vec3(.054,.065,.028)*(.68+2.55*lum),ombre*.86*fade);
        if(boite<620.){
          vec4 plaques=texture2D(soilMap,st*.034);
          vec4 taupe=texture2D(soilMap,st*.182+plaques.xy*.085);
          vec3 grain=texture2D(gritMap,st*.267).rgb;
          vec3 fin=texture2D(gritMap,st*vec2(.788,.846)+taupe.gr*.029).rgb;
          vec2 uv=vec2(0.,1.)+(st+(taupe.xy-.5)*.51)*vec2(1.,-1.)/${cote}.;
          vec3 mat=texture2D(solMotte,uv).rgb;
          float herbes=smoothstep(.22,.85,plaques.b*.68+taupe.g*.32);
          vec3 gazon=mix(vec3(.103,.158,.046),vec3(.201,.239,.088),herbes);
          gazon=mix(gazon,vec3(.17,.142,.073),saison.z*.48+saison.w*.85);
          gazon=mix(gazon,vec3(.294,.219,.119),mat.b*(.25+.46*saison.y+.24*plaques.g));
          gazon*=.63+.38*taupe.r+.38*fin.b+.12*grain.x;
          vec3 feuilles=mix(vec3(.06,.069,.023),vec3(.108,.077,.032),plaques.r*.71+.29*saison.z);
          vec3 champ=mix(gazon,feuilles*(.47+taupe.g*.65),ombre);
          float enrobe=smoothstep(.13,.82,mat.g);
          float calcaire=smoothstep(.11,.93,mat.r);
          vec3 rue=mix(vec3(.152,.136,.122),vec3(.192,.175,.157),taupe.g);
          rue*=.72+.41*grain.r+.2*grain.b-.44*grain.g;
          vec3 chemin=mix(vec3(.30,.213,.137),vec3(.538,.452,.335),smoothstep(.59,.99,mat.r));
          chemin*=.65+.29*taupe.r+.4*grain.b+.17*fin.r;
          float aa=length(fwidth(st));
          float force=(1.-smoothstep(.012,.063,aa))*calcaire;
          if(force>.001){
            vec3 caillou=clasts(st*24.,grain,aa*24.);
            chemin*=1.+force*((caillou.y-.5)*.41+.19*(caillou.x-.5));
            grainMotte=.0036*caillou.z*force;
          }
          // En forte pente, une projection horizontale étire un brin sur
          // plusieurs mètres. Lire le sol dans le plan du talus avec du
          // calcaire et de la mousse dans les parties à découvert.
          vec3 pos=vec3(xz.x, vAltitude, xz.y);
          vec3 n=abs(normalize(cross(dFdx(pos),dFdy(pos))));
          float roche=1.-smoothstep(.42,.85,n.y+(taupe.g-.5)*.49);
          if(roche>.001){
            vec2 mur=vec2(n.x>n.z?st.y:st.x,vAltitude*1.27);
            vec4 r=texture2D(soilMap,mur*.236+plaques.xy*.12);
            vec3 f=texture2D(gritMap,mur*.247).rgb;
            vec3 face=mix(vec3(.096,.117,.037),vec3(.29,.261,.2),smoothstep(.36,.64,r.r));
            champ=mix(champ,face*(.39+.65*f.r+.45*r.b),roche);
          }
          vec3 proche=mix(mix(champ,rue,enrobe),chemin,calcaire*(1.-roche));
          grainMotte+=(1.-smoothstep(.013,.083,aa))*(.0017*grain.b+.0012*fin.b+
            .009*taupe.g*(1.-max(calcaire,enrobe)));
          proche*=(1.-.49*ombre)*(.77+.3*plaques.g+.19*plaques.b);
          total=mix(total,proche,fade*(1.-smoothstep(220.,600.,boite)));
        }
        diffuseColor.rgb=total;`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        normal=surfaceBump(normal,-vViewPosition,grainMotte);`);
  };
  m.customProgramCacheKey=()=>'sol-motte-1';
  return {m,preparer};
}

function geom(motte,loin){
  const n=loin?73:145;
  const centre=loin?0:241;
  const count=n*n+centre*centre;
  const pos=new Float32Array(count*3),taillis=new Uint8Array(count);
  const Index=count>65535?Uint32Array:Uint16Array;
  const index=new Index(6*((n-1)**2+(loin?0:240**2-60**2)));
  let p=0,k=0;
  function grille(g,pas,taille,marge){
    for(let j=0;j<taille;j++)for(let i=0;i<taille;i++){
      const x=ouest+marge+pas*i,z=nord+marge+pas*j,a=p++;
      const l=(i+j*g.n)*(loin?2:1);
      pos[3*a]=x;pos[3*a+1]=loin?motte.hauteur(x,z):g.y[l];pos[3*a+2]=z;
      taillis[a]=g.sousBois[l];
      if(i===taille-1||j===taille-1||
        (pas===2&&i>=42&&i<102&&j>=42&&j<102))continue;
      index[k++]=a;index[k++]=a+taille;index[k++]=a+1;
      index[k++]=a+1;index[k++]=a+taille;index[k++]=a+taille+1;
    }
  }
  grille(motte.flanc,loin?4:2,n,0);
  if(!loin)grille(motte.sommet,.5,241,84);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(pos,3));
  g.setAttribute('taillis',new T.BufferAttribute(taillis,1,true));
  g.setIndex(new T.BufferAttribute(index,1));
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}

export function reliefMotte(data,group,shared,ortho,low){
  const {m,preparer}=matiere(data,shared,ortho,low);
  const fond=geom(data.motte,true),mesh=new T.Mesh(fond,m);
  let detail=null;
  mesh.name='La Motte • relief et chemins';
  mesh.receiveShadow=true;
  group.add(mesh);
  return p=>{
    const d=Math.hypot(p.x-2658,p.z-524,p.y-152);
    if(d<858)preparer();
    if(d<(mesh.geometry===fond?385:422)){
      detail??=geom(data.motte,false);
      mesh.geometry=detail;
    }else mesh.geometry=fond;
  };
}
