import {mesurerBalades} from './balades-test.js';

// Page volontaire ?essai=fluidite. Tout est mesuré dans l'onglet.
// Pas de changement des préférences, de stockage ni d'envoi de résultats.
export function essaiLocal(lac,{suspendre,reprendre}){
  const cadre=document.createElement('dialog');
  cadre.id='essai-lac';
  cadre.setAttribute('aria-labelledby','titre-essai');
  function creer(parent,type,texte){
    const e=document.createElement(type);
    if(texte!=null)e.textContent=texte;
    parent.append(e);
    return e;
  }
  const entete=creer(cadre,'header');
  const titre=creer(entete,'h2','Essai de fluidité');
  titre.id='titre-essai';
  titre.setAttribute('aria-live','polite');
  const etape=creer(entete,'strong');
  const progression=creer(cadre,'progress');
  progression.setAttribute('aria-label','Avancement de l’essai');
  const message=creer(cadre,'p','Le jeu se déplace tout seul. Garder cet onglet ouvert pendant le test.');
  const actions=creer(cadre,'footer');
  const quitter=creer(actions,'button','Arrêter l’essai');
  let arret=false,fini=false,sorti=false;
  const clavier=e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.key==='F11'||e.key==='Tab')return;
    if(e.key==='Escape'){e.preventDefault();sortir();}
    e.stopPropagation();
  };
  const sortir=()=>{
    arret=true;
    if(!fini||sorti)return;
    sorti=true;
    cadre.close();
    cadre.remove();
    document.body.classList.remove('en-essai');
    window.removeEventListener('keydown',clavier,true);
    window.removeEventListener('keyup',clavier,true);
    reprendre();
  };
  quitter.onclick=sortir;
  cadre.oncancel=e=>{e.preventDefault();sortir();};
  window.addEventListener('keydown',clavier,true);
  window.addEventListener('keyup',clavier,true);
  document.body.append(cadre);
  document.body.classList.add('en-essai');
  cadre.showModal();
  function afficher(nom,i,n,fraction){
    if(titre.textContent!==nom){
      titre.textContent=nom;
      etape.textContent=(i+1)+' / '+n;
    }
    progression.value=(i+fraction)/n;
  }
  function bilan(lignes){
    const lent=Math.min(...lignes.map(l=>l.ips));
    titre.textContent='Fluidité du lac';
    etape.textContent=lac.perf.auto?'Qualité auto':'Qualité fixe';
    const table=document.createElement('table');
    const ligne=creer(creer(table,'thead'),'tr');
    for(const nom of ['Trajet','Images/s','Images lentes','Hauteur 3D']){
      creer(ligne,'th',nom).scope='col';
    }
    const corps=creer(table,'tbody');
    for(const r of lignes){
      const tr=creer(corps,'tr');
      creer(tr,'th',r.nom).scope='row';
      const ips=creer(tr,'td',r.ips.toFixed(1).replace('.',','));
      ips.className=r.ips>=30?'souple':'mesure';
      creer(tr,'td',r.lentes+' / '+r.n);
      creer(tr,'td',(r.mini===r.maxi?r.mini:r.mini+'–'+r.maxi)+' px');
    }
    message.before(table);
    const b=creer(cadre,'h3',lent>=30?'Au moins 30 images/s en moyenne sur chaque trajet.':
      lent>=25?'Au moins 25 images/s en moyenne sur chaque trajet.':'Un trajet au moins passe sous 25 images/s de moyenne.');
    message.before(b);
    message.textContent='Une image lente dépasse 40 ms. ';
    creer(message,'span','La hauteur indique la définition de la scène avant sa mise à l’échelle. ');
    message.append('Ces résultats restent sur cet appareil.');
  }
  async function lancer(){
    try{
      const lignes=await mesurerBalades({afficher,annule:()=>arret},lac);
      if(lignes){
        bilan(lignes);
        return lignes;
      }
    }catch(e){console.warn('Essai de fluidité interrompu',e);}
    finally{
      fini=true;
      if(arret)sortir();
      else{
        suspendre();
        progression.remove();
        cadre.classList.add('bilan');
        quitter.textContent='Jouer';
        const relancer=creer(actions,'button','Refaire l’essai');
        relancer.onclick=()=>location.reload();
        quitter.focus();
      }
    }
    if(!arret){
      titre.textContent='Essai interrompu';
      etape.textContent='';
      message.textContent='Relancer le test en gardant cet onglet au premier plan.';
    }
    return null;
  }
  return lancer();
}
