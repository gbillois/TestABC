// Interface simple, pour un joueur malvoyant : quatre gros boutons (MAISON, FENÊTRE, PONTON, BATEAUX), une voix qui
// annonce chaque action, une marche guidée de la maison bleue jusqu'au ponton de la base de voile et, à bord, de gros
// boutons pour barrer et rentrer. L'interface détaillée reste disponible (panneau en haut à gauche).
import {BRISES, degres, forceVent, gisement, noeuds, secteur} from './vent-voile.js';
import {lireHeure} from './horloge.js';
import {COMPASS, BEAUFORT} from './weather.js';
import {vessels,PAS_DEBARQUEMENT} from './fleet.js';
import {pier, berth, deckAt} from './dock.js';
import {auSec} from './berge.js';
import {accesClub, accesPonton} from './chemin.js';
import {portillon} from './impasse.js';

const $ = id => document.getElementById(id);

// Trajet à pied relevé sur l'orthophoto (vue du dessus du jeu) : le jardin de la maison bleue, le portillon, le passage
// piéton de l'avenue, le trottoir côté lac, le carrefour de la base, la promenade le long du club, la passerelle, le ponton.
const dalle = (a,b) => {const {x,z}=pier.at(a,b);return [x,z];};
const ROUTE = [
  [-771.8,-248.9],[-767.5,-248.03],portillon,[-760.4,-246.45],[-755.4,-243.13],
  [-747,-241.6],[-742.6,-240.95],[-740.7,-244.7],[-739.2,-249.3],[-738,-254.8],
  [-734.7,-259],[-731.2,-266],[-728,-271],[-725,-278],[-723.6,-284],[-725,-290.5],[-717,-288.5],
  ...accesClub,...accesPonton.slice(1),dalle(berth,7.8),dalle(berth,.1),dalle(1.2,0),
];
const ETAPES = {2:'Le portillon du jardin',4:'Le passage piéton',14:'Le carrefour de la base de voile',
  17:'Le club de voile',[ROUTE.length-4]:'La passerelle du ponton'};
const NOMS = {caravelle: 'Caravelle', dart: 'Catamaran', optimist: 'Optimist', kayak: 'Kayak', zodiac: 'Zodiac',
  pedales: 'Pédalo de la base', barque: 'Canot rouge', lou: 'Louisette', 'pedalo-greve': 'Pédalo de la plage'};
// Dessins du bouton du bas à droite : le ponton (index.html), ou deux empreintes de pas pour descendre en balade.
const ICONES_RETOUR = {
  ponton: '<path d="M2 15h20"/><path d="M5 15v5M12 15v5M19 15v5"/><path d="M2 20c2 1.3 4 1.3 6 0s4-1.3 6 0 4 1.3 6 0"/>',
  pieds: '<path d="M7.6 3.5c-2 0-3 2.4-2.8 5 .2 2 1 3.4 1.2 4.6h3.6c.3-1.4 1-2.8 1-4.8 0-2.6-1-4.8-3-4.8z"/><path d="M6.2 15.6h3.4v1.6a1.7 1.7 0 0 1-3.4 0z"/>'
    + '<path d="M16.4 7.5c2 0 3 2.4 2.8 5-.2 2-1 3.4-1.2 4.6h-3.6c-.3-1.4-1-2.8-1-4.8 0-2.6 1-4.8 3-4.8z"/><path d="M17.8 19.6h-3.4v1.6a1.7 1.7 0 0 0 3.4 0z"/>'
};
// Les lieux du menu ALLER VERS : [nom du bouton, vue (camera.js), phrase dite]
const LIEUX = [
  ['Maison bleue', 'papa', 'Devant la maison bleue.'],
  ['Bord du lac', 'bord', 'Au bord du lac, devant la maison bleue, face à la Motte.'],
  ['Le jardin', 'maison', 'Dans le jardin de la maison bleue.'],
  ['La fenêtre', 'fenetre', 'À la fenêtre de l\'étage.'],
  ['Le ponton', 'depart', 'Au bout du ponton de la base de voile.'],
  ['Base de voile', 'basevoile', 'Sur la pelouse de la base de voile.'],
  ['La plage', 'plage', 'À la plage, de l\'autre côté du lac.'],
  ['Le barrage', 'barrage', 'Au barrage du Durgeon.'],
  ['Coucher de soleil', 'coucher', 'Le coucher du soleil, au ponton de la plage.'],
  ['La Motte', 'motte', 'Au sommet de la Motte, au-dessus de Vesoul.'],
  ['Le Ludolac', 'ludolac', 'Devant le Ludolac.'],
  ['Aire de jeux', 'jeux', "L'aire de jeux pour les enfants, au sud du lac."],
  ['Le petit pont', 'pont', 'Sur le chemin de la rive, au petit pont de bois, avant la plage.'],
  ['Vue aérienne', 'survol', 'Vue du ciel, au-dessus du lac.'],
];
const cap = (dx, dz) => (Math.atan2(dx, -dz) * 180 / Math.PI + 360) % 360;
const wrap = a => ((a + 540) % 360) - 180;

export function simpleUI({controls, boat, instruments, autour, weather, garage, data}) {
  // (api.amis : « Visiter avec ses amis », amis.js, branché par main.js après la création)
  const api = {amis: null};
  const c = controls.state;
  const nage=controls.nage;
  let walk = null;

  // La voix (synthèse du navigateur, sans réseau) : phrases courtes, la dernière remplace la précédente.
  const voix = speechSynthesis?.getVoices ? speechSynthesis : null;
  const TACTILE = matchMedia('(pointer: coarse)').matches || matchMedia('(any-pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches;
  document.documentElement.classList.toggle('tactile', TACTILE);
  function dire(t, {bulle = true} = {}) {
    const el = $('simpleSay');
    if (bulle) {
      el.textContent = t;
      el.classList.add('vu');
      clearTimeout(dire.t);
      dire.t = setTimeout(() => el.classList.remove('vu'), 3500);
    }
    if (!voix || $('simple').dataset.voix === 'non') return;
    voix.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'fr-FR';
    u.rate = .95;
    const fr = voix.getVoices().find(v => v.lang?.startsWith('fr'));
    if (fr) u.voice = fr;
    voix.speak(u);
  }

  function aller(id) {
    const sel = $('view');
    sel.value = id;
    sel.dispatchEvent(new Event('change'));
  }

  function maison() { stop(); fermer(); aller('papa'); dire('Devant la maison bleue. Appuyez sur PONTON pour marcher jusqu\'aux bateaux.'); }
  function fenetre() { stop(); fermer(); aller('fenetre'); dire('À la fenêtre de l\'étage.'); }

  // PONTON : depuis le trajet (jardin, avenue, base), on y va à pied ; ailleurs, on y est aussitôt ; en bateau, on rentre.
  function ponton() {
    fermer();
    if(c.mode==='nage'){
      nage.rentrer();instruments.refresh();majAction();
      if(!nage.etat)dire('De retour au sec.');
      return;
    }
    if (autour?.actif) { autour.arreter(); dire('Vous êtes à pied.'); return; }
    if (boat.current) {
      instruments.home();
      // (au cas où le débarquement n'aurait pas pris : retour forcé au ponton)
      if (boat.current) aller('depart');
      dire('Retour au ponton.');
      return;
    }
    if (walk) { stop(); dire('Arrêt.'); return; }
    if (c.mode === 'pied') {
      let best = -1, d = 30;
      ROUTE.forEach(([x, z], i) => { const e = Math.hypot(x - c.x, z - c.z); if (e < d) { d = e; best = i; } });
      if (best >= 0 && best < ROUTE.length - 1) {
        walk = {i: best, said: new Set()};
        dire('En route vers le ponton de la base de voile.');
        return;
      }
    }
    aller('depart');
    dire('Au ponton de la base de voile. Appuyez sur NAVIGUER pour monter à bord.');
  }
  function stop() { walk = null; }

  // BATEAUX : une grande liste ; le choix d'un bateau y fait monter (depuis le ponton), voile réglée seule.
  function bateaux() {
    stop();
    const d = $('simpleBoats');
    if (!d.hidden) { fermer(); return; }
    fermer();
    d.hidden = false;
    dire('Naviguer : choisissez un bateau.');
    d.querySelector('button')?.focus();
  }
  function basculer(def) { if (!ec.hidden && pile[0] === def) { fermer(); return; } fermer(); ouvrirEcran(def); const d = typeof def === 'function' ? def() : def; dire(d.phrase || d.titre); }
  function fermer() { const mbo = $('meteoBarre'); if (mbo && !mbo.hidden) { mbo.hidden = true; $('sMeteo').setAttribute('aria-pressed', 'false'); } fermerEcran?.(); $('simpleBoats').hidden = true; $('simpleLieux').hidden = true; $('simpleAutour').hidden = true; $('simpleMeteo').hidden = true; $('simpleReglages').hidden = true; api.amis?.fermer(); }
  function autourDuLac() {
    stop();
    const d = $('simpleAutour');
    if (!d.hidden) { fermer(); return; }
    fermer();
    d.hidden = false;
    dire('Se balader autour du lac : à pied, en vélo ou en Rosalie ?');
    d.querySelector('button')?.focus();
  }
  function allerVers() {
    stop();
    const d = $('simpleLieux');
    if (!d.hidden) { fermer(); return; }
    fermer();
    d.hidden = false;
    dire('Les lieux : où voulez-vous aller ?');
    d.querySelector('button')?.focus();
  }
  function monter(id) {
    fermer();
    stop();
    if (autour?.actif) autour.arreter();
    const v = vessels.find(v => v.id === id);
    // Le choix direct rejoint la coque, même après un débarquement
    // ailleurs sur le lac. Le cadrage d'une photo ne sert pas de quai.
    instruments.rejoindre(id);
    if (!boat.current) { dire('Impossible de monter à bord ici.'); return; }
    if (boat.current.type === 'voile') boat.state.auto = true;
    dire('À bord : ' + NOMS[id] + (v?.shore ? '. Flèches gauche et droite pour diriger, AVANCER pour avancer. RENTRER pour revenir sur la grève.' : '. GAUCHE et DROITE pour barrer. RENTRER pour revenir au ponton. Le vent est indiqué en haut à droite.'));
  }

  // Boutons maintenus (barre et avance) : chaque bouton ne relâche que sa commande.
  function maintenu(b, key, v) {
    const on = e => { e.preventDefault(); b.setPointerCapture?.(e.pointerId); controls.touch[key] = v; b.classList.add('held'); };
    const off = () => { controls.touch[key] = 0; b.classList.remove('held'); };
    b.addEventListener('pointerdown', on);
    b.addEventListener('lostpointercapture', off);
    b.addEventListener('pointerup', off);
    b.oncontextmenu = e => e.preventDefault();
  }

  const box = $('simpleBoats');
  for (const v of vessels) {
    const b = document.createElement('button');
    b.className = 'gros';
    b.textContent = NOMS[v.id] || v.name;
    b.onclick = () => monter(v.id);
    box.append(b);
  }
  const close = document.createElement('button');
  close.className = 'gros retour';
  close.textContent = 'Fermer';
  close.onclick = fermer;
  box.append(close);
  // ALLER VERS : les lieux principaux, en gros boutons au milieu de l'écran, comme les bateaux
  const lieux = $('simpleLieux');
  for (const [nom, vue, phrase] of LIEUX) {
    const b = document.createElement('button');
    b.className = 'gros';
    b.textContent = nom;
    // (« Le ponton » : depuis la maison ou l'avenue, on y va à pied par la marche guidée, comme l'ancien bouton PONTON)
    b.onclick = vue === 'depart' ? () => { if (boat.current) instruments.home(); ponton(); } : () => { stop(); fermer(); if (boat.current) instruments.home(); aller(vue); dire(phrase); };
    lieux.append(b);
  }
  const close2 = close.cloneNode(true);
  close2.onclick = fermer;
  lieux.append(close2);
  const conduite=type=>(type==='vtt'?'À vélo. ':'En Rosalie. ')+
    'GAUCHE et DROITE pour tourner, AVANCER pour pédaler. AUTOMATIQUE pour suivre le chemin du lac.';
  const tour = $('simpleAutour');
  for (const [nom, type, phrase] of [['À pied', 'pied', 'À pied autour du lac.'], ['En vélo', 'vtt', 'À vélo autour du lac.'], ['En Rosalie', 'rosalie', 'En Rosalie autour du lac.']]) {
    const b = document.createElement('button');
    b.className = 'gros';
    b.textContent = nom;
    b.onclick = () => {
      stop(); fermer();
      if (boat.current) instruments.home();
      autour?.demarrer(type);
      dire(type!=='pied'?conduite(type):phrase + ' AVANCER pour accélérer, FREINER pour ralentir, GAUCHE et DROITE pour regarder, VUE pour changer de vue.');
    };
    tour.append(b);
  }
  const close3 = close.cloneNode(true);
  close3.onclick = fermer;
  tour.append(close3);

  // les listes sur deux lignes (celle du tour du lac sur une seule)
  for (const d of [box, lieux]) d.style.setProperty('--colonnes', Math.ceil(d.children.length / 2));
  tour.style.setProperty('--colonnes', tour.children.length);

  // RÉGLAGES : ouvre (ou referme) le panneau de réglages détaillé, déplié ; il est fermé au départ.
  const panneau = $('panel');
  panneau.classList.add('ferme');
  // RÉGLAGES : seulement le son, la voix et la qualité graphique, en gros boutons ; « Réglages avancés » ouvre l'ancien panneau
  const reg = $('simpleReglages');
  const LIGNES_R = [
    ['Son', [['Activé', true], ['Coupé', false]], () => !$('bSon')?.classList.contains('coupe'), v => { if (v !== !$('bSon').classList.contains('coupe')) $('bSon').click(); }],
    ['Voix', [['Oui', true], ['Non', false]], () => $('simple').dataset.voix !== 'non', v => { if (v !== ($('simple').dataset.voix !== 'non')) $('sVoix').click(); }],
    ['Qualité', [['Automatique', 'auto'], ['Légère', '1'], ['Moyenne', '2'], ['Belle', '4'], ['Superbe', '5']], () => $('qualite').value,
      v => { const q = $('qualite'); q.value = v; q.dispatchEvent(new Event('change')); }],
  ];
  const lignesR = LIGNES_R.map(([nom, choix, lire, ecrire]) => {
    const l = document.createElement('div'); l.className = 'ligne';
    const t = document.createElement('div'); t.className = 'titre'; t.textContent = nom; l.append(t);
    const bs = choix.map(([lib, val]) => { const b = document.createElement('button'); b.className = 'gros'; b.textContent = lib;
      b.onclick = () => { ecrire(val); dire(nom + ' : ' + lib + '.'); marquerR(); }; l.append(b); return [b, val]; });
    reg.append(l); return {bs, lire};
  });
  function marquerR() { for (const {bs, lire} of lignesR) { const cur = lire(); for (const [b, val] of bs) b.setAttribute('aria-pressed', String(val === cur)); } }
  const avance = document.createElement('button'); avance.className = 'gros avance'; avance.textContent = 'Réglages avancés';
  avance.onclick = () => { fermer(); panneau.classList.remove('ferme'); panneau.classList.remove('folded'); $('fold')?.setAttribute('aria-expanded', 'true'); };
  const finR = document.createElement('button'); finR.className = 'gros retour'; finR.textContent = 'Fermer'; finR.onclick = fermer;
  const basR = document.createElement('div'); basR.className = 'bas'; basR.append(finR); reg.append(basR);
  function reglages() {
    stop();
    if (!panneau.classList.contains('ferme')) { panneau.classList.add('ferme'); dire('Réglages fermés.'); return; }
    if (!reg.hidden) { fermer(); return; }
    fermer(); marquerR(); reg.hidden = false;
    dire('Réglages : le son, la voix et la qualité de l\'image.');
  }
  function reglagesAvances() {
    const ouvrir = panneau.classList.contains('ferme');
    panneau.classList.toggle('ferme', !ouvrir);
    if (ouvrir) { panneau.classList.remove('folded'); $('fold')?.setAttribute('aria-expanded', 'true'); }
    dire(ouvrir ? 'Réglages ouverts.' : 'Réglages fermés.');
  }
  // CARTE : la carte du lac (la même que le bouton « Carte et parcours » ou la touche N) ; un second appui la referme.
  function carte() {
    const d = $('chart');
    if (d?.open) { $('closeChart')?.click(); dire('Carte fermée.'); return; }
    $('chartOpen')?.click();
    dire('La carte du lac. Touchez le lac pour choisir où aller.');
  }
  // ================================================================================================================
  // Écrans simples pour une personne âgée qui voit peu (demande du propriétaire : « le menu météo est incompréhensible ») :
  //  - une seule question à la fois : un titre, au plus six grandes tuiles (icône, mot, valeur actuelle en dessous) ;
  //  - toujours la même place pour « Retour » (en bas à gauche) et « Fermer » (en bas à droite) ;
  //  - le choix en cours est jaune et marqué ✓ ; un choix ramène à l'écran précédent ;
  //  - au-delà de six choix, « Autres » à la place de la sixième tuile ;
  //  - la voix (si elle est activée) lit le titre à l'ouverture et chaque tuile survolée ou touchée.
  const ec = document.createElement('div');
  ec.id = 'ecranSimple'; ec.hidden = true; ec.setAttribute('role', 'dialog');
  document.body.append(ec);
  let pile = [];
  const valeurDe = id => $(id)?.value;
  // Un écran : soit des tuiles (d.choix, avec une image facultative au-dessus du nom), soit des lignes de choix (d.lignes :
  // un titre de ligne et ses boutons) ; un seul niveau, un clic suffit. Un choix de ligne s'applique tout de suite, l'écran
  // reste ouvert et se redessine (on voit le résultat) ; un choix de tuile ferme l'écran.
  function ouvrirEcran(def) {
    stop();
    pile = [def];
    const d = typeof def === 'function' ? def() : def;
    ec.innerHTML = '';
    ec.classList.toggle('moitie', !!d.moitie);
    ec.classList.toggle('vent', def === ecranVent);
    ec.classList.toggle('bateaux', def === ecranNaviguer);
    const h = document.createElement('h2'); h.textContent = d.titre; ec.append(h);
    if (d.lignes) {
      const zone = document.createElement('div'); zone.className = 'lignes';
      for (const L of d.lignes) {
        const l = document.createElement('div'); l.className = 'ligneE';
        const t = document.createElement('div'); t.className = 'titreL'; t.textContent = L.titre; l.append(t);
        const bs = document.createElement('div'); bs.className = 'choixL' + (L.colonnes ? ' c' + L.colonnes : '');
        for (const c of L.choix) {
          const b = document.createElement('button'); b.className = 'bL' + (c.actif ? ' actif' : '');
          b.innerHTML = `<span class="mot">${c.label}</span>${c.sous ? `<span class="sous">${c.sous}</span>` : ''}`;
          b.dataset.dire = (c.phrase || L.titre + ' : ' + c.label + (c.sous ? ', ' + c.sous : '')) + (c.actif ? ', choisi' : '');
          b.setAttribute('aria-label', b.dataset.dire);
          b.setAttribute('aria-pressed', String(!!c.actif));
          // (c.ouvre : le choix ouvre un autre écran, celui-ci se ferme)
          b.onclick = () => { if (c.ouvre) { fermer(); c.action(); return; } c.action(); dire(c.phrase || L.titre + ' : ' + c.label + '.'); setTimeout(() => ouvrirEcran(def), 60); };
          bs.append(b);
        }
        l.append(bs); zone.append(l);
      }
      ec.append(zone);
    } else {
      const grille = document.createElement('div'); grille.className = 'tuiles' + (d.images ? ' images' : '') + (d.choix.length <= 3 ? ' un-rang' : '');
      for (const c of d.choix) {
        const b = document.createElement('button'); b.className = 'tuile' + (c.actif ? ' actif' : '');
        b.innerHTML = `${c.image ? `<img src="${c.image}" alt="">` : ''}<span class="mot">${c.label}</span>${c.sous ? `<span class="sous">${c.sous}</span>` : ''}`;
        b.dataset.dire = c.label + (c.sous ? ', ' + c.sous : '');
        b.onclick = () => { c.action?.(); if (c.phrase !== false) dire(c.phrase || c.label + '.'); fermer(); };
        grille.append(b);
      }
      ec.append(grille);
    }
    const bas = document.createElement('div'); bas.className = 'basEcran';
    const f = document.createElement('button'); f.className = 'fermerE'; f.textContent = 'Fermer'; f.dataset.dire = 'Fermer'; f.onclick = fermer; bas.append(f);
    ec.append(bas);
    ec.hidden = false;
  }
  function fermerEcran() { ec.hidden = true; pile = []; }

  // ---- NAVIGUER : un bateau par tuile
  const ecranNaviguer = () => ({titre: 'Naviguer', phrase: 'Naviguer. Choisissez un bateau.', images: true,
    choix: vessels.map(v => ({label: NOMS[v.id] || v.name, image: 'miniatures/bateau-' + v.id + '.jpg?v=2', phrase: false, action: () => monter(v.id)}))});
  // ---- ALLER À : neuf lieux, une vue miniature au-dessus du nom (grille de 3 x 3)
  const LIEUX9 = [['bord', 'Devant la maison', 'Au bord du lac, devant la maison bleue, face à la Motte.'], ['fenetre', 'Depuis la fenêtre', 'À la fenêtre de l\'étage.'],
    ['basevoile', 'La base de voile', 'À la base de voile.'], ['barrage', 'Le barrage', 'Au barrage du Durgeon.'], ['plage', 'La plage', 'À la plage.'],
    ['ludolac', 'Le Ludolac', 'Devant le Ludolac.'], ['coucher', 'Le coucher du soleil', 'Le coucher du soleil, au ponton de la plage.'],
    ['motte', 'La Motte', 'La chapelle de la Motte.'], ['survol', 'Vue aérienne', 'Le lac vu du ciel.']];
  const ecranLieux = () => ({titre: 'Aller à', phrase: 'Aller à. Où voulez-vous aller ?', images: true,
    choix: LIEUX9.map(([vue, label, phrase]) => ({label, image: 'miniatures/' + vue + '.jpg', phrase,
      action: () => { if (boat.current) instruments.home(); aller(vue); }}))});
  // ---- SE PROMENER
  const ecranBalade = () => ({titre: 'Se promener', phrase: 'Se promener autour du lac. À pied, à vélo ou en Rosalie ?',
    images: true, colonnes: 3,
    choix: [['À pied', 'pied'], ['À vélo', 'vtt'], ['En Rosalie', 'rosalie']].map(([label, type]) => ({label, image: 'miniatures/balade-' + type + '.jpg',
      phrase: type!=='pied'?conduite(type):label + ' autour du lac. AVANCER pour aller plus vite, FREINER pour ralentir, GAUCHE et DROITE pour regarder.',
      action: () => { stop(); if (boat.current) instruments.home(); autour?.demarrer(type); }}))});
  // ---- MÉTÉO et VENT : des lignes de choix, sur la moitié droite de l'écran (le paysage change à gauche)
  const regle = (id, v) => { const el = $(id); el.value = v; el.dispatchEvent(new Event('input')); el.dispatchEvent(new Event('change')); };
  const SAISONS = [['Printemps', '2026-04-25', [3, 4, 5]], ['Été', '2026-07-15', [6, 7, 8]], ['Automne', '2026-10-18', [9, 10, 11]], ['Hiver', '2026-01-20', [12, 1, 2]]];
  const TEMPS = [['Grand beau', 'beau'], ['Nuageux', 'nuageux'], ['Pluie', 'pluie'], ['Neige', 'neige'], ['Brume', 'brume']];
  // NUAGES (demande du propriétaire) : les ciels secs du plus clair au plus sombre. Pluie, neige et brume passent pour couvert.
  const NUAGES = [['Aucun', 'beau'], ['Quelques-uns', 'epars'], ['Cumulus', 'cumulus'], ['Gros cumulus', 'bourgeonnant'],
    ['Voile', 'voile'], ['Nuageux', 'nuageux'], ['Couvert', 'couvert'], ['Gris sombre', 'sombre']];
  const nuagesAct = () => { const v = valeurDe('sky'); return NUAGES.findIndex(x => x[1] === (['pluie', 'neige', 'brume', 'orage'].includes(v) ? 'couvert' : v)); };
  // TEMPS d'un ciel de NUAGES : beau tant que le soleil passe, nuageux au-delà.
  const tempsAct = () => { const v = valeurDe('sky'), i = TEMPS.findIndex(x => x[1] === v), n = NUAGES.findIndex(x => x[1] === v);
    return i >= 0 ? i : n >= 0 ? (n < 5 ? 0 : 1) : -1; };
  const HEURES = [['Matin', '8.5'], ['Midi', '12.5'], ['Après-midi', '16'], ['Soir', '20.5'], ['Nuit', '23']];
  const DIRS = ['Nord', 'Nord-est', 'Est', 'Sud-est', 'Sud', 'Sud-ouest', 'Ouest', 'Nord-ouest'];
  const TYPES = [['Établi', 'etabli'], ['À risées', 'risees'], ['Rafaleux', 'rafaleux'], ['Oscillant', 'oscillant']];
  const proche = (liste, v, f) => liste.reduce((a, x) => Math.abs(f(x) - v) < Math.abs(f(a) - v) ? x : a);
  const ecranMeteo = () => {
    const mois = +valeurDe('date').slice(5, 7), h = proche(HEURES, +valeurDe('hour')<5?23:+valeurDe('hour'), x => +x[1]);
    return {titre: 'Météo', moitie: true, phrase: 'Météo. La saison, le temps, l\'heure. Le paysage change à gauche.', lignes: [
      {titre: 'Saison', choix: SAISONS.map(([label, v, m]) => ({label, actif: m.includes(mois), action: () => regle('date', v)}))},
      {titre: 'Temps', choix: TEMPS.map(([label, v]) => ({label, actif: valeurDe('sky') === v, action: () => regle('sky', v)}))},
      {titre: 'Nuages', choix: NUAGES.map(([label, v], i) => ({label, actif: nuagesAct() === i, action: () => regle('sky', v)}))},
      {titre: 'Heure', choix: HEURES.map(x => ({label: x[0], actif: x === h, action: () => regle('hour', x[1])}))}]};
  };
  // MÉTÉO en barre (demande du propriétaire) : trois gros boutons en bas de l'écran, SAISON, TEMPS, HEURE ; chaque appui
  // passe au choix suivant et l'applique tout de suite ; tout le paysage reste visible. Un nouvel appui sur MÉTÉO la ferme.
  const mb = document.createElement('div');
  mb.id = 'meteoBarre'; mb.hidden = true; mb.setAttribute('role', 'group'); mb.setAttribute('aria-label', 'Météo');
  const METEO = [
    {nom: 'Saison', liste: SAISONS, actuel: () => { const m = +valeurDe('date').slice(5, 7); return SAISONS.findIndex(x => x[2].includes(m)); }, mettre: x => regle('date', x[1])},
    {nom: 'Temps', liste: TEMPS, actuel: tempsAct, mettre: x => regle('sky', x[1])},
    {nom: 'Nuages', liste: NUAGES, actuel: nuagesAct, mettre: x => regle('sky', x[1])},
    {nom: 'Heure', liste: HEURES, actuel: () => HEURES.indexOf(proche(HEURES, +valeurDe('hour')<5?23:+valeurDe('hour'), x => +x[1])), mettre: x => regle('hour', x[1])}];
  for (const m of METEO) {
    const b = document.createElement('button');
    b.className = 'gros';
    b.innerHTML = '<small>' + m.nom + '</small><b></b>';
    b.onclick = e => {
      e.currentTarget.blur();
      const x = m.liste[(Math.max(0, m.actuel()) + 1) % m.liste.length];
      m.mettre(x); majMeteo();
      dire(m.nom + ' : ' + x[0] + '.');
    };
    m.b = b; mb.append(b);
  }
  const horloge=document.createElement('button');
  horloge.id='sHorloge';horloge.className='gros';
  horloge.innerHTML='<small></small><b></b>';
  horloge.onclick=()=>{
    horloge.blur();
    weather.tempsReel=!weather.tempsReel;
    majMeteo();
    dire(weather.tempsReel?'Le temps reprend à vitesse réelle.':"L'heure est figée.");
  };
  mb.append(horloge);
  let minuteAffichee=-1;
  document.body.append(mb);
  function majMeteo() {
    const reel=weather.tempsReel;
    minuteAffichee=Math.floor(weather.state.hours*60);
    horloge.firstElementChild.textContent=reel?'Temps réel':'Heure fixe';
    horloge.lastElementChild.textContent=lireHeure(weather.state.hours);
    horloge.setAttribute('aria-pressed',String(reel));
    horloge.dataset.dire=reel?"Figer l'heure.":"Reprendre le temps réel.";
    horloge.title=horloge.dataset.dire;
    for (const m of METEO) {
      const v = m.liste[Math.max(0, m.actuel())][0];
      m.b.lastElementChild.textContent = v;
      m.b.dataset.dire = m.nom + ' : ' + v + '. Appuyer pour changer.';
    }
  }
  function meteo() {
    if (!mb.hidden) { mb.hidden = true; $('sMeteo').setAttribute('aria-pressed', 'false'); dire('Météo fermée.'); return; }
    fermer();
    majMeteo(); mb.hidden = false; $('sMeteo').setAttribute('aria-pressed', 'true');
    dire('Météo. Appuyer sur la saison, le temps, les nuages ou l\'heure pour changer.');
  }
  const ecranVent = () => ({
    titre: 'Vent', phrase: 'Vent. Force Beaufort, provenance et régime du vent.', lignes: [
      {titre: 'Force Beaufort', colonnes: 4, choix: BEAUFORT.map((_, force) => {
        const [nom, plage] = BRISES[force];
        const intervalle = force ? plage.replace('–', ' à ') + ' nœuds' : 'moins d’un nœud';
        return {label: nom, sous: 'F' + force + ' · ' + plage + ' nd', actif: +valeurDe('wind') === force,
          action: () => regle('wind', force), phrase: 'Force ' + force + ', ' + nom.toLowerCase() + ', ' + intervalle};
      })},
      {titre: 'Provenance', colonnes: 4, choix: COMPASS.map(([, deg], i) => ({
        label: DIRS[i], sous: degres(deg), actif: +valeurDe('windFrom') === deg,
        action: () => regle('windFrom', deg), phrase: 'Vent ' + NOMS_DIR[i] + ', ' + deg + ' degrés'
      }))},
      {titre: 'Régime', colonnes: 4, choix: TYPES.map(([label, type]) => ({
        label, actif: valeurDe('windType') === type, action: () => regle('windType', type),
        phrase: 'Vent ' + label.toLowerCase() + (type === 'oscillant' ? ', bascules de quinze degrés' : '')
      }))}
    ]
  });
  // ---- RÉGLAGES : son, voix, qualité, sur une seule page
  const QUALITES = [['Automatique', 'auto'], ['Légère', '1'], ['Moyenne', '2'], ['Belle', '4'], ['Superbe', '5']];
  const sonOn = () => !$('bSon')?.classList.contains('coupe'), voixOn = () => $('simple').dataset.voix !== 'non';
  const ecranReglages = () => ({titre: 'Réglages', phrase: 'Réglages. Le son, la voix, la qualité de l\'image.', lignes: [
    {titre: 'Son', choix: [['Activé', true], ['Coupé', false]].map(([label, v]) => ({label, actif: sonOn() === v, action: () => { if (sonOn() !== v) $('bSon').click(); }}))},
    {titre: 'Voix', choix: [['Activée', true], ['Coupée', false]].map(([label, v]) => ({label, actif: voixOn() === v, action: () => { if (voixOn() !== v) $('sVoix').click(); }}))},
    // (plus de « Réglages avancés » : tout est déjà dans MÉTÉO, VENT et ici — demande du propriétaire)
    {titre: 'Qualité de l\'image', choix: QUALITES.map(([label, v]) => ({label, actif: valeurDe('qualite') === v, action: () => { const q = $('qualite'); q.value = v; q.dispatchEvent(new Event('change')); }}))},
    // « Visiter avec ses amis » (amis.js) : ouvre son propre écran
    ...(api.amis ? [{titre: 'Avec ses amis', choix: [{label: 'Visiter avec ses amis', ouvre: true, sous: api.amis.partie ? 'Partie ' + api.amis.partie.code.slice(0, 4) + '-' + api.amis.partie.code.slice(4) : 'Jusqu\'à six joueurs',
      phrase: 'Visiter avec ses amis', action: () => api.amis.ouvrir()}]}] : [])]});
  // (on reste sur l'écran des réglages après avoir touché Son ou Voix : il se redessine avec la nouvelle valeur)
  for (const [id, f] of Object.entries({sMaison: maison, sFenetre: fenetre,
    sBateaux: () => basculer(ecranNaviguer), sLieux: () => basculer(ecranLieux), sAutour: () => basculer(ecranBalade),
    sMeteo: meteo, sVent: () => basculer(ecranVent), sCarte: carte, sReglages: () => { if (!panneau.classList.contains('ferme')) { panneau.classList.add('ferme'); dire('Réglages fermés.'); return; } basculer(ecranReglages); }}))
    $(id).onclick = e => { e.currentTarget.blur(); f(); };
  // Les boutons pour diriger le bateau vont en bas au milieu de l'écran ; la colonne de gauche reste la même partout.
  const barre = document.createElement('div');
  barre.id = 'simpleBarre';
  // (RENTRER, ex-PONTON, rejoint la barre : MAISON, FENÊTRE et PONTON ne sont plus dans la colonne, ils sont dans ALLER VERS)
  // NAVIGATION (à côté de RENTRER, en bateau) : montre ou cache les infos de route sous l'indicateur du vent, à droite.
  const bNav = document.createElement('button');
  bNav.id = 'sNav'; bNav.className = 'gros barre'; bNav.setAttribute('aria-pressed', 'false');
  bNav.setAttribute('aria-label', 'Infos de navigation');
  bNav.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/><path d="M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5z"/></svg><span>Navigation</span>';
  barre.append($('sGauche'), $('sAvant'), $('sFrein'), $('sDroite'), $('sVue'), bNav, $('sPonton'));
  document.body.append(barre);
  // Sur une tablette le clic synthétique peut disparaître si le doigt
  // glisse. Garder la prise entre l'icône et le libellé et accepter un
  // léger débord au relâchement. Le clic clavier reste une activation.
  function appuiUnique(b, action) {
    let pointeur=null, fin=-Infinity;
    const annuler=()=>{pointeur=null; b.classList.remove('held');};
    b.addEventListener('pointerdown',e=>{
      if(e.button!==0||pointeur!==null)return;
      pointeur=e.pointerId;
      b.setPointerCapture?.(pointeur);
      b.classList.add('held');
    });
    b.addEventListener('pointerup',e=>{
      if(e.pointerId!==pointeur)return;
      const {left,right,top,bottom}=b.getBoundingClientRect();
      fin=performance.now();
      annuler();
      if(e.clientX>=left-9 && e.clientX<=right+9 && e.clientY>=top-9 && e.clientY<=bottom+9) {
        b.blur(); action();
      }
    });
    for(const nom of ['pointercancel','lostpointercapture'])b.addEventListener(nom,e=>{
      if(e.pointerId===pointeur)annuler();
    });
    b.addEventListener('click',e=>{
      if(e.detail && performance.now()-fin<800)return;
      b.blur(); action();
    });
  }
  appuiUnique($('sPonton'),ponton);
  const bPlongee=document.createElement('button');
  bPlongee.id='sPlonger';bPlongee.className='gros barre';
  bPlongee.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v12M6 8l6 6 6-6M2 19q2-2 5 0t5 0 5 0 5 0"/></svg><span>Plonger</span>';
  barre.insertBefore(bPlongee,$('sPonton'));
  appuiUnique(bPlongee,()=>nage.plonger());
  const bAuto=document.createElement('button');
  bAuto.id='sAutomatique'; bAuto.className='gros barre';
  bAuto.setAttribute('aria-pressed','false');
  bAuto.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="18" r="2.5"/><path d="M8 18h8a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h11m-3 3 3-3-3-3"/></svg><span>Automatique</span>';
  barre.insertBefore(bAuto,$('sPonton'));
  appuiUnique(bAuto,()=>{
    const actif=autour.automatique();
    bAuto.setAttribute('aria-pressed',String(actif));
    const rosalie=autour.etat.type==='rosalie';
    dire(actif?(rosalie?'La Rosalie':'Le vélo')+' suit le chemin du lac. Freinez pour faire une pause.':
      'Balade libre. Vous dirigez '+(rosalie?'la Rosalie.':'le vélo.'));
  });
  maintenu($('sFrein'), 'forward', -1);
  $('sVue').onclick = e => { e.currentTarget.blur(); if (autour?.actif) dire(autour.basculerVue() === 'yeux' ? 'Vue dans les yeux.' : 'Vue de derrière.'); else if (boat.current) $('changeView')?.click(); };
  let navOuverte = false, bateauNav = null;
  bNav.onclick = e => {
    e.currentTarget.blur();
    navOuverte = !navOuverte;
    bNav.setAttribute('aria-pressed', String(navOuverte));
    if(!mb.hidden&&minuteAffichee!==Math.floor(weather.state.hours*60))majMeteo();
    ventIndicateur();
    dire(navOuverte ? 'Vous allez à ' + $('niVitesse').textContent + ', ' + $('niCap').textContent.toLowerCase() + '.' : 'Infos de navigation cachées.');
  };
  maintenu($('sGauche'), 'turn', -1);
  maintenu($('sDroite'), 'turn', 1);
  maintenu($('sAvant'), 'forward', 1);
  $('sVoix').onclick = e => {
    const el = $('simple'), off = el.dataset.voix !== 'non';
    el.dataset.voix = off ? 'non' : 'oui';
    e.currentTarget.setAttribute('aria-pressed', String(!off));
    e.currentTarget.lastElementChild.textContent = off ? 'Voix coupée' : 'Voix';
    if (!off) dire('Voix remise.'); else voix?.cancel();
  };
  addEventListener('keydown', e => { if (e.code === 'Escape') { fermer(); stop(); } });

  // Indicateur du vent en bateau (grand, pour un malvoyant) : un cadran en haut à droite, le bateau au centre, l'étrave en
  // haut ; une grosse flèche jaune vient du côté d'où souffle le vent ; dessous, la direction et la force en mots.
  const vi = document.createElement('div');
  vi.id = 'ventIndicateur'; vi.hidden = true;
  vi.innerHTML = `<svg viewBox="-60 -60 120 120" aria-hidden="true">
      <circle r="54" fill="#0b1d3aE6" stroke="#ffd84a" stroke-width="4"/>
      <g fill="#cfd8e6"><text y="-40" text-anchor="middle" font-size="12" font-weight="800" fill="#ffd84a">AVANT</text></g>
      <path d="M0-22 C9-12 9 12 6 22 H-6 C-9 12 -9-12 0-22Z" fill="#f4f4ee"/>
      <g id="viFleche"><path d="M0-56 L13-30 L5-30 L5-6 L-5-6 L-5-30 L-13-30Z" fill="#ffd84a" stroke="#0b1d3a" stroke-width="2" transform="rotate(180 0 -31)"/></g>
    </svg><div class="txt"><small>Vent réel</small><b id="viDir"></b><span id="viForce"></span></div>
    <div id="navInfos" class="txt" hidden>
      <div><small>Vitesse</small><b id="niVitesse"></b></div>
      <div><small id="niCapDeg"></small><b id="niCap"></b></div>
      <div id="niVentLigne"><small id="niVentNom"></small><b id="niVent"></b><span id="niAngle"></span></div>
      <div><b id="niAllure" class="mot"></b><span id="niDetail"></span></div>
    </div>`;
  document.body.append(vi);
  const NOMS_DIR = ['du nord', 'du nord-est', "de l'est", 'du sud-est', 'du sud', 'du sud-ouest', "de l'ouest", 'du nord-ouest'];
  const afficher = (id, texte) => {
    const el = $(id);
    if (el.textContent !== texte) el.textContent = texte;
  };
  function ventIndicateur() {
    // En montant dans un voilier, NAVIGATION s'ouvre d'office (le vent et la route comptent) ; fermée pour les autres
    // bateaux. On peut toujours l'ouvrir ou la fermer au bouton.
    const id = boat.current?.id ?? null;
    if (id !== bateauNav) {
      bateauNav = id;
      if (id) { navOuverte = boat.current.type === 'voile'; bNav.setAttribute('aria-pressed', String(navOuverte)); }
    }
    // (le cadran du vent ne s'affiche qu'avec NAVIGATION, avec les infos de route : demande du propriétaire)
    const bord = !!boat.current && navOuverte;
    vi.hidden = !bord;
    if (!bord || !weather) return;
    const b = boat.state, voile = boat.current.type === 'voile';
    const from = weather.state.windFrom ?? 225;
    const u = (voile ? b.tws : null) ?? weather.state.windSpeed ?? 0;
    const bf = forceVent(u), rel = from - b.heading;
    // Le cadran est orienté comme le bateau. La provenance du vent réel,
    // exprimée dans le nord vrai, ne change pas quand le barreur vire.
    const fleche = $('viFleche');
    fleche.style.display = bf ? '' : 'none';
    const rotation = 'rotate(' + rel.toFixed(1) + ')';
    if (fleche.getAttribute('transform') !== rotation) fleche.setAttribute('transform', rotation);
    afficher('viDir', bf ? COMPASS[secteur(from)][0] + ' ' + degres(from) : 'Calme');
    afficher('viForce', 'F' + bf + ' · ' + noeuds(u) + ' nd' + (bf ? '\n' + BRISES[bf][0] : ''));
    $('navInfos').hidden = false;
    afficher('niVitesse', $('hudSpeed').textContent + ' nd');
    afficher('niCapDeg', 'Cap ' + $('hudCap').textContent);
    afficher('niCap', 'Vers ' + NOMS_VERS[secteur(b.heading)]);
    $('niVentLigne').hidden = !voile;
    if (voile) {
      afficher('niVentNom', 'Vent apparent');
      afficher('niVent', noeuds(b.aws) + ' nd');
      afficher('niAngle', b.aws < .3 ? 'Calme' : gisement(b.awa));
    }
    afficher('niAllure', $('hudAllure').textContent);
    afficher('niDetail', $('hudSheet').textContent.replace(/ · [↑↓] \S+$/, ''));
  }
  const NOMS_VERS = ['le nord', 'le nord-est', "l'est", 'le sud-est', 'le sud', 'le sud-ouest', "l'ouest", 'le nord-ouest'];
  // Grand bouton d'action, en bas au milieu, quand on s'approche à pied : MONTER À BORD (un bateau du ponton ou de la grève),
  // PRENDRE LE VÉLO (devant la maison bleue), PRENDRE LA ROSALIE (à la plage).
  const bAction = document.createElement('button');
  bAction.id = 'sAction'; bAction.className = 'gros'; bAction.hidden = true;
  bAction.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg><span></span>';
  document.body.append(bAction);
  let action = null;
  bAction.onclick = e => {
    e.currentTarget.blur();
    if (!action) return;
    if(action.bain){
      stop();
      if(nage.agir(action.type)){
        instruments.refresh();
        if(action.type==='saut')dire('Pour remonter, nagez jusqu’à l’arrière du pédalo.');
        else if(action.type==='sable')dire('Nagez avec ↑. Espace pour plonger ou remonter.');
        else if(action.type==='monter')dire('En haut, profitez de la vue ou prenez le toboggan.');
      }
      majAction();
      return;
    }
    if (action.sommet) {
      stop();aller('chapelle');majAction();return;
    }
    if (action.debarquer) {
      // Le bateau peut avoir avancé ou changé depuis le dernier relevé.
      // Refaire la mesure au clic pour garantir le retour à bord.
      if(!boat.current)return;
      const L = lieuDebarquer();
      if(!L){lieu=null;lieuT=-Infinity;majAction();return;}
      const h=cap(boat.state.x-L.x,boat.state.z-L.z);
      boat.disembarkHere(L);
      controls.go({mode: 'pied', x: L.x, z: L.z, heading: h, pitch: -5, fov: 60});
      instruments.refresh();
      dire('Vous avez débarqué. Le bateau reste ici : MONTER À BORD pour repartir.');
      return;
    }
    if (action.bateau) {
      if(instruments.embark(action.bateau))dire('À bord. AVANCER pour partir, GAUCHE et DROITE pour tourner.');
      majAction();
    }
    else { stop(); autour?.demarrer(action.type); dire(conduite(action.type)); }
  };
  // Où poser le pied en descendant du bateau : un ponton (planches) à moins de 4,6 m ; avec la Louisette, aussi la rive.
  let lieuT = -Infinity, lieu = null, voyage = -1;
  function lieuDebarquer() {
    const s = boat.state, lou = boat.current?.id === 'lou';
    for (let r = 1; r <= PAS_DEBARQUEMENT+1e-6; r += .4) for (let k = 0; k < 24; k++) {
      const a = k / 24 * Math.PI * 2, x = s.x + Math.cos(a) * r, z = s.z + Math.sin(a) * r;
      if (deckAt(x, z) != null || data?.pontAt?.(x, z) != null) return {x, z};
      if (lou && data && auSec(data,x,z) && !data.inBuilding?.(x, z)) return {x, z};
    }
    return null;
  }
  function majAction() {
    let a = null;
    if (boat.current && !autour?.actif && $('ecranSimple')?.hidden !== false) {
      const t = performance.now();
      if (boat.voyage!==voyage||t - lieuT > 200) {
        lieuT=t;voyage=boat.voyage;lieu=lieuDebarquer();
      }
      if (lieu) a = {debarquer: lieu, texte: 'Débarquer'};
    } else lieu = null;
    if (!a && c.mode === 'pied' && !boat.current && !autour?.actif && $('ecranSimple')?.hidden !== false) {
      const proche=instruments.proche();
      if (proche) {
        a = {bateau: proche.id, texte: 'Monter à bord'};
      } else {
        const p = garage?.proche(c.x, c.z, 3);
        if (p) a = {type: p.type, texte: 'Prendre ' + p.nom};
      }
    }
    if(c.mode==='vol' && $('view').value==='motte' && $('ecranSimple').hidden &&
      Math.hypot(c.x-2658,c.z-524)<102) a={sommet:true,texte:'Visiter le sommet à pied'};
    if(!a&&!autour?.actif&&$('ecranSimple')?.hidden!==false){
      const p=nage.invite();
      if(p)a={...p,bain:true};
    }
    action = a;
    bAction.hidden = !a || $('meteoBarre')?.hidden === false;   // (pas par-dessus la barre MÉTÉO)
    if (a && bAction.lastElementChild.textContent !== a.texte) bAction.lastElementChild.textContent = a.texte;
  }
  nage.clavier=code=>{
    if($('ecranSimple')?.hidden===false||$('meteoBarre')?.hidden===false)return false;
    if(code==='Space'&&c.mode==='nage'){nage.plonger();return true;}
    if(code!=='KeyE')return false;
    majAction();
    if(!action?.bain)return false;
    bAction.click();return true;
  };
  // La voix lit le bouton survolé (ou atteint au clavier) : tuiles des écrans, colonne de gauche, barre du bas
  let luDernier = '', luQuand = 0, luMinuteur = 0;
  const lireBouton = e => {
    const b = e.target.closest?.('#ecranSimple button, #simple button, #simpleBarre button, #sAction, #meteoBarre button, #amisEcran button, #amisPastille');
    if (!b || b.disabled) return;
    const t = b.dataset.dire || b.getAttribute('aria-label') || b.textContent.trim();
    if (!t || (t === luDernier && performance.now() - luQuand < 2500)) return;
    clearTimeout(luMinuteur);
    luMinuteur = setTimeout(() => { luDernier = t; luQuand = performance.now(); dire(t, {bulle: false}); }, 250);
  };
  document.addEventListener('pointerover', lireBouton);
  document.addEventListener('focusin', lireBouton);
  // Marche guidée : 1,3 m/s, le regard tourne doucement vers le point suivant ; une flèche du clavier l'interrompt.
  function update(dt) {
    if(!mb.hidden&&minuteAffichee!==Math.floor(weather.state.hours*60))majMeteo();
    ventIndicateur();
    majAction();
    garage?.cacher(autour?.actif ? autour.etat.type : null);
    const nageur=c.mode==='nage',tourne = !!autour?.actif, bord = !!boat.current || tourne||nageur;
    const phase=nage.etat?.tour?.phase;
    const monter=phase==='montee'||phase==='retour';
    barre.classList.toggle('escalier',!!phase);
    barre.classList.toggle('montee',monter);
    barre.classList.toggle('belvedere',phase==='sommet');
    barre.classList.toggle('nage',nageur);
    if(nageur){
      bPlongee.disabled=!nage.peutPlonger();
      const sous=nage.etat.plonger;
      const texte=sous?'Remonter':'Plonger';
      if(bPlongee.lastElementChild.textContent!==texte)bPlongee.lastElementChild.textContent=texte;
      bPlongee.classList.toggle('surface',sous);
      bPlongee.title=bPlongee.disabled?'Nagez vers l’eau plus profonde':texte+' (Espace)';
    }
    $('simple').classList.toggle('abord', bord);
    $('simpleBarre').classList.toggle('abord', bord);
    $('simpleBarre').classList.toggle('tour', tourne);
    const velo=tourne&&autour.etat.type!=='pied';
    barre.classList.toggle('velo',velo);
    const auto=String(velo&&autour.etat.auto);
    if(bAuto.getAttribute('aria-pressed')!==auto)bAuto.setAttribute('aria-pressed',auto);
    if(velo&&autour.etat.defaut){
      autour.etat.defaut=false;
      dire('Le passage est bloqué. Rapprochez-vous du chemin et relancez AUTOMATIQUE.');
    }
    // Sur tablette et téléphone (pas de clavier) : à pied aussi, la barre du bas sert à marcher (gauche, avancer, reculer, droite).
    const aPied = nageur||TACTILE && !bord && c.mode === 'pied';
    $('simpleBarre').classList.toggle('pied', aPied&&!nageur);
    // Sur un voilier, haut et bas règlent la voile (boat.js) : BORDER (tendre l'écoute) et CHOQUER (la relâcher), pas
    // avancer ni freiner (remarque du propriétaire).
    const voile = boat.current?.type === 'voile';
    $('simpleBarre').classList.toggle('voile', voile);
    const txt = (id, t, aria) => { const b = $(id); if (b.lastElementChild.textContent !== t) { b.lastElementChild.textContent = t; b.setAttribute('aria-label', aria); } };
    const avant=monter?'Accélérer':nage.etat?.bassin==='P'?'Marcher':nageur?'Nager':'Avancer';
    txt('sAvant',voile?'Border':avant,voile?'Border la voile, la tendre (maintenir)':avant+' (maintenir)');
    txt('sFrein', voile ? 'Choquer' : aPied ? 'Reculer' : 'Freiner', voile ? 'Choquer la voile, la relâcher (maintenir)' : aPied ? 'Reculer (maintenir)' : 'Freiner (maintenir)');
    if (tourne) $('back').hidden = true;   // (pas d'invite « rejoindre le ponton » pendant la balade)
    const retour=phase==='sommet'||phase==='montee'?'Redescendre':
      tourne ? 'Arrêter' : bord ? 'Rentrer' : walk ? 'Arrêter' : 'Ponton';
    txt('sPonton',retour,retour);
    // En balade, ARRÊTER fait descendre du vélo ou de la Rosalie : des pas, pas le ponton.
    const sp=$('sPonton'),icone=tourne?'pieds':'ponton';
    if(sp.dataset.icone!==icone){sp.dataset.icone=icone;sp.firstElementChild.innerHTML=ICONES_RETOUR[icone];}
    if (!walk) return;
    if (c.mode !== 'pied' || controls.touch.turn || c.speed > .3) { stop(); return; }
    const [tx, tz] = ROUTE[walk.i + 1];
    const dx = tx - c.x, dz = tz - c.z, d = Math.hypot(dx, dz);
    if (d < .25) {
      walk.i++;
      if (ETAPES[walk.i]) dire(ETAPES[walk.i]);
      if (walk.i >= ROUTE.length - 1) {
        walk = null;
        c.heading = pier.heading - 20;
        dire('Vous êtes au ponton. Appuyez sur NAVIGUER pour choisir un bateau.');
        instruments.refresh();
      }
      return;
    }
    const step = Math.min(d, 1.3 * dt);
    controls.avancer(dx / d * step,dz / d * step);
    c.heading += wrap(cap(dx, dz) - c.heading) * Math.min(1, dt * 2.2);
    c.pitch += (-4 - c.pitch) * Math.min(1, dt * 2);
  }

  // Les boutons ronds du temps qu'il fait (saison, météo, heure, son) rejoignent la colonne de gauche, en bloc de 2 x 2.
  const haut = $('haut');
  // (le bloc des boutons ronds est remplacé par le gros bouton MÉTÉO ; il reste caché)
  if (haut) { $('simple').insertBefore(haut, $('sVoix')); haut.classList.add('dansColonne'); haut.hidden = true; }
  $('simple').hidden = false;
  return Object.assign(api, {update, dire, fermer});
}
