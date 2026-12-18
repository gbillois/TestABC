// Une horloge par squelette. Les tableaux de poses chargés du disque restent
// partagés en lecture seule, y compris pour le joueur et les gens de la plage.
const borne=x=>Math.min(1,Math.max(0,x));
const seuil=(x,a,b)=>{const t=borne((x-a)/(b-a));return t*t*(3-2*t);};
const modulo=(a,n)=>a-Math.floor(a/n)*n;

export function cadence({clips,fps}) {
  const {marche,course}=clips;
  // Deux cycles gauche-droite dans la marche, deux dans la course du
  // premier modèle et un dans la course du second. Origine au milieu de
  // l'appui gauche, pour fondre les poses sans échanger les deux jambes.
  const nm=marche.images/2, nc=course.images===15?15:course.images/2;
  const appui=course.images===15?5.54:7.39;
  const poids={repos:1,marche:0,course:0};
  const image={repos:0,marche:0,course:0};
  let cycle=0, longueur=0;
  function avancer(dt,v,sens,marcheSeule,depart) {
    // Allure de jogging entre la marche et le sprint capturé. La longueur
    // de la foulée varie avec la vitesse et la taille du personnage.
    const transition=marcheSeule?0:seuil(v,1.58,2.4);
    const bouge=seuil(v,.018,.288);
    const courseLente=course.images===15?.61:.75;
    const amplitude=transition*(courseLente+(1-courseLente)*seuil(v,2.5,course.vitesse));
    const k=depart===undefined?-Math.expm1(-dt*11):1;
    poids.repos+=((1-bouge)-poids.repos)*k;
    poids.course+=(bouge*amplitude-poids.course)*k;
    poids.marche=Math.max(0,1-poids.repos-poids.course);
    // En ralentissant, raccourcir aussi le pas : un pied presque à
    // l'arrêt ne doit pas parcourir une foulée complète au ralenti.
    const pas=Math.max(.56,Math.min(2.15,1.104*fps/nm*Math.pow(v/marche.vitesse,.53)),v/1.435);
    const courseHz=Math.min(2.26,1.294+.155*(v-2));
    const hz=pas+transition*(courseHz-pas);
    longueur=Math.min(3.82,v/hz);
    cycle=modulo(depart??(cycle+sens*hz*dt*bouge),2);
    image.marche=modulo(cycle*nm-.64,marche.images);
    image.course=modulo(cycle*nc+appui,course.images);
  }
  return {poids,image,avancer,get cycle(){return cycle;},get longueur(){return longueur;}};
}

// B-spline cubique périodique sur les quatre poses voisines du fichier
// (24 Hz). Retourner les quaternions antipodaux avant la somme pondérée.
// Le dernier intervalle utilise les mêmes tangentes que le premier.
export function pose(clip,frame,weight,cumul,hips) {
  const N=clip.images,n=clip.present.length,D=clip.D,H=clip.H;
  const j=Math.floor(frame),t=frame-j,s=1-t;
  const a=(j+N-1)%N, b=j, c=(j+1)%N, d=(j+2)%N;
  const wa=s*s*s/6, wb=(4-6*t*t+3*t*t*t)/6, wc=(4-6*s*s+3*s*s*s)/6, wd=t*t*t/6;
  for(let m=0;m<n;m++){
    if(!clip.present[m])continue;
    const p=m*4, i=a*n*4+p,k=b*n*4+p,l=c*n*4+p,r=d*n*4+p;
    const A=produit(D,i,D,k)<0?-wa:wa;
    const C=produit(D,k,D,l)<0?-wc:wc;
    const E=produit(D,k,D,r)<0?-wd:wd;
    const x=A*D[i]+wb*D[k]+C*D[l]+E*D[r];
    const y=A*D[i+1]+wb*D[k+1]+C*D[l+1]+E*D[r+1];
    const z=A*D[i+2]+wb*D[k+2]+C*D[l+2]+E*D[r+2];
    const w=A*D[i+3]+wb*D[k+3]+C*D[l+3]+E*D[r+3];
    const signe=x*cumul[p]+y*cumul[p+1]+z*cumul[p+2]+w*cumul[p+3]<0?-1:1;
    const facteur=weight*signe/Math.sqrt(x*x+y*y+z*z+w*w);
    cumul[p]+=x*facteur; cumul[p+1]+=y*facteur; cumul[p+2]+=z*facteur; cumul[p+3]+=w*facteur;
  }
  hips.x+=weight*(wa*H[3*a]+wb*H[3*b]+wc*H[3*c]+wd*H[3*d]);
  hips.y+=weight*(wa*H[3*a+1]+wb*H[3*b+1]+wc*H[3*c+1]+wd*H[3*d+1]);
  hips.z+=weight*(wa*H[3*a+2]+wb*H[3*b+2]+wc*H[3*c+2]+wd*H[3*d+2]);
}

function produit(a,i,b,j) {
  return a[i]*b[j]+a[i+1]*b[j+1]+a[i+2]*b[j+2]+a[i+3]*b[j+3];
}
