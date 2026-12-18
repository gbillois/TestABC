// Grande grille vue depuis le passage piéton. s suit le grillage vers
// les cabanons au sud, r va de la rue vers l'intérieur du parc.
export const nord=[-712.84,-289.61],sud=[-714.244,-283.812];
export const largeur=Math.hypot(sud[0]-nord[0],sud[1]-nord[1]);
const dx=(sud[0]-nord[0])/largeur,dz=(sud[1]-nord[1])/largeur;
export const parc=(s,r=0)=>[nord[0]+s*dx+r*dz,nord[1]+s*dz-r*dx];
export const centre=parc(largeur/2);
export const refoulement=parc(2*largeur+.73);
// Le bord intérieur de l'allée, la bordure basse du parking et le
// triangle de gravier se rejoignent sur un point commun au passage.
export const bordAllee=[[-723.42,-287.67],[-722.41,-285.22],[-722.17,-283.4],
  [-722.24,-281.74],[-722.83,-279.27],[-723.93,-277.05],[-725.61,-274.58]];
export const bordCour=[bordAllee[0],[-722.55,-287.64],[-721.64,-287.36],[-719.7,-286.38],sud];

// Le rail doit rester droit et horizontal sur toute la course, sinon
// les roues quittent l'enrobé d'un côté ou rentrent dans la terre.
export function voiePortail(x,z,h) {
  const u=x-nord[0],v=z-nord[1];
  const s=Math.max(0,Math.min(2*largeur+.72,u*dx+v*dz));
  const d=Math.hypot(u-dx*s,v-dz*s);
  const t=Math.max(0,Math.min(1,(d-2.85)/4.85));
  return 1.035+(h-1.035)*t*t*(3-2*t);
}

// Fond de panneau ivoire, sans reproduire les identifiants de la base.
export function etiquette(THREE,infos) {
  const toile=document.createElement('canvas'),c=toile.getContext('2d');
  toile.width=384;toile.height=260;
  c.fillStyle='#f6f7f3';c.fillRect(0,0,384,260);
  c.fillStyle='#164e74';c.fillRect(0,0,384,41);c.fillRect(0,223,384,37);
  c.fillStyle='#f8fcff';c.font='bold 24px sans-serif';c.textAlign='center';
  c.fillText('BASE DE VOILE',192,30);
  c.fillStyle='#254466';
  if(infos) {
    c.font='bold 48px sans-serif';
    c.fillText('Accueil',187,117);
    c.beginPath();c.moveTo(92,168);c.lineTo(156,139);c.lineTo(156,158);
    c.lineTo(292,158);c.lineTo(292,178);c.lineTo(156,178);c.lineTo(156,197);
    c.closePath();c.fill();
  } else {
    c.font='bold 37px sans-serif';c.fillText('Merci de',192,105);c.fillText('laisser libre',192,148);
    c.fillText('le passage',192,190);
  }
  const map=new THREE.CanvasTexture(toile);
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=4;
  return new THREE.MeshStandardMaterial({map,roughness:.52});
}
