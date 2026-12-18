// Le niveau zéro est celui du lac. Les chemins de halage en contrebas
// et les pontons ont leur propre cote de marche.
import {deckAt} from './dock.js';

export function appui(data,x,z) {
  return deckAt(x,z)??data.pontAt?.(x,z)??
    Math.max(data.solPieton?.(x,z)??data.groundAt(x,z),data.surfaceAt?.(x,z)??-Infinity);
}

// Empreinte du marcheur. Conserver un léger retrait des semelles au
// repos, sans faire varier la limite avec chaque crête de vague.
const contour=Array.from({length:8},(_,i)=>[Math.cos(i*Math.PI/4),Math.sin(i*Math.PI/4)]);
export function auSec(data,x,z,rayon=.29) {
  if(deckAt(x,z)!=null||data.pontAt?.(x,z)!=null)return true;
  if(data.niveauRiviere(x,z)!=null||data.dansBassin(x,z,.21))return false;
  const y=appui(data,x,z);
  if((data.rive?.(x,z)??0)>3.5)return y>=-.25;
  if(y<.038)return false;
  if(y>.52)return true;
  for(const [a,b] of contour){
    const u=x+rayon*a,v=z+rayon*b;
    if(appui(data,u,v)<.019 || data.niveauRiviere(u,v)!=null)return false;
  }
  return true;
}

export function bordProche(data,x,z,limite=8) {
  for(let i=1;i<=limite*5;i++){
    const n=Math.max(16,Math.ceil(i*5));
    for(let j=0;j<n;j++){
      const a=j*2*Math.PI/n;
      const u=x+.2*i*Math.cos(a),v=z+.2*i*Math.sin(a);
      if(auSec(data,u,v)&&!data.inBuilding?.(u,v)&&!data.gardePont?.(u,v))return {x:u,z:v};
    }
  }
  return null;
}
