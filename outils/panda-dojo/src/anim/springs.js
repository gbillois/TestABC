// Critically damped spring helpers (exact integration, frame-rate independent).
// "halflife" = time for the remaining error to halve.

const LN2 = 0.69314718056;
export const hl2damp = (halflife) => (4 * LN2) / (halflife + 1e-5);
const fastNegExp = (x) => 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);

/** Exponential approach without velocity. */
export function damp(x, goal, halflife, dt) {
  return goal + (x - goal) * Math.exp((-LN2 * dt) / (halflife + 1e-5));
}

/** Scalar critically damped spring. state = {x, v}. */
export function springScalar(state, goal, halflife, dt) {
  const y = hl2damp(halflife) / 2;
  const j0 = state.x - goal;
  const j1 = state.v + j0 * y;
  const e = fastNegExp(y * dt);
  state.x = e * (j0 + j1 * dt) + goal;
  state.v = e * (state.v - j1 * y * dt);
  return state.x;
}

/** Vector3 critically damped spring (x, v are THREE.Vector3). */
export function springVec3(x, v, goal, halflife, dt) {
  const y = hl2damp(halflife) / 2;
  const e = fastNegExp(y * dt);
  for (const k of ['x', 'y', 'z']) {
    const j0 = x[k] - goal[k];
    const j1 = v[k] + j0 * y;
    x[k] = e * (j0 + j1 * dt) + goal[k];
    v[k] = e * (v[k] - j1 * y * dt);
  }
}

/** Decay an offset (and its velocity) toward zero: the core of inertialization. */
export function decayOffset(x, v, i, halflife, dt) {
  const y = hl2damp(halflife) / 2;
  const e = fastNegExp(y * dt);
  for (let k = 0; k < 3; k++) {
    const j1 = v[i + k] + x[i + k] * y;
    x[i + k] = e * (x[i + k] + j1 * dt);
    v[i + k] = e * (v[i + k] - j1 * y * dt);
  }
}

export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const saturate = (x) => clamp(x, 0, 1);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => {
  const t = saturate((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const wrapAngle = (a) => {
  a = (a + Math.PI) % (Math.PI * 2);
  if (a < 0) a += Math.PI * 2;
  return a - Math.PI;
};
