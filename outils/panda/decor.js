      // =============== la cour du dojo : un dallage, bord à bord avec le parvis (z = 1,2) ===============
      const P = M.PANDA, CO = P.COUR, YC = CO.y;
      bloc(CO.x0, CO.x1, Y0 - 0.5, YC, CO.z0, CO.z1, PAVE, K.PAVE, { skip: 8 }); M.sol(CO.x0, CO.x1, CO.z0, CO.z1, YC);
      const ident = () => { S.M = new THREE.Matrix4(); S.m = new THREE.Matrix4(); S.mI = true; S.ao = null; S.gy = Y0; };
      prog(0.25); await tick();

      // =============== le grand temple : la salle à double toit du film (hall), porte vers le chemin ===============
      { const T = P.TEMPLE1, top = 1.14;
        hall({ tag: 'temple1', x: T.x, y: T.y, z: T.z, w: T.w, d: T.d, ch: T.ch, rh: T.rh, bays: T.bays, double: true, yaw: 0 }); ident();
        // ce que le film a bâti, déclaré pour la marche (mêmes mesures que hall() : podium w + 2,6 et sa corniche, terrasse de la lune, escaliers de côté)
        const yt = T.y + top, hw = (T.w + 2.6) / 2 + 0.2, hd = (T.d + 2.6) / 2 + 0.2, mw = clamp(T.w * 0.28, 2.3, 3.4), zf = T.d / 2 + 3.1;
        M.sol(T.x - hw, T.x + hw, T.z - hd, T.z + hd, yt);                                   // le podium
        M.sol(T.x - mw, T.x + mw, T.z + T.d / 2 + 1.1, T.z + zf, yt);                         // la terrasse de la lune
        for (const s of [-1, 1]) { const xa = T.x + s * (mw + 0.18), xb = T.x + s * (mw + 0.18 + 1.25);      // les escaliers : 5 marches de 0,30 m qui descendent vers l'extérieur
          M.sol(Math.min(xa, xb), Math.max(xa, xb), T.z + T.d / 2 + 2.25 - 0.75, T.z + T.d / 2 + 2.25 + 0.75, (x) => yt - (yt - YC) * clamp(Math.abs(x - xa) / 1.25, 0, 1)); }
        M.mur(T.x - T.w / 2 - 0.3, T.x + T.w / 2 + 0.3, T.z - T.d / 2 - 0.3, T.z + T.d / 2 + 0.3);   // les murs et les piliers de la salle (on n'entre pas)
        const pe = [T.w / 2 + 1.32, T.d / 2 + 1.32];                                       // la balustrade du podium (hall : balus)
        M.mur(T.x - pe[0] - 0.1, T.x + pe[0] + 0.1, T.z - pe[1] - 0.1, T.z - pe[1] + 0.1, yt - 0.3, yt + 1.25);
        for (const s of [-1, 1]) { M.mur(T.x + s * pe[0] - 0.1, T.x + s * pe[0] + 0.1, T.z - pe[1], T.z + pe[1], yt - 0.3, yt + 1.25); M.mur(T.x + s * (mw + 0.2), T.x + s * pe[0], T.z + pe[1] - 0.1, T.z + pe[1] + 0.1, yt - 0.3, yt + 1.25); }
        M.mur(T.x - mw, T.x + mw, T.z + zf - 0.24, T.z + zf - 0.04, yt - 0.3, yt + 1.25);     // la balustrade devant la terrasse de la lune
        M.rond(T.x, T.z + T.d / 2 + 2.2, 0.62, yt - 0.3, yt + 2.2);                           // le brûle-parfum
        for (const s of [-1, 1]) { M.rond(T.x + s * (mw - 0.3), T.z + zf - 0.42, 0.16); M.rond(T.x + s * (mw + 2.5), T.z + T.d / 2 + 2.45, 0.42); }      // les mâts, les lanternes de pierre
        // le socle du temple (3 m de pierre sous le podium : hall le bâtit de y - 3 à y) dépasse du dallage de 2 cm : une marche qu'on ne sent pas
        M.sol(T.x - (T.w + 4.4) / 2, T.x + (T.w + 4.4) / 2, T.z - (T.d + 4.4) / 2, T.z + (T.d + 4.4) / 2, T.y); }
      prog(0.35); await tick();

      // =============== le rocher : une terrasse de pierre de 6 m ; sa face est, le mur d'escalade, a des prises ===============
      { const R = P.ROCHER, w = R.x1 - R.x0, d = R.z1 - R.z0, cx = (R.x0 + R.x1) / 2, cz = (R.z0 + R.z1) / 2;
        podium(w, d, R.y, cx, cz, YC); ident();
        M.sol(R.x0 - 0.2, R.x1 + 0.2, R.z0 - 0.2, R.z1 + 0.2, R.y); M.mur(R.x0, R.x1, R.z0, R.z1, -1e9, R.y - 0.3);
        // les prises : des pierres qui dépassent de la face, en quinconce, sur la largeur de la paroi
        const W = P.parois[0], pr = rng(41); paint(STN3, K.MONO, { tri: 1 });
        for (let y = YC + 0.45, r = 0; y < R.y - 0.45; y += 0.42, r++) for (let z = W.z0 + 0.3 + (r & 1) * 0.35; z < W.z1 - 0.3; z += 0.7) {
          const jz = (pr() - 0.5) * 0.25, jy = (pr() - 0.5) * 0.12, s = 0.8 + 0.4 * pr(); box(sb, 0.16 * s, 0.10 * s, 0.22 * s, R.x1 + 0.08 * s + 0.012, y + jy, z + jz, { skip: 2 }); }
        // la mousse et les traces d'usure au pied de la paroi : un tapis de paille où l'on retombe
        paint(BOIS2, K.BARE); box(tb, 1.6, 0.06, W.z1 - W.z0, R.x1 + 1.0, YC + 0.03, (W.z0 + W.z1) / 2, { skip: 8 });
        // le bord du rocher : une balustrade de pierre sur les côtés nord et sud (l'est reste ouvert : on y arrive en grimpant)
        balus([[R.x0 + 0.3, R.z0 + 0.3], [R.x1 - 0.3, R.z0 + 0.3]], R.y); balus([[R.x1 - 0.3, R.z1 - 0.3], [R.x0 + 0.3, R.z1 - 0.3]], R.y); ident();
        M.mur(R.x0, R.x1, R.z0 + 0.15, R.z0 + 0.45, R.y - 0.3, R.y + 1.25); M.mur(R.x0, R.x1, R.z1 - 0.45, R.z1 - 0.15, R.y - 0.3, R.y + 1.25);
        for (const z of [R.z0 + 2.5, R.z1 - 2.5]) { stoneLantern(R.x1 - 1.2, R.y, z, 0.85); M.rond(R.x1 - 1.2, z, 0.38, R.y - 0.3, R.y + 2); } ident(); }
      // le petit temple : le pavillon ouvert du film, sur le rocher, et l'autel du sabre
      { const T = P.TEMPLE2, top = 1.14, yt = T.y + top, c = Math.cos(T.lacet), s = Math.sin(T.lacet);
        hall({ tag: 'temple2', x: T.x, y: T.y, z: T.z, w: T.w, d: T.d, ch: 3.6, rh: 3.0, ov: 1.5, bays: 1, open: true, yaw: T.lacet, lift: 1.2 }); ident();
        const W = (u, v) => [T.x + u * c + v * s, T.z - u * s + v * c];         // (u, v) du pavillon -> (x, z) du monde
        const rect = (u0, u1, v0, v1, f) => { const a = W(u0, v0), b = W(u1, v1); f(Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1])); };
        rect(-3.9, 3.9, -3.9, 3.9, (x0, x1, z0, z1) => M.sol(x0, x1, z0, z1, yt));
        // l'escalier de devant : de 4,0 à 5,6 m de son centre, il descend de yt au rocher
        rect(-1.25, 1.25, 4.0, 5.65, (x0, x1, z0, z1) => M.sol(x0, x1, z0, z1, (x, z) => { const v = (x - T.x) * s + (z - T.z) * c; return yt - (yt - T.y) * clamp((v - 4.0) / 1.6, 0, 1); }));
        for (const [u, v] of [[-2.5, -2.5], [2.5, -2.5], [-2.5, 2.5], [2.5, 2.5]]) { const p = W(u, v); M.rond(p[0], p[1], 0.24, yt - 0.3, yt + 3.6); }
        rect(-3.92, 3.92, -3.92, -3.72, (x0, x1, z0, z1) => M.mur(x0, x1, z0, z1, yt - 0.3, yt + 1.25));
        for (const sg of [-1, 1]) { rect(sg * 3.72, sg * 3.92, -3.92, 3.92, (x0, x1, z0, z1) => M.mur(Math.min(x0, x1), Math.max(x0, x1), z0, z1, yt - 0.3, yt + 1.25)); rect(sg * 1.62, sg * 3.92, 3.72, 3.92, (x0, x1, z0, z1) => M.mur(x0, x1, z0, z1, yt - 0.3, yt + 1.25)); }
        // l'autel du sabre : une table basse laquée au fond du pavillon (le sabre y est posé par le jeu, perso.js)
        const o = P.objets[0]; paint(RED2, K.LAC); box(tb, 0.6, 0.38, 1.4, o.x - 0.05, yt + 0.19, o.z, { skip: 8 }); paint(DKW, K.LAC); box(tb, 0.66, 0.05, 1.46, o.x - 0.05, yt + 0.405, o.z);
        o.y = yt + 0.43; M.rond(o.x - 0.05, o.z, 0.55, yt - 0.3, yt + 0.43); }
      prog(0.45); await tick();

      // =============== la tour de guet et son échelle (bois brut, poteaux laqués, petit toit de tuiles du film) ===============
      { const T = P.TOUR, h = T.c / 2, y0 = YC, yp = T.y, E = P.echelles[0];
        S.M = M4(T.x, 0, T.z, 0, 0, 0); S.tag = 'tour'; S.m = new THREE.Matrix4(); S.mI = true; S.ao = null; S.gy = y0;
        for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { paint(STN2, K.MONO, { tri: 1 }); box(sb, 0.62, 0.35, 0.62, sx * (h - 0.12), y0 + 0.175, sz * (h - 0.12));
          paint(RED, K.LAC); box(tb, 0.26, yp + 2.35 - y0 - 0.35, 0.26, sx * (h - 0.12), (y0 + 0.35 + yp + 2.35) / 2, sz * (h - 0.12)); }
        paint(BOARD, K.BARE);
        for (const y of [y0 + 2.4, y0 + 4.8]) { for (const sz of [-1, 1]) box(tb, T.c - 0.5, 0.16, 0.14, 0, y, sz * (h - 0.12)); for (const sx of [-1, 1]) box(tb, 0.14, 0.16, T.c - 0.5, sx * (h - 0.12), y, 0); }
        box(tb, T.c + 0.3, 0.18, T.c + 0.3, 0, yp - 0.09, 0);                                              // le plancher
        for (let i = 0; i < 9; i++) box(tb, 0.04, 0.02, T.c + 0.2, -h + 0.05 + i * (T.c - 0.1) / 8, yp + 0.008, 0, { skip: 8 });    // les joints des planches
        // le garde-corps : nord, sud et est ; l'ouest est ouvert sur l'échelle
        paint(RED2, K.LAC);
        for (const sz of [-1, 1]) { box(tb, T.c + 0.2, 0.08, 0.10, 0, yp + 1.0, sz * (h + 0.05)); box(tb, T.c + 0.2, 0.06, 0.08, 0, yp + 0.5, sz * (h + 0.05)); }
        box(tb, 0.09, 0.07, T.c + 0.08, h + 0.05, yp + 1.03, 0); box(tb, 0.07, 0.05, T.c + 0.08, h + 0.05, yp + 0.53, 0);      // (plus fines et décalées : elles ne se confondent pas avec celles des côtés)
        for (let i = 0; i <= 8; i++) { const u = -h + i * T.c / 8; for (const sz of [-1, 1]) box(tb, 0.04, 0.95, 0.04, u, yp + 0.5, sz * (h + 0.05), { skip: 12 }); box(tb, 0.04, 0.95, 0.04, h + 0.05, yp + 0.5, u, { skip: 12 }); }
        // le toit : celui du film, quatre pans recourbés
        roof(T.c + 1.6, T.c + 1.6, 1.5, yp + 2.35, { lift: 1.1, ov: 0.8 });
        for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) lantern(sx * (h + 0.55), yp + 2.0, sz * (h + 0.55), 0.7, 0.6);
        // l'échelle : deux montants et des barreaux tous les 30 cm, contre la face ouest
        const xe = -h - 0.16; paint(BOIS2, K.BARE);
        for (const sz of [-0.3, 0.3]) box(tb, 0.08, yp + 0.9 - y0, 0.08, xe, (y0 + yp + 0.9) / 2, sz);
        for (let y = y0 + 0.3; y < yp + 0.05; y += 0.3) box(tb, 0.05, 0.05, 0.6, xe, y, 0, { skip: 3 });
        ident();
        // pour la marche : les poteaux, le plancher, le garde-corps ; l'échelle elle-même se grimpe (perso.js)
        for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) M.rond(T.x + sx * (h - 0.12), T.z + sz * (h - 0.12), 0.32, -1e9, yp - 0.3);
        M.mur(T.x - h + 0.2, T.x + h - 0.2, T.z - h + 0.2, T.z + h - 0.2, -1e9, yp - 0.4);
        M.mur(T.x + xe - 0.06, T.x + xe + 0.06, T.z - 0.36, T.z + 0.36, -1e9, yp - 0.4);
        M.sol(T.x - h - 0.15, T.x + h + 0.15, T.z - h - 0.15, T.z + h + 0.15, yp);
        for (const sz of [-1, 1]) M.mur(T.x - h - 0.1, T.x + h + 0.1, T.z + sz * (h + 0.05) - 0.08, T.z + sz * (h + 0.05) + 0.08, yp - 0.3, yp + 1.1);
        M.mur(T.x + h - 0.03, T.x + h + 0.13, T.z - h, T.z + h, yp - 0.3, yp + 1.1);
        // côté échelle : le garde-corps de part et d'autre de l'ouverture, et une barre basse dans l'ouverture (on ne tombe plus en reculant ;
        // on passe à l'échelle par « agir », perso.js). Les barres sont bâties de -h à -0,45 et de 0,45 à h ; la barre basse à 0,35 m.
        paint(RED2, K.LAC); S.M = M4(T.x, 0, T.z, 0, 0, 0); S.tag = 'tour';
        for (const sg of [-1, 1]) { const z0 = sg * 0.45, z1 = sg * h, L = Math.abs(z1 - z0); box(tb, 0.085, 0.075, L, -h - 0.05, yp + 1.015, (z0 + z1) / 2); box(tb, 0.065, 0.055, L, -h - 0.05, yp + 0.515, (z0 + z1) / 2);
          for (let i = 0; i <= 3; i++) box(tb, 0.04, 0.95, 0.04, -h - 0.05, yp + 0.5, z0 + (z1 - z0) * i / 3, { skip: 12 }); }
        box(tb, 0.06, 0.06, 0.9, -h - 0.05, yp + 0.35, 0); ident();
        M.mur(T.x - h - 0.13, T.x - h + 0.03, T.z - h, T.z + h, yp - 0.3, yp + 1.1);
        // la petite table de l'éventail, sur la plateforme
        const o = P.objets[1]; paint(DKW, K.LAC); box(tb, 0.7, 0.32, 0.45, o.x, yp + 0.16, o.z, { skip: 8 }); o.y = yp + 0.32; M.rond(o.x, o.z, 0.42, yp - 0.3, yp + 0.32); }
      prog(0.55); await tick();

      // =============== l'aire d'entraînement : poteaux de frappe (makiwara), râtelier ; l'épouvantail est fait par le jeu (il bouge) ===============
      { const E = P.epouvantail;
        paint(STN2, K.MONO, { tri: 1 }); box(sb, 0.9, 0.12, 0.9, E.x, YC + 0.06, E.z, { skip: 8 }); M.rond(E.x, E.z, 0.45, -1e9, YC + 2.2);      // le socle de l'épouvantail
        // le cercle d'entraînement autour de l'épouvantail : un anneau de dalles sombres à bordure claire, posé 1 cm sur le dallage (ni dans son plan, ni décollé)
        paint(SOMBRE, K.PAVE, { tri: 1 }); lathe(sb, [[5.6, 0], [5.6, 0.012], [6.4, 0.012], [6.4, 0]], E.x, YC, E.z, { seg: 48, flat: 1 });
        paint(CLAIR, K.MONO, { tri: 1 }); lathe(sb, [[6.4, 0], [6.4, 0.03], [6.62, 0.03], [6.62, 0]], E.x, YC, E.z, { seg: 48, flat: 1 }); lathe(sb, [[5.38, 0], [5.38, 0.03], [5.6, 0.03], [5.6, 0]], E.x, YC, E.z, { seg: 48, flat: 1 });
        // deux brûle-parfums de bronze (ceux du film) de part et d'autre de l'allée du temple
        for (const sx of [-1, 1]) { burner(sx * 2.6, YC, -30.8, 0.95); M.rond(sx * 2.6, -30.8, 0.62); }
        for (const [x, z] of [[-7, -16], [7, -16], [-7, -28], [7, -28]]) { paint(BOIS2, K.BARE); lathe(tb, [[0.14, 0], [0.12, 1.45], [0, 1.5]], x, YC, z, { seg: 10 });
          paint(PAILLE, K.BARE); lathe(tb, [[0.155, 0.85], [0.165, 1.0], [0.165, 1.25], [0.15, 1.35]], x, YC, z, { seg: 10 }); M.rond(x, z, 0.24); }
        // le râtelier : deux montants, trois traverses, des bâtons d'entraînement appuyés
        { const x = 12.5, z = -11; paint(RED2, K.LAC); for (const s of [-1, 1]) box(tb, 0.12, 1.6, 0.12, x + s * 1.2, YC + 0.8, z); box(tb, 2.6, 0.1, 0.1, x, YC + 1.45, z); box(tb, 2.6, 0.08, 0.3, x, YC + 0.25, z + 0.06);
          paint(BOIS2, K.BARE); for (let i = 0; i < 6; i++) withM(M4(x - 0.9 + i * 0.36, YC + 0.3, z + 0.12, -0.08, 0, 0), () => lathe(tb, [[0.022, 0], [0.022, 1.3]], 0, 0, 0, { seg: 6, capT: 1 })); M.mur(x - 1.3, x + 1.3, z - 0.2, z + 0.3); }
        // les lanternes de pierre aux coins de la cour
        for (const [x, z] of [[-14, -4], [14, -4], [-14, -33], [14, -33]]) { stoneLantern(x, YC, z, 1.0); M.rond(x, z, 0.4); } }
      prog(0.65); await tick();

      // =============== la terrasse du thé, au bord du lac : un mur de soutènement, une dalle, la table basse et le coussin ===============
      { const T = M.TERRASSE, w = T.x1 - T.x0, d = T.z1 - T.z0, cx = (T.x0 + T.x1) / 2, cz = (T.z0 + T.z1) / 2, ep = 0.14;
        paint(SOMBRE, K.ASH, { tri: 1 }); box(sb, w, T.y - ep - T.bas, d, cx, (T.bas + T.y - ep) / 2, cz, { skip: 4 | 8, tx: w / 4, tz: d / 4 });
        paint(SOMBRE, K.PAVE, { tri: 1 }); box(sb, w + 0.1, ep, d + 0.1, cx, T.y - ep / 2, cz, { tx: w / 2, tz: d / 2 });      // (un dallage plus sombre : la dalle claire éblouissait au soleil)
        for (const [sx, sz] of [[-1, 1], [1, 1]]) { const lx = sx > 0 ? T.x1 - 0.45 : T.x0 + 0.45, lz = T.z1 - 0.45; stoneLantern(lx, T.y, lz, 0.75); M.rond(lx, lz, 0.32, T.y - 0.3, T.y + 1.8); }
        M.sol(T.x0 - 0.05, T.x1 + 0.05, T.z0 - 0.05, T.z1 + 0.05, T.y);
        const t = P.the, pl = P.places[0]; paint(BOIS2, K.BARE); box(tb, 1.1, 0.34, 0.8, t.x, T.y + 0.17, t.z, { skip: 8 }); paint(RED2, K.LAC); box(tb, 1.18, 0.05, 0.88, t.x, T.y + 0.365, t.z);
        paint(BOIS2, K.GILT); lathe(tb, [[0.0, 0], [0.07, 0.006], [0.085, 0.08], [0.06, 0.14], [0.0, 0.14]], t.x - 0.2, T.y + 0.39, t.z - 0.1, { seg: 14 });       // la théière
        for (const [dx, dz] of [[0.18, 0.12], [0.3, -0.18]]) lathe(tb, [[0.0, 0], [0.03, 0.002], [0.04, 0.05], [0.0, 0.05]], t.x + dx, T.y + 0.39, t.z + dz, { seg: 10 });      // deux bols
        M.mur(t.x - 0.55, t.x + 0.55, t.z - 0.4, t.z + 0.4, T.y - 0.3, T.y + 0.4);
        paint(RED, K.PLA); box(tb, 0.62, 0.08, 0.62, pl.x, T.y + 0.04, pl.z, { skip: 8 }); }       // le coussin
      prog(0.75); await tick();
