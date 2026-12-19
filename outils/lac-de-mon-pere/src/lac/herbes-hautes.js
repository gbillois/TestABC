// Lisières humides le long de la promenade. Les bouquets proches ont
// des feuilles arquées et des épis en volume. Au-delà, l'atlas de flora.js
// reprend les mêmes pieds, hauteurs et dates de floraison.
import * as T from 'three';
import {seeded} from './props/outils.js';
import {Champ} from './champ.js';

function tiges(type,low) {
  const pos=[],couleurs=[],indices=[],fleurs=[];
  const r=seeded(91212+type);
  function point(x,y,z,c,f=0){
    pos.push(x,y,z);
    const ombre=.47+.61*Math.max(0,y);
    couleurs.push(c[0]*ombre,c[1]*ombre,c[2]*ombre);
    fleurs.push(f);
    return fleurs.length-1;
  }
  function lame(x,y,z,a,h,l,retombe,w,teinte,n=4,tige=false){
    const c=Math.cos(a),s=Math.sin(a),torsion=r()-.5;
    for(let i=0;i<=n;i++){
      const t=i/n,d=l*t*(tige?1:.21+.79*t);
      const rayon=w*(tige?1-.56*t:.034+Math.sin(2.53*(1-t)));
      const dx=x+c*d,dy=y+h*t-retombe*t*t*t,dz=z+s*d;
      const twist=t*torsion*rayon;
      const k=point(dx-s*rayon,dy+twist,dz+c*rayon,teinte);
      point(dx+s*rayon,dy-twist,dz-c*rayon,teinte);
      if(i)indices.push(k-2,k-1,k,k,k-1,k+1);
    }
  }
  function epi(x,y,z,l,h,teinte) {
    const k=point(x,y,z,teinte,1);
    point(x,y+h,z,teinte,1);
    for(let i=0;i<4;i++){
      point(x+Math.cos(i*1.571)*l,y+.42*h,z+Math.sin(i*1.571)*l,teinte,1);
      const a=k+2+i,b=k+2+(i+1)%4;
      indices.push(k,a,b,b,a,k+1);
    }
  }
  if(type===3){
    for(let i=0;i<(low?22:34);i++){
      const a=i*2.4+r()*.76,l=.093+.42*r(),h=.61+.37*r();
      const x=Math.cos(a)*.063*r(),z=Math.sin(a)*.059*r();
      const v=.61+.58*r();
      const couleur=r()<.17?[.23,.16,.053]:[.078*v,.139*v,.031*v];
      lame(x,-.045,z,a,h,l,l*h*(.51+.91*r()),.008+.009*r(),couleur,low?4:6);
      if(i%9===1){
        const d=.29*l;
        lame(x,-.045,z,a,h,d,0,.0056,[.124,.152,.041],3,true);
        epi(x+d*Math.cos(a),h-.058,z+d*Math.sin(a),.018,.092,[.138,.061,.013]);
      }
    }
  }else{
    for(let i=0;i<(low?3:5);i++){
      const a=i*2.4+.87*r(),l=.12+.258*r(),h=.72+.249*r();
      const c=Math.cos(a),s=Math.sin(a);
      const base=-.037;
      for(const az of [a,a+Math.PI*.5]){
        // Deux rubans croisés partagent le même axe.
        for(let j=0;j<=2;j++){
          const t=j*.5,w=.0065-.003*t;
          const k=point(c*l*t-Math.sin(az)*w,base+h*t,s*l*t+Math.cos(az)*w,[.093,.092,.028]);
          point(c*l*t+Math.sin(az)*w,base+h*t,s*l*t-Math.cos(az)*w,[.093,.092,.028]);
          if(j)indices.push(k-2,k-1,k,k,k-1,k+1);
        }
      }
      for(let j=0;j<13;j++){
        const t=.14+j*.054,v=.67+.56*r();
        const b=a+j*2.834+r()*.74;
        lame(c*l*t,base+h*t,s*l*t,b,.068+.083*r(),(.115+.148*r())*(1-.45*t),.091*r(),
          type===1?.018:.034,[.048*v,.115*v,.023*v],low?2:3);
      }
      if(type===2){
        // Des petits bouquets de fleurs crème sur des pédicelles
        // ramifiés. Les pétales tournent autour du point d'attache.
        for(let j=0;j<5;j++){
          const a=j*2.4+r()*.56,d=.028+.071*r(),t=.926+.057*r();
          const x=c*l*t,z=s*l*t,y=base+h*t,dy=.044+.049*r();
          lame(x,y,z,a,dy,d,0,.0036,[.192,.153,.068],2,true);
          const cx=x+d*Math.cos(a),cz=z+d*Math.sin(a),cy=y+dy;
          for(let k=0;k<(low?7:13);k++){
            const angle=k*2.4,rayon=.011+.009*r(),decalage=.04*Math.sqrt(r());
            const xx=cx+Math.cos(angle)*decalage,zz=cz+Math.sin(angle)*decalage;
            const yy=cy+(.5-r())*.019-decalage*.36,v=.43+.53*r();
            const nuance=[.713*v,.587*v,.344*v];
            const base=point(xx,yy+.005,zz,nuance,1);
            for(let f=0;f<5;f++){
              const az=angle+f*1.257,rx=Math.cos(az)*rayon,rz=Math.sin(az)*rayon;
              point(xx+rx,yy+rx*.46+rz*(k%2?-.74:.74),zz+rz,nuance,1);
              indices.push(base,base+1+f,base+1+(f+1)%5);
            }
          }
        }
      }else{
        for(let j=0;j<15;j++){
          const t=.761+.016*j,az=j*2.4,d=.009+.005*r(),v=.53+.43*r();
          epi(c*l*t+d*Math.cos(az),base+h*t,s*l*t+d*Math.sin(az),.014+.009*r(),.022+.018*r(),
            [.423*v,.025*v,.173*v]);
        }
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(couleurs,3));
  geo.setAttribute('fleur',new T.Float32BufferAttribute(fleurs,1));
  geo.setIndex(indices);geo.computeVertexNormals();
  return geo;
}

// Les trois géométries restent partagées. Deux vecteurs par bouquet
// suffisent au vent, à la rotation et à la floraison.
export function herbesHautes(group,inst,uniforms,low) {
  const cases=new Map(),taille=24,portee=uniforms.detail.value;
  for(const a of inst){
    if(a[4]<1||a[4]>3)continue;
    const k=Math.floor(a[0]/taille)*8192+Math.floor(a[2]/taille);
    if(!cases.has(k))cases.set(k,[]);
    cases.get(k).push(a);
  }
  const sources=[1,2,3].map(type=>tiges(type,low));
  const materiau=new T.ShaderMaterial({
    uniforms,fog:true,side:T.DoubleSide,
    vertexShader:`
      attribute vec3 color;
      attribute float fleur;
      attribute vec4 iPos,iData;
      uniform float grow[${uniforms.grow.value.length}], bloom[${uniforms.bloom.value.length}], time,wind,dry,detail;
      uniform vec3 sunColor,skyLight,sunDir;
      varying vec3 teinte;
      #include <common>
      #include <fog_pars_vertex>
      #include <logdepthbuf_pars_vertex>
      void main(){
        float dist=distance(cameraPosition,iPos.xyz),seed=iData.w;
        int n=int(iData.x+.5);
        float lo=detail*(1.-.145*seed);
        float poids=1.-smoothstep(.59*lo,lo,dist);
        float g=grow[n];
        if(poids<.001 || g<.01 || (fleur>.5&&fract(seed*7.77)>bloom[n])){
          gl_Position=vec4(2.,2.,2.,1.);return;
        }
        float c=cos(iPos.w),s=sin(iPos.w);
        vec3 p=position*vec3(iData.z,g*iData.y,iData.z);
        p.y*=1.+p.x*(seed-.5)*.49;
        p.xz+=p.y*p.y*vec2(fract(seed*13.9)-.5,fract(seed*4.2)-.5)*.18;
        p.xz=mat2(c,s,-s,c)*p.xz;
        float brise=sin(iPos.x*.3+1.7*time+6.3*seed);
        float vent=position.y*position.y*iData.y*(.024+.044*wind);
        p.x+=vent*brise;
        p.z+=.6*vent*sin(time*1.3+seed*4.1+iPos.z*.3);
        vec3 N=vec3(c*normal.x-s*normal.z,normal.y,s*normal.x+c*normal.z);
        float t=clamp(position.y,0.,1.);
        vec3 base=color;
        if(n==3 && fleur<.5)base=mix(base,vec3(.236,.164,.061)*(.47+.79*t),dry*(.6+.4*seed));
        if(n!=3 && fleur<.5)base=mix(base,vec3(.149,.067,.017),dry*.67);
        float lumiere=.33+.52*abs(dot(N,sunDir))+.15*t;
        teinte=base*(skyLight*(.46+.33*t)+sunColor*lumiere*.62)*(.73+.42*fract(seed*7.92));
        vec4 mvPosition=viewMatrix*vec4(iPos.xyz+p*vec3(poids,sqrt(poids),poids),1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <logdepthbuf_vertex>
        #include <fog_vertex>
      }`,
    fragmentShader:`
      varying vec3 teinte;
      #include <common>
      #include <fog_pars_fragment>
      #include <logdepthbuf_pars_fragment>
      void main(){
        #include <logdepthbuf_fragment>
        gl_FragColor=vec4(teinte,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`
  });
  const listes=[[],[],[]];
  const lots=sources.map((source,i)=>{
    const g=new T.InstancedBufferGeometry();
    for(const [nom,at] of Object.entries(source.attributes))g.setAttribute(nom,at);
    g.setIndex(source.index);
    const allouer=()=>{
      const count=inst.reduce((a,t)=>a+(t[4]===i+1),0);
      return new T.InstancedBufferAttribute(new Float32Array(count*4),4).setUsage(T.DynamicDrawUsage);
    };
    const position=allouer(),donnees=allouer();
    g.setAttribute('iPos',position);g.setAttribute('iData',donnees);
    g.instanceCount=0;
    const mesh=new T.Mesh(g,materiau);
    mesh.name=['Salicaires','Reines-des-prés','Laîches'][i];
    mesh.frustumCulled=false;mesh.layers.set(1);group.add(mesh);
    return {position,donnees,g,mesh};
  });
  const champ=new Champ(),regard=new T.Quaternion(),precedent=new T.Vector3(Infinity,0,0);
  let ouverture=0;
  return camera=>{
    const {x,z}=camera.position;
    const m=camera.projectionMatrix.elements;
    const angle=Math.atan(Math.hypot(1/m[0],1/m[5]));
    if(precedent.distanceToSquared(camera.position)<2.5**2 &&
      Math.abs(regard.dot(camera.quaternion))>.99955 && Math.abs(angle-ouverture)<.025)return;
    precedent.copy(camera.position);regard.copy(camera.quaternion);ouverture=angle;
    // Couvrir un pas de déplacement, la rotation de 3,44°, le zoom
    // et toute la largeur d'un bouquet ployé avant le prochain tri.
    champ.cadrer(camera,.095);
    const marge=portee+2.7;
    for(const liste of listes)liste.length=0;
    for(let i=Math.floor((x-marge)/taille);i<=Math.floor((x+marge)/taille);i++)
      for(let j=Math.floor((z-marge)/taille);j<=Math.floor((z+marge)/taille);j++){
        const groupe=cases.get(i*8192+j);
        if(groupe)for(const p of groupe)
          if((p[0]-x)**2+(p[1]-camera.position.y)**2+(p[2]-z)**2<marge*marge&&
            champ.contient(p[0]-x,p[2]-z,4.5))listes[p[4]-1].push(p);
      }
    lots.forEach(({position,donnees,g,mesh},t)=>{
      const liste=listes[t];
      g.instanceCount=liste.length;
      mesh.visible=!!liste.length;
      if(!liste.length)return;
      liste.forEach((v,i)=>{
        position.setXYZW(i,v[0],v[1],v[2],v[3]);
        donnees.setXYZW(i,v[4],v[5],v[6],v[7]);
      });
      for(const a of [position,donnees]){
        a.clearUpdateRanges();a.addUpdateRange(0,liste.length*4);a.needsUpdate=true;
      }
    });
  };
}

