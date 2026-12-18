// Petites stations en lisière des roselières. Emplacements évocateurs,
// pas un relevé botanique. Le fond, la grève et les roseaux sont ceux du jeu.
import * as T from 'three';
const {sin,cos,PI}=Math, tour=2*PI;
function implantation(data,roseaux,exclure,r){
  const racines=[], massifs=[], hauteur=data.groundAt;
  // Rester au contact d'une vraie rive humide, même dans une anse plate.
  // Deux voisins du même massif au minimum, aucun pied sur la grève
  // aménagée, au large, sur une cale ou un chemin.
  const cases=new Map(), cle=(x,z)=>Math.floor(x/2)*4096+Math.floor(z/2);
  for(let i=0;i<roseaux.length;i+=4) {
    const k=cle(roseaux[i],roseaux[i+1]);
    cases.set(k,(cases.get(k)||0)+1);
  }
  const deja=(liste,x,z,d)=>liste.some(p=>(p[0]-x)**2+(p[2]-z)**2<d*d);
  const nombre=roseaux.length/4;
  for(let k=0;k<nombre && massifs.length<16;k++){
    const i=Math.floor(r()*nombre)*4, x=roseaux[i],z=roseaux[i+1];
    if(cases.get(cle(x,z))<3||deja(massifs,x,z,17)||exclure(x,z))continue;
    if((x< -650&&z> -399&&z<160)||(x>614&&z>317))continue;
    const h=hauteur(x,z);
    if(h<-.046||h>.174)continue;
    const secteur=[];
    for(let j=0;j<68&&secteur.length<7;j++){
      const a=r()*tour,l=.18+r()*.94;
      const X=Math.fround(x+l*cos(a)),Z=Math.fround(z+l*sin(a)),y=hauteur(X,Z);
      if(y<.016||y>.183||exclure(X,Z)||deja(secteur,X,Z,.319))continue;
      let eau=false;
      for(let b=0;b<8;b++)if(hauteur(X+.95*cos(b*PI/4),Z+.95*sin(b*PI/4))<-.015){eau=true;break;}
      if(eau)secteur.push([X,y-.042,Z,r()*tour,0,.68+r()*.43,.69+r()*.5,r()]);
    }
    if(secteur.length<3)continue;
    racines.push(...secteur);massifs.push([x,h,z]);
  }
  return racines;
}

function inflorescence(r,low) {
  const pos=[],col=[],idx=[],fleurs=[];
  const couleur=new T.Color();
  function point(x,y,z,c,l,f){
    couleur.set(c).multiplyScalar(l);
    pos.push(x,y,z);col.push(couleur.r,couleur.g,couleur.b);fleurs.push(f);
    return pos.length/3-1;
  }
  function ruban(a,b,c,d){idx.push(a,b,c,c,b,d);}
  // Feuilles rubanées, effilées et arquées, en éventail autour de la tige.
  for(let j=0;j<(low?14:23);j++){
    const a=2.39996*j,b=r()*.4+.1,h=1.029-b*.95+r()*.175,w=.006+r()*.007;
    const c=[0x476233,0x697932,0x506829,0x899043,0x657640][j%5];
    const m=low?4:7;
    for(let i=0;i<=m;i++){
      const t=i/m,d=.018+b*(.36*t+.7*t*t),y=h*t*(1-b*t*t*.483),x=d*cos(a),z=d*sin(a);
      const k=w*(1-.98*t*t),theta=a+.54*t;
      const p=point(x-k*sin(theta),y,z+k*cos(theta),c,.46+.48*t,0);
      point(x+k*sin(theta),y,z-k*cos(theta),c,.71+.53*t,0);
      if(i)ruban(p-2,p-1,p,p+1);
    }
  }
  function tige(x,y,z,dx,dy,dz,w,c){
    for(let i=0;i<2;i++) {
      const xx=i?w:0,zz=i?0:w;
      const a=point(x-xx,y,z-zz,c,.79,1);
      point(x+xx,y,z+zz,c,.99,1);
      point(dx-xx*.72,dy,dz-zz*.72,c,.97,1);
      point(dx+xx*.72,dy,dz+zz*.72,c,1.21,1);
      ruban(a,a+1,a+2,a+3);
    }
  }
  // Une ombelle à pédicelles rayonnants. La seconde hampe, plus basse,
  // s'intercale entre les touffes. Les pétales ne font que quelques mm.
  for(const [x,y,z] of [[-.098,1.048,.043],[.121,.867,-.061]]){
    tige(0,0,0,x*.374,y*.59,z*.355,.0056,0x596c35);
    tige(x*.374,y*.59,z*.355,x,y,z,.0042,0x66783a);
    const n=low?9:18;
    for(let k=0;k<n;k++){
      const a=k*2.39996,l=.11*Math.sqrt((k+.5)/n),dx=x+l*cos(a),dy=y+.09-l*.6+r()*.02,dz=z+l*sin(a);
      tige(x,y,z,dx,dy,dz,.00127,0x9d864d);
      const c=[0xf1c6c7,0xd9909e,0xefafbc,0xf5cdd1][k%4];
      for(let j=0;j<3;j++){
        const f=a+tour*j/3,X=cos(f)*.013,Z=sin(f)*.013;
        const p=point(dx,dy,dz,0x9d4e52,1,1);
        point(dx+.66*X+.56*Z,dy+.009,dz+.66*Z-.56*X,c,.82,1);
        point(dx+.66*X-.56*Z,dy+.009,dz+.66*Z+.56*X,c,.92,1);
        point(dx+X,dy+.012,dz+Z,c,1,1);
        ruban(p,p+1,p+2,p+3);
      }
    }
  }
  const geo=new T.InstancedBufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('teinte',new T.Float32BufferAttribute(col,3));
  geo.setAttribute('ombelle',new T.Float32BufferAttribute(fleurs,1));
  geo.setIndex(idx);return geo;
}

export function butomes(data,roseaux,exclure,r,low,uniforms) {
  const semis=implantation(data,roseaux,exclure,r);
  const g=inflorescence(r,low);
  g.setAttribute('iPos',new T.InstancedBufferAttribute(new Float32Array(semis.flatMap(p=>p.slice(0,4))),4));
  g.setAttribute('iData',new T.InstancedBufferAttribute(new Float32Array(semis.flatMap(p=>p.slice(4))),4));
  g.instanceCount=semis.length;
  const n=uniforms.grow.value.length;
  const mat=new T.ShaderMaterial({fog:true,side:T.DoubleSide,uniforms,
    vertexShader:`
    attribute vec4 iPos,iData;
    attribute vec3 teinte;
    attribute float ombelle;
    uniform float grow[${n}],bloom[${n}],time,wind;
    varying vec3 base;
    #include <common>
    #include <logdepthbuf_pars_vertex>
    #include <fog_pars_vertex>
    void main(){
      float d=distance(iPos.xyz,cameraPosition);
      float g=grow[0]*(1.-smoothstep(68.,112.,d));
      if(g<.01 || (ombelle>.5 && iData.w>bloom[0]*.63)){
        gl_Position=vec4(3.,3.,3.,1.); return;
      }
      float c=cos(iPos.w),s=sin(iPos.w);
      vec3 p=position*vec3(iData.z,iData.y,iData.z)*g;
      p.xz=mat2(c,s,-s,c)*p.xz;
      float f=time*1.65+iPos.x*.76+iPos.z*.38;
      p.xz+=p.y*p.y*(.018+.046*wind)*vec2(sin(f),.56*cos(1.37*f+iData.w));
      vec4 mvPosition=viewMatrix*vec4(iPos.xyz+p,1.);
      gl_Position=projectionMatrix*mvPosition;
      base=teinte*mix(.39,1.,smoothstep(.0,.54,p.y))*(.84+.32*iData.w);
      #include <logdepthbuf_vertex>
      #include <fog_vertex>
    }`,
    fragmentShader:`
    varying vec3 base;
    uniform vec3 skyLight,sunColor;
    #include <common>
    #include <logdepthbuf_pars_fragment>
    #include <fog_pars_fragment>
    void main(){
      #include <logdepthbuf_fragment>
      gl_FragColor=vec4(base*(skyLight*.79+sunColor*.325),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`});
  const m=new T.Mesh(g,mat);
  m.name='butomes';m.frustumCulled=false;
  return m;
}
