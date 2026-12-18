// Conserver la peinture d'origine des yeux, du visage et des mains.
// L'index de découpe et les variantes de coupe sont privés au vestiaire.
// Ne jamais élaguer la géométrie des équipages ou du joueur par effet de bord.
import * as T from 'three';
import {patron,HAUT,PAN,ACCENT,PEAU,SEMELLE,CHEVEUX,ANTHRACITE,INOX,VERRE} from './patron.js';
const {smoothstep,lerp}=T.MathUtils;
const {sin,cos,abs,max,PI}=Math;
export function visage(H,source,forme,profil) {
  const {P,J}=H, homme=H.nom==='aventurier', pos=source.attributes.position;
  const g=new T.BufferGeometry(), idx=[];
  const cp=new T.Vector3(),v=new T.Vector3();
  const cou=P[J.Neck].y+(homme?.025:.063), main=abs(P[J.LeftHand].x)+(homme?.001:.006);
  const I=source.index.array, cheveux=new Float32Array(pos.count);
  for(let i=0;i<I.length;i+=3){
    cp.set(0,0,0);
    for(let j=0;j<3;j++)cp.add(v.fromBufferAttribute(pos,I[i+j]));
    cp.multiplyScalar(1/3);
    if((cp.y>cou&&abs(cp.x)<.152)||(abs(cp.x)>main&&cp.y>1.17))idx.push(I[i],I[i+1],I[i+2]);
  }
  for(const key of ['uv','skinIndex','skinWeight'])g.setAttribute(key,source.attributes[key]);
  const points=pos.clone();
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i);
    // Faire rentrer le bord irrégulier de la main dans le poignet
    // articulé. La découpe brute restait visible au-dessus du cintre.
    if(abs(x)>main-.049&&abs(x)<main+.048&&y>1.17){
      const poignet=P[x>0?J.LeftHand:J.RightHand],f=.53+.47*smoothstep(abs(x),main-.018,main+.047);
      points.setXYZ(i,x,lerp(poignet.y,y,f),lerp(poignet.z,z,f));
    }
    if(y<cou-.035||abs(x)>.16)continue;
    const derriere=1-smoothstep(z,-.016,.031);
    const sommet=smoothstep(y,homme?1.579:1.55,homme?1.63:1.61);
    const tempe=smoothstep(abs(x),.069,.102)*smoothstep(y,1.52,1.61);
    const m=max(derriere*smoothstep(y,cou+.012,cou+.055),sommet,tempe);
    const menton=1-smoothstep(y,cou+.025,cou+.091);
    const joue=profil*(1-m)*smoothstep(y,cou,cou+.04);
    // Desserrer ou plaquer les mèches en gardant la raie et les oreilles.
    const rayon=forme==='court'?-.152:forme==='plaque'?-.094:forme==='volume'?.103:0;
    const f=1+m*rayon;
    const z0=homme?.008:-.016;
    // Rentrer sous le cou les triangles découpés au bas du modèle
    // d'origine, pour qu'aucune pointe ne traverse la nuque.
    const nuque=lerp(.72,1,smoothstep(y,cou+.003,cou+.023));
    points.setXYZ(i,(x-.002)*(f+joue*(.051+.048*menton))*nuque+.002,
      (y-1.566)*(1+m*rayon*.63-joue*.038)+1.566,
      (z-z0)*(1+m*rayon*.76)*nuque+z0+joue*.003);
    cheveux[i]=max(tempe,derriere*smoothstep(y,cou+.032,cou+.108),smoothstep(y,1.611,1.661));
  }
  g.setIndex(idx);g.setAttribute('position',points);
  g.setAttribute('meche',new T.BufferAttribute(cheveux,1));
  // L'atlas comporte des coutures. Garder les normales lissées d'origine
  // aux limites d'îlots, notamment sur le nez et les phalanges.
  g.setAttribute('normal',source.attributes.normal);
  return g;
}

export function carnation(H,palette) {
  const m=H.mesh.material, homme=H.nom==='aventurier';
  const base=new T.Color(homme?'#cc947e':'#f9c29b');
  m.onBeforeCompile=sh=>{
    sh.uniforms.chevelure={value:palette[CHEVEUX]};
    sh.uniforms.peau={value:palette[PEAU]};
    sh.uniforms.origine={value:base};
    sh.vertexShader='attribute float meche; varying vec2 zones;\n'+sh.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nzones=vec2(meche,position.y);');
    sh.fragmentShader='uniform vec3 chevelure,peau,origine; varying vec2 zones;\n'+sh.fragmentShader.replace(
      '#include <map_fragment>',`
        #include <map_fragment>
        vec3 pigment=diffuseColor.rgb;
        float roux=1.-smoothstep(.194,.367,pigment.b/max(.011,pigment.r));
        float masque=max(zones.x,roux*smoothstep(1.43,1.502,zones.y));
        vec3 carnation=pigment*peau/origine;
        float niveau=clamp(pigment.r/(origine.r*.36),.06,2.4);
        diffuseColor.rgb=mix(carnation,chevelure*niveau,masque);
      `);
  };
  m.customProgramCacheKey=()=>'visage:promenade';
}

export function accessoires(H,coiffe,lunettes) {
  const {point,serie,galon,ovale,finir}=patron(),os=H.J.Head;
  const homme=H.nom==='aventurier', z0=homme?.006:-.022, yeux=homme?1.564:1.541;
  if(coiffe==='bonnet'||coiffe==='casquette'){
    const bonnet=coiffe==='bonnet';
    const h=bonnet?.163:.124;
    const r=homme?.11:.122;
    serie(26,[[0,.99],[.046,1],[.181,1],[.43,.968],[.63,.88],[.79,.713],[.936,.46],[1,.196],[1.015,.009]],
      ([t,k],s,c,a)=>{
        const cote=k*(1+sin(a*25)*.008);
        point(r*cote*s,1.59+t*h+(1-t)*c*.014,z0+c*cote*.133-t*t*(bonnet?.038:.011),
          bonnet?HAUT:PAN,os,.93+.07*t+.037*cos(a*6));
      });
    serie(26,[[-.012,1.005],[-.008,1.023],[bonnet?.032:.009,1.023],[bonnet?.036:.012,.993]],
      ([y,f],s,c,a)=>point(r*s*f,1.59+y+c*.014,z0+c*.133*f,bonnet?HAUT:ACCENT,os,.86+.084*sin(12*a)));
    if(!bonnet){
      // Visière bombée, passepoil et bouton de la calotte.
      ovale(.002,1.601,z0+.142,.104,.007,.072,PAN,os,.94,24,7,.082);
      ovale(0,1.716,z0-.011,.011,.006,.011,ACCENT,os,1,10,5);
      ovale(.002,1.639,z0+.122,.021,.014,.005,SEMELLE,os,1,12,6);
      for(const s of [-1,1])galon([[s*.091,1.61,z0+.081],[s*.08,1.656,z0+.069],[s*.044,1.7,z0+.041],[0,1.716,z0-.011]],.0018,ACCENT,os,5);
    }
  }
  if(coiffe==='chignon'||coiffe==='queue'){
    const up=coiffe==='chignon', y=up?1.665:1.578,z=z0-(up?.083:.121);
    ovale(0,y,z,.063,.056,.051,CHEVEUX,os,1,18,9);
    ovale(0,y+.004,z-.021,.051,.041,.039,ACCENT,os,.96,16);
    for(let j=0;j<11;j++){
      const a=j*PI*2/11,x=.033*sin(a),d=.024*cos(a);
      const ligne=up?[[x*.66,y,z],[x,y+.024+d,z-.039],[x*.94,y+.043+d,z-.05],[x*.64,y+.053+d,z-.021],[0,y+.025,z]]:
        [[x*.6,y+d,z],[x*.79,y+.015+d,z-.051],[x,y-.025+d,z-.092],[x*.91+.007,y-.107+d,z-.107],
        [x*.56+.017,y-.172+d,z-.092,os,.76],[x*.69+.021,y-.21+d,z-.1,os,.04]];
      galon(ligne,.018,CHEVEUX,os,8,.77+.38*cos(a*3));
    }
  }
  if(coiffe==='barbe'){
    // Barbe courte le long de la mâchoire, sous la lèvre.
    for(let i=-9;i<=9;i++){
      const a=i/9*1.35;
      const x=.071*sin(a),z=.014+.082*cos(a),y=1.47+.034*abs(a);
      ovale(x,y,z,.015,.016+.014*abs(a),.016,CHEVEUX,os,.76+.12*cos(a*17),9,5);
    }
    for (const s of [-1,1])ovale(s*.015,1.507,.105,.021,.006,.005,CHEVEUX,os,.84,10,5);
  }
  if(lunettes){
    const avant=homme?.115:.104;
    for(const s of [-1,1]){
      const x=s*.039;
      ovale(x,yeux,avant,.037,.025,.009,ANTHRACITE,os,1,18,7);
      ovale(x,yeux,avant+.003,.034,.022,.009,VERRE,os,1,18,7);
      galon([[s*.069,yeux+.006,avant],[s*.085,yeux+.005,avant-.041],[s*.087,yeux+.002,.002]],
        .0046,ANTHRACITE,os);
      ovale(x-s*.02,yeux+.007,avant+.011,.005,.002,.0016,INOX,os,1,7,5);
    }
    galon([[-.011,yeux+.006,avant],[0,yeux+.009,avant+.007],[.011,yeux+.006,avant]],.004,ANTHRACITE,os);
  }
  return finir();
}
