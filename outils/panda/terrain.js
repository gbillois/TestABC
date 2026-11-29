    // ---- Le Château des Érables : le relief, avec les outils de roche du film (surf, spire, wall, mass) ----
    { const M = Monde, Y0 = M.Y0, br = rng(5);
      // le sol : un replat de roche moussue ; rien ne bouge sous le chemin, le parvis et le château
      surf(Math.round(230 * (104 - M.OUEST) / 208), 384, (u, v, out) => { const x = lerp(M.OUEST, 104, u), z = lerp(M.SUD + 2, -112, v); out.set(x, M.sol0(x, z), z); },
        { ord: 0, amp: 1.15, flip: false, tag: 'bank', siteN: 17000, siteArea: true, l2: true, band: 0.5, mask: (u, v, x, y, z) => 1 - M.plat(x, z, 3) });
      prog(0.2); await tick();
      // les falaises qui ferment le vallon : à gauche, à droite, et la grande paroi derrière le château
      const vDen = v => 1 + 1.4 * Math.exp(-(v / 0.30) * (v / 0.30));
      wall([[-76, 244], [-86, 180], [-90, 118], [-118, 86], [-150, 46], [-156, 4], [-150, -38], [-122, -76], [-90, -100], [-86, -125]], Y0 + 8, Y0 + 70, 300, 150, { side: 1, seed: 2.2, siteN: 8000, tag: 'wallL', vDen, top: u => Y0 + lerp(30, 58, sm(0.1, 0.8, u)) + 9 * NZ.n3(u * 6, 1, 2) });
      wall([[78, 244], [88, 180], [90, 118], [93, 70], [98, 22], [99, -30], [95, -80], [88, -125]], Y0 + 6, Y0 + 60, 300, 150, { side: -1, seed: 8.8, siteN: 8000, tag: 'wallR', vDen, top: u => Y0 + lerp(28, 52, sm(0.15, 0.7, u)) + 9 * NZ.n3(u * 6, 4, 2) });
      prog(0.45); await tick();
      wall([[-125, -103], [-60, -107], [0, -110], [60, -107], [125, -103]], Y0 + 14, Y0 + 96, 340, 170, { side: 1, seed: 5.5, siteN: 7000, tag: 'wallL', vDen, top: u => Y0 + 36 + 12 * NZ.n3(u * 5, 7, 3) });
      // le fond du lac, au sud : une paroi qui ferme le vallon, la terrasse d'où tombe la cascade, l'île
      wall([[120, 240], [60, 244], [0, 246], [-60, 244], [-120, 240]], 4, 46, 300, 150, { side: 1, seed: 11.3, siteN: 6000, tag: 'wallL', vDen, top: u => 34 + 12 * NZ.n3(u * 5, 3, 9) });
      mass(M.LAC.TER.x, 3.5, M.LAC.TER.z + 2, 19, 13, 13, M.LAC.TER.haut, 6.7, 220, 110, { tag: 'terR', siteN: 2200, ev: 0.28, amp: 2.0 });
      mass(M.LAC.ile.x, -1.6, M.LAC.ile.z, M.LAC.ile.r, 4.6, M.LAC.ile.r * 0.8, 2.3, 15.2, 110, 64, { tag: 'isle', siteN: 700, amp: 0.5, l2: true, rim: 0.5 });
      prog(0.6); await tick();
      // aiguilles de roche qui dépassent derrière les murailles, comme sur le dessin
      spire(-62, -88, Y0, Y0 + 62, 9.5, 4.2, 5.1, 150, 210, { siteN: 1400, lean: [2, -2], l2: true });
      spire(58, -92, Y0, Y0 + 74, 11, 4.6, 14.2, 150, 220, { siteN: 1600, lean: [-2, 1] });
      spire(84, -66, Y0, Y0 + 50, 8, 3.6, 9.4, 120, 170, { siteN: 900 });
      prog(0.7); await tick();
      // les lointains : des pics dans la brume bleue, et le grand sommet enneigé à droite du donjon
      const fr = rng(77);
      for (let i = 0; i < 16; i++) { const a = lerp(-1.75, 1.75, (i + fr() * 0.7) / 16), d = 260 + fr() * 420; spire(Math.sin(a) * d, -Math.cos(a) * d - 40, -8, 90 + fr() * 150, 18 + fr() * 24, 6 + fr() * 6, 30 + i * 3.3, 56, 80, { site: false, ld: false, amp: 3.5, l1: false, s0: 2.2, ord: 6 }); }
      spire(215, -640, -10, 395, 185, 16, 61.3, 120, 150, { site: false, ld: false, amp: 9, l1: false, s0: 4, ord: 7, crown: 30 });
      spire(330, -560, -10, 250, 120, 14, 64.9, 90, 110, { site: false, ld: false, amp: 7, l1: false, s0: 3.4, ord: 7, crown: 18 });
      spire(70, -700, -10, 285, 130, 12, 67.2, 90, 110, { site: false, ld: false, amp: 7, l1: false, s0: 3.4, ord: 7, crown: 18 });
      spire(-260, -620, -10, 300, 150, 15, 71.8, 90, 110, { site: false, ld: false, amp: 8, l1: false, s0: 3.6, ord: 7, crown: 20 });
      prog(0.8); await tick();
      // les rochers moussus : ceux du premier plan, à leur place, puis d'autres au hasard dans les sous-bois
      const bloc = (x, z, s, k, o = {}) => { const g = M.sol0(x, z), rx = s * (o.rx || 1.35), rz = s * (o.rz || 1.15), ry = s * (o.ry || 1);
        mass(x, g - 0.30 * ry, z, rx, ry, rz, g + 9, 40 + k, s > 1.5 ? 44 : 28, s > 1.5 ? 30 : 20, { site: false, amp: s > 1.5 ? 0.55 : 0.4, e: o.e || 0.8, l2: s > 1.5 });
        M.rond(x, z, 0.80 * Math.min(rx, rz) + 0.15 * (Math.max(rx, rz) - Math.min(rx, rz)), -1e9, g + 0.62 * ry); M.blocs.push([x, g, z, s, rx, ry, rz]); };
      [[-5.9, 47.6, 1.55, { rx: 1.5, ry: 0.8 }], [-10.6, 50.5, 2.1, { rx: 1.6, ry: 0.9 }], [-5.2, 50.9, 0.6], [6.6, 46.8, 1.35, { rx: 1.5, ry: 0.85 }], [9.8, 44.2, 1.0], [5.6, 50.2, 0.55], [13.5, 48.5, 1.9, { ry: 0.9 }], [-13.5, 40, 1.5, { ry: 0.8 }], [-6.3, 39.2, 0.6], [6.4, 40.5, 0.6],
        [12.5, 31, 1.2], [-11.5, 30, 1.0], [-19, 44, 1.9, { ry: 0.9 }], [20, 43, 1.6], [-22, 31, 1.4], [23, 28, 1.7, { rx: 1.6 }], [-30, 14, 2.2], [31, 12, 1.9], [-19, 21, 0.9], [19.5, 20, 1.0], [5.6, 62, 0.8], [-6.0, 66, 1.0], [7.4, 71, 1.4], [-8, 76, 1.6]]
        .forEach(([x, z, s, o], k) => bloc(x, z, s, k, o));
      for (let i = 0, k = 30; i < 150 && k < 104; i++) { const x = lerp(-78, 78, br()), z = lerp(-94, M.SUD - 14, br()), s = 0.7 + br() * br() * 2.6; if (M.plat(x, z, 8) > 0.01 || (Math.abs(x) < 16 && z > 20 && z < 60) || (z > 84 && Math.abs(x) < 6 && z < 124)) continue; bloc(x, z, s, k++); }
      // ---- Panda Fighter : le rocher du dojo habillé de roche karstique. Contre ses faces nord, sud et ouest, des piliers de roche du film (mass), serrés,
      //      un peu plus bas que la terrasse (on ne les sent pas en haut), plus hauts aux deux coins de l'ouest pour casser l'arête. La face est (le mur
      //      d'escalade) reste dégagée. Chaque pilier déclare son rond (on y bute) et son bloc (rien ne pousse dedans) ; des plantes poussent sur leurs flancs.
      { const R = M.PANDA.ROCHER, hr = R.y - M.Y0, rr = rng(23); let k = 0;
        const pilier = (x, z, rx, rz, h) => { const g = M.sol0(x, z), ry = h / 0.7; mass(x, g - 0.3 * ry, z, rx, ry, rz, g + h + 1.5, 300 + k++, 40, 34, { amp: 0.7, e: 0.8, l2: true, tag: 'spire', siteN: 160 });
          M.rond(x, z, 0.82 * Math.min(rx, rz), -1e9, g + h); M.blocs.push([x, g, z, Math.max(rx, rz), rx, ry, rz]); };
        for (const [z, s] of [[R.z0 - 0.7, -1], [R.z1 + 0.7, 1]]) for (let x = R.x0 + 1.6; x < R.x1 - 2.2; x += 3.0 + rr()) pilier(x, z + s * 0.4 * rr(), 1.7 + rr(), 1.5 + 0.5 * rr(), hr * (0.72 + 0.2 * rr()));
        for (let z = R.z0 + 2.5; z < R.z1 - 2; z += 3.2 + rr()) pilier(R.x0 - 0.9, z, 1.6 + 0.5 * rr(), 1.8 + rr(), hr * (0.75 + 0.2 * rr()));
        for (const z of [R.z0 - 0.3, R.z1 + 0.3]) pilier(R.x0 + 0.4, z, 2.4, 2.2, hr * 1.25);
      }
    }
    prog(0.95); await tick();
