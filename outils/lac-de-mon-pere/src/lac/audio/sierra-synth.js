// Synthèse de l'eau de Sierra Water (Rehan, https://patch.gg/rehan/sierra-water, commit f154e614c21097bb628c3a3f6ab4616e44db8ed8),
// code sous licence MIT (voir src/sierra/LICENSE), conception sonore sous licence CC BY 4.0 : « Sierra Water by Rehan ».
// Extrait de src/audio.js de Sierra Water (lignes 13-43, 103-207 : makeBuffer, ring, impact, rain, band, bubbles),
// corps des fonctions inchangés ; seuls changent : `export` devant chaque fonction, les imports, et sing() (non repris : voir voices.js).
// Rien d'enregistré : tout est calculé à l'ouverture. Le moteur du canot, la chute, le tourbillon et la banque CC0 ne sont pas repris.
import { rand } from '../../sierra/world.js'

export const TAU = 2 * Math.PI

// (Chez Sierra, ce bus recevait aussi des enregistrements CC0 du lac et de la pagaie : ici il n'y en a aucun.)
// Sustained layers use unit RMS. One-shot impacts are peak normalized.
export function makeBuffer(ac, seconds, fill, rate = ac.sampleRate, transient = false) {
  const buffer = ac.createBuffer(1, Math.round(rate * seconds), rate)
  const a = buffer.getChannelData(0)
  fill(a, rate)
  let power = 0, peak = 0
  for (let i = 0; i < a.length; i++) {
    power += a[i] * a[i]
    peak = Math.max(peak, Math.abs(a[i]))
  }
  const gain = transient ? 1 / Math.max(.0001, peak) : Math.sqrt(a.length / Math.max(power, 1e-6))
  for (let i = 0; i < a.length; i++) a[i] *= gain
  return buffer
}

// A finite packet of damped pressure oscillations. Recurrence avoids
// evaluating trig functions for every sample during the initial bake.
export function ring(a, rate, start, hz, seconds, amplitude, loop = false) {
  const omega = TAU * hz / rate, damping = Math.exp(-1 / (seconds * rate))
  const pole = 2 * Math.cos(omega)
  let prev = -Math.sin(omega), current = 0
  const n = Math.min(Math.ceil(5 * seconds * rate), loop ? a.length : a.length - start)
  for (let i = 0; i < n; i++) {
    const j = start + i
    a[j >= a.length ? j - a.length : j] += amplitude * current
    const next = pole * current - prev
    prev = current
    current = next
    amplitude *= damping
  }
}


// An impact first displaces the surface with a soft thud. A spray of
// bubbles and smaller delayed impacts follows it back into the water.
export function impact(ac, random, kind) {
  const fine = kind === 'drops', slow = kind === 'lap'
  const seconds = fine ? .41 : slow ? .79 : .48
  return makeBuffer(ac, seconds, (a, rate) => {
    if (!fine) {
      let hiss = 0, low = 0
      const attack = slow ? .081 : .008
      for (let i = 0; i < a.length; i++) {
        const t = i / rate
        const shape = Math.min(1, t / attack) * (1 - t / seconds) ** 4
        hiss += (random() * 2 - 1 - hiss) * (slow ? .29 : .48)
        low += (hiss - low) * .04
        a[i] = shape * (.88 * hiss + 2.7 * low)
      }
      ring(a, rate, Math.floor(rate * attack), 132 + 101 * random(), .018, .27)
    }
    const count = fine ? 11 : slow ? 74 : 52
    for (let i = 0; i < count; i++) {
      const t = random() ** 2
      const start = Math.floor(t * rate * seconds * .76)
      const pitch = (fine ? 970 : 370) * 4.7 ** random()
      const strength = (.16 + .62 * random()) * (1 - .67 * t)
      ring(a, rate, start, pitch, .0012 + random() * .0034, strength * (fine ? .88 : .6))
    }
    // Taper both ends to prevent clicks at steep playback rates.
    for (let i = 0; i < .003 * rate; i++) {
      a[i] *= i / (.003 * rate)
      a[a.length - 1 - i] *= i / (.003 * rate)
    }
  }, Math.min(ac.sampleRate, 24000), true)
}

export function rain(ac, random) {
  // Small bright water impacts interspersed with duller taps on foliage.
  return makeBuffer(ac, 5.71, (a, rate) => {
    for (let n = 0; n < 4180; n++) {
      const i = Math.floor(random() * a.length)
      const f = 850 + 3900 * random()
      const gain = .12 + random() ** 4
      const length = Math.ceil(rate * (.0013 + random() * .007))
      let y = 0
      for (let j = 0; j < length; j++) {
        y += (random() * 2 - 1 - y) * .62
        a[(i + j) % a.length] += gain * y * (1 - j / length) ** 2
      }
      if (n % 3 === 0) ring(a, rate, i, f, .0024, gain * .29, true)
    }
  }, Math.min(ac.sampleRate, 24000))
}

// Difference of low-pass filters, from sub-bass in the plunge basin to the broad hiss
// at a breaker. Run in once over the end of the buffer to close the loop seamlessly.
export function band(ac, random, lo, hi, feedback = 0) {
  return makeBuffer(ac, 4.15, (a, rate) => {
    const k1 = 1 - Math.exp(-TAU * lo / rate), k2 = 1 - Math.exp(-TAU * hi / rate)
    let b = 0, c = 0
    for (let i = 0; i < a.length; i++) a[i] = random() * 2 - 1
    for (let i = -Math.floor(rate * .07); i < a.length; i++) {
      // Modest positive feedback rounds out the broad resonance of
      // aerated water without turning up the octave above it.
      const v = a[i < 0 ? i + a.length : i] + feedback * (c - b)
      b += (v - b) * k1
      c += (v - c) * k2
      if (i >= 0) a[i] = c - b
    }
  }, Math.min(ac.sampleRate, 24000))
}

// Populations of resonating, entrained air bubbles. Minnaert's approximation at
// one atmosphere is about 3.26 kHz for a 1 mm bubble. Smaller bubbles damp faster.
export function bubbles(ac, random) {
  return makeBuffer(ac, 5.21, (a, rate) => {
    // Short individual resonances ride on a lower collective pressure
    // pulse. Keep the energy of pocket closures in bins of eight samples.
    const cloud = new Float32Array(Math.ceil(a.length / 8))
    for (let j = 0; j < 820; j++) {
      const t0 = Math.floor(random() * a.length)
      const radiusMM = .65 * Math.pow(15, random())
      const decay = (.00065 + .00084 * random()) * Math.sqrt(radiusMM)
      const power = random() ** 2.5
      ring(a, rate, t0, 3260 / radiusMM, decay, .36 * power, true)
      cloud[t0 >> 3] += power * radiusMM
    }
    // A short broadband pressure burst for the whole cloud. Advance once
    // through the tail before time zero to close the loop at both filters.
    const warm = Math.round(rate * .21)
    const decay = Math.exp(-1 / (rate * .021))
    const low = 1 - Math.exp(-TAU * 65 / rate), high = 1 - Math.exp(-TAU * 300 / rate)
    let flow = rand(81933), energy = 0, envelope = 0, y = 0, slow = 0, burst = 0
    for (let i = -warm; i < a.length; i++) {
      if (i === a.length - warm) flow = rand(81933)
      const j = i < 0 ? i + a.length : i
      energy *= decay
      if (!(j & 7)) energy += cloud[j >> 3]
      envelope += (energy - envelope) * .019
      y += (flow() * 2 - 1 - y) * high
      slow += (y - slow) * low
      burst += (y - slow - burst) * .092
      if (i >= 0) a[i] += burst * envelope
    }
  }, Math.min(ac.sampleRate, 22050))
}

