// Les pièces peintes de models.js n'ont pas d'UV. Les séparations de
// texture de RoundedBoxGeometry dupliqueraient inutilement chaque coin.
// Retenir une seule fois les huit directions de coin et leur éventail
// de normales, sans fusionner les arêtes vives des pièces voisines.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const patrons=new Map();

function patron(segments){
  const g=new RoundedBoxGeometry(1,1,1,segments,0);
  const {position:p,normal:n}=g.attributes;
  const coins=[],normales=[],index=[],sommets=new Map();
  for(let i=0;i<p.count;i++){
    const x=Math.sign(p.getX(i)),y=Math.sign(p.getY(i)),z=Math.sign(p.getZ(i));
    const a=n.getX(i),b=n.getY(i),c=n.getZ(i);
    const cle=[x,y,z,a,b,c].join(',');
    let j=sommets.get(cle);
    if(j===undefined){
      j=sommets.size;
      sommets.set(cle,j);
      coins.push(x,y,z);
      normales.push(a,b,c);
    }
    index.push(j);
  }
  return {coins:new Int8Array(coins),normales:new Float32Array(normales),index:new Uint16Array(index)};
}

export function arrondiPeint(dimensions,segments,rayon){
  if(!patrons.has(segments))patrons.set(segments,patron(segments));
  const {coins,normales,index}=patrons.get(segments);
  const [l,h,p]=dimensions;
  const r=Math.min(rayon,l*.5,h*.5,p*.5);
  const pos=new Float32Array(coins.length);
  for(let i=0;i<pos.length;i+=3){
    pos[i]=coins[i]*(l*.5-r)+normales[i]*r;
    pos[i+1]=coins[i+1]*(h*.5-r)+normales[i+1]*r;
    pos[i+2]=coins[i+2]*(p*.5-r)+normales[i+2]*r;
  }
  const geo=new T.BufferGeometry();
  geo.setIndex(new T.BufferAttribute(index,1));
  geo.setAttribute('position',new T.BufferAttribute(pos,3));
  geo.setAttribute('normal',new T.BufferAttribute(normales.slice(),3));
  return geo;
}
