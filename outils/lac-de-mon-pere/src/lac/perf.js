// Mesure des performances et qualité adaptative.
//  - mesure : temps CPU de chaque étape de l'image (moyenne glissante), durée réelle entre deux images (CPU + GPU),
//    appels de dessin et triangles ; lisible dans window.lac.perf.report() ;
//  - qualité adaptative : un niveau de 0 (le plus léger) à 5 (le plus beau). Si l'image dépasse le budget (60 i/s visées,
//    30 au moins), on descend d'un niveau ; si elle tient largement pendant plusieurs secondes, on remonte. Chaque niveau
//    règle la résolution de rendu, l'anticrénelage, l'occlusion ambiante, la résolution du reflet, les ombres, la densité
//    de l'herbe et la distance de détail des arbres (voir NIVEAUX).

export const NIVEAUX = [
  // échelle de rendu (fraction de la résolution de l'écran, plafonnée en pixels), MSAA, post (occlusion + halo),
  // reflet (fraction), ombres (taille de la carte, 0 = sans), herbe (fraction des brins), équipages (images entre deux poses)
  // (anticrénelage 4× gardé partout : sans lui, les brins d'herbe plus fins qu'un pixel scintillaient ; sur une puce
  // Apple il coûte peu)
  {nom: 'minimal', pixels: .9e6, msaa: 4, post: false, reflet: .25, ombres: 0, herbe: .3, poses: 4},
  {nom: 'léger', pixels: 1.3e6, msaa: 4, post: false, reflet: .33, ombres: 0, herbe: .45, poses: 3},
  {nom: 'moyen', pixels: 1.8e6, msaa: 4, post: true, reflet: .4, ombres: 1024, herbe: .6, poses: 2},
  {nom: 'bon', pixels: 2.4e6, msaa: 4, post: true, reflet: .5, ombres: 1024, herbe: .8, poses: 2},
  {nom: 'beau', pixels: 3.2e6, msaa: 4, post: true, reflet: .5, ombres: 2048, herbe: 1, poses: 1},
  {nom: 'superbe', pixels: 4e6, msaa: 4, post: true, reflet: .6, ombres: 2048, herbe: 1, poses: 1},
];

export function createPerf({cible = 60, depart = 3, auto = true, dynamique = true} = {}) {
  const etapes = new Map();
  // Résolution dynamique (comme Sierra Water, stage.js) : une échelle de 0,5 à 1 appliquée à la résolution du niveau.
  // Une « pression » monte à chaque image trop lente et descend vite sinon ; à 20, on baisse l'échelle d'un cran
  // (au plus une fois toutes les 36 images) ; on la remonte après 7 s de marge confortable. Les niveaux de qualité ne
  // changent qu'une fois l'échelle au plus bas (ou au plus haut) : la résolution bouge d'abord, le reste ensuite.
  let echelle = 1, pression = 0, depuis = 0, est = 1000 / cible, cpuEst = 0;
  const surEchelle = [];
  let t0 = 0, derniere = performance.now(), frameMs = 16.7, cpuMs = 0;
  let niveau = depart, attente = 2.5, bonnes = 0, rapide = false, gel = false;
  const ecouteurs = [];
  return {
    // Mise en route (derrière l'écran de chargement) : on s'adapte vite, un cran toutes les 8 images, pour que le jeu soit
    // fluide dès qu'il s'affiche (avant : jusqu'à 30 s de saccades le temps de trouver la bonne résolution).
    set rapide(v) { rapide = !!v; },
    // Gel (accueil et zoom d'ouverture) : on mesure sans rien changer, pour qu'aucun réglage ne saute sous les yeux.
    set gel(v) { gel = !!v; },
    get rapide() { return rapide; },
    debut() { t0 = performance.now(); cpuMs = 0; },
    // Chronomètre une étape : perf.t('eau', () => water.update(...)).
    t(nom, f) {
      const a = performance.now();
      const r = f();
      const d = performance.now() - a;
      cpuMs += d;
      etapes.set(nom, (etapes.get(nom) ?? d) * .95 + d * .05);
      return r;
    },
    // Fin d'image : temps réel entre deux images, puis décision d'adapter la qualité.
    fin(dt) {
      const maintenant = performance.now();
      const intervalle = maintenant - derniere;
      derniere = maintenant;
      if (intervalle < 250) frameMs = frameMs * .93 + intervalle * .07;
      if (gel) return;
      const budget0 = 1000 / cible;
      // Baisser la résolution n'aide que si la carte graphique freine. Quand le calcul du jeu (le processeur) prend
      // presque tout le temps de l'image, l'image reste aussi lente en moins net : on garde la résolution (c'était
      // la « perte de qualité » à l'arrivée dans le jeu : 56 % de la résolution pour rien, et l'herbe qui scintillait).
      if (intervalle < 250) cpuEst += .065 * (Math.min(cpuMs, 80) - cpuEst);
      const processeur = cpuEst > est * .8;
      if (dynamique && intervalle < 250 && !document.hidden) {
        est += .065 * (Math.min(intervalle, 80) - est);
        pression = Math.max(0, Math.min(40, pression + (est > budget0 * 1.04 && !processeur ? 1 : -2)));
        depuis++;
        const avant = echelle;
        if (pression >= (rapide ? 5 : 20) && depuis > (rapide ? 8 : 36)) echelle = Math.max(rapide ? .7 : .5, echelle - .1);
        else if (pression === 0 && echelle < 1 && (est < budget0 * .78 ? depuis > 240 : processeur && depuis > 300)) echelle = Math.min(1, echelle + .05);
        if (echelle !== avant) { depuis = 0; pression = 0; for (const f of surEchelle) f(echelle); }
      }
      if (!auto) return;
      attente -= dt;
      if (attente > 0) return;
      const budget = 1000 / cible;
      // (au-dessus de 30 images/s visées : on descend dès qu'on passe sous 27 ; on remonte quand on dépasse 45)
      // (quand c'est le processeur qui freine nettement, sous 23 images/s, on allège le niveau : moins d'herbe, d'ombres,
      // de poses ; pas pendant la mise en route, dont les à-coups de chargement feraient tomber la qualité au plus bas)
      if (niveau > 0 && (frameMs > budget * 1.1 && (!dynamique || echelle <= .5) || processeur && !rapide && frameMs > budget * 1.3)) {
        // trop lent : on descend tout de suite, puis on laisse 2 s au nouveau réglage
        this.niveau = niveau - 1; attente = rapide ? .5 : 2; bonnes = 0;
      } else if (frameMs < budget * .66 && niveau < NIVEAUX.length - 1 && (!dynamique || echelle >= 1)) {
        // large marge pendant 6 s de suite : on remonte d'un cran
        if ((bonnes += dt) > 6) { this.niveau = niveau + 1; attente = 3; bonnes = 0; }
      } else bonnes = 0;
    },
    get niveau() { return niveau; },
    set niveau(n) {
      n = Math.max(0, Math.min(NIVEAUX.length - 1, n));
      if (n === niveau) return;
      niveau = n;
      for (const f of ecouteurs) f(NIVEAUX[n], n);
    },
    get reglage() { return NIVEAUX[niveau]; },
    get echelle() { return echelle; },
    surEchelleChange(f) { surEchelle.push(f); },
    surChangement(f) { ecouteurs.push(f); f(NIVEAUX[niveau], niveau); },
    get frameMs() { return frameMs; },
    set auto(v) { auto = !!v; },
    get auto() { return auto; },
    report(renderer) {
      const lignes = [...etapes].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k.padEnd(12)} ${v.toFixed(2)} ms`);
      const info = renderer?.info.render;
      return {image: +frameMs.toFixed(2), ips: +(1000 / frameMs).toFixed(1), cpu: +[...etapes.values()].reduce((a, b) => a + b, 0).toFixed(2),
        niveau: `${niveau} (${NIVEAUX[niveau].nom})`, echelle: +echelle.toFixed(2), processeur: +cpuEst.toFixed(1), appels: info?.calls, triangles: info?.triangles, etapes: lignes};
    },
  };
}
