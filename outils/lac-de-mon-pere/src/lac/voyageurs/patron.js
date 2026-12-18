// Confection dans la pose de référence du squelette. Une boucle est une
// section fermée. Deux sections consécutives partagent leurs sommets,
// sauf changement d'étoffe ou arête vive (ourlet, semelle, col).
import * as T from 'three';
const {sin,cos,PI}=Math;
export const NB_FILS=14;
export const [HAUT,BAS,ACCENT,PAN,PEAU,SEMELLE,TOILE,CHEVEUX,ANTHRACITE,INOX,VERRE,NOIR,SAC,GILET]=
  Array.from({length:NB_FILS},(_,i)=>i);
export function patron() {
  const pos=[], indices=[], teinte=[], os=[], poids=[];
  function point(x,y,z,fil,attache,lum=1) {
    pos.push(x,y,z);
    teinte.push(fil,lum,0);
    if(typeof attache==='number') {
      os.push(attache,0,0,0); poids.push(1,0,0,0);
    } else {
      const [a,b,t]=attache;
      os.push(a,b,0,0); poids.push(1-t,t,0,0);
    }
    return pos.length/3-1;
  }
  function joindre(a,b,n,omettre) {
    for(let i=0;i<n;i++) {
      if(omettre?.(i))continue;
      const j=(i+1)%n;
      indices.push(a+i,a+j,b+i,a+j,b+j,b+i);
    }
  }
  // Recoudre un contour découpé dans une autre pièce (l'emmanchure).
  // La couture partage à la fois ses sommets, ses poids et ses normales.
  function coudre(contour,anneau){
    for(let i=0;i<contour.length;i++){
      const j=(i+1)%contour.length;
      indices.push(contour[i],contour[j],anneau+i,contour[j],anneau+j,anneau+i);
    }
    // Arrondir le chemin de couture dans la pose de référence. Les
    // deux anneaux suivants donnent la tangente de la tête de manche.
    const n=contour.length;
    for(let k=0;k<2;k++){
      const ligne=contour.concat(Array.from({length:2*n},(_,i)=>anneau+i));
      const avant=ligne.map(i=>pos.slice(3*i,3*i+3));
      for(let j=0;j<ligne.length;j++){
        const i=j%n;
        const a=avant[j-i+(i+1)%n],b=avant[j-i+(i+n-1)%n];
        const poids=j<n?.39:.18;
        for(let l=0;l<3;l++){
          const x=avant[j][l];
          const tangente=j<n?x:.5*(avant[j-n][l]+pos[3*(ligne[j]+n)+l]);
          pos[3*ligne[j]+l]=x+poids*((a[l]+b[l])*.5-x)+.32*(tangente-x);
        }
      }
    }
  }
  // Suite de sections, enroulée suivant l'axe croissant du membre.
  function serie(n,liste,evaluer,omettre,fond=false) {
    let debut;
    for(const [k,ligne] of liste.entries()) {
      const base=pos.length/3;
      for(let j=0;j<n;j++){
        const a=2*PI*j/n;
        evaluer(ligne,sin(a),cos(a),a,j);
      }
      if(debut!==undefined)joindre(debut,base,n,omettre?j=>omettre(k,j):null);
      else if(fond)for(let j=1;j<n-1;j++)indices.push(base,base+j+1,base+j);
      debut=base;
    }
  }
  function ovale(x,y,z,rx,ry,rz,fil,os,lum=1,n=14,m=8,angle=0) {
    const bas=point(x,y-ry*cos(angle),z-ry*sin(angle),fil,os,lum*.72);
    let debut;
    for(let i=1;i<m;i++) {
      const base=pos.length/3, a=PI*i/m, r=sin(a), h=-cos(a);
      for(let j=0;j<n;j++){
        const b=2*PI*j/n, X=rx*r*sin(b), Y=ry*h, Z=rz*r*cos(b);
        point(x+X,y+Y*cos(angle)-Z*sin(angle),z+Y*sin(angle)+Z*cos(angle),fil,os,lum*(.92+.085*h));
      }
      if(i===1) for(let j=0;j<n;j++)indices.push(bas,base+(j+1)%n,base+j);
      else joindre(debut,base,n);
      debut=base;
    }
    const haut=point(x,y+ry*cos(angle),z+ry*sin(angle),fil,os,lum);
    for(let j=0;j<n;j++)indices.push(haut,debut+j,debut+(j+1)%n);
  }
  // Biais, cordons, branches des lunettes. Une attache par contrôle
  // pour que les deux bouts restent solidaires de leur vêtement.
  function galon(pts,r,fil,os,n=6,lum=1) {
    const axis=new T.Vector3(), a=new T.Vector3(), b=new T.Vector3(0,0,1);
    let debut;
    for(let i=0;i<pts.length;i++) {
      const [x,y,z,attache=os,k=1]=pts[i], base=pos.length/3;
      axis.fromArray(pts[Math.min(pts.length-1,i+1)]).sub(a.fromArray(pts[Math.max(0,i-1)])).normalize();
      if(Math.abs(b.dot(axis))>.97) {
        if(Math.abs(axis.y)>.8)b.set(1,0,0);
        else b.set(0,1,0);
      }
      a.crossVectors(axis,b).normalize();b.crossVectors(a,axis).normalize();
      for(let j=0;j<n;j++) {
        const t=2*PI*j/n, u=r*k*sin(t), v=r*k*cos(t);
        point(x+u*a.x+v*b.x,y+u*a.y+v*b.y,z+u*a.z+v*b.z,fil,attache,lum);
      }
      if(i)joindre(debut,base,n);
      debut=base;
    }
  }
  function finir() {
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('skinIndex',new T.Uint16BufferAttribute(os,4));
    g.setAttribute('skinWeight',new T.Float32BufferAttribute(poids,4));
    g.setAttribute('color',new T.Float32BufferAttribute(teinte,3));
    g.setIndex(indices);g.computeVertexNormals();
    return g;
  }
  return {point,serie,ovale,galon,finir,coudre};
}

export function textile(palette) {
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.82});
  mat.onBeforeCompile=sh=>{
    sh.uniforms.nuancier={value:palette};
    sh.vertexShader='uniform vec3 nuancier['+NB_FILS+']; varying vec4 trame;\n'+sh.vertexShader.replace(
      '#include <color_vertex>',`
        int matiere=int(color.r+.5);
        vColor=nuancier[matiere]*color.g;
        trame=vec4(position, matiere<4 || matiere==6 || matiere>=12 ? 1. : 0.);
      `);
    // Relief fin attaché à l'étoffe au repos. Faire disparaître la trame
    // avant sa fréquence de Nyquist pour ne pas scintiller au mouvement.
    sh.fragmentShader='varying vec4 trame;\n'+sh.fragmentShader.replace(
      '#include <color_fragment>',`
        #include <color_fragment>
        vec2 fil=vec2(trame.x+trame.z*.67,trame.y)*183.;
        float mailles=1.-smoothstep(.15,.55,length(fwidth(fil)));
        diffuseColor.rgb*=1.+mailles*.058*trame.w*cos(fil.x*6.283)*cos(fil.y*6.283);
      `);
  };
  mat.customProgramCacheKey=()=>'tenue:trame';
  return mat;
}
