// Prés du Breuil. Huit silhouettes de graminées dessinées au chargement.
// Pas de panneau orienté vers le joueur. Les plans restent plantés dans
// le sol avec leur azimut propre, y compris à l'arrêt quand on se retourne.
import * as T from 'three';
import {seeded} from './props/outils.js';
import {weatherUniforms} from './precip.js';
import {prairie,pousse} from './prairie.js';
import {ombrageGLSL} from './ombrage.js';
import {Champ} from './champ.js';

function panicules(low){
  const c=document.createElement('canvas'),g=c.getContext('2d');
  const r=seeded(9167);
  const cote=low?128:256;
  c.width=cote*4;c.height=cote*2;
  g.scale(cote/256,cote/256);
  for(let kase=0;kase<8;kase++){
    g.save();
    g.translate((kase%4)*256,(kase>>2)*256);
    g.beginPath();g.rect(3,3,250,250);g.clip();
    const fleuri=kase===2;
    // R donne la luminosité, G les épis, B les inflorescences claires.
    for(let i=0;i<122;i++){
      const u=(r()-.5)*204,x=128+u*.82;
      const hauteur=(1.-.000043*u*u)*(.29+.615*r())*(.78+.22*r());
      const dx=u*.224+(r()-.5)*49,h=236*hauteur;
      const sec=r()<.17,menu=r()<.15;
      const w=menu?1.12:1.55+3.1*r(),lum=Math.floor(71+r()*143);
      const y=246-9*r(),tip=y-h;
      const courbe=r()*.65;
      g.fillStyle='rgb('+lum+','+(sec?108:0)+',0)';
      g.beginPath();g.moveTo(x-w/2,253);
      g.quadraticCurveTo(x+dx*courbe-w*.41,y-.58*h,x+dx,tip);
      g.quadraticCurveTo(x+dx*courbe+w*.68,y-.58*h,x+w*.52,253);
      g.closePath();g.fill();
    }
    const nombre=kase%3?12:5;
    for(let i=0;i<nombre;i++){
      const u=(r()-.5)*170;
      const x=128+.83*u,d=u*.16+(r()-.55)*63,h=(1-.000041*u*u)*(136+84*r());
      const a=x+d,b=244-h;
      g.beginPath();g.moveTo(x,250);g.quadraticCurveTo(x+.12*d,b+.54*h,a,b);
      g.strokeStyle='rgb(168,90,0)';g.lineWidth=.9+r()*.68;g.stroke();
      g.fillStyle='rgb(197,171,0)';
      if(fleuri&&i%3===0){
        g.fillStyle='rgb(252,87,244)';
        for(let j=0;j<12;j++){
          g.beginPath();g.arc(a+(r()-.5)*12,b-6*r(),1.1+1.32*r(),0,Math.PI*2);g.fill();
        }
      }else{
        const n=kase===1?10:17;
        for(let j=0;j<n;j++){
          const t=j/n,xx=a+d*.09*t+(j%2?1:-1)*r()*3.7*(1-t);
          g.beginPath();g.ellipse(xx,b-j,1.08,2.38,d*.008+(j%2?.37:-.37),0,Math.PI*2);g.fill();
        }
      }
    }
    g.restore();
  }
  const tex=new T.CanvasTexture(c);
  tex.anisotropy=low?1:2;
  return tex;
}

function gerbes(low,partages,ombrage,rayon){
  const uniforms={...partages,...ombrage,...T.UniformsUtils.clone(T.UniformsLib.lights),
    pousse:{value:1},portee:{value:rayon},
    ventPre:{value:new T.Vector2()},saison:weatherUniforms.saison,neige:weatherUniforms.snowCover,
    atlasPre:{value:panicules(low)}};
  return new T.ShaderMaterial({uniforms,fog:true,lights:true,side:T.DoubleSide,alphaToCoverage:true,
    vertexShader:`
      attribute vec4 racine;
      attribute vec4 port;
      uniform vec2 ventPre;
      uniform float pousse,portee,neige,time,wind;
      varying vec4 vPre;
      varying vec2 uvPre;
      varying vec3 vOmbre;
      #include <common>
      #include <fog_pars_vertex>
      #include <logdepthbuf_pars_vertex>
      #include <shadowmap_pars_vertex>
      ${low?ombrageGLSL:''}
      void main(){
        float d=distance(cameraPosition,racine.xyz);
        float cache=1.-smoothstep(.59,1.,d/portee+port.z*.128);
        if(cache<=.001){gl_Position=vec4(2.,2.,2.,1.);return;}
        float masse=racine.w;
        float humide=smoothstep(.462,.836,masse);
        float azimut=port.x;
        vec2 axe=vec2(cos(azimut),sin(azimut));
        float t=uv.y;
        float hauteur=port.y*cache*mix(pousse,.28+.72*pousse,humide)*(1.-.51*neige);
        vec3 p=racine.xyz;
        p.y+=t*hauteur-.046;
        float vague=sin(dot(racine.xz,vec2(.418,.223))-1.91*time)
          +.53*sin(dot(racine.xz,vec2(.17,-.59))+2.32*time+.749*azimut);
        float oscillation=(.027+.042*wind)*vague;
        p.xz+=position.x*axe*mix(.71,1.31,port.z)*mix(.24,1.,smoothstep(.07,.49,masse))*(.61+.56*t)
          +t*t*hauteur*((oscillation+.11*wind)*ventPre+.108*axe*(port.z-.31));
        uvPre=(vec2(mod(port.w,4.),floor(port.w*.25))+.019+.962*uv)*vec2(.25,.5);
        vPre=vec4(t,humide,port.z,.594+.399*masse+.036*vague);
        vOmbre=${low?'ombrage(racine.xz,port.z-.5)':'vec3(1.)'};
        vec4 worldPosition=vec4(p,1.);
        vec3 transformedNormal=mat3(viewMatrix)*vec3(0.,1.,0.);
        #include <shadowmap_vertex>
        vec4 mvPosition=viewMatrix*worldPosition;
        gl_Position=projectionMatrix*mvPosition;
        #include <logdepthbuf_vertex>
        #include <fog_vertex>
      }`,
    fragmentShader:`
      uniform sampler2D atlasPre;
      uniform vec3 skyLight,sunColor,sunDir;
      uniform float pousse,neige;
      uniform vec4 saison;
      varying vec2 uvPre;
      varying vec4 vPre;
      varying vec3 vOmbre;
      #include <common>
      #include <fog_pars_fragment>
      #include <logdepthbuf_pars_fragment>
      #include <packing>
      uniform bool receiveShadow;
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      void main(){
        vec4 trait=texture2D(atlasPre,uvPre);
        float aile=abs(fract(uvPre.x*4.)-.5);
        float a=smoothstep(.171,.584,trait.a)*(1.-smoothstep(.29,.488,aile));
        if(a<.11)discard;
        #include <logdepthbuf_fragment>
        float t=vPre.x,humide=vPre.y,graine=vPre.z;
        float epi=trait.g*(.47+.28*pousse);
        vec3 teinte=mix(vec3(.034,.091,.017),vec3(.129,.204,.039),graine);
        teinte=mix(teinte,vec3(.219,.176,.052),(.087+.51*humide)*saison.y);
        teinte=mix(teinte,vec3(.197,.149,.061),saison.z*.75+saison.w*.91);
        teinte=mix(teinte,vec3(.339,.272,.091),epi);
        teinte=mix(teinte,vec3(.64,.593,.382),trait.b*pousse);
        teinte*=.47+trait.r;
        teinte=mix(teinte,vec3(.674,.708,.743),neige*smoothstep(.54,.91,t));
        float ambiant=.49+.617*smoothstep(.023,.87,t);
        vec3 eclat=skyLight*.88+getShadowMask()*sunColor*(.19+.45*max(0.,sunDir.y));
        gl_FragColor=vec4(teinte*ambiant*eclat*vPre.w*vOmbre,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`
  });
}

// Un semis par cellule. Les deux tampons du GPU ne sont réécrits
// qu'au changement de cellule ou de cadrage, hors de portée des touffes
// visibles. Le calque 1 ne contribue ni aux reflets ni aux ombres portées.
export function graminees(data,group,low,partages){
  const taille=10,quantite=low?196:256,rayon=low?52:82;
  const champ=new Champ(),regard=new T.Quaternion();
  let m,coord,formes,dernierX,dernierZ,ouverture;
  const cellules=new Map();
  function installer(){
    const mat=gerbes(low,partages,data.ombrage?.uniforms,rayon);
    const geo=new T.InstancedBufferGeometry();
    const plan=new T.PlaneGeometry(low?1.12:1,1,1,low?1:2);
    geo.setIndex(plan.index);
    for(const nom of ['position','uv'])geo.setAttribute(nom,plan.attributes[nom]);
    const n=(2*Math.ceil(mat.uniforms.portee.value/taille)+3)**2*quantite;
    const tampon=()=>new T.InstancedBufferAttribute(new Float32Array(4*n),4).setUsage(T.DynamicDrawUsage);
    geo.setAttribute('racine',coord=tampon());
    geo.setAttribute('port',formes=tampon());
    geo.instanceCount=0;
    m=new T.Mesh(geo,mat);
    m.name='graminées du Breuil';m.layers.set(1);
    m.receiveShadow=true;
    m.frustumCulled=false;
    group.add(m);
  }
  function casePre(i,j){
    const cle=i*100+j;
    if(cellules.has(cle))return cellules.get(cle);
    const r=seeded(cle*127+19877),a=[],b=[];
    const cote=Math.ceil(Math.sqrt(quantite));
    for(let k=0;k<quantite;k++){
      const x=Math.fround((i+((k%cote)+r())/cote)*taille);
      const z=Math.fround((j+(Math.floor(k/cote)+r())/cote)*taille);
      const f=prairie(x,z);
      if(f<.08||data.surChemin(x,z,2.06))continue;
      const y=data.groundAt(x,z);
      if(y<.127||data.surRoute(x,z)||data.inBuilding(x,z))continue;
      const h=(.175+1.188*f)*(.687+.541*r());
      const azimut=r()*Math.PI,nuance=r(),famille=Math.floor(8*r());
      a.push(x,y,z,f);b.push(azimut,h,nuance,famille);
    }
    const lot=[new Float32Array(a),new Float32Array(b)];
    cellules.set(cle,lot);
    return lot;
  }

  return function actualiser(camera,jour,meteo){
    const {x,y,z}=camera.position;
    if(x<15-rayon||x>440+rayon||z<140-rayon||z>415+rayon||y>rayon+8){
      if(m)m.visible=false;
      return;
    }
    if(!m)installer();
    const u=m.material.uniforms;
    u.pousse.value+=(pousse(jour)-u.pousse.value)*(meteo.partSaison??1);
    const a=(meteo.windFrom??225)*Math.PI/180;
    u.ventPre.value.set(-Math.sin(a),Math.cos(a));
    const i=Math.floor(x/taille),j=Math.floor(z/taille);
    const proj=camera.projectionMatrix.elements;
    const angle=Math.atan(Math.hypot(1/proj[0],1/proj[5]));
    if(i!==dernierX||j!==dernierZ||Math.abs(regard.dot(camera.quaternion))<.9973||
       Math.abs(angle-ouverture)>.015){
      dernierX=i;dernierZ=j;
      regard.copy(camera.quaternion);ouverture=angle;
      champ.cadrer(camera,.175);
      const r=Math.ceil(rayon/taille)+1;
      let p=0;
      for(let v=Math.max(14,j-r);v<=Math.min(41,j+r);v++){
        for(let w=Math.max(1,i-r);w<=Math.min(43,i+r);w++){
          if((w-i)**2+(v-j)**2>(rayon/taille+Math.SQRT2)**2)continue;
          // Deux demi-diagonales pour le déplacement libre de la
          // caméra et des racines dans leurs cellules, plus les hampes.
          if(!champ.contient((w-i)*taille,(v-j)*taille,taille*Math.SQRT2+1.6))continue;
          const [a,b]=casePre(w,v);
          coord.array.set(a,p);formes.array.set(b,p);
          p+=a.length;
        }
      }
      for(const attr of [coord,formes]){
        attr.clearUpdateRanges();
        if(p){attr.addUpdateRange(0,p);attr.needsUpdate=true;}
      }
      m.geometry.instanceCount=p/4;
    }
    m.visible=m.geometry.instanceCount>0;
  };
}
