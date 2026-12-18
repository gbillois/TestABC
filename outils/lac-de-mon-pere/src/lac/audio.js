// Le son du lac, tout en code (aucun enregistrement, aucun fichier son).
// Moteur adapté de src/audio.js de Sierra Water (Rehan, https://patch.gg/rehan/sierra-water, commit f154e61 ; code MIT,
// conception sonore CC BY 4.0 : « Sierra Water by Rehan ») : sortie (limiteur doux, deux réflexions), couches en boucle
// réveillées à la demande (layer, wake, mix), sons ponctuels (hit), position par les axes de la caméra (locate),
// feuillage selon le vent (environment), clapotis sur la rive (ripples). Les tables de sons de l'eau sont celles de Sierra
// (audio/sierra-synth.js) ; les coups de clapot contre la coque viennent de sa pagaie (audio/paddle-sound.js, copie exacte).
// Retiré : la chute, le tourbillon, le moteur, la banque d'enregistrements CC0 (lake-sounds.mp3) : le lac de Vesoul est plat.
// Ajouté pour le lac : rive réelle (IGN), roselières, arbres du LiDAR, drisses de la base de voile, Caravelle,
// et les voix des espèces du rapport LPO (audio/voices.js), selon la saison, l'heure et la nuit.
import { clamp, smooth, rand, noise } from '../sierra/world.js'
import { impact, rain, band, bubbles } from './audio/sierra-synth.js'
import { outboard } from './audio/outboard.js'
import { electricMotor, paddleWheel } from './audio/moteurs-doux.js'
import { makePaddleBank } from './audio/paddle-sound.js'
import * as V from './audio/voices.js'
import { SKIES } from './weather.js'

// Roselières : les mêmes taches que createReeds() de props.js (photos et orthophoto).
const REED_BEDS = [
  { x: -692, z: -470, r: 40, w: 1 }, { x: -702, z: -432, r: 20, w: .5 },
  { x: -368, z: 287, r: 45, w: 1 }, { x: -330, z: 300, r: 60, w: .5 },
  { x: -391, z: -585, r: 110, w: .9 },
]
// Parc à dériveurs de la base de voile (mâts et drisses), d'après la vue « basevoile » (À vérifier sur l'orthophoto).
const MASTS = { x: -662, z: -322, r: 13 }

// Saison : m = mois de 0 (1er janvier) à 12. bump(a, b) vaut 1 entre a et b, avec des rampes d'environ deux semaines.
const bump = (m, a, b) => smooth(a - .4, a + .4, m) * (1 - smooth(b - .4, b + .4, m))
const near = (h, c, w) => Math.exp(-(((h - c) / w) ** 2))

// Espèces : habitat, période de chant (mois), heures, cadence moyenne (s), niveau de crête à 12 m.
// Périodes d'après les guides d'ornithologie (À vérifier) ; espèces d'après le rapport LPO du lac.
const SPECIES = [
  { id: 'gallinule', make: V.moorhen, habitat: 'reeds', every: 16, level: .07,
    act: c => (.7 + .3 * bump(c.m, 2.5, 7)) * (.8 - .2 * c.night) },
  { id: 'colvert', make: V.mallard, habitat: 'water', every: 22, level: .06,
    act: c => (1 - .6 * c.night) },
  { id: 'heron', make: V.heron, habitat: 'island', every: 26, level: .06, ref: 20,
    act: c => (.45 + .55 * bump(c.m, 1.5, 6)) * (.3 + .6 * (c.dawn + c.dusk) + .3 * c.night) },
  { id: 'pinson', make: V.chaffinch, habitat: 'trees', every: 9, level: .055, perch: true,
    act: c => bump(c.m, 1.6, 6.5) * c.day * (.6 + .6 * c.dawn) },
  { id: 'fauvette', make: V.blackcap, habitat: 'trees', every: 11, level: .055, perch: true,
    act: c => bump(c.m, 3.2, 7) * c.day * (.6 + .6 * c.dawn) },
  { id: 'merle', make: V.blackbird, habitat: 'trees', every: 13, level: .055, perch: true,
    act: c => bump(c.m, 2, 6.8) * (.25 * c.day + .9 * (c.dawn + c.dusk)) },
  { id: 'rossignol', make: V.nightingale, habitat: 'shrubs', every: 6, level: .05, perch: true,
    act: c => bump(c.m, 3.5, 5.8) * (.25 * c.day + c.night) },
  { id: 'martinet', make: V.swift, habitat: 'sky', every: 7, level: .03, group: [3, 6],
    act: c => bump(c.m, 4, 7.2) * (near(c.h, 20.3, 1.5) + .35 * near(c.h, 8, 1.5)) * (1 - c.night) },
  { id: 'grenouille', make: V.frog, habitat: 'reeds', every: 4, level: .03,
    act: c => bump(c.m, 2.2, 7) * (c.night + .5 * c.dusk + .15 * c.day * bump(c.m, 4.5, 7)) },
]

// Géographie des sons : la vraie rive (contour officiel et île), les roselières, les arbres du LiDAR.
function createPlaces(data) {
  const lake = data.meta.lake, islands = lake.islands || []
  const rings = [lake.outline, ...islands]
  const pts = []
  for (const r of rings) for (let i = 0; i < r.length; i++) {
    const [ax, az] = r[i], [bx, bz] = r[(i + 1) % r.length]
    const m = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / 4))
    for (let k = 0; k < m; k++) pts.push(ax + (bx - ax) * k / m, az + (bz - az) * k / m)
  }
  const inside = (x, z, poly) => {
    let c = false
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i], [xj, zj] = poly[j]
      if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c
    }
    return c
  }
  const island = islands[0] ? islands[0].reduce((s, [x, z]) => [s[0] + x / islands[0].length, s[1] + z / islands[0].length], [0, 0]) : null
  const reeds = (x, z) => {
    let w = 0
    for (const b of REED_BEDS) w += b.w * Math.exp(-((x - b.x) ** 2 + (z - b.z) ** 2) / (2 * b.r * b.r))
    return w
  }
  const cell = 25, grid = new Map()
  let treesReady = false
  function addTrees(list) {
    for (const [x, z, h, , kind] of list) {
      const key = Math.floor(x / cell) + ',' + Math.floor(z / cell)
      if (!grid.has(key)) grid.set(key, [])
      grid.get(key).push([x, z, h, kind === 1])
    }
    treesReady = true
  }
  function eachTree(x, z, R, fn) {
    const i0 = Math.floor((x - R) / cell), i1 = Math.floor((x + R) / cell)
    const j0 = Math.floor((z - R) / cell), j1 = Math.floor((z + R) / cell)
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const list = grid.get(i + ',' + j)
      if (list) for (const t of list) { const d = Math.hypot(t[0] - x, t[1] - z); if (d < R) fn(t, d) }
    }
  }
  return {
    island, addTrees, get treesReady() { return treesReady },
    onWater: (x, z) => inside(x, z, lake.outline) && !islands.some(p => inside(x, z, p)),
    reeds,
    // Point de rive le plus proche.
    shore(x, z) {
      let best = Infinity, bx = 0, bz = 0
      for (let i = 0; i < pts.length; i += 2) {
        const d = (pts[i] - x) ** 2 + (pts[i + 1] - z) ** 2
        if (d < best) { best = d; bx = pts[i]; bz = pts[i + 1] }
      }
      return { d: Math.sqrt(best), x: bx, z: bz }
    },
    // Un point de rive au hasard dans le rayon R, pondéré par weight(x, z) (tirage par réservoir).
    pickShore(x, z, R, random, weight = () => 1) {
      let total = 0, px = null, pz = null
      for (let i = 0; i < pts.length; i += 2) {
        const d = Math.hypot(pts[i] - x, pts[i + 1] - z)
        if (d > R) continue
        const w = weight(pts[i], pts[i + 1]) / (1 + d / 40)
        if (w <= 0) continue
        total += w
        if (random() * total < w) { px = pts[i]; pz = pts[i + 1] }
      }
      return px === null ? null : [px, pz]
    },
    // Densité de feuillage autour de l'auditeur (arbres pondérés par leur taille et leur distance) ; part des peupliers.
    canopy(x, z) {
      let all = 0, poplar = 0
      eachTree(x, z, 60, (t, d) => {
        const w = Math.min(1, t[2] / 15) / (1 + (d / 14) ** 2)
        all += w
        if (t[3]) poplar += w
      })
      return { all: Math.min(1.5, all / 3), poplar: Math.min(1.5, poplar / 2) }
    },
    pickTree(x, z, R, random) {
      let total = 0, out = null
      eachTree(x, z, R, (t, d) => {
        const w = 1 / (1 + d / 30)
        total += w
        if (random() * total < w) out = t
      })
      return out
    },
  }
}

export function createAudio(data, opts = {}) {
  const solo = opts.solo ? new Set(opts.solo) : null
  const random = rand(496239)
  const places = createPlaces(data)
  let ac, bus, master, enabled = false, wanted = true, last = -1, suspendTimer
  let nextField = 0, nextRipple = 0, nextTap = 0, nextTink = 0, nextSlap = 0, geoClock = -1
  let wetSide=0
  const pools = {}, beds = {}, calls = SPECIES.map(s => ({ ...s, next: 0, pos: null, until: 0 }))
  const geo = { shore: { d: 1e3, x: 0, z: 0 }, onWater: false, reeds: 0, canopy: { all: 0, poplar: 0 } }
  const levels = {}   // dernier gain demandé par couche (pour les mesures)

  if (opts.trees) places.addTrees(opts.trees)
  else if (data.url) fetch(data.url('trees.json')).then(r => r.json()).then(places.addTrees).catch(() => {})

  function fade(param, target, dt = .13) {
    param.setTargetAtTime(target, ac.currentTime, dt)
  }

  // Sierra : output(). Limiteur doux (genou à 0,26) ; deux réflexions sombres. Sur le lac, les rives sont loin :
  // retards allongés (0,19 et 0,31 s au lieu de 0,091 et 0,163) et moins de retour (0,05 et 0,035 au lieu de 0,083 et 0,057).
  function output() {
    bus = ac.createGain()
    master = ac.createGain()
    master.gain.value = 0
    const guard = ac.createWaveShaper()
    const curve = new Float32Array(4097)
    for (let i = 0; i < curve.length; i++) {
      const x = (i - 2048) / 2048, over = Math.abs(x) - .26
      curve[i] = over <= 0 ? x : Math.sign(x) * (.26 + .147 * Math.tanh(over / .147))
    }
    guard.curve = curve
    // Le lac est calme : sans relever le tout, la mesure donnait -48 dBFS par temps calme. +6,8 dB avant le limiteur.
    const trim = ac.createGain()
    trim.gain.value = 2.2
    bus.connect(master)
    master.connect(trim).connect(guard).connect(ac.destination)
    for (const side of [-1, 1]) {
      const delay = ac.createDelay(.5), rolloff = ac.createBiquadFilter()
      const wet = ac.createGain(), pan = ac.createStereoPanner()
      delay.delayTime.value = side < 0 ? .19 : .31
      rolloff.type = 'lowpass'
      rolloff.frequency.value = side < 0 ? 2050 : 1510
      rolloff.Q.value = -3
      wet.gain.value = side < 0 ? .05 : .035
      pan.pan.value = .66 * side
      bus.connect(delay).connect(rolloff).connect(wet).connect(pan).connect(master)
    }
  }

  // Sierra : layer(), wake(), mix() ; une couche porte en plus son nom (group) pour le réglage et les mesures.
  function layer(group, buffer, cutoff) {
    return { group, buffer, cutoff, rate: .88 + .22 * random(),
      startOffset: random() * buffer.duration, phase: random() * 6.283, silent: true }
  }
  function wake(v) {
    const source = ac.createBufferSource(), gain = ac.createGain()
    const pan = ac.createStereoPanner(), filter = ac.createBiquadFilter()
    filter.type = 'lowpass'
    filter.Q.value = -2.8
    filter.frequency.value = v.cutoff
    source.buffer = v.buffer
    source.loop = true
    source.playbackRate.value = v.rate
    gain.gain.value = 0
    source.connect(filter).connect(gain).connect(pan).connect(bus)
    source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect(); pan.disconnect() }
    source.start(0, v.startOffset)
    Object.assign(v, { source, gain, filter, pan })
  }
  function mix(v, volume, pan, cutoff = v.cutoff, rate = v.rate, response = .11) {
    if (solo && !solo.has(v.group)) volume = 0
    if (!Number.isFinite(volume)) volume = 0
    levels[v.group] = Math.max(levels[v.group] || 0, volume)
    const silent = volume < .00001
    if (silent && v.silent) {
      if (v.source && ac.currentTime > v.rest) {
        v.source.stop()
        v.source = v.gain = v.pan = v.filter = null
      }
      return
    }
    if (!v.source) wake(v)
    fade(v.gain.gain, silent ? 0 : volume, response)
    if (silent) {
      v.rest = ac.currentTime + Math.max(1.5, 9 * response)
    } else {
      fade(v.pan.pan, clamp(pan, -.96, .96), Math.min(.075, response))
      fade(v.filter.frequency, clamp(cutoff, 120, ac.sampleRate * .48), response)
      const t = ac.currentTime
      if(v!==beds.pedalier)rate *= 1 + .027 * noise(.67 * t, 31 * v.phase) + .014 * noise(1.79 * t, 91 * v.phase)
      fade(v.source.playbackRate, rate, v.silent ? .009 : response)
    }
    v.silent = silent
  }

  // Sierra : locate(). Projection sur l'axe droit de la caméra (marche aussi caméra roulée, derrière la coque).
  let camera = null
  function locate(x, y, z) {
    const p = camera.position, axes = camera.matrixWorld.elements
    const dx = x - p.x, dy = y - p.y, dz = z - p.z
    const distance = Math.hypot(dx, dy, dz)
    const pan = (dx * axes[0] + dy * axes[1] + dz * axes[2]) / (distance + .35)
    const rear = Math.max(0, (dx * axes[8] + dy * axes[9] + dz * axes[10]) / (distance + 1))
    return { distance, pan, rear }
  }

  // Sierra : hit(), placé dans le monde : retard du son (343 m/s), atténuation, air qui absorbe les aigus.
  function shot(group, buffer, x, y, z, level, o = {}) {
    if (solo && !solo.has(group)) return
    const { distance, pan, rear } = locate(x, y, z)
    const gain = level / Math.hypot(1, distance / (o.ref ?? 12))
    if (!(gain > .0003)) return
    const source = ac.createBufferSource(), g = ac.createGain(), panner = ac.createStereoPanner(), air = ac.createBiquadFilter()
    source.buffer = buffer
    source.playbackRate.value = (o.rate ?? 1) * (o.exact ? 1 : .94 + .12 * random())
    air.type = 'lowpass'
    air.frequency.value = clamp(20000 * (1 - .35 * rear) / (1 + distance / 120), 900, ac.sampleRate * .48)
    g.gain.value = gain
    const when = ac.currentTime + Math.min(.6, distance / 343) + (o.delay || 0)
    panner.pan.value = clamp(pan * .9, -.96, .96)
    if (o.panTo !== undefined) panner.pan.linearRampToValueAtTime(clamp(o.panTo, -.96, .96), when + buffer.duration)
    source.connect(air).connect(g).connect(panner).connect(bus)
    source.onended = () => { source.disconnect(); air.disconnect(); g.disconnect(); panner.disconnect() }
    source.start(when)
    levels[group] = Math.max(levels[group] || 0, gain)
  }
  const pick = list => list[Math.floor(random() * list.length)]

  function build() {
    const Audio = window.AudioContext || window.webkitAudioContext
    if (!opts.context && !Audio) return false
    ac = opts.context || new Audio()
    output()
    // Tables de Sierra : 'rush' (eau qui lèche la rive), 'foam' (vague d'étrave), 'gurgle' (bulles), 'trees' (feuillage).
    const rush = band(ac, random, 108, 1140)
    const foam = band(ac, random, 900, 3300, .75)
    const gurgle = bubbles(ac, random)
    const leaves = band(ac, random, 270, 750)
    const shimmer = band(ac, random, 900, 3800)
    const gust = band(ac, random, 30, 260)
    const patter = rain(ac, random)
    const dry = V.rustle(ac, random)
    for (const kind of ['drops', 'lap', 'splash']) pools[kind] = Array.from({ length: 4 }, () => impact(ac, random, kind))
    const paddle = makePaddleBank(ac, random)
    pools.paddle = paddle
    pools.slap = [...paddle.catch, ...paddle.pull]
    pools.halyard = Array.from({ length: 5 }, () => V.halyard(ac, random))
    for (const side of [-1, 1]) {
      beds['rive' + side] = layer('rive', rush, 1400)
      beds['feuilles' + side] = layer('feuilles', leaves, 2000)
      beds['peupliers' + side] = layer('peupliers', shimmer, 4200)
      beds['roseaux' + side] = layer('roseaux', dry, 6500)
      beds['pluie' + side] = layer('pluie', patter, 8800)
      beds['etrave' + side] = layer('etrave', foam, 4000)
      beds['grillons' + side] = layer('grillons', V.crickets(ac, random), 9000)
    }
    beds.vent = layer('vent', gust, 700)
    beds.bulles = layer('bulles', gurgle, 4100)
    beds.voile = layer('voile', V.flog(ac, random), 2600)
    beds.engine = layer('moteur',outboard(ac,rand(214372)),930)
    beds.propeller = layer('hélice',rush,1200)
    beds.electrique = layer('moteur', electricMotor(ac, rand(55117)), 5200)
    beds.pedalier = layer('pédalier', paddleWheel(ac, rand(9071)), 4800)
    const now = ac.currentTime
    for (const c of calls) c.next = now + 1 + 6 * random()
    return true
  }

  // Les voix des bêtes sont cuites à la première utilisation (saison, heure), pas toutes à l'ouverture.
  function voiceOf(c) {
    if (!pools[c.id]) pools[c.id] = []
    const pool = pools[c.id]
    if (pool.length < (opts.low ? 2 : 4)) pool.push(c.make(ac, random))
    return pick(pool)
  }

  function place(c, p) {
    const R = 260
    if (c.habitat === 'island' && places.island && random() < .75)
      return [places.island[0] + (random() - .5) * 30, 6 + 8 * random(), places.island[1] + (random() - .5) * 30]
    if (c.habitat === 'reeds' || c.habitat === 'island') {
      const s = places.pickShore(p.x, p.z, R, random, (x, z) => .05 + places.reeds(x, z))
      return s && [s[0] + (random() - .5) * 6, .5, s[1] + (random() - .5) * 6]
    }
    if (c.habitat === 'water') {
      const s = places.pickShore(p.x, p.z, R, random)
      return s && [s[0] + (random() - .5) * 14, .2, s[1] + (random() - .5) * 14]
    }
    if (c.habitat === 'trees') {
      const t = places.pickTree(p.x, p.z, 140, random)
      return t && [t[0], t[2] * (.6 + .3 * random()), t[1]]
    }
    if (c.habitat === 'shrubs') {
      const s = places.pickShore(p.x, p.z, 200, random, (x, z) => .3 + places.reeds(x, z))
      return s && [s[0] + (random() - .5) * 20, 1.5, s[1] + (random() - .5) * 20]
    }
    // Ciel : bande de martinets qui passe à 15-45 m.
    const a = random() * 6.283, r = 20 + 60 * random()
    return [p.x + Math.cos(a) * r, p.y + 15 + 30 * random(), p.z + Math.sin(a) * r]
  }

  function creatures(now, c0, p) {
    for (const c of calls) {
      if (now < c.next) continue
      const a = clamp(c.act(c0), 0, 1.5) * c0.quiet
      if (a < .03) { c.next = now + 4 + 4 * random(); continue }
      c.next = now + c.every * (.35 + 1.3 * random()) / Math.max(.25, a)
      // Les chanteurs reviennent au même perchoir un moment.
      if (!c.perch || !c.pos || now > c.until) { c.pos = place(c, p); c.until = now + 30 + 60 * random() }
      const pos = c.pos
      if (!pos) continue
      if (c.group) {
        const n = c.group[0] + Math.floor(random() * (c.group[1] - c.group[0] + 1)), side = random() < .5 ? -1 : 1
        for (let i = 0; i < n; i++) shot(c.id, voiceOf(c), pos[0] + (random() - .5) * 20, pos[1], pos[2] + (random() - .5) * 20,
          c.level * (.5 + .5 * random()), { delay: i * (.12 + .25 * random()), panTo: side * (.4 + .5 * random()) })
      } else {
        shot(c.id, voiceOf(c), pos[0], pos[1], pos[2], c.level * (.6 + .4 * random()), { ref: c.ref })
        // Souvent une réponse un peu plus loin (cane et canards, gallinules entre elles).
        if ((c.id === 'colvert' || c.id === 'gallinule' || c.id === 'grenouille') && random() < .35)
          shot(c.id, voiceOf(c), pos[0] + 15 * (random() - .5), pos[1], pos[2] + 15 * (random() - .5), c.level * .5, { delay: .4 + random() })
      }
    }
  }

  // Un seul impact à l'entrée de la pale et un chapelet de gouttes à sa
  // sortie. Coordonnées et transition sèche/mouillée communes avec l'eau.
  function propulsion(b) {
    const electric=!!b?.electric
    const motor=b?.type==='moteur'&&!electric
    const hand=b?.id==='kayak'
    const pedal=b?.type==='pédales'
    if(!motor){
      mix(beds.engine,0,0)
      if(!electric)mix(beds.propeller,0,0)
    }
    // Moteur électrique de la Louisette : sifflement qui monte avec la puissance, bruissement de l'hélice.
    if(electric){
      const a=b.heading*Math.PI/180,fx=Math.sin(a),fz=-Math.cos(a)
      const stern=locate(b.x-fx*b.length*.48,b.y+.15,b.z-fz*b.length*.48), th=Math.abs(b.throttle), near=1/Math.hypot(1,stern.distance/8)
      mix(beds.electrique,(.004+th*.03)*near,stern.pan,2200+2600*th,.55+.75*th,.1)
      mix(beds.propeller,(.002+th*.018)*near,stern.pan,500+800*th,.8+.3*th,.1)
    } else mix(beds.electrique,0,0)
    // La boucle de six coups dure une seconde à un tour par seconde.
    if(pedal){
      const cad=Math.abs(b.throttle), at=locate(b.x,b.y+.2,b.z)
      beds.pedalier.startOffset=Math.abs(b.phase)/(2*Math.PI)
      mix(beds.pedalier,(.01+.05*cad)*(cad>.03?1:0)/Math.hypot(1,at.distance/8),at.pan,4800,Math.abs(b.cadence)/(2*Math.PI),.052)
    } else mix(beds.pedalier,0,0)
    if(!hand)wetSide=0
    if(!motor&&!hand)return
    const a=b.heading*Math.PI/180,fx=Math.sin(a),fz=-Math.cos(a)
    if(motor){
      const large=b.id==='zodiac'
      const stern=locate(b.x-fx*b.length*.48,b.y+.24,b.z-fz*b.length*.48)
      const throttle=Math.abs(b.throttle)
      const speed=clamp(Math.abs(b.u)/(large?12.4:5.39),0,1)
      const load=throttle*.58+speed*.42
      const rpm=(large?886:1080)+(large?4610:3710)*load
      const distance=1/Math.hypot(1,stern.distance/11)
      const vol=(large?.049:.044)+throttle*.047+speed*.021
      mix(beds.engine,vol*distance,stern.pan,430+1470*load,rpm/1920,.129)
      mix(beds.propeller,(.004+throttle*.043)*distance,stern.pan,617+1094*load,1+.32*speed,.08)
    }
    if(hand){
      const side=b.bladeWet>.07?b.bladeSide:0
      if(side!==wetSide){
        const part=(name,lateral,level,delay=0)=>shot('pagaie',pick(pools.paddle[name]),
          b.x+fx*b.bladeX-fz*lateral,b.y,b.z+fz*b.bladeX+fx*lateral,
          level*(.49+.51*b.stroke),{ref:9,delay})
        if(wetSide)part('release',wetSide,.086)
        if(side){
          part('catch',b.bladeZ,.124)
          part('pull',b.bladeZ,.113,.057)
        }
        wetSide=side
      }
    }
  }

  // Bateau : vague d'étrave, bulles le long de la coque, clapot contre le bordé, voile qui faseye.
  function sailing(now, b, U, Hs, Tp, gust) {
    const u = Math.abs(b.u || 0), h = (b.heading || 0) * Math.PI / 180
    const fx = Math.sin(h), fz = -Math.cos(h)
    const bow = locate(b.x + fx * 2.2, (b.y || 0) + .2, b.z + fz * 2.2)
    const run = smooth(.2, 3.2, u), heel = b.heel || 0
    for (const side of [-1, 1]) {
      const lee = 1 + .6 * side * Math.sign(heel) * smooth(.05, .35, Math.abs(heel))
      mix(beds['etrave' + side], .024 * run * (.7 + 4 * Hs) * lee, bow.pan + .45 * side, 1200 + 1100 * u, .85 + .08 * u)
    }
    mix(beds.bulles, .012 * smooth(.3, 2.5, u), bow.pan * .5, 3000 + 600 * u)
    const luff = clamp(b.luff || 0, 0, 1), aws = b.aws ?? U
    const mast = locate(b.x, (b.y || 0) + 3, b.z)
    mix(beds.voile, .03 * luff * smooth(1, 6, aws) * gust, mast.pan, 1400 + 260 * aws, .8 + .06 * aws, .06)
    if (now >= nextSlap && Hs > .01) {
      const side = random() < .5 ? -1 : 1
      const sx = b.x - fx * (.5 - random()) * 3 + fz * side * .9, sz = b.z - fz * (.5 - random()) * 3 - fx * side * .9
      shot('clapot', pick(pools.slap), sx, b.y || 0, sz, (.04 + .12 * random()) * smooth(.01, .15, Hs) * (.6 + .4 * run), { ref: 3, rate: .8 + .3 * random() })
      // Période de rencontre des vagues : plus courte quand le bateau avance.
      nextSlap = now + Tp * (.4 + .9 * random()) / (1 + .4 * u)
    }
  }

  function update(dt, cam, env, state, water, boat) {
    if (!enabled || !cam) return
    camera = cam
    const now = ac.currentTime
    if (now - last < .027) return
    last = now
    const p = cam.position
    propulsion(boat)
    const U = water?.U ?? 3, Hs = water?.sea?.Hs ?? .05, Tp = water?.sea?.Tp ?? 1.2, gustiness = water?.gustiness ?? .6
    const sky = SKIES[state?.sky] || {}
    const storm = clamp(sky.storm ?? 0, 0, 1), wet = smooth(.6, .85, storm)
    // Géographie à 4 Hz.
    if (now - geoClock > .25) {
      geoClock = now
      geo.shore = places.shore(p.x, p.z)
      geo.onWater = places.onWater(p.x, p.z)
      geo.reeds = Math.min(1.2, places.reeds(p.x, p.z) + .15 * smooth(30, 5, geo.shore.d) * places.reeds(geo.shore.x, geo.shore.z))
      geo.canopy = places.canopy(p.x, p.z)
    }
    const m = (state?.month ?? 5) + ((state?.day ?? 15) - 1) / 31, h = state?.hours ?? 12, night = clamp(state?.night ?? 0, 0, 1)
    const c0 = { m, h, night, day: 1 - night, dawn: near(h, 6, 1.6) * (1 - .5 * night), dusk: near(h, 20.5, 1.4),
      quiet: (1 - .85 * wet) * (1 - .6 * smooth(8, 14, U)) }
    // Rafales : même bruit lent pour toutes les couches, plus marqué si le vent est irrégulier.
    const gust = Math.max(.3, 1 + gustiness * (.45 * noise(now * .23, 7.1) + .25 * noise(now * .71, 13.3)))
    if (now >= nextField) {
      nextField = now + .064
      const leafOn = bump(m, 3.2, 10.6), autumn = bump(m, 9.3, 11)
      const elev = Math.max(0, p.y)
      // Rive : l'eau lèche la grève au point le plus proche (deux sources, de part et d'autre).
      const waves = clamp(.25 + 9 * Hs, .25, 2)
      const sh = locate(geo.shore.x, 0, geo.shore.z)
      const dShore = geo.onWater ? Math.max(geo.shore.d, 2) : geo.shore.d
      const atShore = 1 / Math.hypot(1, dShore / 9) / Math.hypot(1, elev / 6)
      for (const side of [-1, 1]) {
        const swell = .93 + .17 * noise(now * .61, side * 19) + .075 * noise(now * 2.23, side * 55)
        mix(beds['rive' + side], .016 * waves * atShore * swell, sh.pan * .7 + .3 * side, (700 + 700 * waves) * (1 - .4 * sh.rear), .9)
      }
      // Vent : souffle grave en terrain ouvert, surtout sur l'eau et en hauteur.
      const open = (geo.onWater ? 1 : .55) * (1 + elev / 30)
      mix(beds.vent, .012 * smooth(1.5, 12, U) ** 1.3 * gust * open, .3 * noise(now * .1, 3), 300 + 40 * U, 1)
      // Feuillage (Sierra : environment, couche 'canopy') : feuilles vertes, feuilles sèches en automne, presque rien l'hiver.
      for (const side of [-1, 1]) {
        const sway = (.74 + .32 * Math.sin(now * .42 + side) + .16 * Math.sin(now * 1.25 + side * 3)) * (1 + storm * 1.68)
        const windy = (.12 + .88 * smooth(.5, 9, U)) * gust
        mix(beds['feuilles' + side], .02 * geo.canopy.all * (.15 + .85 * leafOn) * (1 - .4 * autumn) * windy * sway, .7 * side,
          2000 + 1400 * autumn, 1, .155)
        // Peupliers : leurs feuilles à long pétiole tremblent dès la brise (plus clair, frémissement rapide).
        const flutter = .65 + .35 * noise(now * 7.3, side * 41)
        mix(beds['peupliers' + side], .014 * geo.canopy.poplar * leafOn * smooth(.3, 4, U) * gust * flutter, .8 * side, 4200, 1, .05)
        // Roseaux : tiges sèches et feuilles rubanées qui se froissent ; tiges sèches tout l'hiver.
        const reedFlutter = .7 + .3 * noise(now * 4.1, side * 23)
        mix(beds['roseaux' + side], .016 * geo.reeds * (.08 + .92 * smooth(.5, 9, U)) * gust * reedFlutter, .75 * side,
          5200 + 1500 * (1 - leafOn), 1, .07)
        // Grillons, les nuits et soirées d'été, dans les herbes de la rive.
        const crick = bump(m, 4.5, 8.5) * (.25 * (1 - night) + .9 * Math.max(night, near(h, 21.5, 1.5))) * (1 - wet) * (1 - .7 * smooth(6, 12, U))
        mix(beds['grillons' + side], .004 * crick * (geo.onWater ? smooth(80, 10, geo.shore.d) : 1), .8 * side, 9000, 1, .4)
        mix(beds['pluie' + side], .02 * wet * gust, side * .76)
      }
      if (boat) sailing(now, boat, U, Hs, Tp, gust)
      else for (const k of ['etrave-1', 'etrave1', 'bulles', 'voile']) mix(beds[k], 0, 0)
      creatures(now, c0, p)
    }
    // Sierra : ripples(), pour la rive d'un lac : petits coups de clapot sur la grève (ou contre la coque).
    if (now >= nextRipple) {
      const elevation = Math.abs(p.y)
      const waves = clamp(.25 + 9 * Hs, .25, 2)
      const lake = (.021 + .035 * clamp(U / 4, 0, 2.5) + .014 * storm) / Math.hypot(1, elevation / 4)
      const a = random() * 6.283, r = 3 + 8 * random()
      const x = geo.shore.x + Math.cos(a) * r, z = geo.shore.z + Math.sin(a) * r
      const kind = waves > 1.2 && random() < .3 ? 'splash' : random() < .3 ? 'drops' : 'lap'
      shot('clapotis', pick(pools[kind]), x, 0, z, 1.3 * lake * Math.min(1, waves), { ref: 6, rate: .72 + .28 * random() })
      nextRipple = now + (.31 + .77 * random()) / (.6 + .5 * waves)
    }
    // Pluie d'orage (Sierra : gouttes sur l'eau).
    if (wet > .05 && now >= nextTap) {
      shot('pluie', pick(pools.drops), p.x + (random() - .5) * 8, 0, p.z + (random() - .5) * 8, wet * (.014 + .043 * random()), { ref: 3 })
      nextTap = now + (.056 + random() * .43) / wet
    }
    // Drisses contre les mâts du parc à dériveurs : un tintement de plus en plus serré quand le vent forcit.
    if (now >= nextTink) {
      const d = Math.hypot(p.x - MASTS.x, p.z - MASTS.z)
      const lambda = 4.5 * smooth(1.2, 8, U) * gust
      if (d < 300 && lambda > .05) {
        const a = random() * 6.283, r = MASTS.r * Math.sqrt(random())
        shot('drisses', pick(pools.halyard), MASTS.x + Math.cos(a) * r, 4 + 3 * random(), MASTS.z + Math.sin(a) * r,
          .05 * (.3 + .7 * random()), { ref: 10, rate: .97 + .06 * random() })
        // Parfois deux coups rapprochés (la drisse rebondit).
        if (random() < .35) shot('drisses', pick(pools.halyard), MASTS.x, 5, MASTS.z, .02, { ref: 10, delay: .12 + .1 * random() })
        nextTink = now - Math.log(1 - random() * .98) / lambda
      } else nextTink = now + .5
    }
  }

  function setEnabled(on) {
    wanted = !!on
    if (on && !ac && !build()) return false
    enabled = !!on
    if (!ac) return false
    clearTimeout(suspendTimer)
    if (on) {
      if (ac.resume) ac.resume().catch(() => {})
      last = -1
      nextField = 0
    } else if (!opts.context) {
      suspendTimer = setTimeout(() => {
        if (!enabled && ac.state === 'running') ac.suspend().catch(() => {})
      }, 600)
    }
    // Montée douce (constante de temps 0,9 s), coupure rapide.
    fade(master.gain, on ? .86 : 0, on ? .9 : .055)
    if (api.onchange) api.onchange(enabled)
    return enabled
  }

  // À appeler depuis un geste de l'utilisateur (règle des navigateurs) : crée le son la première fois.
  function start() {
    if (!ac) setEnabled(wanted)
    else if (enabled && ac.state !== 'running') ac.resume().catch(() => {})
    return enabled
  }

  if (typeof document !== 'undefined' && !opts.context) {
    document.addEventListener('visibilitychange', () => {
      if (!ac || !enabled) return
      if (document.hidden) ac.suspend().catch(() => {})
      else ac.resume().catch(() => {})
    })
  }

  // onchange(enabled) : rappel facultatif (bouton de la barre), appelé à chaque changement.
  const api = {
    start, update, setEnabled, onchange: null,
    toggle() { return setEnabled(!enabled) },
    get enabled() { return enabled },
    get context() { return ac },
    debug: { levels, geo, places, calls },
  }
  return api
}
