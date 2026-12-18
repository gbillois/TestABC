// Embruns projetés au-dessus du plan du miroir. Positions en mètres dans
// le monde et chute balistique, sans traîner les gouttes avec le bateau.
import * as T from 'three';
import {deg,seeded} from './props/outils.js';

export function createSpray(low){
  const n=low?440:1640;
  const pos=new Float32Array(3*n),vel=new Float32Array(3*n);
  const radius=new Float32Array(n), mass=new Float32Array(n);
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));
  geo.setAttribute('drop',new T.BufferAttribute(radius,1).setUsage(T.DynamicDrawUsage));
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{lens:{value:1},light:{value:new T.Color()}},
    vertexShader:`
      attribute float drop;
      varying float mistAlpha;
      uniform float lens;
      #include <common>
      #include <logdepthbuf_pars_vertex>
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        float d=lens*drop/max(.1,gl_Position.w);
        gl_PointSize=clamp(d,1.,19.);
        mistAlpha=.68*min(1.,d)*smoothstep(0.,.04,position.y);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`
      uniform vec3 light;
      varying float mistAlpha;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      void main(){
        #include <logdepthbuf_fragment>
        vec2 v=gl_PointCoord*2.-1.;
        float r=dot(v,v);
        if(r>1.) discard;
        gl_FragColor=vec4(light,mistAlpha*(1.-r)*(1.-r));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const drops=new T.Points(geo,mat);
  drops.frustumCulled=false;drops.renderOrder=4;drops.name='Embruns';
  const random=seeded(24579);
  let live=0,carry=0,previous='';
  function update(dt,b,env,camera,pixels){
    if(previous!==b?.id){live=carry=0;previous=b?.id;}
    let count=0;
    for(let i=0;i<live;i++){
      const k=i*3;
      const y=pos[k+1]+vel[k+1]*dt-4.905*dt*dt;
      if(y<0)continue;
      const j=count++*3,drag=Math.exp(-dt*mass[i]);
      pos[j]=pos[k]+vel[k]*dt;pos[j+1]=y;pos[j+2]=pos[k+2]+vel[k+2]*dt;
      vel[j]=vel[k]*drag;vel[j+1]=vel[k+1]-9.81*dt;vel[j+2]=vel[k+2]*drag;
      mass[j/3]=mass[i];radius[j/3]=radius[i];
    }
    live=count;
    if(b) {
      const fx=Math.sin(b.heading*deg),fz=-Math.cos(b.heading*deg);
      const paddle=b.id==='kayak',power=b.type==='moteur',cat=b.id==='dart';
      const u=Math.abs(b.u), blade=b.bladeWet||0;
      const canot=b.kind==='barque';
      const speed=T.MathUtils.smoothstep(u,1.05,4.7);
      const intensity=power?(.33*Math.abs(b.throttle)+speed*(.39+.031*u)):
        paddle?.135*blade:.32*speed;
      // Le petit hors-bord électrique déplace l'eau sans déjauger.
      carry+=(low?891:3672)*intensity*(b.electric?.16:1)*dt;
      const emit=Math.floor(carry);
      carry-=emit;
      for(let i=0;i<emit&&live<n;i++){
        const side=random()<.5?1:-1, stern=power&&random()<.38;
        const t=dt*random(), spread=random();
        const fore=paddle?b.bladeX:stern?-b.length*.51:b.length*(.394-.227*(b.planing||0))-.782*spread;
        // Canots très larges à bouchains ronds. Le jet doit naître à
        // l'extérieur du liston jusque dans le virage, et non au fond.
        const bord=canot?.521-.058*Math.max(0,fore/b.length/.4)**5:.302+.139*spread;
        const axis=paddle?b.bladeZ:stern?(.219*side*random()):side*(cat?1.179:b.beam*bord);
        const forward=stern?-random()*.7:b.u*(.33+.36*random());
        const lateral=(paddle?b.bladeSide:side)*(.25+.76*random()+u*random()*(stern?.058:.171));
        const vy=(.32+.67*random()**1.9)*(b.electric?.82:stern?2.45:paddle?1.19:1.021+u*.181);
        const vx=fx*forward-fz*lateral,vz=fz*forward+fx*lateral;
        const k=live*3;
        pos[k]=b.x+fx*(fore-b.u*t)-fz*axis+vx*t;
        pos[k+1]=.004+.065*random()+vy*t-4.905*t*t;
        pos[k+2]=b.z+fz*(fore-b.u*t)+fx*axis+vz*t;
        vel[k]=vx;vel[k+1]=vy-9.81*t;vel[k+2]=vz;
        mass[live]=.984+2.56*random();
        radius[live++]=(.009+.065*random()**2)*(b.electric?.42:paddle?.56:1)*(low?1.641:1);
      }
    }
    drops.visible=live>0;
    if(!live)return;
    for(const a of Object.values(geo.attributes)){
      a.clearUpdateRanges();a.addUpdateRange(0,live*a.itemSize);a.needsUpdate=true;
    }
    geo.setDrawRange(0,live);
    mat.uniforms.light.value.copy(env.sunColor).multiplyScalar(Math.max(.2,env.sunDir.y)).add(env.skyLight);
    mat.uniforms.lens.value=pixels*.5*camera.projectionMatrix.elements[5];
  }
  return {drops,update};
}
