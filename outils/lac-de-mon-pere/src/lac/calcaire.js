// Blocs de berge. La roche se fracture en dalles, plus sombres au pied
// et sous la ligne d'eau. Un bruit continu dans l'espace du bloc conserve
// exactement les arêtes communes, même aux coutures du polyèdre initial.
import * as T from 'three';
import {mergeVertices, mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {seeded} from './props/outils.js';
import {TOUR} from './chemin.js';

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
