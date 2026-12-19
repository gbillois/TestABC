// Vue, miroir du lac et reflets du Ludolac partagent la même pose.
// Les caméras restent autonomes, y compris dans les rendus imbriqués.
// Les silhouettes de voitures visibles seulement dans le reflet sont
// fixes et déjà placées lors de leur création dans voitures-loin.js.
function placer(o) {
  if(!o.visible)return;
  // Conserver les mises à jour spécialisées de Three, notamment
  // bindMatrixInverse des maillages animés. Un squelette visible
  // est toujours calculé en entier, y compris ses os sans géométrie.
  const enfants=o.children;
  if(!enfants.length||o.isBone||o.isSkinnedMesh){
    o.updateMatrixWorld(true);
    return;
  }
  o.updateWorldMatrix(false,false);
  for(let i=0;i<enfants.length;i++)placer(enfants[i]);
}

export function rendreVues(scene,dessiner){
  if(!scene.matrixWorldAutoUpdate)return dessiner();
  placer(scene);
  scene.matrixWorldAutoUpdate=false;
  try{return dessiner();}
  finally{scene.matrixWorldAutoUpdate=true;}
}
