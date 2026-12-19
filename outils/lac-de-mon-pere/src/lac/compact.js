// Surfaces statiques et mates. Le programme WebGL lit les trois
// premières composantes d'un mot signé normalisé de 4 octets. On
// garde un pas aligné, sans imposer un format RVB8 au pilote.
// Les positions IGN, les normales des personnages et les pièces
// brillantes au premier plan restent en pleine précision.
import * as T from 'three';

export function normalesCompactes(g){
  const n=g.attributes.normal;
  if(!n||n.itemSize!==3||n.normalized||n.isInterleavedBufferAttribute)return g;
  const octets=new Int8Array(n.count*4);
  for(let i=0;i<n.count;i++){
    const a=3*i,b=4*i;
    octets[b]=Math.round(127*n.array[a]);
    octets[b+1]=Math.round(127*n.array[a+1]);
    octets[b+2]=Math.round(127*n.array[a+2]);
  }
  g.setAttribute('normal',new T.BufferAttribute(octets,4,true));
  return g;
}

// Toutes les tuiles d'une grille partagent les mêmes positions et les
// mêmes normales. Les convertir ensemble une fois le relief calculé.
// Three renormalise la direction interpolée avant l'éclairage.
export function normalesDuRelief({tiles,simples,distantes}){
  const n=normalesCompactes(tiles[0]).attributes.normal;
  for(const groupe of [tiles,simples,distantes]){
    if(groupe)for(const g of groupe)if(g)g.setAttribute('normal',n);
  }
}
