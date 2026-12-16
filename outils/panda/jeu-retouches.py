#!/usr/bin/env python3
"""Panda Fighter : jeu.js du Château des Érables, plus quelques appels au panda (Panda, défini dans perso.js).

    python3 outils/panda/jeu-retouches.py <outils/chateau/jeu.js> <sortie.js>

Chaque retouche doit se trouver exactement une fois dans jeu.js, sinon la fabrication s'arrête (comme les RETOUCHES du moteur).
Le jeu du château reste le même pour tous les autres mondes : on n'écrit que dans la copie.
"""
import sys

RETOUCHES = [
    # le panda reçoit ce qu'il lui faut pour bouger lui-même (grimper, monter à l'échelle, frapper en avançant) : le joueur, les commandes,
    # la marche qui bute sur les murs (avancer), le sol, les sons, les messages. (Fonctions fléchées : dire et Son sont définis plus bas.)
    ("  function bouger(dt) {\n    if (vol) return voler(dt);\n    if (nage) return nager(dt);\n",
     "  Panda.lier({ J, C, M, avancer: (dx, dz) => avancer(dx, dz), solJ: (x, z, y, p) => solJ(x, z, y, p), libre: (x, z, y) => libre(x, z, y), PAS, YEUX, dire: (t, s) => dire(t, s), son: () => Son, vue: () => vue, mode: () => mode });\n"
     "  function bouger(dt) {\n    if (vol) return voler(dt);\n    if (nage) return nager(dt);\n    if (Panda.bouger(dt)) return;\n"),
    # pendant une attaque, une danse, une pause assise : le joueur ne marche pas (le panda finit son geste ; une poussée du manche l'arrête)
    ("    let av = clamp(k('KeyW') + k('ArrowUp') - k('KeyS') - k('ArrowDown') + C.my + P.ay, -1, 1), cote = clamp(k('KeyD') - k('KeyA') + C.mx + P.ax, -1, 1);\n    const nrm",
     "    let av = clamp(k('KeyW') + k('ArrowUp') - k('KeyS') - k('ArrowDown') + C.my + P.ay, -1, 1), cote = clamp(k('KeyD') - k('KeyA') + C.mx + P.ax, -1, 1);\n    if (Panda.fige(av, cote)) { av = 0; cote = 0; }\n    const nrm"),
    # le saut : seulement quand le panda est libre (pas pendant un coup)
    ("if ((k('Space') || C.saut || P.saut) && J.vy <= 0) { J.vy = 5.0;", "if ((k('Space') || C.saut || C.sautTape || P.saut) && J.vy <= 0 && Panda.peutSauter()) { C.sautTape = false; J.vy = 5.4;"),
    # un toucher très bref du bouton de saut (appui et lâcher dans la même image) n'est plus perdu : il est gardé jusqu'au prochain saut possible
    ("C.saut = v; b.classList.toggle('tenu', v); }", "C.saut = v; if (v) C.sautTape = true; b.classList.toggle('tenu', v); }"),
    # la vignette du héros (réglages) : celle du panda est dans jeux/panda-fighter/
    ("im.src = 'chateau/mini-' + m + '.jpg';", "im.src = (m === 'panda' ? 'panda-fighter/mini-' : 'chateau/mini-') + m + '.jpg';", 1),
    # les touches du panda : F frapper, E agir (prendre, grimper, s'asseoir), R danser, T changer d'objet, 1 2 3 mains vides / sabre / éventail
    ("C.touches.add(e.code); if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();",
     "C.touches.add(e.code); if (!e.repeat) Panda.touche(e.code); if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();"),
    # une grande chute : le panda tombe (Knock_Down) ; l'atterrissage est dit au panda
    ("if (J.pieds <= f && J.vy <= 0) { Son.pose(Math.min(1, -J.vy / 9));", "if (J.pieds <= f && J.vy <= 0) { Panda.pose(-J.vy); Son.pose(Math.min(1, -J.vy / 9));"),
    # la caméra commence un peu plus loin : on voit le panda en entier
    ("let vue = 2, recul = RECULS[0];", "let vue = 2, recul = RECULS[1];"),
]

src = open(sys.argv[1], encoding="utf-8").read()
for r in RETOUCHES:
    avant, apres, attendu = (r + (1,))[:3]
    n = src.count(avant)
    if n != attendu:
        sys.exit(f"jeu-retouches : retouche introuvable ({n} fois) : {avant[:90]!r}")
    src = src.replace(avant, apres)
open(sys.argv[2], "w", encoding="utf-8").write(src)
