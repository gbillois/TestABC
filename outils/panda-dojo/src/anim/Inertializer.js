import { decayOffset } from './springs.js';
import { Pose } from './ClipBank.js';

/**
 * Offset-decay inertialization (the technique that replaced cross-fades in modern AAA engines).
 * When the animation source switches, we record how far (and how fast) the displayed pose
 * differs from the new source, then let that offset die out on a critically damped spring.
 * Only ONE source is ever evaluated, and motion stays C1-continuous through transitions.
 */
export class Inertializer {
  constructor(nb) {
    this.nb = nb;
    this.off = new Float32Array(nb * 3);   // rotation offsets, scaled-axis
    this.offV = new Float32Array(nb * 3);
    this.vel = new Float32Array(nb * 3);   // angular velocity of the displayed pose
    this.hOff = new Float32Array(3);
    this.hOffV = new Float32Array(3);
    this.hVel = new Float32Array(3);
    this.prev = new Pose(nb);
    this.lastSrc = new Pose(nb);
    this.halflife = 0.1;
    this.pending = false;
    this.fixVel = false;
    this.started = false;
  }

  /** Request a transition: call when the source pose is about to jump. */
  transition(halflife = 0.1) {
    this.pending = true;
    this.halflife = halflife;
  }

  update(src, dt, out) {
    const nb = this.nb;
    if (!this.started) {
      this.prev.copy(src); this.lastSrc.copy(src); this.started = true; this.pending = false;
    }
    if (this.pending) {
      for (let b = 0; b < nb; b++) {
        qMulInvToScaled(this.prev.q, src.q, b * 4, this.off, b * 3);
        this.offV[b * 3] = this.vel[b * 3]; this.offV[b * 3 + 1] = this.vel[b * 3 + 1]; this.offV[b * 3 + 2] = this.vel[b * 3 + 2];
      }
      for (let k = 0; k < 3; k++) { this.hOff[k] = this.prev.hips[k] - src.hips[k]; this.hOffV[k] = this.hVel[k]; }
      this.pending = false;
      this.fixVel = true;
    } else if (this.fixVel && dt > 1e-4) {
      // subtract the new source's own velocity so the displayed velocity stays continuous
      const inv = 1 / dt;
      for (let b = 0; b < nb; b++) {
        qMulInvToScaled(src.q, this.lastSrc.q, b * 4, _tmp, 0);
        this.offV[b * 3] -= _tmp[0] * inv; this.offV[b * 3 + 1] -= _tmp[1] * inv; this.offV[b * 3 + 2] -= _tmp[2] * inv;
        clampLen(this.offV, b * 3, 14);
      }
      for (let k = 0; k < 3; k++) this.hOffV[k] -= (src.hips[k] - this.lastSrc.hips[k]) * inv;
      this.fixVel = false;
    }

    for (let b = 0; b < nb; b++) decayOffset(this.off, this.offV, b * 3, this.halflife, dt);
    decayOffset(this.hOff, this.hOffV, 0, this.halflife, dt);

    for (let b = 0; b < nb; b++) scaledMulQ(this.off, b * 3, src.q, b * 4, out.q);
    for (let k = 0; k < 3; k++) out.hips[k] = src.hips[k] + this.hOff[k];

    if (dt > 1e-4) {
      const inv = 1 / dt;
      for (let b = 0; b < nb; b++) {
        qMulInvToScaled(out.q, this.prev.q, b * 4, _tmp, 0);
        this.vel[b * 3] = _tmp[0] * inv; this.vel[b * 3 + 1] = _tmp[1] * inv; this.vel[b * 3 + 2] = _tmp[2] * inv;
      }
      for (let k = 0; k < 3; k++) this.hVel[k] = (out.hips[k] - this.prev.hips[k]) * inv;
    }
    this.prev.copy(out);
    this.lastSrc.copy(src);
    return out;
  }
}

const _tmp = new Float32Array(3);

function clampLen(a, i, max) {
  const l = Math.hypot(a[i], a[i + 1], a[i + 2]);
  if (l > max) { const s = max / l; a[i] *= s; a[i + 1] *= s; a[i + 2] *= s; }
}

/** out = log( a * inverse(b) ) as a scaled axis (shortest arc). */
function qMulInvToScaled(a, b, i, out, o) {
  const ax = a[i], ay = a[i + 1], az = a[i + 2], aw = a[i + 3];
  const bx = -b[i], by = -b[i + 1], bz = -b[i + 2], bw = b[i + 3];
  let x = ax * bw + aw * bx + ay * bz - az * by;
  let y = ay * bw + aw * by + az * bx - ax * bz;
  let z = az * bw + aw * bz + ax * by - ay * bx;
  let w = aw * bw - ax * bx - ay * by - az * bz;
  if (w < 0) { x = -x; y = -y; z = -z; w = -w; }
  const s = Math.hypot(x, y, z);
  if (s < 1e-6) { out[o] = 2 * x; out[o + 1] = 2 * y; out[o + 2] = 2 * z; return; }
  const k = (2 * Math.atan2(s, w)) / s;
  out[o] = x * k; out[o + 1] = y * k; out[o + 2] = z * k;
}

/** out = exp(scaled) * q */
function scaledMulQ(sa, s, q, i, out) {
  const vx = sa[s], vy = sa[s + 1], vz = sa[s + 2];
  const th = Math.hypot(vx, vy, vz);
  let ax, ay, az, aw;
  if (th < 1e-6) { ax = vx * 0.5; ay = vy * 0.5; az = vz * 0.5; aw = 1; } else {
    const k = Math.sin(th * 0.5) / th;
    ax = vx * k; ay = vy * k; az = vz * k; aw = Math.cos(th * 0.5);
  }
  const bx = q[i], by = q[i + 1], bz = q[i + 2], bw = q[i + 3];
  const x = ax * bw + aw * bx + ay * bz - az * by;
  const y = ay * bw + aw * by + az * bx - ax * bz;
  const z = az * bw + aw * bz + ax * by - ay * bx;
  const w = aw * bw - ax * bx - ay * by - az * bz;
  const l = 1 / Math.hypot(x, y, z, w);
  out[i] = x * l; out[i + 1] = y * l; out[i + 2] = z * l; out[i + 3] = w * l;
}
