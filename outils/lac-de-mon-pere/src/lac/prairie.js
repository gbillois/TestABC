// Secteur 8 du refuge LPO, entre la promenade et les jardins du Breuil.
// Les lisières suivent la BD ORTHO en Lambert 93. Le cœur plus haut
// correspond à la grande tache de végétation couchée, au sud du jet.
import {TOUR,largeur} from './chemin.js';

const {min,max,sin,cos}=Math;
const lisse=(x,a,b)=>{
  const t=min(1,max(0,(x-a)/(b-a)));
  return t*t*(3-2*t);
};

// La rive est monotone en x entre les stations 580 et 474. Une coupe
// par mètre donne la limite sud du stabilisé et sa normale. Il reste
// ensuite quelques mètres de gazon ras accessibles aux promeneurs.
const limite=new Float32Array(443),normale=new Float32Array(443);
for(let i=580;i>473;i--){
  const x=TOUR[i*2],z=TOUR[i*2+1],dx=TOUR[2*i-2]-x,dz=TOUR[2*i-1]-z;
  const n=dx/Math.hypot(dx,dz);
  for(let j=Math.ceil(x);j<x+dx;j++){
    normale[j]=n;
    limite[j]=z+(j-x)*dz/dx+largeur[i]*.5/n;
  }
}

// Un unique taux de couvert pour les bouquets et le terrain. Le sol
// l'interpole entre les points du relief sans texture supplémentaire.
export function prairie(x,z){
  if(x<15||x>440||z<140||z>415)return 0;
  const i=Math.floor(x);
  const lac=(z-limite[i]-(x-i)*(limite[i+1]-limite[i]))*normale[i];
  const sud=min(293+x*.54,382+x*.07,414);
  const est=min(439,439-(z-346)*.166);
  const bord=min(lac-2.37,est-x-2.1,sud-z-4,x-15);
  if(bord<=0)return 0;
  const onde=sin(x*.263-z*.293)+sin(z*.323+sin(x*.724))+.5*cos(z*.778+x*.095);
  const foin=sin(x*.097+z*.124)+cos(z*.169-x*.119+.75*onde);
  const a=x-257,b=z-274-.266*a;
  const nappe=1.-lisse((a*a/8064+b*b/1318)+.145*foin+.094*onde,.68,1.66);
  const coeur=1.-lisse((x-398)**2/497+(z-354)**2/418+.19*foin,.4,1.31);
  const densite=.425+.342*nappe+.059*foin+.039*onde-.309*coeur;
  return lisse(bord+.368*onde,0,3.54)*max(.036,min(1,densite));
}

// Deux changements indépendants. La strate du pré monte au printemps
// et s'abaisse après la fauche de septembre. Les laîches restent hautes
// et blondissent plus tard. Il s'agit d'une évocation du calendrier.
export function pousse(jour){
  return .17+.83*lisse(jour,66,154)*(1-lisse(jour,243,263));
}

export const prairieGLSL=`
  if(vPrairie>.003){
    float pre=smoothstep(.0,.32,vPrairie)*(1.-under)*smoothstep(.2,1.84,bord);
    vec2 p=vLand.xz;
    float sec=smoothstep(.46,.79,vPrairie);
    float mottes=.62*vn(.538*p)+.38*vn(.137*p);
    float duvet=.41*grainLimite.x+.24*grainLimite.y;
    float jaune=.128+.407*sec+.263*mottes+.122*duvet;
    vec3 mai=mix(vec3(.051,.097,.022),vec3(.183,.211,.045),jaune);
    vec3 ete=mix(vec3(.066,.099,.022),vec3(.238,.186,.064),jaune);
    vec3 oct=mix(vec3(.066,.077,.034),vec3(.176,.115,.045),jaune);
    vec3 gel=mix(vec3(.079,.081,.05),vec3(.168,.148,.096),jaune);
    vec3 couleur=mai*saison.x+ete*saison.y+oct*saison.z+gel*saison.w;
    // Conserver l'ombre diffuse de l'ortho à distance, en retirant
    // sa dominante magenta et ses brins photographiés à plat.
    float nappe=mix(.59,1.24,smoothstep(.014,.127,lum0));
    couleur*=mix(nappe,.72+.58*mottes+.59*duvet,near);
    diffuseColor.rgb=mix(diffuseColor.rgb,couleur,pre*mix(.84,.72,near));
  }
`;
