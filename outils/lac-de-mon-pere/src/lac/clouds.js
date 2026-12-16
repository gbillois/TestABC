// Cumulus et stratocumulus volumétriques. Le champ 3D est périodique.
// On intègre l'épaisseur optique sur l'hémisphère seulement quand la météo
// ou le soleil change. Le reflet et le ciel consultent la même table angulaire.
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

export function createClouds(renderer, sky, low) {
  const size=low?1536:4096;
  const target=new T.WebGLRenderTarget(size,size/4,{depthBuffer:false,wrapS:T.RepeatWrapping});
  const uniforms={
    cloudNoise:{value:field(low?64:128)},light:{value:new T.Vector3()},
    cloud:{value:new T.Vector4()}
  };
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms,defines:{STEPS:low?24:60},depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 coord;void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:volume
  }));
  quad.frustumCulled=false;
  const ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const u=sky.material.uniforms;
  Object.assign(u,{mist:{value:0},cloudLut:{value:target.texture},cloudOffset:{value:new T.Vector2()},cloudLook:{value:new T.Vector4()}});
  let previous=null;
  function update(p,camera,time,wind) {
    const st=p.stratus??0;
    const c=uniforms.cloud.value;
    const sun=u.lightDir.value;
    // Un seul calcul pour les deux caméras, y compris après un changement d'heure.
    if(previous!==p || uniforms.light.value.distanceToSquared(sun)>.0001){
      previous=p;
      uniforms.light.value.copy(sun);
      const threshold=p.threshold??(p.cumulus ? .642-.128*p.cumCover:.653);
      c.set(threshold,1.05/(p.cumSize??1),.83*(p.cumTall??1),st);
      u.cloudLook.value.set(st,p.brightness??1.19,p.neutral??.5,p.stratusTexture??1);
      const saved=renderer.getRenderTarget();
      renderer.setRenderTarget(target);renderer.render(quad,ortho);renderer.setRenderTarget(saved);
    }
    if(camera)u.cloudOffset.value.set(camera.position.x-wind.x*time,camera.position.z-wind.y*time).multiplyScalar(1/1150);
  }
  return {update};
}
