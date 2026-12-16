    // ---- Panda Fighter : le décor, avec les outils d'architecture du film (posé dans Arch.build, à la place du château) ------------------------
    // L'allée de lanternes, le portique rouge, la cour du dojo, les deux temples du film (hall), le rocher d'escalade, la tour
    // de guet et son échelle, l'aire d'entraînement et la terrasse du thé sont dans decor.js. Le plan (mesures, places) est dans monde.js (Monde.PANDA).
    { const M = Monde, Y0 = M.Y0, rb = B.roof;
      S.M = new THREE.Matrix4(); S.m = new THREE.Matrix4(); S.mI = true; S.gy = Y0; S.ao = null; S.tag = 'dojo';
/*INCLURE briques.js*/
      const PAILLE = [0.50, 0.38, 0.16];

      // =============== l'allée et le parvis : des dalles, des bordures, des lanternes de pierre ; le portique rouge à l'entrée de la cour ===============
      S.gy = Y0 - 4; bloc(-3.7, 3.7, Y0 - 0.5, Y0 + 0.05, 17, 84, PAVE, K.PAVE, { skip: 8 }); bloc(-13.4, 13.4, Y0 - 0.5, Y0 + 0.05, 1.2, 17, PAVE, K.PAVE, { skip: 8 });      // (les dallages se touchent bord à bord, sans se recouvrir)
      for (const sx of [-1, 1]) { bloc(sx * 3.7 - 0.17, sx * 3.7 + 0.17, Y0 - 0.5, Y0 + 0.13, 17, 84, CLAIR, K.MONO); }
      S.gy = Y0; M.sol(-3.9, 3.9, 16, 84, Y0 + 0.05); M.sol(-13.6, 13.6, 1, 17.2, Y0 + 0.05);
      // les lanternes de pierre, par paires, tous les 9 m le long de l'allée
      for (let z = 24; z <= 78; z += 9) for (const sx of [-1, 1]) { const x = sx * 5.0, g = M.sol0(x, z); stoneLantern(x, g + 0.25, z, 0.85); M.rond(x, z, 0.36); M.pose('lanterne de pierre', x, g, z, 0.3, { enterre: 0.4 }); }
      // le portique (paifang) : deux colonnes laquées sur leurs socles de pierre, deux poutres, une plaque, un petit toit de tuiles du film
      { const zp = 17.2, xc = 3.0, h = 5.2, yb = Y0 + 0.05;
        for (const sx of [-1, 1]) { paint(STN2, K.MONO, { tri: 1 }); box(sb, 0.9, 0.55, 0.9, sx * xc, yb + 0.275, zp);
          paint(RED, K.LAC); lathe(tb, [[0.25, 0], [0.24, h - 0.55]], sx * xc, yb + 0.55, zp, { seg: 14 }); M.rond(sx * xc, zp, 0.48); }
        paint(RED2, K.LAC); box(tb, 2 * xc + 1.2, 0.36, 0.42, 0, yb + h - 0.9, zp); box(tb, 2 * xc - 0.5, 0.26, 0.32, 0, yb + h - 2.0, zp);
        paint(GRN, K.POLY); box(tb, 2 * xc + 1.0, 0.12, 0.44, 0, yb + h - 0.66, zp);
        paint(DKW, K.LAC); box(tb, 1.5, 0.84, 0.12, 0, yb + h - 1.45, zp); paint([0.55, 0.40, 0.08], K.GILT); box(tb, 1.3, 0.66, 0.135, 0, yb + h - 1.45, zp);
        S.M = M4(0, 0, zp, 0, 0, 0); S.tag = 'portique'; roof(2 * xc + 2.6, 1.9, 0.9, yb + h - 0.5, { lift: 1.25, ov: 0.6 }); S.M = new THREE.Matrix4(); S.tag = 'dojo';
        M.pose('portique', 0, yb, zp, 0.5, { enterre: 0.05 }); }
      prog(0.2); await tick();

/*INCLURE decor.js*/

      G.info.chateau = { murs: M.murs.length, ronds: M.ronds.length, sols: M.sols.length, feux: M.feux.length };
    }
    const A = (x, y, z) => new THREE.Vector3(x, y, z);
