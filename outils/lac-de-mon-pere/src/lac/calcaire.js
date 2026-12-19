// Blocs de berge. La roche se fracture en dalles, plus sombres au pied
// et sous la ligne d'eau. Un bruit continu dans l'espace du bloc conserve
// exactement les arêtes communes, même aux coutures du polyèdre initial.
import * as T from 'three';
import {mergeVertices, mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {seeded} from './props/outils.js';
import {TOUR} from './chemin.js';

// La bande claire visible sur l'orthophoto de l'anse nord s'amenuise
// sous les saules. Une seconde plage étroite apparaît au pied du virage.
export function pierresNord(x,z) {
  if(z>=-446||x<=75||x>=351)return 0;
  const ss=T.MathUtils.smoothstep;
  return (1-ss(z,-502,-471))*ss(x,75,132)*(1-.8*ss(x,246,297))
    +.66*ss(x,300,314)*(1-ss(x,336,351))*(1-ss(z,-458,-446));
}
export const pierresNordGLSL=`
float pierresNord(vec2 p){
  if(p.y>=-446.||p.x<=75.||p.x>=351.)return 0.;
  return (1.-smoothstep(-502.,-471.,p.y))*smoothstep(75.,132.,p.x)*(1.-.8*smoothstep(246.,297.,p.x))
    +.66*smoothstep(300.,314.,p.x)*(1.-smoothstep(336.,351.,p.x))*(1.-smoothstep(-458.,-446.,p.y));
}`;

export function bloc(seed, detail = 6) {
  const rnd = seeded(seed), phase = rnd()*6.28, skew = .32*(rnd()-.5);
  const sphere = new T.IcosahedronGeometry(1,detail);
  sphere.deleteAttribute('uv');
  sphere.deleteAttribute('normal');
  const geo = mergeVertices(sphere), p = geo.attributes.position, col = [];
  const planes = Array.from({length: 6}, () => new T.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(.95+.22*rnd()));
  const v = new T.Vector3();
  for (let i=0; i<p.count; i++) {
    v.fromBufferAttribute(p,i);
    // Arêtes émoussées, pans de cassure, et quelques strates légèrement inclinées.
    let f = Math.hypot(v.x*v.x,v.y*v.y,v.z*v.z)**.5;
    for (const plane of planes) f = Math.max(f, v.dot(plane));
    v.divideScalar(f);
    const {x,y,z} = v;
    const seam = Math.sin(17*y + 2*x + phase + .6*Math.sin(5*z));
    const bump = .055*Math.sin(5*x+3*z+phase)*Math.cos(6*y-phase) + .022*Math.sin(11*x+17*z+9*y) + .014*seam;
    v.multiplyScalar(1+bump);
    p.setXYZ(i,v.x+.14*y, .51*v.y+skew*x, .76*v.z);
    const c = (.66+.28*y+.075*seam+.065*Math.cos(21*x+16*y+phase)) * (.93+bump);
    col.push(c,c*.951,c*.86);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
  geo.computeVertexNormals();
  return geo;
}

// Les petits galets sont dans le matériau du sol. Seuls les blocs qui
// rompent la silhouette de la berge méritent une géométrie, par tronçon.
// La cote est prise sur le triangle rendu, aussi en qualité légère.
export function blocsNord(group,data,low,appuis,grain) {
  const contour=data.meta.lake.outline,rnd=seeded(73846),lots=[];
  const pierre=bloc(736,low?1:3), objet=new T.Object3D();
  const haut=new T.Vector3(0,1,0), normale=new T.Vector3(),h=data.solPieton;
  const mat=new T.MeshStandardMaterial({roughness:.89,vertexColors:true});
  const limite=low?33:51;
  mat.customProgramCacheKey=()=> 'calcaires-nord-'+limite;
  mat.onBeforeCompile=shader=>{
    shader.uniforms.grainRoche=grain;
    shader.vertexShader='varying vec3 vRoche;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      float distBloc=distance(cameraPosition,instanceMatrix[3].xyz)/max(.7,abs(projectionMatrix[1][1]));
      transformed*=1.-smoothstep(${limite*.57},${limite}.0,distBloc);
      vRoche=(instanceMatrix*vec4(transformed,1.)).xyz;`);
    shader.fragmentShader='varying vec3 vRoche;uniform sampler2D grainRoche;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        vec4 grain=texture2D(grainRoche,vRoche.xz*.87+vRoche.y*vec2(.73,.38));
        vec4 veine=texture2D(grainRoche,vec2(.53*vRoche.x-.26*vRoche.z,vRoche.y*3.1)+.022*grain.gr);
        float humide=1.-smoothstep(.0,.13,vRoche.y+.037*(grain.g-.5));
        diffuseColor.rgb*=mix(vec3(1.),vec3(.62,.59,.53),humide)
           *(.205+.49*grain.b+.29*grain.g+.43*veine.b+.31*veine.r-.37*grain.a);`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,.31,humide);`);
  };
  for(let i=1;i<contour.length;i++){
    const [xa,za]=contour[i-1],[xb,zb]=contour[i];
    if(Math.min(za,zb)>-446||Math.min(xa,xb)>351||Math.max(xa,xb)<75)continue;
    const dx=xb-xa,dz=zb-za,l=Math.hypot(dx,dz),pose=[];
    for(let s=rnd()*.23;s<l;s+=.1+rnd()*.21){
      const t=s/l,a=xa+dx*t,b=za+dz*t,force=pierresNord(a,b);
      if(rnd()>force*(.87+.28*Math.sin(.53*a+.7*b)+.17*Math.sin(a*1.41)))continue;
      const d=(rnd()**1.3*1.36-.16)*(.59+.51*force);
      const x=a-d*dz/l,z=b+d*dx/l,y=data.solPieton(x,z);
      if(y<-.065||y>.49||data.surChemin(x,z,.64))continue;
      const r=.079+.213*rnd()**2;
      if(pose.slice(-5).some(p=>Math.hypot(p.x-x,p.z-z)<.7*(r+p.r)))continue;
      objet.position.set(x,y-.1*r,z);
      objet.scale.set(r,r*(.77+.45*rnd()),r*(.73+.61*rnd()));
      normale.set(h(x-r,z)-h(x+r,z),2.3*r,h(x,z-r)-h(x,z+r)).normalize();
      objet.quaternion.setFromUnitVectors(haut,normale);
      objet.rotateY(rnd()*Math.PI*2).rotateX(.48*(rnd()-.5)).rotateZ(.37*(rnd()-.5));
      objet.updateMatrix();
      const humide=.45+.55*T.MathUtils.smoothstep(y,-.04,.22);
      const teinte=new T.Color(rnd()<.48?0xc1bcb1:0xafa598).multiplyScalar((.64+.53*rnd())*humide);
      pose.push({x,z,r,m:objet.matrix.clone(),teinte});
      appuis.push([x,z,.84*r]);
    }
    if(!pose.length)continue;
    const mesh=new T.InstancedMesh(pierre,mat,pose.length);
    pose.forEach(({m,teinte},j)=>{mesh.setMatrixAt(j,m);mesh.setColorAt(j,teinte);});
    mesh.name='galets-anse-nord';
    mesh.receiveShadow=true;
    mesh.userData.sansContact=true;
    mesh.userData.noCast=true;
    mesh.computeBoundingSphere();
    group.add(mesh);
    lots.push(mesh);
  }
  return camera=>{
    const portee=limite*Math.max(.7,Math.abs(camera.projectionMatrix.elements[5]))+2;
    for(const mesh of lots)mesh.visible=mesh.boundingSphere.distanceToPoint(camera.position)<portee;
  };
}

// Stations sur le tour et longueurs des petits bancs (m). L'emplacement
// exact de chaque pierre est estimé, la ligne de rive vient du relief du jeu.
const bancs = [[694,9],[681,13],[671,8],[661,9],[647,11],[638,8],[627,7],[607,6],[590,5],[806,7]];
export function createCalcaire(data, low) {
  const group = new T.Group(), rnd = seeded(7281);
  group.name = 'calcaires-de-rive';
  const rocks = Array.from({length:6}, (_, i) => bloc(105+i*313,low?3:7));
  const stone = new T.MeshStandardMaterial({color:0xb9ae99,vertexColors:true,roughness:.94});
  const stems = new T.MeshStandardMaterial({color:0x52632b,roughness:.9});
  const petals = new T.MeshStandardMaterial({color:0xc42412,side:T.DoubleSide});
  const ground = data.groundAt;
  for (const [i,len] of bancs) {
    const x0 = TOUR[i*2], z0 = TOUR[i*2+1];
    let tx = TOUR[2*i+2]-TOUR[2*i-2], tz = TOUR[2*i+3]-TOUR[2*i-1];
    const l = Math.hypot(tx,tz);
    tx /= l; tz /= l;
    const pierres = [], fleurs = [], tiges = [], places = [];
    // Recherche perpendiculaire au chemin, vers le lac. On s'arrête sur
    // la première berge, sans chercher une autre rive dans un rayon arbitraire.
    for (let u=-len/2; u<len/2; u+=.45+.66*rnd()) {
      const px=x0+tx*u,pz=z0+tz*u;
      let d=1.6;
      while (d<12 && ground(px-tz*d,pz+tx*d)>.12) d+=.15;
      if (d>=12) continue;
      for (let k=0;k<3;k++) {
        const a=d+(rnd()-.55)*1.45, b=(rnd()-.5)*.8;
        const x=px-tz*a+tx*b, z=pz+tx*a+tz*b, y=ground(x,z);
        const r=k===0?.34+.36*rnd():.11+.22*rnd();
        if (y<-.22 || y>.72 || data.surChemin(x,z,r*1.35+.2) || data.surRoute(x,z)) continue;
        if (places.some(([u,v,s])=>Math.hypot(x-u,z-v)<.84*(s+r))) continue;
        places.push([x,z,r]);
        const g=rocks[Math.floor(rnd()*rocks.length)].clone();
        g.scale(r,r*(.75+.48*rnd()),r).rotateY(rnd()*Math.PI).translate(x,y-.07*r,z);
        const col=g.attributes.color, tint=.7+.48*rnd();
        for (let j=0;j<col.count;j++) {
          const value=tint*(.48+.52*T.MathUtils.smoothstep(g.attributes.position.getY(j),-.06,.24));
          col.setXYZ(j,col.getX(j)*value,col.getY(j)*value,col.getZ(j)*value);
        }
        pierres.push(g);
      }
      const a=d-.9-1.6*rnd(), x=px-tz*a,z=pz+tx*a,y=ground(x,z);
      if (a<2 || y<.22 || data.surChemin(x,z,.4) || data.surRoute(x,z) || places.some(([u,v,r])=>Math.hypot(x-u,z-v)<r+.15)) continue;
      const h=.29+.21*rnd(), lean=.22*(rnd()-.5);
      tiges.push(new T.CylinderGeometry(.003,.005,h,5).translate(0,h/2,0).rotateZ(lean).translate(x,y-.01,z));
      for (let k=0;k<4;k++) {
        const angle=k*1.57;
        fleurs.push(new T.SphereGeometry(.021,6,3,0,Math.PI*2,1.3,1.84).scale(1,.68,1)
          .rotateZ(.55).translate(.014,0,0).rotateY(angle).translate(x-h*Math.sin(lean),y+h*Math.cos(lean)-.002,z));
      }
    }
    for (const [pieces,mat,name] of [[pierres,stone,'calcaire'],[fleurs,petals,'coquelicots'],[tiges,stems,'tiges']]) {
      if (!pieces.length) continue;
      const mesh=new T.Mesh(mergeGeometries(pieces),mat);
      mesh.name=name; mesh.receiveShadow=true; mesh.castShadow=mat===stone;
      mesh.userData.sansContact=mat!==stone;
      group.add(mesh);
    }
  }
  return group;
}
