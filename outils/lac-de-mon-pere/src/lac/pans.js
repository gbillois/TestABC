// Les façades et la voirie sont construites triangle par triangle.
// Réunir les coins communs de deux triangles consécutifs uniquement
// quand tous leurs attributs coïncident (normale, couleur, motif et UV).
// Éviter la table de hachage de l'ensemble de la ville au démarrage.
import * as T from 'three';

export function indexerPans(g){
  const attributs=Object.values(g.attributes);
  const compte=g.attributes.position.count;
  const index=new Uint32Array(compte);
  function identique(i,j){
    for(let k=0;k<attributs.length;k++){
      const {itemSize:n,array:t}=attributs[k];
      for(let d=0;d<n;d++)if(t[i*n+d]!==t[j*n+d])return false;
    }
    return true;
  }
  let suivant=0;
  function garder(i){
    const j=suivant++;
    if(j!==i)for(let k=0;k<attributs.length;k++){
      const {itemSize:n,array:t}=attributs[k];
      for(let d=0;d<n;d++)t[j*n+d]=t[i*n+d];
    }
    index[i]=j;
  }
  for(let i=0;i<compte;){
    const paire=i+6<=compte&&identique(i,i+3);
    const ac=paire&&identique(i+2,i+4);
    const ab=paire&&!ac&&identique(i+1,i+5);
    garder(i);garder(i+1);garder(i+2);
    if(ac||ab){
      index[i+3]=index[i];
      if(ac){
        index[i+4]=index[i+2];
        garder(i+5);
      }else{
        garder(i+4);
        index[i+5]=index[i+1];
      }
      i+=6;
    }else i+=3;
  }
  for(const [nom,v] of Object.entries(g.attributes)){
    const a=v.array.slice(0,suivant*v.itemSize);
    g.setAttribute(nom,new T.BufferAttribute(a,v.itemSize,v.normalized));
  }
  g.setIndex(new T.BufferAttribute(suivant<65535?new Uint16Array(index):index,1));
  return g;
}
