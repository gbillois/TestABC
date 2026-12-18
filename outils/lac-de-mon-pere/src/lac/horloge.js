// Heure locale du lac. Seule la durée entre deux images actives compte.
// On utilise le temps écoulé avant le plafonnement du pas de physique.
export function avancerHeure(etat,secondes) {
  const h=etat.hours+secondes/3600;
  etat.hours=h%24;
  if(h<24)return;
  // Le calendrier civil du jeu suit les jours complets, même si le
  // navigateur du visiteur utilise un autre fuseau que celui du lac.
  const date=new Date(Date.UTC(etat.year,etat.month,etat.day+Math.floor(h/24)));
  etat.year=date.getUTCFullYear();
  etat.month=date.getUTCMonth();
  etat.day=date.getUTCDate();
}

export function lireHeure(h) {
  const m=Math.floor(h*60+1e-8)%1440;
  return Math.floor(m/60)+' h '+String(m%60).padStart(2,'0');
}

