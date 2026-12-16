// Les voix du lac, toutes calculées (aucun enregistrement) : oiseaux, grenouilles, crapauds, grillons,
// drisses de la base de voile, voile qui faseye, bruissement des roseaux.
// Espèces : celles que le rapport du Refuge LPO du lac de Vesoul-Vaivre (IPA d'avril et mai 2008) donne
// comme les plus fréquentes ou les plus abondantes : Gallinule poule d'eau, Héron cendré (colonie sur l'île),
// Canard colvert, Pinson des arbres, Fauvette à tête noire, Merle noir, Rossignol philomèle, Martinet noir ;
// « grenouilles, crapauds » (12 espèces d'amphibiens et reptiles). Les grillons ne sont pas cités par la LPO (À vérifier).
// Les formes des chants (durées, hauteurs, rythmes) sont des valeurs de guides d'ornithologie, simplifiées (À vérifier
// à l'oreille). Méthode reprise de sing() de Sierra Water (Rehan, MIT) : phrases de notes à enveloppe sin², tables de
// sons cuites une fois par makeBuffer() et ring() (sierra-synth.js).
import { makeBuffer, ring, TAU } from './sierra-synth.js'

const birdRate = ac => Math.min(ac.sampleRate, 32000)
const bell = t => Math.sin(Math.PI * t) ** 2

// Une note : fréquence f(t) et enveloppe env(t), t de 0 à 1 ; partiels harmoniques sous Nyquist seulement.
function note(a, rate, t0, dur, f, env, partials = [1], am = null) {
  const s = Math.floor(t0 * rate), n = Math.floor(dur * rate)
  let ph = 0
  for (let i = 0; i < n && s + i < a.length; i++) {
    const t = i / n, hz = f(t)
    ph += TAU * hz / rate
    let v = 0
    for (let k = 0; k < partials.length; k++) {
      if ((k + 1) * hz > rate * .45) break
      v += partials[k] * Math.sin((k + 1) * ph)
    }
    a[s + i] += env(t) * v * (am ? am(i / rate) : 1)
  }
}
const glide = (f0, f1) => t => f0 * Math.pow(f1 / f0, t)
const attackDecay = (att, pow = 1.5) => t => Math.min(1, t / att) * (1 - t) ** pow

// Gallinule poule d'eau : « kurrouk » rauque (roulé puis bref), ou « kittik ».
export function moorhen(ac, random) {
  const kittick = random() < .3
  return makeBuffer(ac, kittick ? .3 : .42, (a, rate) => {
    if (kittick) {
      for (const t0 of [0, .13]) note(a, rate, .01 + t0, .05, glide(1550, 1250), attackDecay(.08, 1.2), [1, .5, .25])
      return
    }
    const f0 = 880 + 180 * random(), roll = 45 + 20 * random()
    note(a, rate, .01, .2, t => f0 * (1 + .12 * Math.sin(Math.PI * t) - .05 * t), attackDecay(.05, .6),
      [1, .8, .6, .45, .3, .2], s => .3 + .7 * Math.abs(Math.sin(Math.PI * roll * s)) ** 3)
    note(a, rate, .25, .1, glide(f0 * 1.05, f0 * .85), attackDecay(.1, 1.5), [1, .6, .3])
  }, birdRate(ac), true)
}

// Canard colvert (cane) : série de « couac » nasaux qui décroissent.
export function mallard(ac, random) {
  const n = 3 + Math.floor(random() * 4), gap = .26 + .06 * random(), f0 = 230 + 40 * random()
  const formant = hz => Math.exp(-(((hz - 1100) / 380) ** 2)) + .6 * Math.exp(-(((hz - 2400) / 520) ** 2)) + .08
  const partials = Array.from({ length: 18 }, (_, k) => formant((k + 1) * f0) / Math.sqrt(k + 1))
  return makeBuffer(ac, n * gap + .25, (a, rate) => {
    for (let q = 0; q < n; q++) {
      const level = 1 - .55 * q / n, dur = .16 + .05 * random() - .015 * q
      note(a, rate, .01 + q * gap, dur, t => f0 * (1 + .08 * Math.min(1, t / .2) - .14 * Math.max(0, t - .2)) * (1 - .03 * q),
        t => level * Math.min(1, t / .06) * (1 - t) ** .8, partials, s => 1 + .25 * Math.sin(TAU * 31 * s))
    }
  }, birdRate(ac), true)
}

// Héron cendré : « fraank » rauque et grave (voix irrégulière, sous-harmonique), ou claquements de bec au nid.
export function heron(ac, random) {
  if (random() < .3) {
    const n = 12 + Math.floor(random() * 9), rate0 = 11 + 3 * random()
    return makeBuffer(ac, n / rate0 + .1, (a, rate) => {
      for (let i = 0; i < n; i++) {
        const s = Math.floor((i / rate0 + .004 * random()) * rate), env = Math.sin(Math.PI * (i + .5) / n) ** .7
        ring(a, rate, s, 1700 + 500 * random(), .006, env)
        ring(a, rate, s, 620 + 80 * random(), .011, .6 * env)
      }
    }, birdRate(ac), true)
  }
  const dur = .42 + .2 * random(), f0 = 280 + 60 * random()
  return makeBuffer(ac, dur + .05, (a, rate) => {
    const n = Math.floor(dur * rate)
    let ph = 0, jit = 0, rasp = 0
    for (let i = 0; i < n; i++) {
      const t = i / n
      jit += (random() * 2 - 1 - jit) * .002
      const hz = f0 * (1 + .1 * Math.sin(Math.PI * t) - .12 * t) * (1 + 1.6 * jit)
      ph += TAU * hz / rate
      let v = 0
      for (let k = 1; k <= 14 && k * hz < rate * .45; k++) {
        const fk = k * hz
        v += Math.sin(k * ph) * (Math.exp(-(((fk - 900) / 420) ** 2)) + .7 * Math.exp(-(((fk - 2000) / 600) ** 2)) + .1) / Math.sqrt(k)
      }
      rasp += (random() * 2 - 1 - rasp) * .5
      const env = Math.min(1, t / .07) * (1 - t) ** .7
      a[i] = env * (v * (.65 + .35 * Math.sin(ph / 2)) + .5 * rasp * (.5 + .5 * Math.sin(ph)))
    }
  }, birdRate(ac), true)
}

// Pinson des arbres : deux phrases descendantes qui accélèrent, puis la fioriture finale.
export function chaffinch(ac, random) {
  return makeBuffer(ac, 2.4, (a, rate) => {
    let t = .02
    const n1 = 4 + Math.floor(random() * 3), n2 = 3 + Math.floor(random() * 3)
    for (let i = 0; i < n1; i++, t += .115) {
      const fs = 6000 - 1100 * i / n1
      note(a, rate, t, .06, glide(fs, fs * .78), bell, [1, .12])
    }
    for (let i = 0; i < n2; i++, t += .075) {
      const fs = 4300 - 500 * i / n2
      note(a, rate, t, .05, glide(fs, fs * .85), bell, [1, .1])
    }
    note(a, rate, t + .02, .2, glide(5600, 2500), t2 => Math.min(1, t2 / .1) * (1 - t2) ** .5, [1, .15])
    note(a, rate, t + .24, .09, u => 2800 + 800 * Math.sin(Math.PI * u), bell, [1, .1])
  }, birdRate(ac), true)
}

// Fauvette à tête noire : babil rapide et faible, puis strophe flûtée et forte.
export function blackcap(ac, random) {
  return makeBuffer(ac, 2.6, (a, rate) => {
    let t = .02
    const m = 14 + Math.floor(random() * 7)
    for (let i = 0; i < m; i++) {
      const d = .03 + .04 * random(), f = 2500 + 3500 * random()
      note(a, rate, t, d, glide(f, f * (.7 + .7 * random())), u => .35 * bell(u), [1, .1])
      t += d + .01 + .02 * random()
    }
    const flute = [2400, 3000, 2700, 3400, 2900, 3200]
    const n = 4 + Math.floor(random() * 3)
    for (let i = 0; i < n; i++, t += .16) {
      const f = flute[(i + Math.floor(random() * 3)) % flute.length]
      note(a, rate, t, .12, u => f * (1 + .06 * u) * (1 + .03 * Math.sin(TAU * 3 * u)), bell, [1, .08])
    }
  }, birdRate(ac), true)
}

// Merle noir : notes flûtées graves et glissées, finies par un gazouillis aigu et faible.
export function blackbird(ac, random) {
  return makeBuffer(ac, 2.4, (a, rate) => {
    let t = .02
    const n = 3 + Math.floor(random() * 3)
    for (let i = 0; i < n; i++) {
      const d = .2 + .15 * random(), f0 = 1700 + 1000 * random(), f1 = 1700 + 1000 * random()
      note(a, rate, t, d, u => (f0 + (f1 - f0) * u) * (1 + .1 * Math.sin(Math.PI * u)) * (1 + .015 * Math.sin(TAU * 6 * u)),
        u => Math.min(1, u / .15) * (1 - u) ** .6, [1, .15, .05])
      t += d + .04 + .05 * random()
    }
    const m = 4 + Math.floor(random() * 5)
    for (let i = 0; i < m; i++, t += .045) {
      const f = 5000 + 2500 * random()
      note(a, rate, t, .03, glide(f, f * .8), u => .3 * bell(u), [1])
    }
  }, birdRate(ac), true)
}

// Rossignol philomèle : « tchouk » répétés, « piou » en crescendo, trille.
export function nightingale(ac, random) {
  return makeBuffer(ac, 2.6, (a, rate) => {
    let t = .02
    const parts = [0, 1, 2].sort(() => random() - .5).slice(0, 2)
    for (const p of parts) {
      if (p === 0) {
        for (let i = 0; i < 4 + Math.floor(random() * 3); i++, t += .11) {
          ring(a, rate, Math.floor(t * rate), 2200 + 200 * random(), .004, .7)
          note(a, rate, t + .004, .03, glide(1500, 1200), attackDecay(.1, 2), [1, .3])
        }
      } else if (p === 1) {
        const n = 5 + Math.floor(random() * 4), f = 1400 + 300 * random()
        for (let i = 0; i < n; i++, t += .19) note(a, rate, t, .12, glide(f, f * .93), u => (.2 + .8 * i / n) * bell(u), [1, .05])
      } else {
        const hi = 3300 + 500 * random(), lo = hi * .8
        for (let i = 0; i < 10; i++, t += .04) note(a, rate, t, .03, i % 2 ? glide(lo, lo * .9) : glide(hi, hi * .9), bell, [1, .1])
      }
      t += .12
    }
  }, birdRate(ac), true)
}

// Martinet noir : cri strident et grésillant, un peu descendant (l'oiseau passe).
export function swift(ac, random) {
  const dur = .5 + .4 * random(), f0 = 2100 + 500 * random(), buzz = 45 + 20 * random()
  return makeBuffer(ac, dur + .03, (a, rate) => {
    note(a, rate, .01, dur, u => f0 * (1 - .1 * u), u => Math.min(1, u / .08) * (1 - u) ** .6, [.3, 1, .8, .45],
      s => .35 + .65 * (Math.sin(TAU * buzz * s) > 0 ? 1 : .2))
  }, birdRate(ac), true)
}

// Grenouille verte : « rérérék », trains d'impulsions courtes ; ou crapaud commun : « ouk » doux et espacés.
export function frog(ac, random) {
  if (random() < .35) {
    const n = 3 + Math.floor(random() * 2), f = 600 + 120 * random()
    return makeBuffer(ac, n * .5, (a, rate) => {
      for (let i = 0; i < n; i++) note(a, rate, .01 + i * .5, .11, glide(f, f * .92), attackDecay(.15, 1), [1, .35, .1],
        s => .6 + .4 * Math.sin(TAU * 38 * s))
    }, birdRate(ac), true)
  }
  const dur = .7 + .7 * random(), pr = 20 + 15 * random(), f = 1100 + 500 * random()
  return makeBuffer(ac, dur + .05, (a, rate) => {
    let t = .01
    while (t < dur) {
      const u = t / dur, env = Math.sin(Math.PI * u) ** .7
      note(a, rate, t, .01, () => f, attackDecay(.2, 2), [1, .6, .4].map(x => x * env))
      ring(a, rate, Math.floor(t * rate), 420, .004, .5 * env)
      t += 1 / (pr * (1 + .3 * u))
    }
  }, birdRate(ac), true)
}

// Grillon : boucle de stridulations (3 ou 4 syllabes de 18 ms vers 4,6 kHz, toutes les 0,3 à 0,45 s), en RMS unité.
export function crickets(ac, random) {
  const f = 4400 + 400 * random(), period = .3 + .15 * random()
  return makeBuffer(ac, 4.3, (a, rate) => {
    for (let t = .05; t < 4.2; t += period * (.92 + .16 * random())) {
      const syl = 3 + (random() < .5 ? 1 : 0)
      for (let k = 0; k < syl; k++) note(a, rate, t + k * .033, .018, () => f, u => Math.sin(Math.PI * u) ** .5, [1, .05])
    }
  }, birdRate(ac))
}

// Drisse contre un mât en aluminium : tube libre (rapports 1 ; 2,76 ; 5,40 ; 8,93), clic du mousqueton.
export function halyard(ac, random) {
  const f = 900 + 500 * random()
  return makeBuffer(ac, .9, (a, rate) => {
    const r = [1, 2.756, 5.404, 8.933], amp = [1, .6, .35, .2], dec = [.32, .17, .085, .045]
    for (let k = 0; k < 4; k++) if (f * r[k] < rate * .45) ring(a, rate, 0, f * r[k], dec[k] * (.8 + .4 * random()), amp[k])
    ring(a, rate, 0, 3800 + 800 * random(), .0009, .5)
    let y = 0
    for (let i = 0; i < .012 * rate; i++) { y += (random() * 2 - 1 - y) * .2; a[i] += .6 * y * (1 - i / (.012 * rate)) }
  }, birdRate(ac), true)
}

// Voile qui faseye : claquements de toile irréguliers (bruit filtré et choc grave), en boucle, RMS unité.
export function flog(ac, random) {
  return makeBuffer(ac, 3.3, (a, rate) => {
    for (let t = .01; t < 3.2; t += .07 + .14 * random()) {
      const s = Math.floor(t * rate), n = Math.floor((.025 + .045 * random()) * rate), g = .4 + .6 * random()
      let y = 0
      for (let i = 0; i < n && s + i < a.length; i++) { y += (random() * 2 - 1 - y) * .28; a[s + i] += g * y * (1 - i / n) ** 2 }
      ring(a, rate, s, 140 + 80 * random(), .02, .5 * g)
    }
  }, Math.min(ac.sampleRate, 24000))
}

// Roseaux et feuilles sèches : une pluie de petits froissements (grains de bruit clair), en boucle, RMS unité.
export function rustle(ac, random) {
  return makeBuffer(ac, 4.2, (a, rate) => {
    for (let n = 0; n < 7000; n++) {
      const i = Math.floor(random() * a.length), len = Math.ceil(rate * (.002 + .006 * random())), g = .1 + random() ** 3
      let y = 0, z = 0
      for (let j = 0; j < len; j++) {
        y += (random() * 2 - 1 - y) * .9
        z += (y - z) * .25
        a[(i + j) % a.length] += g * (y - z) * (1 - j / len) ** 2
      }
    }
  }, Math.min(ac.sampleRate, 24000))
}
