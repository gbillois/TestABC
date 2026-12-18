// Cumulus et stratocumulus volumétriques. Le champ 3D est périodique.
// Calcul de l'épaisseur optique autour du promeneur, commun au reflet et
// au ciel. Les deux hémisphères successifs regardent le même volume 3D.
import * as T from 'three';

function field(n) {
  let seed=127;
  const voxels=new Float32Array(n**3);
  for(let f=4, amp=.51;f<=n;f*=2,amp*=.54){
    const lattice=Float32Array.from({length:f**3},()=> (seed=seed*16807%2147483647)/2147483647-.5);
    const ramp=Float32Array.from({length:n},(_,i)=>{
      const x=(i*f/n)%1;
      return x*x*(3-2*x);
    });
    let k=0;
    for(let z=0;z<n;z++)for(let y=0;y<n;y++){
      const a=Math.floor(z*f/n), b=Math.floor(y*f/n);
      const u=(a*f+b)*f,v=(a*f+(b+1)%f)*f;
      const w=(((a+1)%f)*f+b)*f,t=(((a+1)%f)*f+(b+1)%f)*f;
      const ry=ramp[y],rz=ramp[z];
      for(let x=0;x<n;x++){
        const i=Math.floor(x*f/n),j=(i+1)%f,rx=ramp[x];
        const e=(1-rx)*lattice[u+i]+rx*lattice[u+j], g=(1-rx)*lattice[v+i]+rx*lattice[v+j];
        const h=(1-rx)*lattice[w+i]+rx*lattice[w+j], l=(1-rx)*lattice[t+i]+rx*lattice[t+j];
        voxels[k++]+=amp*((1-rz)*(e+(g-e)*ry)+rz*(h+(l-h)*ry));
      }
    }
  }
  const bytes=new Uint8Array(voxels.length);
  for(let i=0;i<bytes.length;i++)bytes[i]=Math.max(0,Math.min(255,128+voxels[i]*351));
  const tex=new T.Data3DTexture(bytes,n,n,n);
  tex.format=T.RedFormat;
  tex.wrapS=tex.wrapT=tex.wrapR=T.RepeatWrapping;
  tex.minFilter=tex.magFilter=T.LinearFilter;
  tex.needsUpdate=true;
  return tex;
}

const volume = /* glsl */`
  precision highp sampler3D;
  uniform sampler3D cloudNoise;
  uniform vec3 light;
  uniform vec2 origine;
  uniform vec4 cloud; // seuil, échelle, hauteur du nuage, proportion de stratus
  varying vec2 coord;

  float sampleCloud(vec3 p){
    float h=(p.y-1.)/cloud.z;
    vec3 q=vec3(p.x,p.y*.65,p.z)*cloud.y;
    q.z+=.28*q.x;
    float large=texture(cloudNoise,q*.105+.27).r;
    float medium=texture(cloudNoise,q*.314+.48).r;
    float detail=texture(cloudNoise,q.zxy*.97).r;
    float edge=texture(cloudNoise,q.yxz*3.71).r;
    float weather=texture(cloudNoise,vec3(p.xz*.031,.32)).r;
    float n=.44*large+.36*medium+.142*detail+.058*edge+.23*(weather-.5);
    float profile=.22*h*h + .11*pow(1.-clamp(h,0.,1.),8.);
    float d=n-cloud.x-profile;
    return smoothstep(-.044,.086,d)*smoothstep(0.,.14,h)*(1.-smoothstep(.75,1.,h));
  }
  void main(){
    float az=(coord.x-.5)*6.2831853;
    float el=coord.y*1.570796;
    vec3 rd=vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az));
    // La brume masque les nuages au-delà d'une trentaine de kilomètres.
    if(rd.y<.027){ gl_FragColor=vec4(0.);return; }
    float stepLen=cloud.z/(rd.y*float(STEPS));
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    vec3 p=rd*(1./rd.y+(.39+jitter*.22)*stepLen);
    p.xz+=origine;
    float trans=1.,lum=0.,elev=0.,thin=0.;
    for(int i=0;i<STEPS;i++){
      float rho=sampleCloud(p);
      if(rho>.003){
        float tau=stepLen*rho*mix(14.,9.,cloud.w);
        float weight=trans*(1.-exp(-tau));
        float alt=(p.y-1.)/cloud.z;
        // Trois longueurs de trajet dans la direction du soleil : liseré
        // brillant des bords, lumière transmise, ombre de la cellule voisine.
        float block=.16*rho + .42*sampleCloud(p+light*.063)
                    + .73*sampleCloud(p+light*.18)+1.2*sampleCloud(p+light*.4);
        lum+=weight*(exp(-3.1*block)+.18*exp(-.82*block));
        elev+=weight*alt;
        thin+=weight*(1.-rho);
        trans-=weight;
        if(trans<.005)break;
      }
      p+=rd*stepLen;
    }
    gl_FragColor=vec4(lum*.8,elev,thin,1.-trans);
  }
`;

// Les rafales du lac sont échantillonnées deux fois par seconde. Intégrer la
// vitesse filtrée, jamais la vitesse instantanée multipliée par l'âge du jeu.
// Solution exacte de dv/dt = (vent-v)/tau sur le pas de simulation.
export function deriveNuages() {
  const vitesse=new T.Vector2(), deplacement=new T.Vector2(), ecart=new T.Vector2();
  let precedent;
  function avancer(temps,vent) {
    if(precedent===undefined) vitesse.copy(vent);
    const dt=Math.max(0,temps-(precedent??temps));
    precedent=temps;
    if(!dt)return 0;
    const tau=1.6, gain=-Math.expm1(-dt/tau);
    ecart.subVectors(vent,vitesse);
    deplacement.addScaledVector(vent,dt).addScaledVector(ecart,-tau*gain);
    vitesse.addScaledVector(ecart,gain);
    return dt;
  }
  return {avancer,vitesse,deplacement};
}

export function createClouds(renderer, sky, low) {
  const size=low?1536:4096;
  const hemi=()=>({
    target:new T.WebGLRenderTarget(size,size/4,{depthBuffer:false,wrapS:T.RepeatWrapping,
      minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true}),
    origine:new T.Vector2(),
  });
  let actif=hemi(), suivant=hemi();
  const uniforms={
    cloudNoise:{value:field(low?64:128)},light:{value:new T.Vector3()},
    cloud:{value:new T.Vector4()},origine:{value:new T.Vector2()}
  };
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms,defines:{STEPS:low?24:60},depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 coord;void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:volume
  }));
  quad.frustumCulled=false;
  const ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const u=sky.material.uniforms;
  Object.assign(u,{mist:{value:0},cloudLut:{value:actif.target.texture},cloudOffset:{value:new T.Vector2()},
    cloudNext:{value:actif.target.texture},cloudNextOffset:{value:new T.Vector2()},cloudMix:{value:0},
    voile:{value:new T.Vector2()},cloudLook:{value:new T.Vector4()}});
  const position=new T.Vector2(), derive=deriveNuages(), hauteur=1150;
  let previous=null, ligne=-1, fondu=0;
  // Répartir le lancer de rayons sur plusieurs images. La table en cours
  // reste invisible jusqu'à la fin, y compris ses niveaux de filtrage.
  function calcul({target,origine},debut,fin) {
    const saved=renderer.getRenderTarget();
    uniforms.origine.value.copy(origine);
    renderer.initRenderTarget(target);
    target.scissorTest=true;
    target.scissor.set(0,debut,size,fin-debut);
    target.texture.generateMipmaps=fin===target.height;
    try {
      renderer.setRenderTarget(target);
      renderer.render(quad,ortho);
    } finally {
      renderer.setRenderTarget(saved);
    }
  }
  function update(p,camera,time,wind) {
    if (!camera)return;
    const dt=derive.avancer(time,wind);
    position.set(camera.position.x,camera.position.z).sub(derive.deplacement).multiplyScalar(1/hauteur);
    u.voile.value.copy(derive.deplacement).multiplyScalar(-1/7800);
    const st=p.stratus??0;
    const c=uniforms.cloud.value;
    const sun=u.lightDir.value;
    const distance=position.distanceTo(actif.origine);
    if(previous!==p || uniforms.light.value.distanceToSquared(sun)>.0001 || distance>.62){
      // Nouvelle météo ou téléportation à l'autre bout du lac.
      previous=p;
      uniforms.light.value.copy(sun);
      const threshold=p.threshold??(p.cumulus ? .642-.128*p.cumCover:.653);
      c.set(threshold,1.05/(p.cumSize??1),.83*(p.cumTall??1),st);
      u.cloudLook.value.set(st,p.brightness??1.19,p.neutral??.5,p.stratusTexture??1);
      actif.origine.copy(position);
      calcul(actif,0,actif.target.height);
      ligne=-1; fondu=0;
    } else if(dt>0) {
      // Recentrer avant que la projection oblique ne puisse aplatir les
      // nuages. L'anticipation ne change ni leur position ni leur vitesse.
      if(ligne<0 && distance>.115){
        suivant.origine.copy(position).addScaledVector(derive.vitesse,-4/hauteur);
        ligne=0;
      }
      if(ligne>=0 && ligne<suivant.target.height) {
        const fin=Math.min(ligne+(low?6:8),suivant.target.height);
        calcul(suivant,ligne,fin);
        ligne=fin;
      } else if(ligne===suivant.target.height) {
        fondu=Math.min(1,fondu+dt/2.5);
        if(fondu===1){
          [actif,suivant]=[suivant,actif];
          ligne=-1; fondu=0;
        }
      }
    }
    const distanceBase=1/(1+.24*c.z);
    u.cloudLut.value=actif.target.texture;
    u.cloudNext.value=(fondu>0?suivant:actif).target.texture;
    u.cloudMix.value=fondu*fondu*(3-2*fondu);
    u.cloudOffset.value.subVectors(position,actif.origine).multiplyScalar(distanceBase);
    u.cloudNextOffset.value.subVectors(position,suivant.origine).multiplyScalar(distanceBase);
  }
  return {update};
}
