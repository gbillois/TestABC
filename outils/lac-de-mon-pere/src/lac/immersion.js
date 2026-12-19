// En plongée on voit la face inférieure de l'interface eau/air. Il n'y
// a pas de second rendu de la scène, le miroir aérien est coupé. Le
// disque clair au-dessus de la tête est la fenêtre de Snell (n ≈ 1,33).
import * as T from 'three';
import {banc} from './alevins.js';
import {sousHerbiers} from './herbiers-lac.js';
const s=T.MathUtils.smoothstep;
function plafond(u){
  const mat=new T.ShaderMaterial({
    uniforms:u,side:T.DoubleSide,
    vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vRayon;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        vRayon=p.xyz-cameraPosition;
        gl_Position=projectionMatrix*viewMatrix*p;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 vRayon;
      uniform float tBain,soleilBain;
      uniform vec3 couleurEau,sunDir;
      uniform sampler2D bruit;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 v=normalize(vRayon);
        float d=length(vRayon);
        vec2 p=cameraPosition.xz+vRayon.xz;
        vec2 a=texture2D(bruit,p*.156+tBain*vec2(.036,.015)).rg;
        vec2 b=texture2D(bruit,p*.258-tBain*vec2(.034,-.071)+.095*a).gb;
        vec2 pente=.385*(a-.5)+.158*(b-.5)+.057*sin(p*vec2(4.,8.)-tBain*1.6);
        vec3 n=normalize(vec3(pente.x,1.,pente.y));
        float cosI=clamp(dot(v,n),0.,1.);
        float fenetre=smoothstep(.647,.727,cosI);
        vec3 soleil=normalize(vec3(sunDir.x*.75,sqrt(.4375+.5625*sunDir.y*sunDir.y),sunDir.z*.75));
        float caresse=max(0.,dot(soleil,normalize(v+n-vec3(0.,1.,0.))));
        float faisceaux=max(.0,dot(v,soleil));
        vec3 ciel=vec3(.31,.686,.701)*(.54+cosI*.42+.25*a.r);
        vec3 miroir=vec3(.051,.177,.153)*(.46+.65*b.y+.41*max(0.,v.y));
        vec3 c=mix(miroir,ciel,fenetre)+vec3(1.,.945,.684)*(.49*pow(caresse,36.)+1.83*pow(caresse,226.));
        c*=soleilBain;
        float trouble=exp(-d*.237)*(1.-smoothstep(8.,14.,d));
        c=mix(couleurEau,c,trouble);
        c+=soleilBain*vec3(.075,.151,.117)*pow(faisceaux,3.)*a.g*trouble;
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const a=new T.Mesh(new T.PlaneGeometry(44,44),mat);a.rotation.x=Math.PI/2;
  const b=new T.Mesh(new T.SphereGeometry(15,32,14),mat);
  return [a,b];
}

// Quads toujours face à l'œil. Deux échelles, fines particules en
// suspension dans le volume et bulles du souffle qui gagnent la surface.
function gouttes(u,low){
  const n=low?266:692;
  const g=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1));
  const cle=new Float32Array(4*n);
  let seed=488;
  for(let i=0;i<cle.length;i++)cle[i]=(seed=seed*16807%2147483647)/2147483647;
  g.setAttribute('cle',new T.InstancedBufferAttribute(cle,4));g.instanceCount=n;
  const o=new T.Mesh(g,new T.ShaderMaterial({
    uniforms:u,transparent:true,depthWrite:false,
    vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float tBain,impact,sousEau;
      uniform vec4 nageur;
      uniform vec3 bouche,gerbe;
      attribute vec4 cle;
      varying vec4 v;
      void main(){
        float phase=fract(tBain*(.49+.44*cle.w)+cle.z);
        vec3 p;
        float alpha,taille,genre;
        if(sousEau>.5&&cle.x>.18){
          vec3 a=vec3(11.,4.6,11.);
          vec3 centre=vec3(nageur.x,cameraPosition.y,nageur.y);
          p=mod(a*cle.xyz+vec3(.13*sin(cle.z*8.+tBain),.047*tBain,.09*tBain)-centre,a)-a*.5+centre;
          alpha=.5*(1.-smoothstep(3.,5.4,length(p-centre)));
          taille=.005+.017*cle.w;genre=0.;
        }else if(sousEau>.5){
          vec2 pos=bouche.xz+(.046+.324*phase)*(cle.xy*vec2(11.111,2.)-1.)-.48*nageur.zw*phase;
          p=vec3(pos.x,bouche.y+1.76*phase,pos.y);
          alpha=(1.-smoothstep(.72,1.,phase))*smoothstep(.0,.11,phase);
          taille=(.019+.061*cle.y)*(.74+phase);genre=1.;
        }else{
          float age=clamp(impact-cle.x*.21,0.,1.24);
          float angle=6.283185*cle.w;
          float d=.19+age*(.49+1.37*cle.z);
          p=gerbe+vec3(d*cos(angle),age*(1.79+2.403*cle.y-4.905*age),d*sin(angle));
          alpha=smoothstep(.0,.18,p.y-gerbe.y)*(1.-smoothstep(.47,.86,age));
          taille=.027+.083*cle.y;genre=.36;
        }
        vec4 q=viewMatrix*vec4(p,1.);
        v=vec4(uv*2.-1.,alpha*smoothstep(.12,.42,-q.z),genre);
        q.xy+=position.xy*taille;
        gl_Position=projectionMatrix*q;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec4 v;
      uniform float soleilBain;
      void main(){
        #include <logdepthbuf_fragment>
        float d=length(v.xy);
        float reflet=1.-smoothstep(.0,.38,length(v.xy-vec2(-.37,.54)));
        float a=(1.-smoothstep(.69,1.,d))*(v.w>.8?.06+.64*smoothstep(.44,.8,d)+reflet:.85-.4*d);
        gl_FragColor=vec4(vec3(.71,.886,.873)*soleilBain*(.72+reflet),v.z*a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }));
  o.frustumCulled=false;o.renderOrder=5;o.layers.set(1);
  return o;
}

export function milieuSubaquatique(scene,camera,water,terrain,low,sol){
  const u={tBain:{value:0},soleilBain:{value:1},couleurEau:{value:new T.Color()},sunDir:water.mesh.material.uniforms.sunDir,
    bruit:terrain.shared.soilMap,nageur:{value:new T.Vector4()},bouche:{value:new T.Vector3()},
    gerbe:{value:new T.Vector3()},impact:{value:4},sousEau:{value:0}};
  const brouillard=new T.FogExp2(0x235851,.183);
  let plan,volume,particules,poissons,herbiers;
  function rendre(n,c,dt,env,dessiner){
    if(!n)return dessiner();
    const niveau=n.bassin?n.y:0;
    const sous=niveau-camera.position.y;
    const plongee=sous>.005;
    const impact=n.impact?n.temps-n.impact.t:2;
    if(!plongee&&impact>=1.15)return dessiner();
    if(!particules){
      [plan,volume]=plafond(u);
      particules=gouttes(u,low);
      poissons=banc(scene,u.tBain,low,sol);
      herbiers=sousHerbiers(scene,u,water.mesh.material.uniforms,low,sol);
      scene.add(plan,volume,particules);
    }
    const jour=.064+.936*s(env.sunDir.y,-.13,.14);
    u.soleilBain.value=jour;u.tBain.value=n.temps;
    u.sousEau.value=+plongee;u.impact.value=impact;
    u.couleurEau.value.setRGB(...(n.bassin?[.061,.312,.384]:[.017,.099,.085])).multiplyScalar(jour);
    const a=c.heading*Math.PI/180,fx=Math.sin(a),fz=-Math.cos(a);
    u.nageur.value.set(c.x,c.z,fx,fz);
    u.bouche.value.set(c.x+fx*.609,(n.mouillage??niveau)-.093,c.z+fz*.609);
    // L'entrée peut survenir entre deux rendus, même sur un petit GPU.
    // Le point d'impact vient de la simulation et reste fixe.
    if(n.impact)u.gerbe.value.set(n.impact.x,niveau,n.impact.z);
    const brume=scene.fog,voir=water.mesh.visible;
    particules.visible=true;
    plan.visible=volume.visible=plongee;
    if(plongee){
      plan.position.set(camera.position.x,niveau,camera.position.z);
      volume.position.copy(camera.position);
      brouillard.density=n.bassin?.123:.203;
      brouillard.color.copy(u.couleurEau.value);
      scene.fog=brouillard;
      terrain.shared.plongee.value=n.temps;
      water.mesh.visible=false;
      poissons(n,c);
      if(!n.bassin)herbiers(camera);
    }
    try{return dessiner();}
    finally{
      poissons(null);
      herbiers(null);
      plan.visible=volume.visible=particules.visible=false;
      scene.fog=brume;terrain.shared.plongee.value=-1;water.mesh.visible=voir;
    }
  }
  return {rendre};
}
