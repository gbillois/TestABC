// Une seule grille IGN pour la marche, le premier plan et le lointain.
// Pour le lointain, ne changer que les indices. Les deux côtés d'une
// arête prennent la même décision de coupe, portée par son milieu.
export const COTE_TUILE=96;
const BLOC=8, PROFONDEUR=6; // deux triangles rectangles sur 8 × 8 cellules

export function maillesLointaines(g,rives,pre,raccords,indices,tolerance,cote=COTE_TUILE){
  const {w,h,y}=g, defaut=new Float32Array(w*h),fixes=new Uint8Array(w*h);
  const finX=w-1-(w-1)%BLOC,finZ=h-1-(h-1)%BLOC;
  // Conserver tous les sommets communs aux tuiles, même quand les
  // voisines affichent des niveaux différents, et les cellules spéciales.
  for(let z=0;z<h;z++)for(let x=0;x<w;x++){
    const i=x+z*w;
    if(x%cote===0||z%cote===0||x>=finX||z>=finZ)defaut[i]=Infinity;
    if(rives[i]&&(rives[i]===5||raccords.has(i))){
      fixes[i]=1;
      defaut[i]=defaut[i+1]=defaut[i+w]=defaut[i+1+w]=Infinity;
    }
  }

  // Remonter des arêtes de 4 m jusqu'aux diagonales des blocs. Une
  // arête ne peut disparaître si une des deux moitiés doit être gardée.
  // Additionner les écarts des niveaux successifs donne un majorant de
  // l'erreur verticale aux points de la grille. Le pré est interpolé
  // par le même maillage. Préserver aussi la limite de la fauche.
  function propager(i,d,voisin){
    const dh=Math.abs(y[i]-(y[i-d]+y[i+d])*.5);
    const dp=Math.abs(pre[i]-(pre[i-d]+pre[i+d])*.5)/255;
    const err=defaut[i]+Math.max(dh,dp*1.6);
    const e=defaut[i]=err>tolerance?Infinity:err;
    if(i>=voisin&&defaut[i-voisin]<e)defaut[i-voisin]=e;
    if(i+voisin<defaut.length&&defaut[i+voisin]<e)defaut[i+voisin]=e;
  }
  for(let d=1;d<BLOC;d*=2){
    const dz=d*w;
    for(let z=0;z<=finZ;z+=d*2)
      for(let x=d;x<finX;x+=d*2)propager(x+z*w,d,dz);
    for(let z=d;z<finZ;z+=d*2)
      for(let x=0;x<=finX;x+=d*2){
        // Une arête verticale du bord n'a qu'un seul parent.
        const i=x+z*w;
        if(!x)defaut[i+d]=Infinity;
        else if(x===finX)defaut[i-d]=Infinity;
        else propager(i,dz,d);
      }
    for(let z=d;z<finZ;z+=d*2)for(let x=d;x<finX;x+=d*2){
      const inverse=d*2===BLOC || !!((x^z)&(d*2));
      propager(x+z*w,inverse?dz-d:dz+d,inverse?dz+d:dz-d);
    }
  }

  return function tuile({x0,x1,z0,z1}){
    const t=[];
    function cellule(a){
      if(rives[a]===5)return; // intérieur d'une cuve
      const segment=raccords.get(a);
      if(segment?.parts){
        // Une seule couronne. Conserver même les subdivisions de 12,5 cm
        // du trottoir sur le côté partagé, rejoindre les coins de la
        // grille régulière sur le bord intérieur du raccord.
        const {debut,parts:n}=segment,p=n+1,m=debut+n*(p+1)/2;
        const x=a%w,z=Math.floor(a/w);
        const gauche=x===x0,droite=x===x1-1,haut=z===z0,bas=z===z1-1;
        const A=gauche||haut?debut:a,B=droite||haut?debut+n:a+1;
        const C=gauche||bas?debut+n*p:a+w,D=droite||bas?debut+n*p+n:a+w+1;
        for(let i=0;i<n;i++){
          if(gauche)t.push(m,A+i*p,A+(i+1)*p);
          if(droite)t.push(m,D-i*p,D-(i+1)*p);
          if(haut)t.push(m,B-i,B-i-1);
          if(bas)t.push(m,C+i,C+i+1);
        }
        if(!gauche)t.push(m,A,C);
        if(!droite)t.push(m,D,B);
        if(!haut)t.push(m,B,A);
        if(!bas)t.push(m,C,D);
      }else if(segment){
        for(let i=segment.debut;i<segment.fin;i++)t.push(indices[i]);
      }else t.push(a,a+w,a+1,a+1,a+w,a+w+1);
    }
    function couper(a,b,c,n){
      const m=(a+b)>>>1;
      if(n&&defaut[m]===Infinity){
        couper(c,a,m,n-1);
        couper(b,c,m,n-1);
      }else if(!n&&fixes[(a+b-w-1)>>>1]){
        // Les quatre coins ont été imposés. Les deux triangles
        // élémentaires sont donc présents, une seule copie suffit.
        if(a<b)cellule((a+b-w-1)>>>1);
      }else t.push(a,b,c);
    }
    for(let z=z0;z<z1;z+=BLOC)for(let x=x0;x<x1;x+=BLOC){
      if(x>=finX||z>=finZ){
        for(let j=z;j<Math.min(z1,z+BLOC);j++)for(let i=x;i<Math.min(x1,x+BLOC);i++)cellule(i+j*w);
      }else{
        const a=x+z*w,b=a+BLOC,c=a+BLOC*w,d=c+BLOC;
        couper(c,b,a,PROFONDEUR);
        couper(b,c,d,PROFONDEUR);
      }
    }
    return new Uint32Array(t);
  };
}
