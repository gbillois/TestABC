// Portillons sur gonds et portails coulissants. La position du vantail
// détermine à la fois le rendu et le passage physiquement disponible.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {etiquette} from './entree-voile.js';

function box(w, h, d, x, y, z) { return new T.BoxGeometry(w, h, d).translate(x, y, z); }

// hinge, end : [x, z] des deux bouts du vantail fermé ; y : pied ; dedans : [x, z] d'un point du côté où il s'ouvre.
// style 'coulissant' : le portail de l'allée de la maison bleue (lattes verticales brun foncé dans un cadre), qui glisse
// derrière le mur, côté jardin, quand on arrive à moins de 5 m.
export function createGate(data, {hinge, end, y, style = 'bois', hauteur = 1.2, dedans, nom, angle = 1.75, ouverture}) {
  const L = Math.hypot(end[0] - hinge[0], end[1] - hinge[1]);
  // Deux vantaux synchrones évitent qu'un battant de presque 7 m
  // traverse une coque ou le bâtiment en s'ouvrant au passage.
  if(style==='grille' && L>3.7 && !ouverture) {
    const group=new T.Group(), centre=hinge.map((x,i)=>(x+end[i])/2);
    group.name=nom;
    const battants=[hinge,end].map((p,i)=>createGate(data,{
      hinge:p,end:centre.map((v,j)=>v+(p[j]-v)*.05/L),y,style,hauteur,dedans,nom:nom+'-'+i,angle,ouverture:[hinge,end],
    }));
    for(const b of battants)group.add(b.group);
    return {group,centre,update(dt,x,z){for(const b of battants)b.update(dt,x,z);}};
  }
  const parts = [], club=style==='portail-club';
  if(club) {
    const n=Math.round((L-.143)/.153);
    for(let i=1;i<n;i++)parts.push(box(.031,hauteur-.186,.034,.0715+(L-.143)*i/n,.14+(hauteur-.186)/2,0));
    for(const x of [.041,L-.041])parts.push(box(.082,hauteur,.08,x,.065+hauteur/2,0));
    parts.push(box(L-.156,.106,.08,L/2,.116,0));
    parts.push(box(L-.156,.081,.077,L/2,hauteur+.023,0));
    for(const x of [.37,L-.37])parts.push(box(.174,.057,.089,x,.055,0));
    for(const x of [L*.29,L*.71])parts.push(box(.392,.268,.024,x,1.145,.037));
  } else if (style === 'bois') {
    // portillon de lattes verticales brunes, deux traverses, poignée
    for (let i = 0; i < 11; i++) parts.push(box(.074, hauteur - .06, .052, (i + .5) * L / 11, .21 + (hauteur - .06) / 2, 0));
    for (const h of [.28, hauteur * .93]) parts.push(box(L, .075, .045, L / 2, h, .031));
  } else if (style === 'coulissant') {
    const n = Math.round(L / .11);
    for (let i = 0; i < n; i++) parts.push(box(.075, hauteur - .12, .03, (i + .5) * L / n, .1 + hauteur / 2, 0));
    for (const h of [.1, hauteur + .04]) parts.push(box(L, .07, .05, L / 2, h, 0));
    for (const u of [.03,L*.283,L*.283+.074,L-.03]) parts.push(box(.06,hauteur,.053,u,.1+hauteur/2,0));
    // Poignée du portillon incorporé et deux galets de guidage.
    parts.push(box(.131,.029,.074,L*.283-.075,.885,.046));
    parts.push(box(.037,.184,.073,L*.283-.062,.852,.046));
    for(const u of [.28,L-.28]) parts.push(box(.165,.079,.094,u,.061,0));
  } else {
    // grille de barreaux crème, cadre et lisses
    const n = Math.ceil(L / .166);
    for (let i = 0; i <= n; i++) parts.push(box(.03, hauteur, .03, i * L / n, .14 + hauteur / 2, 0));
    for (const h of [.23, hauteur + .1]) parts.push(box(L, .06, .045, L / 2, h, 0));
  }
  const mat = new T.MeshStandardMaterial({color: style === 'bois' ? 0x6b4a33 : style === 'coulissant' ? 0x4a3226 : style === 'grille' ? 0x738084 : 0xe4ddbb, roughness: style === 'grille' || style === 'fer' ? .45 : .8, metalness: style === 'bois' || style === 'coulissant' ? 0 : .5});
  const leaf = new T.Mesh(mergeGeometries(parts), mat);
  leaf.castShadow = leaf.receiveShadow = true;
  if(club) {
    mat.color.set(0xfffbef);
    mat.metalness=.096;mat.roughness=.43;
    for(const k of [0,1]) {
      const plaque=new T.Mesh(new T.PlaneGeometry(.386,.261),etiquette(T,k===0));
      plaque.position.set(L*(k?.71:.29),1.145,.051);
      leaf.add(plaque);
    }
    const metal=new T.MeshStandardMaterial({color:0x454947,metalness:.59,roughness:.58});
    for(const x of [.37,L-.37]) {
      const roue=new T.Mesh(new T.CylinderGeometry(.052,.052,.045,14).rotateX(Math.PI/2),metal);
      roue.position.set(x,.064,0);
      leaf.add(roue);
    }
  }
  if (style === 'bois') {
    const knob = new T.Mesh(new T.SphereGeometry(.035, 10, 8), new T.MeshStandardMaterial({color: 0x1c1c1a, metalness: .6, roughness: .4}));
    knob.position.set(L - .12, .98, .07);
    leaf.add(knob);
  }
  const pivot = new T.Group();
  pivot.name = nom || 'porte';
  pivot.position.set(hinge[0], y, hinge[1]);
  const base = Math.atan2(-(end[1] - hinge[1]), end[0] - hinge[0]);
  pivot.rotation.y = base;
  pivot.add(leaf);
  // sens d'ouverture : vers le point « dedans »
  const mx = (hinge[0] + end[0]) / 2, mz = (hinge[1] + end[1]) / 2;
  const nx = -(end[1] - hinge[1]) / L, nz = (end[0] - hinge[0]) / L;
  const sens = ((dedans[0] - mx) * nx + (dedans[1] - mz) * nz) > 0 ? -1 : 1;
  let ouvert = 0;
  // (coulissant : le vantail reste dans son plan, décalé de 30 cm vers l'intérieur, et glisse au-delà du gond)
  if (style === 'coulissant') leaf.position.z = -sens * .3;
  if(club)leaf.position.z=-sens*.179;
  data.contacts?.suivre(deposer=>{
    const c=Math.cos(pivot.rotation.y), s=Math.sin(pivot.rotation.y);
    deposer(hinge[0]+leaf.position.x*c+leaf.position.z*s,y,
      hinge[1]-leaf.position.x*s+leaf.position.z*c,.044,nom,L*c,-L*s,hauteur+.15);
  });
  let demande=false;
  function update(dt, px, pz) {
    if(club){
      // Ouverture anticipée et hystérésis, pour éviter de commander
      // une fermeture au milieu du passage ou des allers-retours.
      const t=T.MathUtils.clamp(((px-hinge[0])*nz-(pz-hinge[1])*nx)/L,0,1);
      const distance=Math.hypot(hinge[0]+t*L*nz-px,hinge[1]-t*L*nx-pz);
      demande=distance<(demande?10.3:8.43);
      ouvert=T.MathUtils.clamp(ouvert+(demande?dt/2.36:-dt/3.62),0,1);
      leaf.position.x=ouvert*ouvert*(3-2*ouvert)*(L+.142);
      return;
    }
    let pres = Math.hypot(px - mx, pz - mz) < (style === 'coulissant' ? 5 : 4.2);
    if(ouverture){
      const [[x,z],[u,v]]=ouverture, dx=u-x,dz=v-z;
      const t=T.MathUtils.clamp(((px-x)*dx+(pz-z)*dz)/(dx*dx+dz*dz),0,1);
      pres=Math.hypot(px-x-t*dx,pz-z-t*dz)<5.4;
    }
    ouvert += ((pres ? 1 : 0) - ouvert) * -Math.expm1(-dt * (style === 'coulissant' ? 1.2 : 3.8));
    if (style === 'coulissant') leaf.position.x = -ouvert * (L+.08);
    else pivot.rotation.y = base + sens * ouvert * angle;
  }
  return {group: pivot, update, centre: [mx, mz]};
}
