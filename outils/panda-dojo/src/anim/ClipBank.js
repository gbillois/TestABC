import * as THREE from 'three';

/**
 * ClipBank bakes every glTF clip into dense, fixed-rate pose arrays and analyses them:
 *  - root motion (smoothed hips XZ path, optional vertical "feet-referenced" root for jumps)
 *  - foot contacts, natural locomotion speed
 *  - marker trajectories (hands / feet) used to auto-find hit frames
 *
 * Everything downstream (blending, inertialization, IK) works on these baked poses,
 * never on THREE.AnimationMixer.
 */

export const FPS = 60;

const _q0 = new THREE.Quaternion();
const _v = new THREE.Vector3();

export function shortName(name) {
  return name.replace(/^mixamorig:?/, '');
}

export class Pose {
  constructor(nb) {
    this.q = new Float32Array(nb * 4);
    this.hips = new Float32Array(3); // armature-local units (cm for Mixamo)
    for (let i = 0; i < nb; i++) this.q[i * 4 + 3] = 1;
  }
  copy(o) {
    this.q.set(o.q);
    this.hips.set(o.hips);
    return this;
  }
}

/** out = lerp(a, b, t) with shortest-path nlerp on rotations. out may alias a. */
export function blendPose(out, a, b, t) {
  if (t <= 0) return out === a ? out : out.copy(a);
  const qa = a.q, qb = b.q, qo = out.q;
  const s = 1 - t;
  for (let i = 0; i < qa.length; i += 4) {
    const d = qa[i] * qb[i] + qa[i + 1] * qb[i + 1] + qa[i + 2] * qb[i + 2] + qa[i + 3] * qb[i + 3];
    const tb = d < 0 ? -t : t;
    let x = qa[i] * s + qb[i] * tb, y = qa[i + 1] * s + qb[i + 1] * tb,
      z = qa[i + 2] * s + qb[i + 2] * tb, w = qa[i + 3] * s + qb[i + 3] * tb;
    const l = 1 / Math.hypot(x, y, z, w);
    qo[i] = x * l; qo[i + 1] = y * l; qo[i + 2] = z * l; qo[i + 3] = w * l;
  }
  for (let k = 0; k < 3; k++) out.hips[k] = a.hips[k] * s + b.hips[k] * t;
  return out;
}

export class ClipBank {
  /**
   * @param {THREE.Object3D} modelRoot  gltf.scene
   * @param {THREE.AnimationClip[]} clips
   */
  constructor(modelRoot, clips) {
    this.modelRoot = modelRoot;
    /** @type {THREE.SkinnedMesh} */
    this.mesh = null;
    modelRoot.traverse((o) => { if (o.isSkinnedMesh) this.mesh = o; });
    this.bones = this.mesh.skeleton.bones;
    this.nb = this.bones.length;
    this.names = this.bones.map((b) => shortName(b.name));
    this.index = Object.fromEntries(this.names.map((n, i) => [n, i]));
    this.parent = this.bones.map((b) => this.bones.indexOf(b.parent));
    this.hipsBone = this.bones[this.index.Hips];
    this.armature = this.hipsBone.parent;
    this.unit = this.armature.scale.y; // armature units -> meters (0.01)

    this.rest = new Pose(this.nb);
    this.bones.forEach((b, i) => b.quaternion.toArray(this.rest.q, i * 4));
    this.hipsBone.position.toArray(this.rest.hips);
    this.restPos = this.bones.map((b) => b.position.clone());

    this.markers = ['LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase', 'LeftHand', 'RightHand', 'Head', 'Hips'];

    /** @type {Record<string, BakedClip>} */
    this.clips = {};
    modelRoot.updateMatrixWorld(true);
    this.rootInv = new THREE.Matrix4().copy(modelRoot.matrixWorld).invert();

    for (const clip of clips) this.clips[clip.name] = this._bake(clip);
    this._groundRefs();
    for (const name in this.clips) this._analyse(this.clips[name]);
    this.applyPose(this.rest);
  }

  _bake(clip) {
    const nb = this.nb;
    const frames = Math.max(2, Math.round(clip.duration * FPS) + 1);
    const q = new Float32Array(frames * nb * 4);
    const hips = new Float32Array(frames * 3);

    // default = rest pose
    for (let f = 0; f < frames; f++) {
      q.set(this.rest.q, f * nb * 4);
      hips.set(this.rest.hips, f * 3);
    }
    for (const track of clip.tracks) {
      const dot = track.name.lastIndexOf('.');
      const bi = this.bones.findIndex((b) => b.name === track.name.slice(0, dot));
      const prop = track.name.slice(dot + 1);
      if (bi < 0) continue;
      const interp = track.createInterpolant();
      if (prop === 'quaternion') {
        for (let f = 0; f < frames; f++) {
          const r = interp.evaluate(Math.min(f / FPS, clip.duration));
          const o = (f * nb + bi) * 4;
          _q0.set(r[0], r[1], r[2], r[3]).normalize();
          q[o] = _q0.x; q[o + 1] = _q0.y; q[o + 2] = _q0.z; q[o + 3] = _q0.w;
        }
      } else if (prop === 'position' && bi === this.index.Hips) {
        for (let f = 0; f < frames; f++) {
          const r = interp.evaluate(Math.min(f / FPS, clip.duration));
          hips[f * 3] = r[0]; hips[f * 3 + 1] = r[1]; hips[f * 3 + 2] = r[2];
        }
      }
    }
    // keep quaternions temporally continuous per bone (no sign flips between frames)
    for (let b = 0; b < nb; b++) {
      for (let f = 1; f < frames; f++) {
        const a = ((f - 1) * nb + b) * 4, c = (f * nb + b) * 4;
        if (q[a] * q[c] + q[a + 1] * q[c + 1] + q[a + 2] * q[c + 2] + q[a + 3] * q[c + 3] < 0) {
          q[c] *= -1; q[c + 1] *= -1; q[c + 2] *= -1; q[c + 3] *= -1;
        }
      }
    }
    return {
      name: clip.name, duration: (frames - 1) / FPS, frames, q, hips,
      rawHips: hips.slice(),
      root: new Float32Array(frames * 3), // meters, model space, cumulative from frame 0
      hasRootMotion: false,
      markers: {}, contactL: null, contactR: null, speed: 0,
    };
  }

  /**
   * Turn the hips trajectory into explicit root motion.
   * @param {string} name
   * @param {{xz?: boolean, y?: boolean, smooth?: number}} opt
   *   xz: move horizontal travel to the root; y: move "lowest foot height" to the root (jumps).
   */
  extractRoot(name, opt = {}) {
    const c = this.clips[name];
    const { xz = true, y = false, smooth = 0.12 } = opt;
    const n = c.frames;
    const unit = this.unit;
    c.hips.set(c.rawHips);
    c.root.fill(0);
    if (xz) {
      const sx = new Float32Array(n), sz = new Float32Array(n);
      for (let f = 0; f < n; f++) { sx[f] = c.rawHips[f * 3] - c.rawHips[0]; sz[f] = c.rawHips[f * 3 + 2] - c.rawHips[2]; }
      const fx = gaussSmooth(sx, smooth * FPS), fz = gaussSmooth(sz, smooth * FPS);
      for (let f = 0; f < n; f++) {
        c.root[f * 3] = fx[f] * unit; c.root[f * 3 + 2] = fz[f] * unit;
        c.hips[f * 3] = c.rawHips[f * 3] - fx[f];
        c.hips[f * 3 + 2] = c.rawHips[f * 3 + 2] - fz[f];
      }
    }
    if (y) {
      // root height = how far the lowest foot is above its grounded height
      this._markers(c);
      const h = new Float32Array(n);
      for (let f = 0; f < n; f++) h[f] = Math.max(0, this.soleHeight(c, f));
      const fh = gaussSmooth(h, 0.03 * FPS);
      for (let f = 0; f < n; f++) {
        c.root[f * 3 + 1] = fh[f];
        c.hips[f * 3 + 1] = c.rawHips[f * 3 + 1] - fh[f] / unit;
      }
    }
    c.hasRootMotion = xz || y;
    this._analyse(c);
    return c;
  }

  /** Sample marker world trajectories with FK. */
  _markers(c) {
    const pose = this._tmpPose || (this._tmpPose = new Pose(this.nb));
    const idx = this.markers.map((m) => this.index[m]);
    const out = {};
    for (const m of this.markers) out[m] = new Float32Array(c.frames * 3);
    for (let f = 0; f < c.frames; f++) {
      this.sampleFrame(c, f, pose);
      this.applyPose(pose);
      this.armature.updateMatrixWorld(true);
      this.markers.forEach((m, k) => {
        _v.setFromMatrixPosition(this.bones[idx[k]].matrixWorld).applyMatrix4(this.rootInv);
        out[m][f * 3] = _v.x; out[m][f * 3 + 1] = _v.y; out[m][f * 3 + 2] = _v.z;
      });
    }
    c.markers = out;
  }

  _groundRefs() {
    // Grounded ankle / toe heights measured on the idle clip (both feet planted).
    const ref = this.clips.Idle || Object.values(this.clips)[0];
    this._markers(ref);
    const minY = (m) => { let v = 1e9; for (let f = 0; f < ref.frames; f++) v = Math.min(v, ref.markers[m][f * 3 + 1]); return v; };
    this.ankleGround = Math.min(minY('LeftFoot'), minY('RightFoot'));
    this.toeGround = Math.min(minY('LeftToeBase'), minY('RightToeBase'));
  }

  /** Height of the lowest foot above its grounded height (meters) at frame f. */
  soleHeight(c, f, side) {
    const y = (m) => c.markers[m][f * 3 + 1];
    const l = Math.min(y('LeftFoot') - this.ankleGround, y('LeftToeBase') - this.toeGround);
    const r = Math.min(y('RightFoot') - this.ankleGround, y('RightToeBase') - this.toeGround);
    if (side === 'L') return l;
    if (side === 'R') return r;
    return Math.min(l, r);
  }

  _analyse(c) {
    this._markers(c);
    const n = c.frames;
    c.contactL = new Uint8Array(n);
    c.contactR = new Uint8Array(n);
    let sp = 0, cnt = 0;
    for (let f = 0; f < n; f++) {
      const f0 = Math.max(0, f - 1), f1 = Math.min(n - 1, f + 1);
      for (const [side, foot, arr] of [['L', 'LeftFoot', c.contactL], ['R', 'RightFoot', c.contactR]]) {
        const h = this.soleHeight(c, f, side);
        const m = c.markers[foot];
        const vy = (m[f1 * 3 + 1] - m[f0 * 3 + 1]) * FPS / (f1 - f0 || 1);
        if (h < 0.035 && Math.abs(vy) < 0.6) {
          arr[f] = 1;
          const vz = (m[f1 * 3 + 2] - m[f0 * 3 + 2]) * FPS / (f1 - f0 || 1);
          sp += -vz; cnt++;
        }
      }
    }
    c.speed = cnt ? sp / cnt : 0; // natural ground speed of an in-place locomotion clip
  }

  sampleFrame(c, f, out) {
    const nb4 = this.nb * 4;
    out.q.set(c.q.subarray(f * nb4, f * nb4 + nb4));
    out.hips[0] = c.hips[f * 3]; out.hips[1] = c.hips[f * 3 + 1]; out.hips[2] = c.hips[f * 3 + 2];
    return out;
  }

  /** Sample a baked clip at time t (seconds). */
  sample(c, t, out, loop = false) {
    const d = c.duration;
    if (loop) { t %= d; if (t < 0) t += d; } else t = Math.min(Math.max(t, 0), d);
    const ff = t * FPS;
    let i0 = Math.floor(ff);
    if (i0 >= c.frames - 1) i0 = c.frames - 2;
    const a = ff - i0, s = 1 - a;
    const nb4 = this.nb * 4;
    const o0 = i0 * nb4, o1 = o0 + nb4;
    const q = c.q, oq = out.q;
    for (let i = 0; i < nb4; i += 4) {
      const x = q[o0 + i] * s + q[o1 + i] * a, y = q[o0 + i + 1] * s + q[o1 + i + 1] * a,
        z = q[o0 + i + 2] * s + q[o1 + i + 2] * a, w = q[o0 + i + 3] * s + q[o1 + i + 3] * a;
      const l = 1 / Math.hypot(x, y, z, w);
      oq[i] = x * l; oq[i + 1] = y * l; oq[i + 2] = z * l; oq[i + 3] = w * l;
    }
    const h = c.hips, h0 = i0 * 3;
    out.hips[0] = h[h0] * s + h[h0 + 3] * a;
    out.hips[1] = h[h0 + 1] * s + h[h0 + 4] * a;
    out.hips[2] = h[h0 + 2] * s + h[h0 + 5] * a;
    return out;
  }

  /** Cumulative root position (model space, meters) at time t. */
  rootAt(c, t, out) {
    t = Math.min(Math.max(t, 0), c.duration);
    const ff = t * FPS;
    let i0 = Math.floor(ff);
    if (i0 >= c.frames - 1) i0 = c.frames - 2;
    const a = ff - i0, o = i0 * 3, r = c.root;
    return out.set(r[o] + (r[o + 3] - r[o]) * a, r[o + 1] + (r[o + 4] - r[o + 1]) * a, r[o + 2] + (r[o + 5] - r[o + 2]) * a);
  }

  /** Marker position (model space, meters, root motion removed) at time t. */
  markerAt(c, marker, t, out) {
    const f = Math.min(c.frames - 1, Math.max(0, Math.round(t * FPS)));
    const m = c.markers[marker];
    return out.set(m[f * 3], m[f * 3 + 1], m[f * 3 + 2]);
  }

  contactAt(c, t, side, loop = false) {
    if (loop) { t %= c.duration; if (t < 0) t += c.duration; }
    const f = Math.min(c.frames - 1, Math.max(0, Math.round(t * FPS)));
    return (side === 'L' ? c.contactL : c.contactR)[f] === 1;
  }

  applyPose(pose) {
    const b = this.bones, q = pose.q;
    for (let i = 0; i < b.length; i++) b[i].quaternion.set(q[i * 4], q[i * 4 + 1], q[i * 4 + 2], q[i * 4 + 3]);
    this.hipsBone.position.set(pose.hips[0], pose.hips[1], pose.hips[2]);
  }

  /** Text summary used while tuning. */
  report() {
    const rows = [];
    for (const c of Object.values(this.clips)) {
      const n = c.frames, last = (n - 1) * 3;
      const runs = (arr) => {
        const out = []; let s = -1;
        for (let f = 0; f <= n; f++) {
          const on = f < n && arr[f];
          if (on && s < 0) s = f;
          if (!on && s >= 0) { out.push(`${(s / FPS).toFixed(2)}-${((f - 1) / FPS).toFixed(2)}`); s = -1; }
        }
        return out.join(' ');
      };
      rows.push({
        name: c.name, dur: +c.duration.toFixed(2),
        travel: [c.root[last], c.root[last + 1], c.root[last + 2]].map((v) => +v.toFixed(2)),
        speed: +c.speed.toFixed(2), L: runs(c.contactL), R: runs(c.contactR),
      });
    }
    return rows;
  }
}

function gaussSmooth(src, sigma) {
  if (sigma < 0.5) return src.slice();
  const n = src.length, r = Math.ceil(sigma * 3);
  const out = new Float32Array(n);
  const k = [];
  let sum = 0;
  for (let i = -r; i <= r; i++) { const w = Math.exp(-(i * i) / (2 * sigma * sigma)); k.push(w); sum += w; }
  // pad by linear extrapolation so endpoints (total travel) are preserved
  const s0 = src[1] - src[0], s1 = src[n - 1] - src[n - 2];
  const at = (i) => (i < 0 ? src[0] + s0 * i : i >= n ? src[n - 1] + s1 * (i - n + 1) : src[i]);
  for (let f = 0; f < n; f++) {
    let a = 0;
    for (let i = -r; i <= r; i++) a += at(f + i) * k[i + r];
    out[f] = a / sum;
  }
  const d0 = out[0];
  for (let f = 0; f < n; f++) out[f] -= d0 * (1 - f / (n - 1));
  const d1 = out[n - 1] - src[n - 1];
  for (let f = 0; f < n; f++) out[f] -= d1 * (f / (n - 1));
  return out;
}
