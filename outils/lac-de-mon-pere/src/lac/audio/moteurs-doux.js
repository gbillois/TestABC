// Deux boucles de propulsion douce, synthétisées (aucun enregistrement) :
//  - le moteur électrique de la Louisette : sifflement du moteur à aimants (fondamentale et harmoniques de commutation),
//    ronronnement de l'engrenage, petit souffle de l'hélice ; on change la vitesse de lecture avec la puissance ;
//  - le pédalo : une roue à aubes qui tourne (six pales qui entrent dans l'eau à chaque tour, chacune un « floc » suivi de
//    gouttes), le cliquetis du pédalier et le grincement du plastique, sur un tour de pédalier d'une seconde.

export function electricMotor(ac, random) {
  const n = 2 * ac.sampleRate, buffer = ac.createBuffer(1, n, ac.sampleRate), out = buffer.getChannelData(0);
  const tau = Math.PI * 2;
  let low = 0, band = 0, mean = 0;
  for (let i = 0; i < n; i++) {
    const t = i / ac.sampleRate, u = i / n;
    // 2 s de boucle : fréquences entières sur 2 s pour boucler sans couture.
    const f0 = 410, whine = .32 * Math.sin(tau * f0 * t) + .14 * Math.sin(tau * 2 * f0 * t + .4) + .06 * Math.sin(tau * 6 * f0 * t);
    const gear = .1 * Math.sin(tau * 63 * t) * (.6 + .4 * Math.sin(tau * 9 * t));
    const noise = 2 * random() - 1;
    low += .02 * (noise - low); band += .25 * (noise - band);
    const wash = (band - low) * .5 * Math.min(1, u * 80, (1 - u) * 80);
    out[i] = .5 * (whine + gear + wash);
    mean += out[i] / n;
  }
  for (let i = 0; i < n; i++) out[i] -= mean;
  return buffer;
}

export function paddleWheel(ac, random) {
  const n = ac.sampleRate, buffer = ac.createBuffer(1, n, ac.sampleRate), out = buffer.getChannelData(0);
  const sr = ac.sampleRate;
  let lp = 0;
  // six pales par tour, un peu irrégulières
  for (let k = 0; k < 6; k++) {
    const start = Math.floor((k / 6 + .01 * random()) * n);
    const len = Math.floor(.13 * sr), level = .55 + .3 * random();
    for (let j = 0; j < len; j++) {
      const i = (start + j) % n, e = Math.exp(-j / (.028 * sr)) * (1 - Math.exp(-j / (.002 * sr)));
      const noise = 2 * random() - 1;
      lp += .35 * (noise - lp);
      out[i] += level * e * (lp * .9 + .25 * Math.sin(2 * Math.PI * (180 + 90 * random()) * j / sr));
      // gouttes qui retombent de la pale qui sort de l'eau
      if (random() < .0009) for (let d = 0; d < sr * .012; d++) { const ii = (i + Math.floor(.05 * sr) + d) % n; out[ii] += .22 * Math.exp(-d / (.003 * sr)) * Math.sin(2 * Math.PI * (900 + 700 * random()) * d / sr); }
    }
  }
  // cliquetis du pédalier (deux par tour) et grincement du plastique
  for (const at of [.24, .74]) {
    const s0 = Math.floor(at * n);
    for (let d = 0; d < sr * .02; d++) out[(s0 + d) % n] += .16 * Math.exp(-d / (.003 * sr)) * Math.sin(2 * Math.PI * 2300 * d / sr);
    for (let d = 0; d < sr * .09; d++) out[(s0 + Math.floor(.05 * sr) + d) % n] += .05 * Math.sin(2 * Math.PI * (340 + 60 * Math.sin(d / sr * 40)) * d / sr) * Math.sin(Math.PI * d / (sr * .09));
  }
  let mean = 0;
  for (let i = 0; i < n; i++) mean += out[i] / n;
  for (let i = 0; i < n; i++) out[i] = Math.tanh((out[i] - mean) * 1.2) * .8;
  return buffer;
}
