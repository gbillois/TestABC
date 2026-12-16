'use strict';
// ---- Panda Fighter : le plan du lieu ------------------------------------------------------------------------
// Le vallon du Château des Érables (lac, cascade, falaises, bois d'érables du film « Crimson Loong »), en plus petit : à la place du château,
// la cour du dojo, avec les deux temples du film (le grand temple à double toit au fond ; le pavillon ouvert sur le rocher), le rocher
// d'escalade, la tour de guet et son échelle, l'aire d'entraînement et l'épouvantail. Chargé avant la roche ; tout le monde lit ce plan :
// le relief (terrain.js), le décor (chateau.js), les plantes (retouches de 40_flora.js), la promenade (jeu.js) et le panda (perso.js : PANDA).
// On regarde vers -z : le chemin monte de z = 78 à la cour (z = 1), le grand temple est au fond. (Copie du plan du château : outils/chateau/monde.js.)
const Monde = (() => {
  const Y0 = 12;                                   // hauteur du chemin et de la cour (au-dessus de 3,4 m la roche du film est sèche)
  const NEIGE = 205;                               // au-dessus, les sommets sont blancs
  const DEPART = { x: -0.5, y: Y0 + 1.62, z: 53, lx: 0.4, ly: Y0 + 8.2, lz: 0 };
  const YEUX = [[0, Y0 + 1.7, 56], [0, Y0 + 1.7, 30]], VUES = [[0, Y0 + 8, 0, 15], [0, Y0 + 26, -44, 12]];
  const CHATEAU = { x0: -38, x1: 38, z0: -60, z1: 1 };
  // Le lac, derrière le départ. Son eau est celle du film (68_water.js), à la hauteur du film (0,05 m : la roche du film se mouille et verdit
  // toute seule à cette hauteur). Le rectangle x0..z1 est celui que l'eau couvre (118 m de côté, comme dans le film) ; la rive est l'ellipse
  // rx, rz autour de (0, cz). La cascade tombe de la terrasse TER, vers le promeneur.
  // Le niveau de l'eau est UNE valeur, lue partout (l'eau, la roche qui se mouille, les roseaux, la marche, le contrôle) : LAC.y.
  // `?niveau=-1` l'essaie plus bas ou plus haut (de -1 à +1,2 m) ; bassin() dit ce que devient le lac à n'importe quel niveau.
  // bas, haut : le plus bas et le plus haut niveau permis (le griffon du lac s'y fie : son île reste une île, il ne vole jamais sous l'eau).
  const LAC = { y: 0.05 + clamp(+(Q.get('niveau') || 0) || 0, -1, 1.2), bas: 0.05 - 1, haut: 0.05 + 1.2, x0: -59, x1: 59, z0: 114, z1: 232, cz: 174, rx: 53, rz: 51, ile: { x: -7, z: 161, r: 8.5 }, TER: { x: 33, z: 210, haut: 14.5 },
    chutes: [{ x: 31, z: 208, dx: -0.10, dz: -0.995, w0: 3.2, w1: 5.2, k: 1.0 }, { x: 40, z: 208, dx: -0.05, dz: -0.999, w0: 1.2, w1: 2.0, k: 0.55 }] };
  const TERRASSE_CENTRE = { x: -2, z: 119.8 };
  // les deux gardes de la grande porte (modèle Meshy, gardes.js) : de part et d'autre de l'ouverture (demi-largeur 2,75 m), devant les piliers, tournés vers le chemin
  // (les deux anciens gardes, gardes.js, ont été remplacés par deux chevaliers, demande du propriétaire, 15 novembre 2026 : voir PNJ, lieu 'porte')
  const GARDES = [];
  // les habitants (demande du propriétaire, 15 novembre 2026 ; modèles Meshy, pnj.js) : quatre chevaliers, lance au poing ; leur poste (x, z, et lacet : où ils regardent ; y pour un perron),
  // leur ronde (des points où ils vont puis reviennent) et leur rôle. Villageois dans la cour, chevaliers à la grande porte et à la porte du donjon,
  // l'ermite sur la rive du lac, l'orc dans la clairière du bois des loups. Tout est vérifié par le contrôle (R24) : sol praticable, rien qui bute,
  // pas d'eau, postes à plus de 1 m des trajets promis, chacun dans son lieu.
  const PNJ = [];
  const SUD = 240;                                 // le bout du monde, au sud
  // Le bois des loups (demande du propriétaire, 15 novembre 2026 : « étends à gauche et ajoute un bois avec les loups ») : à gauche du château pour qui le
  // regarde depuis le départ (x négatif). Le vallon est élargi de ce côté jusqu'à OUEST : une ellipse de terre presque plate (pente douce, bosses, creux),
  // fermée au-delà par le talus et la falaise ; des érables y sont plantés (ecart : la plus petite distance entre deux troncs ; clairieres : où rien ne pousse).
  const OUEST = -164;                              // le bout du monde, à l'ouest (le sol, la carte des hauteurs, le mode vol s'arrêtent là)
  const BOIS = { x: -98, z: 10, rx: 44, rz: 52, n: 64, ecart: 7.5, clairieres: [{ x: -92, z: -6, r: 9 }, { x: -110, z: 34, r: 7 }] };
  const dansBois = (x, z, m = 0) => Math.hypot((x - BOIS.x) / (BOIS.rx - m), (z - BOIS.z) / (BOIS.rz - m)) < 1 && !BOIS.clairieres.some(c => Math.hypot(x - c.x, z - c.z) < c.r + m);
  // ---- le sol ----
  const dehors = (x, z, x0, x1, z0, z1) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(z0 - z, 0, z - z1));
  // 1 sur ce qui est bâti et plat (chemin, parvis, château), 0 dans la nature ; le passage se fait sur m mètres
  function plat(x, z, m = 5) {
    const d = Math.min(dehors(x, z, -41, 41, -64, 3), dehors(x, z, -14, 14, 1, 17), dehors(x, z, -4.3, 4.3, 16, 84));
    return 1 - sm(0, m, d);
  }
  // la terre avant les rochers : un replat, des collines sur les côtés, la montagne derrière
  function sol0(x, z) {
    const p = plat(x, z, 7), n1 = NZ.fbm(x * 0.021 + 3.1, 0.5, z * 0.021 + 7.7, 3), n2 = NZ.n3(x * 0.09, 2.2, z * 0.09);
    let h = 1.5 * n1 + 0.22 * n2 - 0.12;
    // à l'ouest, la colline monte vers la falaise ; dans l'ellipse du bois, elle est remplacée par une terre douce (2 m de montée depuis la muraille, des bosses)
    const rb = Math.hypot((x - BOIS.x) / BOIS.rx, (z - BOIS.z) / BOIS.rz) * (1 + 0.06 * n1), wb = 1 - sm(0.82, 1.14, rb);
    h += lerp(20 * sm(42, 92, -x - 0.10 * z + 5 * n1), 2.2 * sm(40, 66, -x) + 0.9 * n1 + 0.4, wb) + 15 * sm(46, 94, x + 4 * n1) + 26 * sm(64, 104, -z) - 5 * sm(84, 106, z);
    h += 1.6 * sm(9, 30, Math.abs(x)) * sm(0, 40, z) * (0.5 + n1);                       // le chemin est un peu en creux entre deux talus
    const haut = Y0 - 0.06 + (1 - p) * h, kz = sm(LAC.z0 - 36, LAC.z0 - 10, z); if (kz <= 0) return haut;
    // le lac : une cuvette au sud du départ. rho = 1 sur la rive ; dedans le fond descend, dehors les berges remontent vers les collines
    const rho = Math.hypot(x / LAC.rx, (z - LAC.cz) / LAC.rz) * (1 + 0.09 * n1 + 0.03 * n2);
    const bol = rho < 1 ? LAC.y - 5.4 * (1 - rho) * (1.15 - 0.15 * rho) : LAC.y + 23 * (rho - 1) + 1.2 * Math.sqrt(rho - 1);
    return lerp(haut, bol, kz);
  }
  // ---- où l'on marche ----
  const murs = [], ronds = [], sols = [], feux = [], lierre = [], blocs = [], mobiles = [];
  // Un objet POSÉ (un tonneau, un brasero, un dé, un mât) se déclare : son pied (x, y, z), le rayon de son assise, et `vole` s'il ne repose sur rien.
  // Le contrôle par le calcul (R18) vérifie qu'il y a bien quelque chose sous lui, et que son assise le porte.
  const poses = [], pose = (nom, x, y, z, r, o) => { poses.push(Object.assign({ nom, x, y, z, r }, o)); };
  // Un PASSAGE (une porte, un portail) se déclare : les deux pieds de son ouverture (ax, az) et (bx, bz), son seuil y, sa hauteur droite h, et
  // `vers` : le côté d'où on le voit. Le contrôle (R19) vérifie que son seuil est au niveau du sol où l'on marche, que rien ne passe devant lui
  // de son seuil à son linteau, et qu'un vantail fixe descend jusqu'au seuil. `mobile` : ses vantaux tournent (R10 s'en occupe).
  const passages = [], passage = (nom, ax, az, bx, bz, y, h, o) => { const p = Object.assign({ nom, ax, az, bx, bz, y, h, vers: [0, 1], creux: 0.32 }, o); passages.push(p); return p; };
  // Un PORTAIL magique mène à un autre monde (une autre page du même site). Il est bâti par portail() (briques.js), qui l'inscrit ici : sa place (x, y, z),
  // le côté d'où on le voit (nx, nz), sa demi-largeur l, sa hauteur h, le monde où il mène (cle) et sa page. jeu.js fait traverser : un fondu, puis la page.
  const portails = [], portail = o => { portails.push(o); return o; };
  const mur = (x0, x1, z0, z1, y0 = -1e9, y1 = 1e9) => { const m = { x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1), y0, y1, on: true }; murs.push(m); return m; };
  const rond = (x, z, r, y0 = -1e9, y1 = 1e9) => { const c = { x, z, r, y0, y1 }; ronds.push(c); return c; };
  // un sol : un rectangle et sa hauteur (un nombre, ou une fonction pour une rampe)
  const sol = (x0, x1, z0, z1, h) => { const s = { x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1), h: typeof h === 'function' ? h : () => h }; sols.push(s); return s; };
  let relief = null;                               // posé par jeu.js : la hauteur du sol de roche (terre + déplacement), lue sur la roche elle-même
  // le sol sous des pieds qui sont à la hauteur y : le plus haut des sols qu'on peut atteindre d'un pas
  function solSous(x, z, y, pas = 0.55) {
    let b = relief ? relief(x, z) : sol0(x, z);
    for (let i = 0; i < sols.length; i++) { const s = sols[i]; if (x < s.x0 || x > s.x1 || z < s.z0 || z > s.z1) continue; const h = s.h(x, z); if (h <= y + pas && h > b) b = h; }
    return b;
  }
  // un corps de rayon r, des pieds y à la tête, touche-t-il un mur ?
  function bute(x, z, y, r = 0.38, haut = 1.7) {
    const a = y + 0.5, b = y + haut;
    for (let i = 0; i < murs.length; i++) { const m = murs[i]; if (!m.on || b < m.y0 || a > m.y1) continue; if (x > m.x0 - r && x < m.x1 + r && z > m.z0 - r && z < m.z1 + r) { const dx = Math.max(m.x0 - x, 0, x - m.x1), dz = Math.max(m.z0 - z, 0, z - m.z1); if (dx * dx + dz * dz < r * r) return true; } }
    for (let i = 0; i < ronds.length; i++) { const c = ronds[i]; if (b < c.y0 || a > c.y1) continue; const dx = x - c.x, dz = z - c.z, R = c.r + r; if (dx * dx + dz * dz < R * R) return true; }
    return false;
  }
  // ---- les plantes ----
  const degage = (x, z) => (Math.abs(x) < 8.2 && z > 0) || (Math.abs(x) < 15.5 && z > 0 && z < 62) || (Math.abs(x) < 29 && z > -70 && z < 27);        // pas de tronc sur le chemin ni devant la porte
  // ---- le lac comme un objet mathématique ----
  // bassin(niveau) : on verse de l'eau au centre du lac jusqu'à `niveau` et on regarde où elle va (remplissage de proche en proche sur une grille de 1 m,
  // sur le sol du plan). Rend l'aire mouillée (m²), le volume (m³), la plus grande profondeur, et `deborde` si l'eau atteint le bord du rectangle
  // que la surface d'eau couvre (elle s'arrêterait net) ou sort du monde. C'est la courbe niveau → aire → volume du lac (hypsométrie).
  function bassin(niveau) {
    const X0 = -104, Z0 = LAC.z0 - 40, NX = 209, NZ = SUD - Z0 + 1, vu = new Uint8Array(NX * NZ), pile = [[Math.round(0 - X0), Math.round(LAC.cz + 20 - Z0)]]; let aire = 0, volume = 0, fond = 0, deborde = false;
    while (pile.length) { const [i, j] = pile.pop(); if (i < 0 || j < 0 || i >= NX || j >= NZ) { deborde = true; continue; } if (vu[j * NX + i]) continue; vu[j * NX + i] = 1;
      const x = X0 + i, z = Z0 + j, h = sol0(x, z); if (h >= niveau) continue; aire++; volume += niveau - h; if (niveau - h > fond) fond = niveau - h;
      if (x <= LAC.x0 + 1 || x >= LAC.x1 - 1 || z <= LAC.z0 + 1 || z >= LAC.z1 - 1) deborde = true;
      pile.push([i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]); }
    return { aire, volume: Math.round(volume), fond: +fond.toFixed(2), deborde };
  }
  // le seuil de débordement : le plus haut niveau que le lac peut tenir (par dichotomie)
  function seuil() { let a = LAC.y - 3, b = LAC.y + 12; for (let k = 0; k < 14; k++) { const m = (a + b) / 2; if (bassin(m).deborde) b = m; else a = m; } return +a.toFixed(2); }
  // un point qu'un promeneur ne peut pas approcher : sur une falaise, ou hors du vallon
  const horsDePortee = p => p.x > 84 || p.x < OUEST + 14 || (p.x < -84 && !dansBois(p.x, p.z, -12)) || p.z < -100 || p.z > SUD - 6 || p.y - sol0(p.x, p.z) > 6;
  // (rien ne pousse sous les pavés, sous l'eau, ni dans un rocher : R17)
  function trier(sites) { let k = 0; for (let i = 0; i < sites.length; i++) { const s = sites[i]; if (plat(s.p.x, s.p.z, 1.2) > 0.02 && s.tag === 'bank') continue; if (s.p.y < LAC.y + 0.02 && s.p.z > LAC.z0 - 4) continue;
      if (s.tag === 'bank' && blocs.some(b => { const dx = (s.p.x - b[0]) / (b[4] + 1.7), dz = (s.p.z - b[2]) / (b[6] + 1.7); return dx * dx + dz * dz < 1 && s.p.y < b[1] + 0.7 * b[5]; })) continue;       sites[k++] = s; } sites.length = k; }
  const CHEMIN = []; for (let z = 64; z >= 4; z -= 3.5) CHEMIN.push([0, Y0 + 1.7, z]);
  for (const [x, z] of [[-9, 9], [9, 9], [0, -5], [0, -16], [-14, -18], [14, -18], [-26, -22], [26, -22], [0, -27], [-20, -34], [20, -34], [-27, -46], [27, -46], [22, -9], [-22, -9]]) CHEMIN.push([x, Y0 + 1.7, z]);
  for (const [x, z] of [[-14, 46], [14, 46], [-16, 30], [16, 30]]) CHEMIN.push([x, Y0 + 2.5, z]);
  for (const [x, z] of [[0, 92], [0, 104], [0, 116], [-22, 122], [22, 122], [-40, 140], [40, 140]]) CHEMIN.push([x, sol0(x, z) + 1.7, z]);
  const ERABLES = 86;
  // les deux grands érables du premier plan : celui de gauche penche sur le chemin, celui de droite lui répond
  const GRANDS = [[{ p: new THREE.Vector3(18.5, Y0 + 1.2, 36), yaw: 0.25, s: 1.05, tree: [0.34, 0.50, 1.05, 0.3] }], [{ p: new THREE.Vector3(-9.3, Y0 + 0.6, 45.8), yaw: 0.1, s: 1.62, tree: [0.56, 0.50, 1.08, 0.7] }]];
  // les feuilles mortes sur les pavés : [x, y, z, lacet, taille, teinte], plus serrées le long des bordures
  // Deux surfaces qui se recouvrent à la même hauteur clignotent (la carte graphique ne sait pas laquelle est devant). Règle de construction :
  // chaque paquet de feuilles prend le plus bas ÉTAGE libre parmi ceux de ses voisins qui le recouvrent ; deux étages sont séparés de PAS_ETAGE,
  // plus que la finesse de la profondeur à 150 m (z² / (près × 2^24) = 6 mm pour près = 0,22 m). Vérifié par R14.
  const PAS_ETAGE = 0.008, ETAGE0 = 0.022;
  function jonchee() { const r = rng(808), out = [], cases = new Map(), CA = 1.6;
    const met = (x, z, s) => { const pris = new Set(), i0 = Math.floor(x / CA), j0 = Math.floor(z / CA);
      for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) for (const o of cases.get(i * 4099 + j) || []) if (Math.hypot(o[0] - x, o[2] - z) < (o[4] + s) * 0.71) pris.add(o[6]);
      let e = 0; while (pris.has(e)) e++; if (e > 9) return;                             // (un tas de plus de dix épaisseurs : on n'ajoute pas)
      const f = [x, Y0 + 0.05 + ETAGE0 + e * PAS_ETAGE, z, r() * TAU, s, 0.28 + 0.5 * r(), e]; out.push(f); const k = i0 * 4099 + j0; let l = cases.get(k); if (!l) cases.set(k, l = []); l.push(f); };
    for (let i = 0; i < 900; i++) { const z = lerp(17, 84, r()), e = r() < 0.6 ? Math.pow(r(), 2.2) : r(), sx = r() < 0.5 ? -1 : 1; met(sx * (3.55 - 3.5 * e), z, 0.32 + 0.55 * r()); }
    for (let i = 0; i < 480; i++) { const x = lerp(-12.6, 12.6, r()), z = lerp(2.8, 16.4, r()); if (Math.abs(x) < 2.2 && r() < 0.6) continue; met(x, z, 0.32 + 0.55 * r()); }
    for (let i = 0; i < 700; i++) { const x = lerp(-33.5, 33.5, r()), z = lerp(-56, -7.6, r()); if (bute(x, z, Y0, 0.6)) continue; met(x, z, 0.3 + 0.55 * r()); }
    return out; }
  // un grand arbre n'est pas posé à la main : son pied est mis sur la roche réelle, lue au moment de planter (R17)
  const grands = i => GRANDS[i].map(k => { k.p.y = (relief ? relief(k.p.x, k.p.z) : sol0(k.p.x, k.p.z)) - 0.05; return k; });
  // une plaque de vigne : trois cartes de feuilles [x, y, z, longueur, largeur, penche de côté, penche en avant, clarté, case de l'atlas (0 coussin, 1 nappe)].
  // La même liste sert à la bâtir (40_flora.js) et à l'essayer contre la pierre avant de la poser (chateau.js) : une seule définition.
  const PLAQUE = [[0, 0, 0, 1.0, 1.0, 0, 0, 1, 0], [0.16, -0.10, 0.035, 0.8, 0.8, 0.5, 0.10, 0.9, 0], [-0.14, 0.14, 0.06, 0.62, 0.62, -0.6, 0.16, 1.1, 1]];
  const LUEURS = [[0, Y0 + 4.2, 3.4, 34, 20], [0, Y0 + 2.4, 27, 30, 22], [0, Y0 + 5, -28, 34, 30]];
  // les trajets que le jeu promet : le contrôle par le calcul (R11) les fait parcourir par un promeneur virtuel
  const WY = Y0 + 10.4;
  // la TERRASSE du lac : une plateforme de pierre de 4 m de profondeur et 6,4 m de largeur. Son dessus est au plus haut
  // du coteau sous elle (rien ne la traverse) : on y monte de plain-pied depuis le chemin (moins d'une marche), vers le lac c'est un mur de soutènement.
  // Le relief n'est pas touché (les arbres et les habitants restent où ils sont).
  const TERRASSE = { u: 3.2, avant: 3.0, arriere: 1.0 };
  { let h = -1e9, b = 1e9; for (let u = -TERRASSE.u; u <= TERRASSE.u + 1e-9; u += 0.2) for (let w = -TERRASSE.arriere; w <= TERRASSE.avant + 1e-9; w += 0.2) { const g = sol0(TERRASSE_CENTRE.x - u, TERRASSE_CENTRE.z - w); h = Math.max(h, g); b = Math.min(b, g); }
    Object.assign(TERRASSE, { x0: TERRASSE_CENTRE.x - TERRASSE.u, x1: TERRASSE_CENTRE.x + TERRASSE.u, z0: TERRASSE_CENTRE.z - TERRASSE.avant, z1: TERRASSE_CENTRE.z + TERRASSE.arriere, y: h + 0.02, bas: b - 0.4 }); }
  if (TERRASSE.y < LAC.haut + 0.1) throw new Error('la terrasse du lac serait dans l\'eau quand le lac est au plus haut');
  // ======== le dojo du panda (Panda Fighter) : tout ce que le décor bâtit et ce que le panda sait faire se lit ici ========
  const PI = Math.PI;
  // le sol de la cour : un dallage, au même niveau que le chemin et le parvis (Y0 + 0,05)
  const COUR = { x0: -40, x1: 40, z0: -62, z1: 1.2, y: Y0 + 0.05 };
  // le grand temple (la salle à double toit du film, « hall » de 35_arch.js) : au fond, sa porte vers le chemin (+z). Ses mesures sont celles que le film
  // déduit de w, d : podium à 1,14 m (ph + 0,04), terrasse de la lune devant la porte, escaliers sur ses côtés, balustrade autour du podium.
  const TEMPLE1 = { x: 0, z: -44, y: COUR.y + 0.02, w: 14, d: 8, bays: 5, ch: 4.6, rh: 3.6 };
  // le rocher : une terrasse de pierre de 6 m ; sa face est (x = x1) est le mur d'escalade (des prises de pierre y dépassent)
  const ROCHER = { x0: -38, x1: -21, z0: -36.5, z1: -13.5, h: 6 }; ROCHER.y = COUR.y + ROCHER.h;
  // le petit temple : le pavillon ouvert du film, sur le rocher, ouvert vers l'est (lacet π/2 : son +z regarde +x)
  const TEMPLE2 = { x: -30.5, z: -25, y: ROCHER.y + 0.02, w: 5, d: 5, lacet: PI / 2 };
  // la tour de guet : plateforme carrée de c m de côté à h m ; l'échelle est sur sa face ouest
  const TOUR = { x: 26, z: -24, c: 3.2, h: 7 }; TOUR.y = COUR.y + TOUR.h;
  // Un lacet de jeu.js : la marche va vers (sin lacet, -cos lacet). Regarder +x : π/2 ; -x : -π/2 ; +z : π.
  const PANDA = {
    COUR, TEMPLE1, ROCHER, TEMPLE2, TOUR,
    // les échelles : le pied (x, z) où se tient le panda, la direction où il regarde (lacet), le bas et le haut ; en haut, il passe sur `sortie`
    echelles: [{ nom: 'l\'échelle de la tour', x: TOUR.x - TOUR.c / 2 - 0.40, z: TOUR.z, y0: COUR.y, y1: TOUR.y, lacet: PI / 2, sortie: { x: TOUR.x - TOUR.c / 2 + 0.55, z: TOUR.z } }],
    // les murs d'escalade : une face verticale (x fixe), praticable entre z0 et z1 ; le panda y monte (et s'y déplace de côté), et en haut il se hisse sur `sortie`
    parois: [{ nom: 'le mur d\'escalade', x: ROCHER.x1 + 0.40, z0: -30.5, z1: -19.5, y0: COUR.y, y1: ROCHER.y, lacet: -PI / 2, sortieDx: -1.1 }],
    // les deux objets à trouver : le sabre dans le pavillon du rocher, l'éventail en haut de la tour
    objets: [{ cle: 'sabre', nom: 'le sabre', x: TEMPLE2.x - 0.6, z: TEMPLE2.z, y: TEMPLE2.y + 1.14 },
             { cle: 'eventail', nom: 'l\'éventail', x: TOUR.x + 0.5, z: TOUR.z - 0.4, y: TOUR.y }],
    // l'épouvantail d'entraînement, au milieu de la cour ; il penche et revient quand on le frappe
    epouvantail: { x: 0, z: -22, y: COUR.y },
    // les endroits où l'on s'assoit (bouton « agir ») : boire le thé sur la terrasse du lac, méditer au bord du rocher
    places: [{ nom: 'boire le thé', geste: 'the', x: 0, z: 0, y: 0, lacet: PI },
             { nom: 'méditer', geste: 'mediter', x: ROCHER.x1 - 2.2, z: -16.2, y: ROCHER.y, lacet: PI / 2 }],
  };
  // la table à thé : sur la terrasse du lac (TERRASSE, bâtie dans chateau.js), le panda assis face au lac
  { const T = TERRASSE, P = PANDA.places[0]; P.x = (T.x0 + T.x1) / 2 - 0.9; P.z = (T.z0 + T.z1) / 2 + 0.5; P.y = T.y; PANDA.the = { x: P.x + 0.95, z: P.z + 0.15, y: T.y }; }
  const LIEUX = [
    { n: 'La cour du dojo', x: 0, y: COUR.y + 1.6, z: -12, r: 7 },
    { n: 'Le grand temple', x: 0, y: TEMPLE1.y + 1.14 + 1.6, z: TEMPLE1.z + TEMPLE1.d / 2 + 2, r: 4 },
    { n: 'L\'épouvantail', x: PANDA.epouvantail.x, y: COUR.y + 1.6, z: PANDA.epouvantail.z + 2, r: 4 },
    { n: 'Le haut du rocher', x: -27, y: ROCHER.y + 1.6, z: -18, r: 6 },
    { n: 'Le pavillon du sabre', x: TEMPLE2.x, y: TEMPLE2.y + 1.14 + 1.6, z: TEMPLE2.z, r: 3 },
    { n: 'Le haut de la tour', x: TOUR.x, y: TOUR.y + 1.6, z: TOUR.z, r: 2.2 },
    { n: 'La terrasse du thé', x: PANDA.places[0].x, y: TERRASSE.y + 1.6, z: PANDA.places[0].z, r: 4 },
    { n: 'Le bois d\'érables', x: BOIS.x + 8, y: Y0 + 3, z: BOIS.z, r: 14 } ];
  const JEU = { cle: 'panda', titre: 'Panda Fighter', sousTitre: 'Le dojo de la vallée', teinte: [1.0, 0.35, 0.12],
    mots: 'Tu es le panda samouraï ! Grimpe au rocher et monte à l\'échelle de la tour pour retrouver ton sabre et ton éventail, puis entraîne-toi sur l\'épouvantail. Et n\'oublie pas de danser !',
    bienvenue: 'Bienvenue au dojo de la vallée ! Ton sabre est en haut du rocher, ton éventail en haut de la tour.',
    ciel: 0, nuages: 5, sansDragon: true, sansLoups: true,
    etapes: { relief: 'La vallée se dessine…', decor: 'Les charpentiers bâtissent les temples…', eau: 'La cascade coule…', feux: 'On allume les lanternes…' },
    lieux: LIEUX };
  // les trajets que le jeu promet : le contrôle par le calcul (R11) les fait parcourir par un promeneur virtuel
  const ech = PANDA.echelles[0], par = PANDA.parois[0];
  const TRAJETS = [
    { nom: 'du départ à l\'épouvantail', pts: [[DEPART.x, DEPART.z], [0, 30], [0, 3], [0, -12], [PANDA.epouvantail.x + 1.5, PANDA.epouvantail.z + 2]] },
    { nom: 'du départ au pied de l\'échelle de la tour', pts: [[DEPART.x, DEPART.z], [0, 3], [8, -2], [20, -10], [22, -20], [ech.x - 0.4, ech.z]] },
    { nom: 'du départ au pied du mur d\'escalade', pts: [[DEPART.x, DEPART.z], [0, 3], [-10, -10], [par.x + 0.5, (par.z0 + par.z1) / 2]] },
    { nom: 'de la cour au parvis du grand temple, par l\'escalier de gauche', pts: [[0, -12], [-5, -30], [-5.0, -37.75], [-3.2, -37.75], [0, -38.2]], arrive: TEMPLE1.y + 1.14 },
    { nom: 'du départ au bois d\'érables', pts: [[DEPART.x, DEPART.z], [-8, 40], [-30, 34], [-50, 26], [-70, 18], [-86, 14]] },
    { nom: 'du départ à la terrasse du thé', pts: [[DEPART.x, DEPART.z], [0, 62], [0, 84], [0, 104], [TERRASSE_CENTRE.x, 116], [TERRASSE_CENTRE.x, TERRASSE.z0 + 0.6]], arrive: TERRASSE.y, marge: 0.9 } ];
  // le sommet de l'île (la roche, pas le plan : terrain.js la bâtit) : le plus haut point à moins de r de son centre, sur une grille de 50 cm
  let sommet = null;
  function sommetIle() { if (sommet) return sommet; const I = LAC.ile; let b = { x: I.x, z: I.z, y: -1e9 };
    for (let dz = -I.r * 1.6; dz <= I.r * 1.6; dz += 0.5) for (let dx = -I.r * 1.6; dx <= I.r * 1.6; dx += 0.5) { const y = solSous(I.x + dx, I.z + dz, -1e3); if (y > b.y) b = { x: I.x + dx, z: I.z + dz, y }; }
    return (sommet = b); }
  return { PANDA, JEU, sommetIle, TERRASSE, Y0, NEIGE, DEPART, TRAJETS, LAC, SUD, OUEST, BOIS, dansBois, bassin, seuil, YEUX, VUES, CHATEAU, plat, sol0, murs, ronds, sols, feux, lierre, blocs, mobiles, poses, pose, passages, passage, portails, portail, mur, rond, sol, solSous, bute, degage, trier, jonchee, horsDePortee, PAS_ETAGE, grands, PLAQUE, CHEMIN, ERABLES, GRANDS, LUEURS, portes: null, GARDES, PNJ,
    set relief(f) { relief = f; }, get relief() { return relief; } };
})();
