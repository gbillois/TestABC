// Gameplay timing data, authored against the baked clips (all times are CLIP seconds).
// rate: [[fromClipTime, playbackRate], ...]  -> time-warp: fast anticipation, readable strike, snappy recovery
// hits: windows where the blade is "live"
// cancel: from here a buffered attack may chain; moveCancel: from here movement interrupts the recovery

export const TUNING = {
  walkSpeed: 1.45,
  runSpeed: 4.4,
  sprintSpeed: 6.4,
  gravity: 27,
  jumpSpeed: 9.0,
  // natural ground speed of the in-place locomotion clips (m/s) — measured, then tuned by eye against the floor
  clipSpeed: { Walking: 1.45, Running: 4.9 },
};

export const JUMP = {
  clip: 'Basic_Jump',
  pre: 1.53,      // bottom of the anticipation crouch
  takeoff: 1.69,  // feet leave the ground
  land: 2.40,     // feet touch down
  end: 3.55,      // back to stance
};

export const MOVES = {
  light1: {
    clip: 'Weapon_Combo', t0: 0.2, t1: 0.98,
    rate: [[0, 1.75], [0.44, 1.15], [0.8, 1.3]],
    hits: [[0.46, 0.78]], cancel: 0.66, moveCancel: 0.86,
    chain: { light: 'light2', heavy: 'heavy', spin: 'spin' }, power: 1, shake: 0.25,
  },
  light2: {
    clip: 'Weapon_Combo', t0: 0.98, t1: 1.82,
    rate: [[0, 1.3]],
    hits: [[1.14, 1.42], [1.44, 1.7]], cancel: 1.58, moveCancel: 1.72,
    chain: { light: 'light3', heavy: 'heavy', spin: 'spin' }, power: 1, shake: 0.25,
  },
  light3: {
    clip: 'Weapon_Combo', t0: 1.82, t1: 3.5,
    rate: [[0, 1.25], [2.45, 1.6]],
    hits: [[2.0, 2.42]], cancel: 2.6, moveCancel: 2.62,
    chain: { spin: 'spin' }, power: 1.7, shake: 0.5, slamAt: 2.32,
  },
  heavy: {
    clip: 'Attack', t0: 0.12, t1: 2.65,
    rate: [[0, 2.0], [0.86, 1.05], [1.2, 1.9]],
    hits: [[0.98, 1.2]], cancel: 1.5, moveCancel: 1.55,
    chain: { light: 'light1' }, power: 2.6, shake: 0.9, slamAt: 1.11,
  },
  spin: {
    clip: 'Axe_Spin_Attack', t0: 0.12, t1: 2.35,
    rate: [[0, 1.6], [0.72, 1.1], [1.2, 1.7]],
    hits: [[0.72, 1.18]], cancel: 1.28, moveCancel: 1.4,
    chain: { light: 'light1', heavy: 'heavy' }, power: 1.9, shake: 0.5,
  },
  leap: {
    clip: '_360_Power_Spin_Jump', t0: 0.48, t1: 2.95,
    rate: [[0, 1.35], [1.0, 1.0], [2.1, 1.6]],
    hits: [[1.0, 1.42], [1.5, 2.02]], cancel: 2.25, moveCancel: 2.3,
    chain: { light: 'light1' }, power: 3, shake: 1, slamAt: 1.98,
  },
};

export const EMOTES = {
  cheer: { clip: 'Cheer_with_Both_Hands', loop: false, label: 'Acclamation' },
  dance: { clip: 'FunnyDancing_02', loop: true, label: 'Danse' },
  agree: { clip: 'Agree_Gesture', loop: false, label: 'Approbation' },
  sit: { clip: 'Sit_Cross_Legged', loop: true, label: 'Assis en tailleur' },
  drink: { clip: 'Sit_and_Drink', loop: true, label: 'Assis, boit' },
  alert: { clip: 'Alert', loop: false, label: 'Aux aguets' },
};

export const KNOCKDOWN = { clip: 'Knock_Down_1', lie: 0.55, upFrom: 2.35, upTo: 0.0, upRate: 1.25 };
