// Plages minérales du Ludolac, cinq départs côté annexe, échelles et
// îlots de végétation. Photos 16, 24, 25 et 28 et contours BD ORTHO.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {capBassin, chaise, echelles, massifs, nage} from './circulation-ludolac.js';
import {distanceContour} from './contour.js';
import {plantShrubs} from './shrubs.js';
import {ombrePiedGLSL} from './assises.js';

function beton(assises) {
  // Granulat lavé sur une trame de 4 m. La même graine produit les
  // grains de gravier et leur léger relief. Les mipmaps filtrent le tout.
  const n=512, rgba=new Uint8Array(4*n*n), hauteur=new Uint8Array(n*n);
  let seed=3819;
  const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const k=j*n+i;
    const d=Math.min(i,j,n-1-i,n-1-j);
    const granulat=(rnd()+rnd()-1)*40;
    const joint=d<1?-31:d<2?5:0;
    const t=granulat + joint + 4*Math.sin((i+2*j)*Math.PI*2/n) + 2.4*Math.cos((i*3-j)*Math.PI*2/n);
    rgba[4*k]=Math.min(255,215+t); rgba[4*k+1]=189+t; rgba[4*k+2]=152+t+.12*granulat;
    rgba[4*k+3]=255;
    hauteur[k]=132+joint*2+granulat;
  }
  const map=new T.DataTexture(rgba,n,n), bumpMap=new T.DataTexture(hauteur,n,n,T.RedFormat);
  map.colorSpace=T.SRGBColorSpace;
  for(const t of [map,bumpMap]){
    t.wrapS=t.wrapT=T.RepeatWrapping;
    t.repeat.setScalar(.25);
    t.rotation=capBassin;
    t.magFilter=T.LinearFilter;
    t.minFilter=T.LinearMipmapLinearFilter; t.generateMipmaps=true;
    t.anisotropy=8; t.needsUpdate=true;
  }
  const m=new T.MeshStandardMaterial({map,bumpMap,bumpScale:.0018,roughness:.89});
  m.onBeforeCompile=s=>{
    s.uniforms.assises={value:assises};
    s.vertexShader='varying vec2 vDalle;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n vDalle=position.xz;');
    s.fragmentShader='varying vec2 vDalle;\n'+ombrePiedGLSL+s.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\n diffuseColor.rgb*=1.-.77*ombrePied(vDalle);');
  };
  return m;
}

export function plagesBassins(parent,sol,dalle,contour,low,assises) {
  const g=new T.Group();
  g.position.y=sol;
  g.name='abords-ludolac';
  parent.add(g);
  const surface=new T.Mesh(dalle,beton(assises));
  surface.name='ludolac-plage'; surface.receiveShadow=true;
  g.add(surface);

  // Un seul lot par finition. Les coordonnées restent dans le repère
  // métrique du jeu et les obstacles reprennent les mêmes polygones.
  const lots=new Map();
  const ajouter=(mat,geo)=>{
    if(!lots.has(mat))lots.set(mat,[]);
    const obj=geo.index ? geo.toNonIndexed() : geo;
    obj.deleteAttribute('uv');
    lots.get(mat).push(obj);
  };
  const boite=(mat,x,y,z,l,h,p,a=0,r=0)=>{
    const geo=r?new RoundedBoxGeometry(l,h,p,2,r):new T.BoxGeometry(l,h,p);
    ajouter(mat,geo.rotateY(-a).translate(x,y,z));
  };
  const ciment=0xc6ad8d, blanc=0xe6e1d7, bois=0xa07048, terre=0x594637;
  const acier=0xc3cbd1, inox=0x888e94, creux=0x484848;
  // Joue sous le chant extérieur. Le terrain est légèrement plus bas
  // que le béton pour ne pas traverser le dallage en changeant de grille.
  const bord=(p,h,y,r,c)=>{
    p.forEach(([x,z],i)=>{
      const [u,v]=p[(i+1)%p.length];
      boite(c,(x+u)/2,y,(z+v)/2,Math.hypot(u-x,v-z)+.007,h,r,Math.atan2(v-z,u-x));
    });
  };
  bord(contour,.39,-.196,.059,ciment);
  const tube=(p,r,mat=acier)=>{
    const courbe = new T.CatmullRomCurve3(p.map(v=>new T.Vector3(...v)));
    ajouter(mat,new T.TubeGeometry(courbe,p.length*3,r,9,false));
  };
  const bloc=(mat,u,y,v,l,h,p,r=0)=>{
    const [x,z]=nage(u,v);
    boite(mat,x,y,z,l,h,p,capBassin,r);
  };
  const point=(u,y,v)=>{const [x,z]=nage(u,v);return [x,y,z];};
  // Parement blanc de la tête du bassin, face au belvédère du toboggan.
  bloc(blanc,50.34,.138,7.5,.58,.306,15.46,.025);
  for(let i=0;i<5;i++){
    const v=1.5+3*i;
    bloc(blanc,50.28,.431,v,.477,.31,.466,.032);
    bloc(blanc,50.23,.618,v,.602,.1,.572,.016);
    bloc(0xbbbdbb,50.23,.671,v,.536,.012,.51);
    // Prise de dos et deux petits retours en inox.
    tube([point(50.04,.485,v-.18),point(49.943,.485,v-.18),
      point(49.94,.34,v-.18),point(49.94,.34,v+.18),point(49.943,.485,v+.18),
      point(50.04,.485,v+.18)],.017);
  }
  for(const [u,v] of echelles) {
    const s=v===0?-1:1;
    for(const a of [u-.264,u+.264]){
      tube([point(a,.002,v+s*.574),point(a,.52,v+s*.556),point(a,.713,v+s*.46),
        point(a,.785,v+s*.286),point(a,.731,v+s*.079),point(a,.55,v-s*.095),
        point(a,.273,v-s*.135),point(a,-.73,v-s*.137),point(a,-.784,v)],.022);
      bloc(inox,a,.019,v+s*.572,.104,.038,.102,.016);
    }
    bloc(blanc,u,.07,v-s*.14,.55,.037,.122,.009);
    for(let i=1;i<=3;i++)bloc(inox,u,.07-i*.269,v-s*.14,.55,.034,.112,.006);
  }
  // Caniveau affleurant sur les deux longueurs. Des sections d'un
  // mètre scandent la grille. Les fentes sont filtrées à distance.
  for (const v of [-.395,15.395]){
    bloc(creux,25,.001,v,50,.005,.185);
    for(let i=0;i<50;i++)bloc(0xc9c5b7,i+.5,.006,v,.987,.006,.162);
  }
  // Chaise haute visible entre la tête des lignes et l'îlot central.
  const siege=(u,y,v)=>[chaise[0]+u,y,chaise[1]+v];
  for(const i of [-1,1]){
    tube([siege(.47*i,.005,.64),siege(.346*i,1.76,.115),siege(.346*i,1.76,-.32),
      siege(.416*i,.005,-.51)],.025);
    tube([siege(.35*i,1.56,-.39),siege(.35*i,2.025,-.36),siege(.35*i,2.027,.1),
      siege(.35*i,2.32,.19)],.018);
  }
  for(let i=1;i<=5;i++)boite(acier,...siege(0,i*.298,.644-.089*i),.927-.042*i,.055,.091);
  for(let i=0;i<4;i++){
    boite(bois,...siege(0,1.789,-.333+i*.122),.694,.055,.109);
    boite(blanc,...siege(0,1.911+.115*i,.127+.014*i),.727,.102,.049);
  }

  let seed=1001;
  const alea=()=>(seed=seed*16807%2147483647)/2147483647;
  const plants=[];
  for(const [j,p] of massifs.entries()){
    const poly=new T.Shape(p.map(([x,z])=>new T.Vector2(x,-z)));
    ajouter(terre,new T.ShapeGeometry(poly).rotateX(-Math.PI/2).translate(0,.026,0));
    bord(p,.08,.037,.119,ciment);
    const xs=p.map(a=>a[0]), zs=p.map(a=>a[1]);
    for(let x=Math.min(...xs)+.42; x<Math.max(...xs); x+=1.13)
      for(let z=Math.min(...zs)+.44;z<Math.max(...zs);z+=1.11){
        const u=x+.19*(alea()-.5),v=z+.23*(alea()-.5), d=-distanceContour(u,v,p);
        if(d<.334)continue;
        const r=Math.min(d+.15,.806+.19*alea());
        const h=Math.min(r*1.76,(j===0||j===5) ? .71+alea()*.48 : .455+alea()*.18);
        const color=new T.Color(j===0||j===5?0x496526:0x3e5523).multiplyScalar(.69+alea()*.5);
        plants.push({x:u,y:h*.399,z:v,rx:r,ry:h*.612,rz:r,color});
      }
  }
  // Les repousses seules laissaient voir le paillage à travers la haie.
  const coeurs=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),
    new T.MeshStandardMaterial({roughness:1}),plants.length);
  const pivot=new T.Object3D();
  plants.forEach(({x,y,z,rx,ry,rz,color},i)=>{
    pivot.position.set(x,y,z);
    pivot.scale.set(.93*rx,.84*ry,.92*rz);
    pivot.rotation.y=alea()*Math.PI;
    pivot.updateMatrix(); coeurs.setMatrixAt(i,pivot.matrix);
    coeurs.setColorAt(i,color.clone().multiplyScalar(.63));
  });
  coeurs.name='massifs-ludolac'; coeurs.castShadow=coeurs.receiveShadow=true;
  g.add(coeurs);
  plantShrubs(g,plants,low);
  for (const [color,geos] of lots){
    const metal=color===acier||color===inox;
    const mat=new T.MeshStandardMaterial({color,roughness:metal ? .26 : .81,metalness:metal ? .61 : 0});
    if(color===0xc9c5b7){
      mat.onBeforeCompile=shader=>{
        shader.vertexShader='varying float vGrille;\n'+shader.vertexShader.replace(
          '#include <begin_vertex>', '#include <begin_vertex>\n vGrille=dot(position.xz-vec2(599.546,487.991),vec2(.99396,.10973))*50.;');
        shader.fragmentShader='varying float vGrille;\n'+shader.fragmentShader.replace(
          '#include <color_fragment>',`#include <color_fragment>
           float aGrille=1.-smoothstep(.2,.48,fwidth(vGrille));
           diffuseColor.rgb*=mix(.78,1.-.73*smoothstep(.31,.38,abs(fract(vGrille)-.5)),aGrille);`);
      };
    }
    const mesh=new T.Mesh(mergeGeometries(geos),mat);
    mesh.castShadow=color!==creux && color!==terre;mesh.receiveShadow=true;
    mesh.name='equipements-bassins'; g.add(mesh);
  }
}
