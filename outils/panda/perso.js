'use strict';
// ---- Panda Fighter : le panda samouraï, ses deux objets, l'épouvantail -----------------------------------------------------------------
// Remplace perso.js du château. Le panda est le modèle Meshy fourni par le propriétaire (jeux/panda-fighter/panda.glb, préparé par
// outils/panda/preparer.mjs : peintures allégées, et un os « doigts » ajouté à chaque main pour qu'elle se ferme sur un manche), avec SES
// vingt mouvements (Mixamo). Le sabre et l'éventail (sabre.glb, eventail.glb) ont leur poignée à l'origine, le manche suivant +y.
//   Perso : l'interface que jeu.js attend (creer, maj, geste, cacher, choisir, dos, pret, cible, vMarche, vCourse…).
//   Panda : ce que le panda sait faire en plus, appelé par jeu.js (outils/panda/jeu-retouches.py) :
//     Panda.lier(ctx)     jeu.js donne le joueur J, les commandes C, avancer (la marche qui bute), le sol, les messages
//     Panda.bouger(dt)    vrai quand le panda se déplace lui-même (échelle, paroi, se hisser, assis, tombé) : jeu.js ne fait alors rien
//     Panda.fige(av, c)   vrai pendant un coup ou assis : la marche est retenue ; pousser le manche arrête une danse
//     Panda.peutSauter()  Panda.touche(code)  Panda.pose(vitesse de chute)
// Les lieux (échelles, parois, objets, épouvantail, places) viennent du plan : Monde.PANDA (monde.js).
// Touches : F frapper, E agir (grimper, prendre, s'asseoir, se lever), R danser, T ou 1 2 3 changer d'objet, G joie, H dire oui.
// Sur tablette et téléphone : des boutons ronds à droite (#mains), créés ici.
const Panda = (() => {
  const PL = Monde.PANDA, ECH = 0.80, RAD = Math.PI / 180, V3 = THREE.Vector3;
  const CDN = 'https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/', DOSSIER = 'panda-fighter/';
  const cleS = k => 'panda-fighter:' + k, lire = k => { try { return localStorage.getItem(cleS(k)); } catch (e) { return null; } }, ecrire = (k, v) => { try { localStorage.setItem(cleS(k), v); } catch (e) {} };
  let ctx = null;
  // ---- l'état du panda ----
  const E = { etat: 'libre', t: 0, geste: null, enchaine: false, coups: 0, echelle: null, paroi: null, y: 0, place: null, sortie: null, a: null, b: null, tenu: 'rien', objets: new Set(), chuteMax: 0, poussee: 0, indice: '' };
  try { for (const o of JSON.parse(lire('objets') || '[]')) if (o === 'sabre' || o === 'eventail') E.objets.add(o); } catch (e) {}
  { const t = lire('tenu'); if (t && E.objets.has(t)) E.tenu = t; }
  // ---- les mouvements : nom dans le jeu -> clip du fichier ----
  const CLIPS = { repos: 'Idle', marche: 'Walking', course: 'Running', saut: 'Basic_Jump', echelle: 'Ladder_Climb_Loop', hisser: 'Hang_and_Climb_Left', coup1: 'Attack', coup2: 'Weapon_Combo', coup3: 'Axe_Spin_Attack', coup4: '_360_Power_Spin_Jump',
    danse: 'FunnyDancing_02', joie: 'Cheer_with_Both_Hands', oui: 'Agree_Gesture', alerte: 'Alert', the: 'Sit_and_Drink', mediter: 'Sit_Cross_Legged', eventail: 'Indoor_Swing', roulade: 'Vault_and_Land', tombe: 'Knock_Down_1' };
  // les coups : où le coup porte (fractions du mouvement), et s'il fait avancer le panda (le déplacement du bassin dans le fichier)
  const COUPS = { coup1: { fen: [[0.24, 0.42]] }, coup2: { fen: [[0.18, 0.30], [0.42, 0.55], [0.68, 0.80]], avance: true }, coup3: { fen: [[0.28, 0.62]] }, coup4: { fen: [[0.40, 0.70]], avance: true }, eventail: { fen: [[0.12, 0.2], [0.35, 0.45], [0.6, 0.7]] } };
  const ORDRE = ['coup1', 'coup2', 'coup3', 'coup4'];
  const DUREE_MAX = { oui: 3.5, joie: 3.2 };          // (le « oui » du fichier dure 13 s : on n'en garde que le début)
  // ---- le modèle ----
  const Pd = { racine: null, mix: null, act: {}, base: null, actuel: null, os: {}, mains: null, sabre: null, eventail: null, pret: false, avance: {} };
  async function charger(scene) {
    const [{ GLTFLoader }] = await Promise.all([import(CDN + 'loaders/GLTFLoader.js')]), L = new GLTFLoader();
    const [g, gs, ge] = await Promise.all(['panda', 'sabre', 'eventail'].map(n => L.loadAsync(DOSSIER + n + '.glb')));
    const R = new THREE.Group(); R.add(g.scene); g.scene.scale.multiplyScalar(ECH); scene.add(R); Pd.racine = R;
    g.scene.traverse(o => { if (o.isBone) Pd.os[o.name] = o; if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; if (o.material) { o.material.side = THREE.FrontSide; } } });
    Pd.mains = g.scene.userData.mains || null; Pd.tronc = g.scene.userData.tronc || null; Pd.ech = ECH;
    Pd.mix = new THREE.AnimationMixer(g.scene);
    const parNom = {}; for (const c of g.animations) parNom[c.name] = c;
    for (const k in CLIPS) { const c = parNom[CLIPS[k]]; if (!c) continue; Pd.act[k] = Pd.mix.clipAction(preparerClip(k, c)); }
    const BOUCLES = ['repos', 'marche', 'course', 'echelle', 'danse', 'the', 'mediter'];
    for (const k in Pd.act) { if (BOUCLES.includes(k)) Pd.act[k].setLoop(THREE.LoopRepeat); else { Pd.act[k].setLoop(THREE.LoopOnce); Pd.act[k].clampWhenFinished = true; } }
    // les objets : à leur vraie taille (preparer.mjs) ; posés dans le monde tant qu'on ne les a pas trouvés
    // les objets : le métal de Meshy est très métallique et paraissait noir (aucun reflet du ciel à renvoyer) ; on le rend plus mat et plus clair, pour qu'il se lise
    const prep = s => { s.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; const m = o.material; if (m && m.isMeshStandardMaterial) { m.metalness = 0.35; m.roughness = Math.min(m.roughness, 0.55); m.color.multiplyScalar(1.6); m.emissive.setRGB(0.04, 0.035, 0.03); } } }); return s; };
    Pd.sabre = prep(gs.scene); Pd.eventail = prep(ge.scene); Pd.prise = { sabre: gs.scene.userData.prise || { rayon: 0.02 }, eventail: ge.scene.userData.prise || { rayon: 0.015 } };
    for (const o of PL.objets) { const m = o.cle === 'sabre' ? Pd.sabre : Pd.eventail; o.mesh = m; o.lueur = lueur(); scene.add(o.lueur); o.lueur.position.set(o.x, o.y, o.z); }
    Pd.base = 'repos'; Pd.act.repos.play();
    Epouvantail.creer(scene);
    Pd.pret = true; placerObjets();
  }
  // un mouvement préparé pour le jeu : le bassin reste sur place (son déplacement horizontal est gardé à part, pour faire avancer le panda)
  function preparerClip(k, c) {
    c = c.clone(); const tr = c.tracks.find(t => /Hips\.position$/.test(t.name)); if (!tr) return c;
    const v = tr.values, n = v.length / 3, x0 = v[0], z0 = v[2], y0 = v[1], T = tr.times, D = T[n - 1] || 1, dy = v[n * 3 - 2] - y0;
    if (k === 'coup2' || k === 'coup4') { const av = new Float32Array(n * 2); for (let i = 0; i < n; i++) { av[i * 2] = v[i * 3] - x0; av[i * 2 + 1] = v[i * 3 + 2] - z0; } Pd.avance[k] = { t: T.slice(), d: av }; }
    if (k === 'repos') calmer(c, REPOS.amplitude, REPOS.lenteur);
    for (let i = 0; i < n; i++) { v[i * 3] = x0; v[i * 3 + 2] = z0;
      if (k === 'echelle') v[i * 3 + 1] -= dy * T[i] / D;                  // l'échelle : on monte en code, le bassin ne dérive pas
      if (k === 'saut') v[i * 3 + 1] = Math.min(v[i * 3 + 1], y0 + 4);     // le saut : c'est jeu.js qui fait monter le panda ; on garde l'accroupi
    }
    return c;
  }
  // Le repos de Meshy est très agité (le panda se retourne, regarde partout) : on le calme par le calcul. Chaque os ne s'écarte de sa pose de la
  // première image que d'une fraction (amplitude : 0,3) de ce que fait le fichier, et le tout est ralenti (lenteur : 1,6). Les boucles restent fermées.
  const REPOS = { amplitude: 0.3, lenteur: 1.6 };
  function calmer(c, a, lent) { const q0 = new THREE.Quaternion(), q = new THREE.Quaternion();
    for (const tr of c.tracks) { const v = tr.values;
      if (tr.ValueTypeName === 'quaternion') { q0.fromArray(v, 0); for (let i = 0; i < v.length; i += 4) { q.fromArray(v, i); q0.clone().slerp(q, a).toArray(v, i); } }
      else if (tr.ValueTypeName === 'vector') { const n = v.length / 3; for (let i = 1; i < n; i++) for (let k = 0; k < 3; k++) v[i * 3 + k] = v[k] + (v[i * 3 + k] - v[k]) * a; }
      tr.times = tr.times.map(t => t * lent); }
    c.resetDuration(); }
  // l'avance du bassin entre deux instants d'un coup (cm du modèle, repère du modèle)
  function avanceEntre(k, t0, t1) { const A = Pd.avance[k]; if (!A) return null; const at = t => { const T = A.t; let i = 0; while (i < T.length - 2 && T[i + 1] < t) i++; const u = clamp((t - T[i]) / ((T[i + 1] - T[i]) || 1), 0, 1); return [A.d[i * 2] + (A.d[i * 2 + 2] - A.d[i * 2]) * u, A.d[i * 2 + 1] + (A.d[i * 2 + 3] - A.d[i * 2 + 1]) * u]; };
    const a = at(t0), b = at(t1); return [b[0] - a[0], b[1] - a[1]]; }
  // une colonne de lumière douce au-dessus d'un objet à trouver
  function lueur() { const c = document.createElement('canvas'); c.width = 4; c.height = 64; const x = c.getContext('2d'), g = x.createLinearGradient(0, 64, 0, 0); g.addColorStop(0, 'rgba(255,210,120,0.9)'); g.addColorStop(1, 'rgba(255,210,120,0)'); x.fillStyle = g; x.fillRect(0, 0, 4, 64);
    const t = new THREE.CanvasTexture(c), m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
    const gr = new THREE.Group(); for (let i = 0; i < 2; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 5), m); p.position.y = 2.5; p.rotation.y = i * Math.PI / 2; gr.add(p); } return gr; }

  // ---- les bras hors de l'armure : les mouvements Mixamo sont faits pour un corps fin. Après chaque image du mouvement, le coude puis la main
  //      (puis la lame du sabre) sont repoussés juste hors du tronc : le profil de son rayon par hauteur (preparer.mjs : extras.tronc), plus une
  //      marge (l'épaisseur du bras). On tourne le bras autour de l'épaule (pour le coude), l'avant-bras autour du coude (pour la main), la main
  //      autour du poignet (pour la lame, 35° au plus) : la plus petite rotation qui ramène le point sur le bord. Rien ne bouge si rien n'entre. ----
  const _a = new V3(), _b = new V3(), _c = new V3(), _d = new V3(), _h = new V3(), _ax = new V3(), _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion(), _qc = new THREE.Quaternion();
  function rayonTronc(h) { const P = Pd.tronc.profil; if (h <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (h <= P[i][0]) { const u = (h - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u; } return P[P.length - 1][1]; }
  // pousser `point` (monde) hors du tronc en tournant l'os `pivot` ; rend vrai s'il a fallu tourner
  function pousser(pivot, point, marge, maxAngle = Math.PI) { const k = Pd.ech, P = Pd.tronc.profil;
    _d.copy(point).sub(_h); const h = _d.dot(_ax) / k; if (h < P[0][0] - 0.05 || h > P[P.length - 1][0] + 0.12) return false;
    _d.addScaledVector(_ax, -h * k); const r = _d.length(), R = (rayonTronc(h) + marge) * k; if (r >= R) return false;
    if (r < 1e-4) _d.set(Math.sin(Math.PI - ctx.J.lacet), 0, Math.cos(Math.PI - ctx.J.lacet)); else _d.multiplyScalar(1 / r);
    _c.copy(_h).addScaledVector(_ax, h * k).addScaledVector(_d, R);                         // la cible : sur le bord, à la même hauteur
    pivot.getWorldPosition(_a); _b.copy(point).sub(_a).normalize(); _c.sub(_a).normalize();
    _qa.setFromUnitVectors(_b, _c); const ang = 2 * Math.acos(clamp(_qa.w, -1, 1)); if (ang > maxAngle) _qa.slerp(_qb.identity(), 1 - maxAngle / ang);
    pivot.parent.getWorldQuaternion(_qb); pivot.getWorldQuaternion(_qc);
    pivot.quaternion.copy(_qb.invert().multiply(_qa).multiply(_qc)); pivot.updateMatrixWorld(true); return true; }
  const _p = new V3(), LAME = [0.25, 0.45, 0.65, 0.85];
  function eviterCorps() { if (!Pd.tronc) return; const O = Pd.os; Pd.racine.updateMatrixWorld(true);
    O.mixamorigHips.getWorldPosition(_h); O.mixamorigNeck.getWorldPosition(_ax); _ax.sub(_h).normalize();
    for (const c of ['Right', 'Left']) { const bras = O['mixamorig' + c + 'Arm'], avant = O['mixamorig' + c + 'ForeArm'], main = O['mixamorig' + c + 'Hand']; if (!bras || !avant || !main) continue;
      pousser(bras, avant.getWorldPosition(_p), 0.11); pousser(avant, main.getWorldPosition(_p), 0.12);      // (marges : la moitié de l'épaisseur du bras et de la patte, mesurées sur le modèle, plus 2 cm)
      // la lame (le sabre ou l'éventail tenu de cette main) : son point le plus enfoncé
      if (c === 'Right' && E.tenu !== 'rien') { const o = E.tenu === 'sabre' ? Pd.sabre : Pd.eventail, Lg = (Pd.prise[E.tenu].longueur || 0.5);
        for (const f of LAME) { _p.set(0, f * Lg, 0); o.localToWorld(_p); if (pousser(main, _p, 0.06, 35 * RAD)) break; } } } }

  // ---- tenir un objet : la patte se ferme (os des doigts) sur le manche posé dans la paume ; ou le ranger (sabre dans le dos, éventail à la ceinture) ----
  // Le manche suit l'axe des jointures, la lame du côté où elle s'écarte du corps : mesuré sur le repos, la marche et les coups (sa pointe passe
  // de 0,2-0,7 m de l'axe du corps à 0,6-1,15 m, et elle se lève pendant les coups) ; dans l'autre sens elle traversait l'armure.
  const _q = new THREE.Quaternion(), _m = new THREE.Matrix4();
  function dansLaMain(obj, rayon) { const m = Pd.mains && Pd.mains.Right, os = Pd.os.mixamorigRightHand, doigts = Pd.os.mixamorigRightHandFingers; if (!m || !os) return;
    const V = a => new V3(...a), ch = V(m.charniere), ax = V(m.axe), pa = V(m.paume), Y = ch.clone().negate(), X = ax.clone().addScaledVector(Y, -ax.dot(Y)).normalize(), Z = new V3().crossVectors(X, Y);
    obj.quaternion.setFromRotationMatrix(_m.makeBasis(X, Y, Z)); obj.position.copy(V(m.centre)).addScaledVector(pa, rayon * 100 + 1.4); obj.scale.setScalar(100); os.add(obj);
    if (doigts) doigts.quaternion.setFromAxisAngle(ch, 1.45); }
  function ouvrirMain() { const m = Pd.mains && Pd.mains.Right, d = Pd.os.mixamorigRightHandFingers; if (m && d) d.quaternion.setFromAxisAngle(new V3(...m.charniere), 0.25); }
  function ranger(obj, ou) { const os = ou === 'dos' ? Pd.os.mixamorigSpine2 : Pd.os.mixamorigHips; if (!os) return; os.add(obj); obj.scale.setScalar(100);
    const R = Pd.tronc ? rayonTronc(ou === 'dos' ? 0.3 : 0) : 0.34;      // (le rayon de l'armure à cette hauteur, en m du modèle ; les os sont en cm)
    if (ou === 'dos') { obj.position.set(0, 6, -(R * 100 + 6)); obj.rotation.set(0, 0, 2.45); } else { obj.position.set(-(R * 100 + 5), -4, 4); obj.rotation.set(0.2, 1.4, 2.9); } }
  function placerObjets() { if (!Pd.pret) return;
    for (const o of PL.objets) { const m = o.mesh, a = E.objets.has(o.cle); o.lueur.visible = !a;
      if (!a) { Pd.racine.parent.add(m); m.scale.setScalar(1); if (o.cle === 'sabre') { m.position.set(o.x, o.y + 0.045, o.z); m.rotation.set(Math.PI / 2, 0, 0.0); } else { m.position.set(o.x, o.y + 0.012, o.z); m.rotation.set(-Math.PI / 2, 0, 0.3); } continue; }
      if (E.tenu === o.cle) dansLaMain(m, Pd.prise[o.cle].rayon); else ranger(m, o.cle === 'sabre' ? 'dos' : 'ceinture'); }
    if (E.tenu === 'rien') ouvrirMain(); majBoutons(); }
  function changerObjet(vers) { const L = ['rien', ...['sabre', 'eventail'].filter(o => E.objets.has(o))];
    if (L.length === 1) { dire('Tu n\'as encore rien trouvé : ton sabre est en haut du rocher, ton éventail en haut de la tour.', 4); return; }
    E.tenu = vers && L.includes(vers) ? vers : L[(L.indexOf(E.tenu) + 1) % L.length]; ecrire('tenu', E.tenu); placerObjets();
    dire(E.tenu === 'rien' ? 'Mains libres' : E.tenu === 'sabre' ? 'Le sabre en main ! (F ou le bouton rouge : frapper)' : 'L\'éventail en main ! (F : coups d\'éventail, R : danser)', 3); son('change'); }

  // ---- jouer un mouvement ----
  function fondu(k, d = 0.22, o = {}) { const a = Pd.act[k]; if (!a) return null; const prev = Pd.actuel && Pd.act[Pd.actuel];
    if (prev === a && !o.relancer) return a;
    a.reset(); a.enabled = true; a.setEffectiveWeight(1); a.timeScale = o.vitesse ?? 1; if (o.t !== undefined) a.time = o.t; a.play();
    if (prev && prev !== a) prev.crossFadeTo(a, d, false); Pd.actuel = k; return a; }
  function geste(k, o = {}) { if (!Pd.act[k]) return; E.danse = false; E.etat = 'geste'; E.geste = k; E.t = 0; E.fen = new Set(); E.tPrec = 0; E.interruptible = !!o.interruptible; fondu(k, o.fondu ?? 0.18, { relancer: true, vitesse: o.vitesse }); }
  function libre(d = 0.3) { E.etat = 'libre'; E.geste = null; Pd.base = null; Pd.fonduLibre = d; }

  // ---- ce que jeu.js appelle ----
  const dire = (t, s) => { if (ctx) ctx.dire(t, s); };
  function lier(c) { ctx = c; }
  const entree = () => { const C = ctx.C, T = C.touches, P = C.manette, k = c => T.has(c) ? 1 : 0;
    return { av: clamp(k('KeyW') + k('ArrowUp') - k('KeyS') - k('ArrowDown') + C.my + P.ay, -1, 1), cote: clamp(k('KeyD') - k('KeyA') + C.mx + P.ax, -1, 1), saut: !!(k('Space') || C.saut || P.saut) }; };
  function fige(av, cote) { if (E.etat === 'geste') { if (E.interruptible && (Math.abs(av) > 0.2 || Math.abs(cote) > 0.2)) { libre(0.25); return false; } return true; } return false; }
  // un geste qu'on peut couper (danse, joie, oui) laisse la place à l'action demandée
  const couper = () => { if (E.etat === 'geste' && E.interruptible) libre(0.2); };
  const peutSauter = () => { couper(); return E.etat === 'libre'; };
  // jeu.js a posé les pieds : une grande chute fait rouler (plus de 3,5 m) ou tomber (plus de 6 m)
  function pose(v) { if (E.etat !== 'libre') return; if (v > 11.5) { geste('tombe', { fondu: 0.1 }); E.relever = true; dire('Aïe ! Quelle chute…', 2.5); son('boum'); } else if (v > 8.3) { geste('roulade', { fondu: 0.1, t: 1.25 }); Pd.act.roulade.time = 1.25; son('boum'); } }
  function touche(code) {
    if (!Pd.pret || !ctx || ctx.mode() !== 'jeu') return;
    if (code === 'KeyF') attaquer(); else if (code === 'KeyE' || code === 'Enter') agir(); else if (code === 'KeyR') danser();
    else if (code === 'KeyT') changerObjet(); else if (code === 'Digit1') changerObjet('rien'); else if (code === 'Digit2') changerObjet('sabre'); else if (code === 'Digit3') changerObjet('eventail');
    else if (code === 'KeyG') gesteSimple('joie'); else if (code === 'KeyH') gesteSimple('oui');
  }
  function gesteSimple(k) { couper(); if (E.etat !== 'libre' || !ctx.J.auSol) return; geste(k, { interruptible: true }); }
  function danser() { if (E.etat === 'geste' && (E.geste === 'danse' || E.geste === 'eventail')) { libre(); return; } if (E.etat !== 'libre' || !ctx.J.auSol) return;
    couper(); if (E.etat !== 'libre') return;
    if (E.tenu === 'eventail') { geste('eventail', { interruptible: true }); dire('La danse de l\'éventail !', 2.5); } else { geste('danse', { interruptible: true }); dire('Danse, panda, danse !', 2.5); } E.danse = true; son('danse'); }
  function attaquer() {
    if (E.etat === 'geste' && E.geste in COUPS && !E.danse) { E.enchaine = true; return; }
    couper(); if (E.etat !== 'libre' || !ctx.J.auSol) return;
    E.serie = 0; geste(E.tenu === 'eventail' ? 'coup3' : 'coup1', { fondu: 0.12, vitesse: 1.25 }); son('souffle');
  }
  // agir : grimper (échelle, paroi), descendre, s'asseoir, se lever
  function agir() { const J = ctx.J;
    if (E.etat === 'assis') { libre(0.5); return; }
    if (E.etat === 'echelle' || E.etat === 'paroi') { lacher(); return; }
    couper(); if (E.etat !== 'libre' || !J.auSol) return;
    const c = prochain(); if (!c) { dire('Rien à faire ici. Approche-toi d\'une échelle, du mur d\'escalade, du coussin du thé ou du bord du rocher.', 3); return; }
    if (c.type === 'echelle') monterEchelle(c.o, false); else if (c.type === 'echelleHaut') monterEchelle(c.o, true);
    else if (c.type === 'paroi') accrocher(c.o, false); else if (c.type === 'paroiHaut') accrocher(c.o, true); else if (c.type === 'place') asseoir(c.o); }
  // ce qu'il y a à faire tout près (pour le bouton « agir » et l'indice affiché)
  function prochain() { const J = ctx.J, x = J.pos.x, z = J.pos.z, y = J.pieds;
    for (const o of PL.echelles) { if (Math.hypot(x - o.x, z - o.z) < 1.2 && Math.abs(y - o.y0) < 0.6) return { type: 'echelle', o, mot: 'monter à l\'échelle' };
      if (Math.hypot(x - o.sortie.x, z - o.sortie.z) < 1.0 && Math.abs(y - o.y1) < 0.6) return { type: 'echelleHaut', o, mot: 'descendre l\'échelle' }; }
    for (const o of PL.parois) { if (z > o.z0 && z < o.z1) { if (Math.abs(x - o.x) < 1.2 && Math.abs(y - o.y0) < 0.6) return { type: 'paroi', o, mot: 'grimper' };
      if (x < o.x - 0.3 && x > o.x - 1.7 && Math.abs(y - o.y1) < 0.6) return { type: 'paroiHaut', o, mot: 'descendre en grimpant' }; } }
    for (const o of PL.places) if (Math.hypot(x - o.x, z - o.z) < 1.3 && Math.abs(y - o.y) < 0.6) return { type: 'place', o, mot: o.nom };
    return null; }
  function monterEchelle(o, enHaut) { const J = ctx.J; E.etat = 'echelle'; E.echelle = o; E.y = enHaut ? o.y1 - 1.0 : Math.max(o.y0, J.pieds); J.pos.x = o.x; J.pos.z = o.z; J.lacet = J.cap = o.lacet; fondu('echelle', 0.25, { vitesse: 0 }); dire(entreeTactile() ? 'Pousse le manche vers le haut pour monter, vers le bas pour descendre.' : 'Z / flèche haut : monter · S / flèche bas : descendre · E : lâcher', 3.5); }
  function accrocher(o, enHaut) { const J = ctx.J; E.etat = 'paroi'; E.paroi = o; E.y = enHaut ? o.y1 - 1.9 : Math.max(o.y0, J.pieds); E.z = clamp(J.pos.z, o.z0 + 0.3, o.z1 - 0.3); J.lacet = J.cap = o.lacet; fondu('echelle', 0.25, { vitesse: 0 }); dire('Tu grimpes ! Haut et bas pour monter, gauche et droite pour te déplacer.', 3.5); }
  function lacher() { const J = ctx.J; E.etat = 'libre'; E.echelle = E.paroi = null; J.auSol = false; J.vy = 0; const f = Math.sin(J.lacet), g = -Math.cos(J.lacet); J.pos.x -= f * 0.35; J.pos.z -= g * 0.35; Pd.base = null; }
  function asseoir(o) { const J = ctx.J; E.etat = 'assis'; E.place = o; J.pos.x = o.x; J.pos.z = o.z; J.pieds = o.y; J.lacet = J.cap = o.lacet; J.vel.set(0, 0, 0); fondu(o.geste, 0.5); dire(o.geste === 'the' ? 'Une bonne tasse de thé au bord du lac… (E pour te lever)' : 'Le panda médite. Respire… (E pour te lever)', 4); }

  // ---- bouger : ce que le panda fait lui-même ----
  function bouger(dt) { if (!ctx || !Pd.pret) return false; const J = ctx.J, e = entree();
    E.t += dt;
    if (E.etat === 'echelle') { const o = E.echelle, v = 1.0 * e.av; E.y = clamp(E.y + v * dt, o.y0, o.y1 + 0.2); Pd.act.echelle.timeScale = v / (0.42 / 1.6);
      J.pos.x = o.x; J.pos.z = o.z; J.pieds = E.y; tenirJ(J);
      if (e.saut && E.y > o.y0 + 0.3) { lacher(); return true; }
      if (E.y >= o.y1 - 0.55 && e.av > 0) sortir({ x: o.sortie.x, z: o.sortie.z, y: o.y1 }, 0.7, 'repos');
      else if (E.y <= o.y0 + 0.001 && e.av < 0) { E.etat = 'libre'; E.echelle = null; Pd.base = null; }
      return true; }
    if (E.etat === 'paroi') { const o = E.paroi, v = 0.75 * e.av, w = 0.7 * e.cote; E.y = clamp(E.y + v * dt, o.y0, o.y1); E.z = clamp(E.z - w * dt * Math.sign(Math.cos(o.lacet + Math.PI / 2) || 1), o.z0 + 0.3, o.z1 - 0.3);
      Pd.act.echelle.timeScale = (Math.abs(v) > Math.abs(w) ? v : Math.abs(w)) / (0.42 / 1.6) * 0.9;
      J.pos.x = o.x; J.pos.z = E.z; J.pieds = E.y; tenirJ(J);
      if (e.saut && E.y > o.y0 + 0.3) { lacher(); return true; }
      if (E.y >= o.y1 - 1.9 && e.av > 0) { E.etat = 'hisser'; E.t = 0; E.a = { x: o.x, z: E.z, y: o.y1 - 1.62 }; E.b = { x: o.x + o.sortieDx, z: E.z, y: o.y1 }; fondu('hisser', 0.2, { relancer: true, vitesse: 1.15 }); son('effort'); }
      else if (E.y <= o.y0 + 0.001 && e.av < 0) { E.etat = 'libre'; E.paroi = null; Pd.base = null; }
      return true; }
    if (E.etat === 'hisser') { const D = Pd.act.hisser.getClip().duration / 1.15, u = clamp(E.t / D, 0, 1), sv = sm(0.05, 0.62, u), sh = sm(0.45, 0.85, u);
      J.pos.x = lerp(E.a.x, E.b.x, sh); J.pos.z = E.a.z; J.pieds = lerp(E.a.y, E.b.y - 0.12, sv) + 0.12 * sm(0.8, 1, u); tenirJ(J);
      if (u >= 1) { J.pieds = E.b.y; tenirJ(J); libre(0.35); E.paroi = null; dire('Tu es en haut du rocher !', 2.5); son('joie'); }
      return true; }
    if (E.etat === 'sortie') { const u = clamp(E.t / E.sortie.d, 0, 1), s = sm(0, 1, u); J.pos.x = lerp(E.a.x, E.sortie.x, s); J.pos.z = lerp(E.a.z, E.sortie.z, s); J.pieds = lerp(E.a.y, E.sortie.y, sm(0, 0.6, u)); tenirJ(J);
      if (u >= 1) { libre(0.3); E.echelle = null; } return true; }
    if (E.etat === 'assis') { const o = E.place; J.pos.x = o.x; J.pos.z = o.z; J.pieds = o.y; J.lacet = J.cap = o.lacet; tenirJ(J);
      if (Math.abs(e.av) > 0.3 || Math.abs(e.cote) > 0.3 || e.saut) libre(0.45); return true; }
    if (E.etat === 'geste') { const a = Pd.act[E.geste], k = E.geste, d = a.getClip().duration, t = a.time;
      // l'avance du bassin pendant les coups qui font un pas (enchaînement, toupie) : la marche de jeu.js, qui bute sur les murs
      if (COUPS[k] && COUPS[k].avance) { const dd = avanceEntre(k, E.tPrec || 0, t); if (dd) { const th = Math.PI - J.lacet, c = Math.cos(th), s = Math.sin(th), kx = dd[0] * 0.01 * ECH, kz = dd[1] * 0.01 * ECH; ctx.avancer(kx * c + kz * s, -kx * s + kz * c); } }
      if (COUPS[k]) frappes(k, t / d);
      E.tPrec = t;
      const fin = k === 'tombe' ? d - 0.05 : k === 'roulade' ? d - 0.1 : d * (COUPS[k] ? 0.93 : 0.97);
      if (COUPS[k] && E.enchaine && t > d * 0.5 && k !== 'coup4') { E.enchaine = false; const i = ORDRE.indexOf(k), n = E.tenu === 'eventail' ? (k === 'coup3' ? 'eventail' : 'coup3') : ORDRE[Math.min(i + 1, 3)];
        if (k === 'eventail') { /* la danse d'éventail ne s'enchaîne pas */ } else { geste(n, { fondu: 0.15, vitesse: 1.25 }); son(n === 'coup4' ? 'toupie' : 'souffle'); return false; } }
      const court = DUREE_MAX[k] !== undefined && E.t > DUREE_MAX[k];
      if (court || t >= fin || (!a.isRunning() && a.loop === THREE.LoopOnce && t > 0)) { if (!court && (k === 'danse' || (k === 'eventail' && E.danse))) { a.reset(); a.play(); } else libre(k === 'tombe' ? 0.9 : 0.4); }
      return false; }
    return false; }
  const tenirJ = J => { J.vel.set(0, 0, 0); J.vy = 0; J.auSol = true; J.pos.y = J.pieds + ctx.YEUX; };
  function sortir(cible, d, clip) { const J = ctx.J; E.etat = 'sortie'; E.t = 0; E.a = { x: J.pos.x, z: J.pos.z, y: J.pieds }; E.sortie = Object.assign({ d }, cible); fondu(clip, 0.3); }
  // les coups qui portent : l'épouvantail est-il devant, à portée ?
  function frappes(k, u) { const J = ctx.J, Ep = PL.epouvantail; COUPS[k].fen.forEach((f, i) => { if (E.fen.has(i) || u < f[0] || u > f[1]) return;
      const dx = Ep.x - J.pos.x, dz = Ep.z - J.pos.z, d = Math.hypot(dx, dz), fx = Math.sin(J.lacet), fz = -Math.cos(J.lacet), devant = (dx * fx + dz * fz) / Math.max(d, 1e-3);
      const portee = E.tenu === 'sabre' ? 2.3 : E.tenu === 'eventail' ? 1.9 : 1.5;
      if (d < portee && (devant > 0.35 || k === 'coup3' || k === 'coup4') && Math.abs(J.pieds - Ep.y) < 1.2) { E.fen.add(i); E.coups++; Epouvantail.frapper(fx, fz, k === 'coup4' ? 1.7 : k === 'coup3' ? 1.3 : 1);
        son(E.tenu === 'sabre' ? 'tchac' : 'paf'); const r = lire('record') | 0; if (E.coups > r) ecrire('record', String(E.coups));
        dire('Coups sur l\'épouvantail : ' + E.coups + (E.coups % 10 === 0 ? ' — bravo !' : ''), 2); } }); }

  // ---- chaque image (Perso.maj) : poser le modèle, choisir la marche, ramasser, montrer ce qu'on peut faire ----
  let tIndice = 0;
  function maj(dt, J) { if (!Pd.pret) return; const R = Pd.racine;
    R.position.set(J.pos.x, J.pieds, J.pos.z); R.rotation.y = Math.PI - J.lacet;
    if (E.etat === 'libre') {
      const v = Math.hypot(J.vel.x, J.vel.z); let k, ts = 1;
      if (!J.auSol) { k = 'saut'; } else if (v < 0.35) k = 'repos'; else if (v < 2.7) { k = 'marche'; ts = clamp(v / 1.35, 0.6, 1.6); } else { k = 'course'; ts = clamp(v / 4.3, 0.7, 1.4); }
      if (k === 'saut') { if (Pd.base !== 'saut') { const enMontee = J.vy > 0.5; fondu('saut', 0.12, { relancer: true, t: enMontee ? 1.1 : 2.1, vitesse: enMontee ? 1.6 : 0 }); Pd.base = 'saut'; }
        else if (Pd.act.saut.time > 2.4) Pd.act.saut.timeScale = 0; }
      else { if (Pd.base !== k) { fondu(k, Pd.fonduLibre || (Pd.base === 'saut' ? 0.12 : 0.25)); Pd.base = k; Pd.fonduLibre = 0; } Pd.act[k].timeScale = ts; }
    }
    Pd.mix.update(dt);
    eviterCorps();
    Epouvantail.maj(dt);
    // les objets à trouver : la lueur tourne ; à moins de 1,4 m, le panda le prend
    for (const o of PL.objets) { if (E.objets.has(o.cle)) continue; o.lueur.rotation.y += dt * 0.6;
      if (Math.hypot(J.pos.x - o.x, J.pos.z - o.z) < 1.7 && Math.abs(J.pieds - o.y) < 1.2) { E.objets.add(o.cle); ecrire('objets', JSON.stringify([...E.objets])); E.tenu = o.cle; ecrire('tenu', o.cle); placerObjets();
        if (E.etat === 'libre' && J.auSol) geste('joie', { interruptible: true });
        dire(o.cle === 'sabre' ? 'Tu as retrouvé ton sabre ! Va frapper l\'épouvantail (F ou le bouton rouge).' : 'Tu as retrouvé ton éventail ! Frappe avec (F) ou danse avec (R).', 5); son('tresor'); } }
    // pousser vers une échelle ou une paroi (face à elle) suffit pour s'y accrocher, au bout de 0,3 s
    if (E.etat === 'libre' && J.auSol && ctx) { const c = prochain(), e = entree();
      if (c && (c.type === 'echelle' || c.type === 'paroi') && e.av > 0.5 && Math.cos(J.lacet - c.o.lacet) > 0.6) { E.poussee += dt; if (E.poussee > 0.3) { E.poussee = 0; c.type === 'echelle' ? monterEchelle(c.o, false) : accrocher(c.o, false); } } else E.poussee = 0; }
    // l'indice : ce que « agir » ferait ici
    tIndice -= dt; if (tIndice <= 0 && E.etat === 'libre' && J.auSol) { tIndice = 0.25; const c = prochain(), m = c ? c.mot : ''; if (m !== E.indice) { E.indice = m; if (m) dire((entreeTactile() ? 'Bouton main : ' : 'E : ') + m, 2.5); } majBoutons(); }
  }
  const entreeTactile = () => document.body.classList.contains('tactile');

  // ---- les sons du panda (Web Audio, faits ici ; muet si le jeu l'est) ----
  let ac = null, bruit = null;
  function son(n) { try { if (localStorage.getItem('chateau-erables:muet') === '1') return; } catch (e) {}
    try { if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); bruit = ac.createBuffer(1, ac.sampleRate * 0.6, ac.sampleRate); const d = bruit.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      if (ac.state !== 'running') ac.resume(); const t = ac.currentTime, out = ac.destination;
      const souffle = (f0, f1, dur, g0, q = 1.2) => { const s = ac.createBufferSource(); s.buffer = bruit; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(g0, t + dur * 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + dur + 0.05); };
      const note = (f, d0, dur, g0, type = 'triangle') => { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t + d0); const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t + d0); g.gain.exponentialRampToValueAtTime(g0, t + d0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d0 + dur); o.connect(g); g.connect(out); o.start(t + d0); o.stop(t + d0 + dur + 0.05); };
      if (n === 'souffle') souffle(600, 2400, 0.28, 0.25, 0.8); else if (n === 'toupie') { souffle(400, 3000, 0.6, 0.3, 0.7); }
      else if (n === 'tchac') { souffle(3000, 900, 0.18, 0.5, 2); note(140, 0, 0.12, 0.25, 'sine'); } else if (n === 'paf') { souffle(1200, 300, 0.15, 0.6, 1.5); note(110, 0, 0.1, 0.3, 'sine'); }
      else if (n === 'boum') { note(70, 0, 0.3, 0.5, 'sine'); souffle(300, 80, 0.3, 0.4); } else if (n === 'effort') souffle(500, 300, 0.35, 0.12);
      else if (n === 'tresor') [523.3, 659.3, 784, 1046.5].forEach((f, i) => note(f, i * 0.09, 0.5, 0.18));
      else if (n === 'joie') [392, 523.3, 659.3].forEach((f, i) => note(f, i * 0.08, 0.35, 0.14));
      else if (n === 'change') note(880, 0, 0.12, 0.12, 'sine');
      else if (n === 'danse') [293.7, 349.2, 392, 440, 523.3, 440, 392, 349.2].forEach((f, i) => note(f, i * 0.22, 0.2, 0.12, 'square'));
    } catch (e) {} }

  // ---- les boutons à l'écran (tablette, téléphone) : frapper, agir, danser, changer d'objet ; le saut et la course sont ceux du jeu ----
  const ICONES = {
    frapper: '<svg viewBox="0 0 24 24" fill="none" stroke="#f3d9bd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 3.5l6 0 0 6-9 9-6-6z"/><path d="M5 13l6 6M3 21l4-4M8 16l-2 2"/></svg>',
    agir: '<svg viewBox="0 0 24 24" fill="none" stroke="#f3d9bd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 2v20M17 2v20M7 6h10M7 11h10M7 16h10"/></svg>',
    danser: '<svg viewBox="0 0 24 24" fill="none" stroke="#f3d9bd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    objet: '<svg viewBox="0 0 24 24" fill="none" stroke="#f3d9bd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20L4 9a10 10 0 0 1 16 0z"/><path d="M12 20V7M12 20L8 8M12 20l4-12"/></svg>' };
  const B = {};
  function boutons() { const mains = document.getElementById('mains'); if (!mains) return;
    const st = document.createElement('style'); st.textContent = '#mains{grid-template-columns:auto auto auto!important;gap:10px!important}#mains .rond{width:58px!important;height:58px!important}#mains .rond svg{width:28px!important;height:28px!important}#bMontrer,#bHerosH{display:none!important}#mains .rond.rouge{background:rgba(170,30,24,.72)}#mains .rond.eteint{opacity:.4}#mains .rond.vif{box-shadow:0 0 0 3px rgba(255,210,120,.85)}#mains .rond{position:relative}#mains .rond[data-nom]::after{content:attr(data-nom);position:absolute;left:50%;bottom:-13px;transform:translateX(-50%);font:800 9px/1 system-ui,sans-serif;letter-spacing:.04em;color:#f3d9bd;text-shadow:0 1px 2px #000;white-space:nowrap;pointer-events:none}#mains{row-gap:18px!important}#mot{white-space:normal!important;text-overflow:clip!important;width:max-content;max-width:min(92vw,520px)!important;border-radius:16px!important;text-align:center;line-height:1.35}';
    document.head.append(st);
    const fait = (id, nom, f, cls) => { const b = document.createElement('button'); b.className = 'rond' + (cls ? ' ' + cls : ''); b.id = id; b.setAttribute('aria-label', nom); b.innerHTML = ICONES[f.icone]; b.addEventListener('pointerdown', e => { e.preventDefault(); if (ctx && ctx.mode() === 'jeu') f.fn(); }); B[f.icone] = b; return b; };
    const sal = document.getElementById('bSaluer'), vite = document.getElementById('bVite'), saut = document.getElementById('bSaut');
    const bo = fait('bObjet', 'Changer d\'objet', { icone: 'objet', fn: () => changerObjet() }), bd = fait('bDanse', 'Danser', { icone: 'danser', fn: danser });
    const ba = fait('bAgir', 'Agir : grimper, s\'asseoir', { icone: 'agir', fn: agir }), bf = fait('bFrapper', 'Frapper', { icone: 'frapper', fn: attaquer }, 'rouge');
    const noms = { bSaluer: 'Joie', bDanse: 'Danser', bObjet: 'Objet', bVite: 'Courir', bAgir: 'Grimper', bFrapper: 'Frapper', bSaut: 'Sauter' };
    for (const [id, n] of Object.entries(noms)) { const b = id === 'bDanse' ? bd : id === 'bObjet' ? bo : id === 'bAgir' ? ba : id === 'bFrapper' ? bf : document.getElementById(id); if (b) b.dataset.nom = n; }
    const mo = document.getElementById('bMontrer');      // (gardé, caché : jeu.js y attache son geste)
    mains.innerHTML = ''; mains.append(sal, bd, bo, vite, ba, document.createElement('i'), document.createElement('i'), bf, saut, mo);
  }
  function majBoutons() { if (!B.objet) return; B.objet.classList.toggle('eteint', E.objets.size === 0); B.agir.classList.toggle('vif', !!E.indice || E.etat === 'echelle' || E.etat === 'paroi' || E.etat === 'assis'); }
  // les règles du titre : les touches du panda
  function regles() { const ul = document.querySelector('#titre .regles'); if (!ul) return; const li = (cl, d) => { const e = document.createElement('li'); e.innerHTML = ICONES.frapper.replace('#f3d9bd', '#e9a15c') + `<span class="clavier">${cl}</span><span class="doigt">${d}</span>`; ul.append(e); };
    li('F : frapper · E : grimper, s\'asseoir', 'Bouton rouge : frapper · main : grimper'); li('R : danser · T : sabre / éventail', 'Note : danser · éventail : changer d\'objet'); }
  if (typeof document !== 'undefined' && typeof document.getElementById === 'function') {      // (pas dans le contrôle par le calcul, qui bâtit le monde dans Node)
    if (document.readyState === 'loading') addEventListener('DOMContentLoaded', () => { boutons(); regles(); }); else { boutons(); regles(); } }

  const API = { lier, bouger, fige, peutSauter, touche, pose, charger, maj, Pd, E, attaquer, agir, danser, changerObjet, prochain, eviterCorps, rayonTronc };
  if (typeof window !== 'undefined') window.__panda = API;           // (essais : Playwright, la console)
  return API;
})();

// ---- l'épouvantail : un poteau, une traverse, une robe bleue rapiécée bourrée de paille, une tête de toile cousue, un chapeau de paille conique.
//      Il penche quand on le frappe et revient (un ressort amorti), et de la paille s'envole. Fait en code (Canvas pour les étoffes). ----
const Epouvantail = (() => {
  const Ep = { g: null, ax: 0, az: 0, vx: 0, vz: 0, paille: [], tPaille: 0 };
  function toile(fond, fn) { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = fond; x.fillRect(0, 0, 256, 256); fn(x); for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '255,255,255'},${0.05 * Math.random()})`; x.fillRect(Math.random() * 256, Math.random() * 256, 2, 1); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
  function creer(scene) { const E = Monde.PANDA.epouvantail, g = new THREE.Group(), haut = new THREE.Group(); g.position.set(E.x, E.y + 0.12, E.z); g.add(haut);
    const bois = new THREE.MeshStandardMaterial({ color: 0x4a2e18, roughness: 0.85 });
    const robe = new THREE.MeshStandardMaterial({ map: toile('#22385e', x => { x.fillStyle = '#7a4a26'; x.fillRect(30, 120, 60, 50); x.fillStyle = '#b8a070'; x.fillRect(160, 40, 50, 60); x.strokeStyle = 'rgba(240,220,180,.6)'; x.setLineDash([4, 4]); x.strokeRect(30, 120, 60, 50); x.strokeRect(160, 40, 50, 60); x.setLineDash([]); x.strokeStyle = '#e8d9a8'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 200); x.lineTo(256, 200); x.stroke(); }), roughness: 0.95 });
    const sac = new THREE.MeshStandardMaterial({ map: toile('#b99d6c', x => { x.fillStyle = '#2a1a10'; x.beginPath(); x.arc(92, 118, 14, 0, 7); x.arc(164, 118, 14, 0, 7); x.fill(); x.strokeStyle = '#2a1a10'; x.lineWidth = 6; x.beginPath(); x.moveTo(80, 170); x.quadraticCurveTo(128, 205, 176, 170); x.stroke(); x.lineWidth = 3; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(88 + i * 16, 178 + Math.sin(i) * 6); x.lineTo(92 + i * 16, 192); x.stroke(); } x.fillStyle = 'rgba(220,90,70,.45)'; x.beginPath(); x.arc(70, 150, 14, 0, 7); x.arc(186, 150, 14, 0, 7); x.fill(); }), roughness: 1 });
    const paille = new THREE.MeshStandardMaterial({ map: toile('#c9a24f', x => { x.strokeStyle = 'rgba(90,60,20,.5)'; x.lineWidth = 2; for (let i = 0; i < 160; i++) { const a = Math.random() * 256; x.beginPath(); x.moveTo(a, 0); x.lineTo(a + (Math.random() - 0.5) * 30, 256); x.stroke(); } }), roughness: 0.9, side: THREE.DoubleSide });
    const m = (geo, mat, y, o = {}) => { const e = new THREE.Mesh(geo, mat); e.position.y = y; if (o.x) e.position.x = o.x; if (o.rz) e.rotation.z = o.rz; if (o.rx) e.rotation.x = o.rx; e.castShadow = true; e.receiveShadow = true; haut.add(e); return e; };
    m(new THREE.CylinderGeometry(0.06, 0.075, 2.1, 10), bois, 1.05);                                           // le poteau
    m(new THREE.CylinderGeometry(0.045, 0.045, 1.7, 8), bois, 1.45, { rz: Math.PI / 2 });                       // la traverse des bras
    m(new THREE.CylinderGeometry(0.30, 0.42, 0.95, 14, 1, true), robe, 1.12);                                   // la robe
    m(new THREE.CylinderGeometry(0.16, 0.30, 0.25, 14), robe, 1.66);                                             // les épaules
    for (const s of [-1, 1]) { m(new THREE.CylinderGeometry(0.11, 0.16, 0.62, 10, 1, true), robe, 1.45, { x: s * 0.52, rz: s * Math.PI / 2 });     // les manches
      m(new THREE.ConeGeometry(0.11, 0.26, 9, 1, true), paille, 1.45, { x: s * 0.92, rz: s * Math.PI / 2 }); }    // la paille qui sort des manches
    m(new THREE.ConeGeometry(0.40, 0.3, 14, 1, true), paille, 0.55, { rx: Math.PI });                            // la paille sous la robe
    m(new THREE.CylinderGeometry(0.30, 0.42, 0.10, 14), robe, 0.72);                                             // la ceinture (obi)
    const tete = m(new THREE.SphereGeometry(0.22, 18, 14), sac, 1.98); tete.rotation.y = 0;                     // la tête de toile
    m(new THREE.ConeGeometry(0.46, 0.26, 20), paille, 2.24);                                                     // le chapeau conique (kasa)
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 8), new THREE.MeshStandardMaterial({ color: 0x6b1410 })); c.position.y = 1.8; haut.add(c);    // le nœud du col
    // la paille qui vole quand on frappe : 24 brins préparés au chargement (rien ne se fabrique pendant le jeu)
    const brin = new THREE.PlaneGeometry(0.02, 0.16), mb = new THREE.MeshBasicMaterial({ color: 0xd6b25a, side: THREE.DoubleSide });
    for (let i = 0; i < 24; i++) { const b = new THREE.Mesh(brin, mb); b.visible = false; scene.add(b); Ep.paille.push({ b, v: new THREE.Vector3(), w: new THREE.Vector3(), t: 0 }); }
    scene.add(g); Ep.g = g; Ep.haut = haut; }
  function frapper(fx, fz, force = 1) { Ep.vx += fx * 2.6 * force; Ep.vz += fz * 2.6 * force; let n = 0;
    for (const p of Ep.paille) { if (p.t > 0 || n > 7) continue; n++; p.t = 1.2; p.b.visible = true; p.b.position.set(Ep.g.position.x + (Math.random() - 0.5) * 0.4, Ep.g.position.y + 1.1 + Math.random() * 0.8, Ep.g.position.z + (Math.random() - 0.5) * 0.4);
      p.v.set(fx * 2 + (Math.random() - 0.5) * 3, 1.5 + Math.random() * 2.5, fz * 2 + (Math.random() - 0.5) * 3); p.w.set(Math.random() * 9, Math.random() * 9, Math.random() * 9); } }
  function maj(dt) { if (!Ep.g) return; dt = Math.min(dt, 0.05);
    // un ressort amorti : l'épouvantail penche du côté du coup, puis revient en oscillant
    const k = 38, c = 3.2; Ep.vx += (-k * Ep.ax - c * Ep.vx) * dt; Ep.vz += (-k * Ep.az - c * Ep.vz) * dt; Ep.ax = clamp(Ep.ax + Ep.vx * dt, -0.6, 0.6); Ep.az = clamp(Ep.az + Ep.vz * dt, -0.6, 0.6);
    Ep.haut.rotation.set(Ep.az, 0, -Ep.ax);
    for (const p of Ep.paille) { if (p.t <= 0) continue; p.t -= dt; p.v.y -= 6 * dt; p.v.multiplyScalar(1 - 1.5 * dt); p.b.position.addScaledVector(p.v, dt); p.b.rotation.x += p.w.x * dt; p.b.rotation.y += p.w.y * dt; if (p.t <= 0 || p.b.position.y < Monde.PANDA.epouvantail.y) { p.t = 0; p.b.visible = false; } } }
  return { creer, frapper, maj };
})();

// ---- l'interface que jeu.js attend d'un héros ----
const Perso = (() => {
  const P = { dos: true, pret: false, mesh: null, mode: 'panda', modes: ['panda'], choix: ['panda'], noms: { panda: 'Le panda samouraï' }, cible: 1.25, info: null, vMarche: 1.5, vCourse: 4.4, tete: new THREE.Vector3() };
  async function creer(scene) { await Panda.charger(scene); P.mesh = Panda.Pd.racine; P.pret = true; let tri = 0; P.mesh.traverse(o => { if (o.isMesh && o.geometry.index) tri += o.geometry.index.count / 3; });
    P.info = { habit: 'panda samouraï (Meshy)', os: Object.keys(Panda.Pd.os).length, points: 0, triangles: Math.round(tri) }; }
  async function choisir() { return 'panda'; }
  function maj(dt, J, enVol) { if (!P.pret) return; P.mesh.visible = P.dos; Panda.maj(dt, J); P.tete.set(J.pos.x, J.pieds + 1.6, J.pos.z); }
  function geste(n) { Panda.touche(n === 'saluer' ? 'KeyG' : 'KeyH'); }
  function cacher() { if (P.mesh) P.mesh.visible = false; }
  return Object.assign(P, { creer, choisir, maj, geste, cacher });
})();
