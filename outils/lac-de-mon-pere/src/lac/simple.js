// Interface simple, pour un joueur malvoyant : quatre gros boutons (MAISON, FENÊTRE, PONTON, BATEAUX), une voix qui
// annonce chaque action, une marche guidée de la maison bleue jusqu'au ponton de la base de voile et, à bord, de gros
// boutons pour barrer et rentrer. L'interface détaillée reste disponible (panneau en haut à gauche).
import {vessels} from './fleet.js';
import {pier, berth} from './dock.js';
import {accesClub, accesPonton} from './chemin.js';

const $ = id => document.getElementById(id);

// Trajet à pied relevé sur l'orthophoto (vue du dessus du jeu) : le jardin de la maison bleue, le portillon, le passage
// piéton de l'avenue, le trottoir côté lac, le carrefour de la base, la promenade le long du club, la passerelle, le ponton.
const dalle = (a,b) => {const {x,z}=pier.at(a,b);return [x,z];};
const ROUTE = [
  [-771.8,-248.9],[-767.5,-248.9],[-762.43,-248.9],[-760.4,-248.65],[-755.4,-243.13],
  [-747,-241.6],[-742.6,-240.95],[-740.7,-244.7],[-739.2,-249.3],[-738,-254.8],
  [-734.7,-259],[-731.2,-266],[-728,-271],[-725,-278],[-723.6,-284],[-725,-290.5],[-717,-288.5],
  ...accesClub,...accesPonton.slice(1),dalle(berth,7.8),dalle(berth,.1),dalle(1.2,0),
];
const ETAPES = {2:'Le portillon du jardin',4:'Le passage piéton',14:'Le carrefour de la base de voile',
  17:'Le club de voile',[ROUTE.length-4]:'La passerelle du ponton'};
const NOMS = {caravelle: 'Caravelle', dart: 'Catamaran', optimist: 'Optimist', kayak: 'Kayak', zodiac: 'Zodiac',
  pedales: 'Pédalo du ponton', barque: 'Canot rouge', lou: 'Louisette', 'pedalo-greve': 'Pédalo de la grève'};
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

export function simpleUI({controls, boat, instruments, autour, weather}) {
  const c = controls.state;
  let walk = null;

  // La voix (synthèse du navigateur, sans réseau) : phrases courtes, la dernière remplace la précédente.
  const voix = speechSynthesis?.getVoices ? speechSynthesis : null;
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
    if (autour?.actif) { autour.arreter(); dire('Vous descendez, à pied au bord du chemin.'); return; }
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
  function basculer(def) { if (!ec.hidden && pile[0] === def) { fermer(); return; } fermer(); ouvrirEcran(def); }
  function fermer() { fermerEcran?.(); $('simpleBoats').hidden = true; $('simpleLieux').hidden = true; $('simpleAutour').hidden = true; $('simpleMeteo').hidden = true; $('simpleReglages').hidden = true; }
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
    if (boat.current) instruments.home();
    const v = vessels.find(v => v.id === id);
    if (v?.shore) aller(v.shore.view); else if (id === 'barque') aller('amarrage'); else aller('depart');
    instruments.refresh();
    instruments.embark(id);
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
  // AUTOUR DU LAC : à pied, à vélo ou en Rosalie, menés le long du chemin de gravillon (autour.js)
  const tour = $('simpleAutour');
  for (const [nom, type, phrase] of [['À pied', 'pied', 'À pied autour du lac.'], ['En vélo', 'vtt', 'À vélo autour du lac.'], ['En Rosalie', 'rosalie', 'En Rosalie autour du lac.']]) {
    const b = document.createElement('button');
    b.className = 'gros';
    b.textContent = nom;
    b.onclick = () => {
      stop(); fermer();
      if (boat.current) instruments.home();
      autour?.demarrer(type);
      dire(phrase + ' AVANCER pour accélérer, FREINER pour ralentir, GAUCHE et DROITE pour regarder, VUE pour changer de vue.');
    };
    tour.append(b);
  }
  const close3 = close.cloneNode(true);
  close3.onclick = fermer;
  tour.append(close3);
  // MÉTÉO : une ligne par réglage (saison, temps, vent, heure), de gros boutons ; le choix en cours est surligné en jaune
  const meteo = $('simpleMeteo');
  const regle = (id, v) => { const el = $(id); el.value = v; el.dispatchEvent(new Event('input')); el.dispatchEvent(new Event('change')); };
  const LIGNES = [
    ['Saison', 'date', [['Printemps', '2026-04-25'], ['Été', '2026-07-15'], ['Automne', '2026-10-18'], ['Hiver', '2026-01-20']], v => +v.slice(5, 7)],
    ['Temps', 'sky', [['Grand beau', 'beau'], ['Nuageux', 'nuageux'], ['Pluie', 'pluie'], ['Neige', 'neige'], ['Brume', 'brume']], v => v],
    // force en Beaufort (noms officiels de l'échelle) ; au lac de Vaivre le vent moyen est d'environ 6 nœuds, force 2
    ['Force', 'wind', [['Calme · 0', '0'], ['Légère brise · 2', '2'], ['Petite brise · 3', '3'], ['Jolie brise · 4', '4'], ['Vent frais · 6', '6']], v => +v],
    // d'où vient le vent : sud-ouest, le vent dominant du lac ; nord-est, la bise
    ['Direction', 'windFrom', [['Nord', '0'], ['Nord-est · bise', '45'], ['Est', '90'], ['Sud-est', '135'], ['Sud', '180'], ['Sud-ouest · dominant', '225'], ['Ouest', '270'], ['Nord-ouest', '315']], v => +v],
    // comme on le dit en voile : établi (régulier), à risées (plaques de vent plus fort), rafaleux, oscillant (bascules)
    ['Type de vent', 'windType', [['Établi', 'etabli'], ['À risées', 'risees'], ['Rafaleux', 'rafaleux'], ['Oscillant', 'oscillant']], v => v],
    ['Heure', 'hour', [['Matin', '8.5'], ['Midi', '12.5'], ['Après-midi', '16'], ['Soir', '20.5'], ['Nuit', '23']], v => +v],
  ];
  const lignesMeteo = LIGNES.map(([nom, id, choix, lire]) => {
    const l = document.createElement('div'); l.className = 'ligne';
    const t = document.createElement('div'); t.className = 'titre'; t.textContent = nom; l.append(t);
    const bs = choix.map(([lib, val]) => {
      const b = document.createElement('button'); b.className = 'gros'; b.textContent = lib;
      b.onclick = () => { regle(id, val); dire(nom + ' : ' + lib + '.'); marquer(); };
      l.append(b); return [b, val];
    });
    meteo.append(l);
    return {id, bs, lire};
  });
  function marquer() {
    for (const {id, bs, lire} of lignesMeteo) {
      const cur = lire($(id).value);
      // le plus proche : la saison par le mois, l'heure et le vent par la valeur
      let best = null, d = 1e9;
      for (const [b, val] of bs) {
        const x = lire(val), dd = id === 'sky' || id === 'windType' ? (x === cur ? 0 : 1e6) : id === 'windFrom' ? Math.min(Math.abs(x - cur), 360 - Math.abs(x - cur)) : id === 'date' ? Math.min(Math.abs(x - cur), 12 - Math.abs(x - cur)) : Math.abs(x - cur);
        if (dd < d) { d = dd; best = b; }
      }
      for (const [b] of bs) b.setAttribute('aria-pressed', String(b === best));
    }
  }
  const finM = document.createElement('button'); finM.className = 'gros retour'; finM.textContent = 'Fermer'; finM.onclick = fermer;
  meteo.append(finM);
  function meteoPanneau() {
    stop();
    if (!meteo.hidden) { fermer(); return; }
    fermer(); marquer(); meteo.hidden = false;
    dire('Météo : choisissez la saison, le temps, le vent et l\'heure.');
  }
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
  const basR = document.createElement('div'); basR.className = 'bas'; basR.append(finR, avance); reg.append(basR);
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
  function ouvrirEcran(def, page = 0, empiler = true) {
    stop();
    if (empiler) pile.push(def);
    const d = typeof def === 'function' ? def() : def;
    ec.innerHTML = '';
    const h = document.createElement('h2'); h.textContent = d.titre; ec.append(h);
    ec.classList.toggle('moitie', !!d.moitie);
    const grille = document.createElement('div'); grille.className = 'tuiles' + (d.boussole ? ' boussole' : '');
    let choix = d.choix, suite = false;
    if (!d.boussole && choix.length > 6) { choix = choix.slice(page * 5, page * 5 + 5); suite = true; }
    for (const c of choix) {
      const b = document.createElement('button'); b.className = 'tuile' + (c.actif ? ' actif' : '') + (c.vide ? ' vide' : '');
      if (c.vide) { grille.append(b); b.disabled = true; continue; }
      b.innerHTML = `<span class="ic">${c.icone || ''}</span><span class="mot">${c.label}</span>${c.sous ? `<span class="sous">${c.sous}</span>` : ''}${c.actif ? '<span class="ok">✓</span>' : ''}`;
      b.dataset.dire = c.dire || (c.label + (c.sous ? ', ' + c.sous : '') + (c.actif ? ', choisi' : ''));
      b.onclick = () => {
        if (c.ouvre) { ouvrirEcran(c.ouvre); return; }
        c.action?.();
        if (c.phrase !== false) dire(c.phrase || c.label + '.');
        if (c.reste) { setTimeout(() => ouvrirEcran(pile[pile.length - 1], 0, false), 60); return; }
        if (c.fermer) fermer(); else { pile.pop(); const prec = pile[pile.length - 1]; if (prec) ouvrirEcran(prec, 0, false); else fermer(); }
      };
      grille.append(b);
    }
    if (suite) {
      const n = Math.ceil(d.choix.length / 5), b = document.createElement('button'); b.className = 'tuile autres';
      b.innerHTML = `<span class="ic">➜</span><span class="mot">Autres</span><span class="sous">page ${(page + 1) % n + 1} sur ${n}</span>`;
      b.dataset.dire = 'Autres choix';
      b.onclick = () => ouvrirEcran(def, (page + 1) % n, false);
      grille.append(b);
    }
    ec.append(grille);
    const bas = document.createElement('div'); bas.className = 'basEcran';
    if (pile.length > 1) { const r = document.createElement('button'); r.className = 'retour'; r.textContent = '◀ Retour'; r.dataset.dire = 'Retour';
      r.onclick = () => { pile.pop(); ouvrirEcran(pile[pile.length - 1], 0, false); }; bas.append(r); }
    const f = document.createElement('button'); f.className = 'fermerE'; f.textContent = 'Fermer ✕'; f.dataset.dire = 'Fermer'; f.onclick = fermer; bas.append(f);
    ec.append(bas);
    ec.hidden = false;
    if (page === 0) dire(d.phrase || d.titre);
  }
  function fermerEcran() { ec.hidden = true; pile = []; }

  // ---- NAVIGUER
  const ICONE_BATEAU = {caravelle: '⛵', dart: '⛵', optimist: '⛵', kayak: '🛶', zodiac: '🚤', pedales: '🚲', barque: '🚣', lou: '🚣', 'pedalo-greve': '🚲'};
  const ecranNaviguer = () => ({titre: 'Naviguer', phrase: 'Naviguer. Choisissez un bateau.',
    choix: vessels.map(v => ({icone: ICONE_BATEAU[v.id] || '⛵', label: NOMS[v.id] || v.name, fermer: true, phrase: false, action: () => monter(v.id)}))});
  // ---- LIEUX
  const ICONE_LIEU = {papa: '🏠', bord: '🌅', maison: '🌳', fenetre: '🪟', depart: '⚓', basevoile: '⛵', plage: '🏖️', barrage: '🌊', coucher: '🌇', motte: '⛰️', ludolac: '🏊', jeux: '🛝', pont: '🌉', survol: '🦅'};
  const ecranLieux = () => ({titre: 'Aller à…', phrase: 'Aller à. Où voulez-vous aller ?',
    choix: LIEUX.map(([nom, vue, phrase]) => ({icone: ICONE_LIEU[vue] || '📍', label: nom, fermer: true, phrase,
      action: () => { if (boat.current) instruments.home(); if (vue === 'depart') ponton(); else aller(vue); }}))});
  // ---- SE BALADER
  const ecranBalade = () => ({titre: 'Se promener', phrase: 'Se promener autour du lac. À pied, à vélo ou en Rosalie ?',
    choix: [['🚶', 'À pied', 'pied'], ['🚲', 'À vélo', 'vtt'], ['🚗', 'En Rosalie', 'rosalie']].map(([icone, label, type]) => ({icone, label, fermer: true,
      phrase: label + ' autour du lac. AVANCER pour aller plus vite, FREINER pour ralentir, GAUCHE et DROITE pour regarder.',
      action: () => { if (boat.current) instruments.home(); autour?.demarrer(type); }}))});
  // ---- MÉTÉO : quatre tuiles avec la valeur actuelle, puis une question à la fois
  const SAISONS = [['🌸', 'Printemps', '2026-04-25', [3, 4, 5]], ['☀️', 'Été', '2026-07-15', [6, 7, 8]], ['🍂', 'Automne', '2026-10-18', [9, 10, 11]], ['❄️', 'Hiver', '2026-01-20', [12, 1, 2]]];
  const TEMPS = [['☀️', 'Grand beau', 'beau'], ['⛅', 'Nuageux', 'nuageux'], ['🌧️', 'Pluie', 'pluie'], ['🌨️', 'Neige', 'neige'], ['🌫️', 'Brume', 'brume']];
  const FORCES = [['🍃', 'Pas de vent', '0', 'calme'], ['🍃', 'Un peu de vent', '2', 'force 2'], ['🌬️', 'Du vent', '3', 'force 3'], ['🌬️', 'Bon vent', '4', 'force 4'], ['💨', 'Vent fort', '6', 'force 6']];
  const TYPES = [['➖', 'Régulier', 'etabli', 'vent établi'], ['〰️', 'Par moments plus fort', 'risees', 'à risées'], ['💨', 'En rafales', 'rafaleux', 'rafaleux'], ['↔️', 'Qui tourne', 'oscillant', 'oscillant']];
  const HEURES = [['🌅', 'Matin', '8.5'], ['☀️', 'Midi', '12.5'], ['🌤️', 'Après-midi', '16'], ['🌇', 'Soir', '20.5'], ['🌙', 'Nuit', '23']];
  const DIRS = [['Nord-ouest', 315], ['Nord', 0], ['Nord-est', 45], ['Ouest', 270], null, ['Est', 90], ['Sud-ouest', 225], ['Sud', 180], ['Sud-est', 135]];
  const proche = (liste, v, f) => liste.reduce((a, x) => Math.abs(f(x) - v) < Math.abs(f(a) - v) ? x : a);
  const saisonAct = () => SAISONS.find(x => x[3].includes(+valeurDe('date').slice(5, 7)));
  const tempsAct = () => TEMPS.find(x => x[2] === valeurDe('sky'));
  const forceAct = () => proche(FORCES, +valeurDe('wind'), x => +x[2]);
  const typeAct = () => TYPES.find(x => x[2] === valeurDe('windType'));
  const heureAct = () => proche(HEURES, +valeurDe('hour'), x => +x[2]);
  const dirAct = () => DIRS.filter(Boolean).find(x => x[1] === +valeurDe('windFrom'));
  const ecranSaison = () => ({titre: 'Saison', moitie: true, choix: SAISONS.map(([icone, label, v]) => ({icone, label, actif: saisonAct() === SAISONS.find(x => x[1] === label), action: () => regle('date', v), phrase: 'Saison : ' + label}))});
  const ecranTemps = () => ({titre: 'Le temps qu\'il fait', moitie: true, choix: TEMPS.map(([icone, label, v]) => ({icone, label, actif: valeurDe('sky') === v, action: () => regle('sky', v), phrase: 'Temps : ' + label}))});
  const ecranHeure = () => ({titre: 'Heure de la journée', moitie: true, choix: HEURES.map(x => ({icone: x[0], label: x[1], actif: heureAct() === x, action: () => regle('hour', x[2]), phrase: 'Heure : ' + x[1]}))});
  const ecranForce = () => ({titre: 'Force du vent', moitie: true, choix: FORCES.map(x => ({icone: x[0], label: x[1], sous: x[3], actif: forceAct() === x, action: () => regle('wind', x[2]), phrase: x[1] + ', ' + x[3]}))});
  const ecranType = () => ({titre: 'Comment souffle le vent', moitie: true, choix: TYPES.map(x => ({icone: x[0], label: x[1], sous: x[3], actif: valeurDe('windType') === x[2], action: () => regle('windType', x[2]), phrase: 'Vent ' + x[1].toLowerCase()}))});
  const ecranDirection = () => ({titre: 'D\'où vient le vent', boussole: true, moitie: true, phrase: 'D\'où vient le vent ? Les boutons sont placés comme sur une boussole, le nord en haut.',
    choix: DIRS.map(x => x ? {icone: '', label: x[0], sous: x[1] === 225 ? 'le plus fréquent' : x[1] === 45 ? 'la bise' : '', actif: +valeurDe('windFrom') === x[1],
      action: () => regle('windFrom', x[1]), phrase: 'Vent du ' + x[0].toLowerCase()} : {vide: true})});
  const ecranVent = () => ({titre: 'Vent', moitie: true, phrase: 'Vent. Sa force, sa direction, sa régularité.', choix: [
    {icone: '🌬️', label: 'Force', sous: forceAct()[1], ouvre: ecranForce},
    {icone: '🧭', label: 'Direction', sous: 'du ' + (dirAct()?.[0] || '').toLowerCase(), ouvre: ecranDirection},
    {icone: '〰️', label: 'Régularité', sous: typeAct()?.[1] || '', ouvre: ecranType}]});
  const ecranMeteo = () => ({titre: 'Météo', moitie: true, phrase: 'Météo. Choisissez ce que vous voulez changer. Le paysage change à gauche.', choix: [
    {icone: saisonAct()[0], label: 'Saison', sous: saisonAct()[1], ouvre: ecranSaison},
    {icone: tempsAct()?.[0] || '☀️', label: 'Temps', sous: tempsAct()?.[1] || '', ouvre: ecranTemps},
    {icone: heureAct()[0], label: 'Heure', sous: heureAct()[1], ouvre: ecranHeure}]});
  // ---- RÉGLAGES
  const QUALITES = [['⚙️', 'Automatique', 'auto'], ['🐢', 'Légère', '1'], ['🙂', 'Moyenne', '2'], ['✨', 'Belle', '4'], ['🌟', 'Superbe', '5']];
  const sonOn = () => !$('bSon')?.classList.contains('coupe'), voixOn = () => $('simple').dataset.voix !== 'non';
  const ecranQualite = () => ({titre: 'Qualité de l\'image', choix: QUALITES.map(([icone, label, v]) => ({icone, label, actif: valeurDe('qualite') === v,
    action: () => { const q = $('qualite'); q.value = v; q.dispatchEvent(new Event('change')); }, phrase: 'Qualité : ' + label}))});
  const ecranReglages = () => ({titre: 'Réglages', choix: [
    {icone: sonOn() ? '🔊' : '🔇', label: 'Son', sous: sonOn() ? 'activé — toucher pour couper' : 'coupé — toucher pour activer', phrase: sonOn() ? 'Son coupé.' : 'Son activé.', reste: true, action: () => $('bSon').click()},
    {icone: voixOn() ? '🗣️' : '🤐', label: 'Voix', sous: voixOn() ? 'activée — toucher pour couper' : 'coupée — toucher pour activer', phrase: false, reste: true, action: () => $('sVoix').click()},
    {icone: '🖥️', label: 'Qualité de l\'image', sous: QUALITES.find(x => x[2] === valeurDe('qualite'))?.[1] || '', ouvre: ecranQualite},
    {icone: '🔧', label: 'Réglages avancés', fermer: true, phrase: 'Réglages avancés.', action: () => { panneau.classList.remove('ferme'); panneau.classList.remove('folded'); $('fold')?.setAttribute('aria-expanded', 'true'); }}]});
  // (on reste sur l'écran des réglages après avoir touché Son ou Voix : il se redessine avec la nouvelle valeur)
  for (const [id, f] of Object.entries({sMaison: maison, sFenetre: fenetre, sPonton: ponton,
    sBateaux: () => basculer(ecranNaviguer), sLieux: () => basculer(ecranLieux), sAutour: () => basculer(ecranBalade),
    sMeteo: () => basculer(ecranMeteo), sVent: () => basculer(ecranVent), sCarte: carte, sReglages: () => { if (!panneau.classList.contains('ferme')) { panneau.classList.add('ferme'); dire('Réglages fermés.'); return; } basculer(ecranReglages); }}))
    $(id).onclick = e => { e.currentTarget.blur(); f(); };
  // Les boutons pour diriger le bateau vont en bas au milieu de l'écran ; la colonne de gauche reste la même partout.
  const barre = document.createElement('div');
  barre.id = 'simpleBarre';
  // (RENTRER, ex-PONTON, rejoint la barre : MAISON, FENÊTRE et PONTON ne sont plus dans la colonne, ils sont dans ALLER VERS)
  barre.append($('sGauche'), $('sAvant'), $('sFrein'), $('sDroite'), $('sVue'), $('sPonton'));
  document.body.append(barre);
  maintenu($('sFrein'), 'forward', -1);
  $('sVue').onclick = e => { e.currentTarget.blur(); if (autour?.actif) dire(autour.basculerVue() === 'yeux' ? 'Vue dans les yeux.' : 'Vue de derrière.'); else if (boat.current) $('changeView')?.click(); };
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
      <g fill="#cfd8e6" font: ><text y="-40" text-anchor="middle" font-size="12" font-weight="800" fill="#ffd84a">AVANT</text></g>
      <path d="M0-22 C9-12 9 12 6 22 H-6 C-9 12 -9-12 0-22Z" fill="#f4f4ee"/>
      <g id="viFleche"><path d="M0-56 L13-30 L5-30 L5-6 L-5-6 L-5-30 L-13-30Z" fill="#ffd84a" stroke="#0b1d3a" stroke-width="2" transform="rotate(180 0 -31)"/></g>
    </svg><div class="txt"><b id="viDir"></b><span id="viForce"></span></div>`;
  document.body.append(vi);
  const NOMS_DIR = ['du nord', 'du nord-est', "de l'est", 'du sud-est', 'du sud', 'du sud-ouest', "de l'ouest", 'du nord-ouest'];
  const NOMS_BF = ['calme', 'très légère brise', 'légère brise', 'petite brise', 'jolie brise', 'bonne brise', 'vent frais'];
  function ventIndicateur() {
    const bord = !!boat.current;
    vi.hidden = !bord;
    if (!bord || !weather) return;
    const from = weather.state.windFrom ?? 225, U = weather.state.windSpeed ?? 2.5;
    // angle du vent par rapport à l'étrave (0 = de face)
    const rel = from - (boat.state.heading ?? 0);
    $('viFleche').setAttribute('transform', `rotate(${rel.toFixed(1)})`);
    $('viDir').textContent = 'Vent ' + NOMS_DIR[Math.round(((from % 360) + 360) % 360 / 45) % 8];
    const bf = [0.3, 1.6, 3.4, 5.5, 8, 10.8, 13.9].findIndex(v => U < v);
    $('viForce').textContent = 'Force ' + (bf < 0 ? 6 : bf) + ' · ' + NOMS_BF[bf < 0 ? 6 : bf] + ' · ' + Math.round(U * 1.944) + ' nœuds';
  }
  // La voix lit le bouton survolé (ou atteint au clavier) : tuiles des écrans, colonne de gauche, barre du bas
  let luDernier = '', luQuand = 0, luMinuteur = 0;
  const lireBouton = e => {
    const b = e.target.closest?.('#ecranSimple button, #simple button, #simpleBarre button');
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
    ventIndicateur();
    const tourne = !!autour?.actif, bord = !!boat.current || tourne;
    $('simple').classList.toggle('abord', bord);
    $('simpleBarre').classList.toggle('abord', bord);
    $('simpleBarre').classList.toggle('tour', tourne);
    if (tourne) $('back').hidden = true;   // (pas d'invite « rejoindre le ponton » pendant la balade)
    $('sPonton').lastElementChild.textContent = tourne ? 'Arrêter' : bord ? 'Rentrer' : walk ? 'Arrêter' : 'Ponton';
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
    c.x += dx / d * step;
    c.z += dz / d * step;
    c.heading += wrap(cap(dx, dz) - c.heading) * Math.min(1, dt * 2.2);
    c.pitch += (-4 - c.pitch) * Math.min(1, dt * 2);
  }

  // Les boutons ronds du temps qu'il fait (saison, météo, heure, son) rejoignent la colonne de gauche, en bloc de 2 x 2.
  const haut = $('haut');
  // (le bloc des boutons ronds est remplacé par le gros bouton MÉTÉO ; il reste caché)
  if (haut) { $('simple').insertBefore(haut, $('sVoix')); haut.classList.add('dansColonne'); haut.hidden = true; }
  $('simple').hidden = false;
  return {update, dire};
}
