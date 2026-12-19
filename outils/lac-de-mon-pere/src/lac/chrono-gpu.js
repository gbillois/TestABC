// Mesurer le dessin sans forcer une attente de la carte. Une seule
// requête en vol, échantillonnée toutes les sept images pour alterner
// celles avec et sans miroir. Si le pilote ne fournit pas de durée,
// le régulateur dispose encore du temps CPU et de la cadence observée.
// https://registry.khronos.org/webgl/extensions/EXT_disjoint_timer_query_webgl2/
export function chronometreGPU(gl){
  let ext,requete,enCours=false,age=0,prochaine=0;
  function initialiser(){
    ext=gl.getExtension('EXT_disjoint_timer_query_webgl2');
    requete=ext?gl.createQuery():null;
    age=prochaine=0;
    enCours=false;
  }
  function perdu(){
    requete=null;ext=null;enCours=false;
  }
  initialiser();
  gl.canvas?.addEventListener('webglcontextlost',perdu);
  gl.canvas?.addEventListener('webglcontextrestored',initialiser);
  function lire(){
    if(!age||++age<4)return null;
    // Un pilote en retard garde simplement sa requête. Abandonner une
    // mesure périmée plutôt que de l'attribuer à un nouveau lieu.
    if(age>48){
      gl.deleteQuery(requete);
      requete=gl.createQuery();
      age=0;
      return null;
    }
    if(!gl.getQueryParameter(requete,gl.QUERY_RESULT_AVAILABLE))return null;
    const delai=age;
    age=0;
    if(gl.getParameter(ext.GPU_DISJOINT_EXT)||delai>16)return null;
    const ms=gl.getQueryParameter(requete,gl.QUERY_RESULT)*1e-6;
    return ms>0&&ms<500?ms:null;
  }
  function debut(){
    if(!requete||enCours)return null;
    const valeur=lire();
    if(--prochaine<=0&&!age&&requete){
      prochaine=7;
      // Laisser la priorité aux outils de diagnostic du navigateur.
      if(!gl.getQuery(ext.TIME_ELAPSED_EXT,gl.CURRENT_QUERY)){
        gl.beginQuery(ext.TIME_ELAPSED_EXT,requete);
        enCours=true;
      }
    }
    return valeur;
  }
  function fin(){
    if(!enCours)return;
    gl.endQuery(ext.TIME_ELAPSED_EXT);
    age=1;
    enCours=false;
  }
  function dispose(){
    fin();
    if(requete)gl.deleteQuery(requete);
    gl.canvas?.removeEventListener('webglcontextlost',perdu);
    gl.canvas?.removeEventListener('webglcontextrestored',initialiser);
    perdu();
  }
  return {debut,fin,dispose,get disponible(){return !!requete;}};
}
