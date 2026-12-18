import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Remplace les cylindres opaques des deux champignons d'eau et les
// disques des jets. Les hauteurs des retombées suivent les chapeaux du
// GLB. Les bulles et les gerbes suivent le même horaire que les bassins.
export function jeuxEau(parent,sol) {
  const g=new T.Group();
  g.position.y=sol;
  g.name='jeux-eau';
  parent.add(g);
  const temps={value:0};
  const ajouter=(nom,geo,shader,options={})=>{
    const mat=new T.MeshBasicMaterial({color:0xe4fafc,transparent:true,opacity:.8,
      depthWrite:false,side:T.DoubleSide,...options});
    mat.forceSinglePass=true;
    mat.customProgramCacheKey=()=>nom;
    mat.onBeforeCompile=s=>{
      s.uniforms.seconde=temps;
      s.fragmentShader='uniform float seconde; varying vec2 uvEau;\n'+s.fragmentShader.replace(
        '#include <color_fragment>','#include <color_fragment>\n'+shader);
      s.vertexShader='varying vec2 uvEau;\n'+s.vertexShader.replace(
        '#include <begin_vertex>','#include <begin_vertex>\nuvEau=uv;');
    };
    const o=new T.Mesh(geo,mat);
    o.name=nom;g.add(o);
  };
  const rideaux=[], bouillons=[];
  function remous(x,z,r){
    bouillons.push(new T.PlaneGeometry(2*r,2*r).rotateX(-Math.PI/2).translate(x,-.063,z));
  }
  for(const [x,z,h] of [[626.35,557.9,2.1],[597.8,523.2,2.47]]){
    const rideau=new T.CylinderGeometry(1.263,1.56,h+.092,96,10,true);
    const {position:p,uv}=rideau.attributes;
    for(let i=0;i<p.count;i++){
      const a=uv.getX(i)*Math.PI*2,t=Math.sqrt(1-uv.getY(i));
      const r=1.264+t*(.28+.042*Math.cos(a*21)+.026*Math.cos(a*40));
      p.setXYZ(i,x+Math.sin(a)*r,p.getY(i)+h*.5-.046,z+Math.cos(a)*r);
    }
    rideaux.push(rideau);
    for(let i=0;i<24;i++)remous(x+1.55*Math.cos(i*Math.PI/12),z+1.55*Math.sin(i*Math.PI/12),.275);
  }
  for(let i=0;i<20;i++)if(i<4||i>8) {
    remous(633.8+4.8*Math.cos(i*Math.PI/10),525.5-4.8*Math.sin(i*Math.PI/10),.49);
  }
  remous(611.03,528.62,.75);
  remous(611.18,529.22,.72);

  ajouter('douches-ludolac',mergeGeometries(rideaux),`
    float t=sqrt(max(0.,1.-uvEau.y));
    float a=uvEau.x*6.283185;
    float b=seconde*5.;
    float ruban=a*24.+.44*sin(a*37.-t*8.+b);
    float pluie=sin(5.*ruban+b)*sin(a*105.-t*34.+b*4.)+.64*cos(a*79.+t*40.-b*6.);
    float rideau=sin(ruban)+.54*cos(a*42.-t*13.+b*1.6)+.47*pluie;
    diffuseColor.a*= (.44+.22*pluie+.27*pow(abs(sin(ruban)),9.))*
                    smoothstep(-1.,.31,rideau+1.4-t*1.9);
  `);
  ajouter('bulles-ludolac',mergeGeometries(bouillons),`
    vec2 p=uvEau*2.-1.;
    float r=length(p);
    float b=seconde*3.;
    float e=sin(47.*p.x-b)*sin(64.*p.y+b)+sin(32.*r-2.*b+1.7*sin(p.y*18.-b));
    diffuseColor.a*=(.73+.33*e)*(1.-smoothstep(.2,.94,r+.15*sin(32.*p.x+.4*b)*cos(16.*p.y+.8*b)));
  `);
  return (t,ouvert)=>{temps.value=t;g.visible=ouvert;};
}
