import * as THREE from 'three';
import { ClipBank, Pose, blendPose } from '../anim/ClipBank.js';
import { Inertializer } from '../anim/Inertializer.js';
import { twoBoneIK, rotateWorld, setWorldQuaternion } from '../anim/ik.js';
import { springScalar, springVec3, damp, clamp, saturate, lerp, smoothstep, wrapAngle } from '../anim/springs.js';
import { MOVES, EMOTES, JUMP, KNOCKDOWN, TUNING } from './moves.js';

const UP = new THREE.Vector3(0, 1, 0);
const _v0 = new THREE.Vector3(), _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3();
const _q0 = new THREE.Quaternion(), _q1 = new THREE.Quaternion();
const _r0 = new THREE.Vector3(), _r1 = new THREE.Vector3();
const _wh = new THREE.Vector3(), _wp = new THREE.Vector3(), _wa = new THREE.Vector3(), _wb = new THREE.Vector3();
const _qi = new THREE.Quaternion();

/**
 * Character = kinematic controller + animation runtime.
 *
 *   state machine ──► ONE source pose ──► inertializer ──► bones
 *                                                        └─► procedural layers:
 *                                                            lean · overlap · look-at · foot IK/locking · squash
 */
export class Character {
  constructor(gltf) {
    this.root = new THREE.Group();
    this.tilt = new THREE.Group();
    this.root.add(this.tilt);
    this.tilt.add(gltf.scene);

    this.bank = new ClipBank(gltf.scene, gltf.animations);
    const bank = this.bank;
    this.B = Object.fromEntries(bank.names.map((n, i) => [n, bank.bones[i]]));
    bank.mesh.frustumCulled = false;
    bank.mesh.castShadow = true;
    bank.mesh.receiveShadow = true;

    this._rigidHead();
    /** Arm reaches driven by gameplay (sheathing): {upper, lower, hand, target: Vector3, w: 0..1, side: ±1} */
    this.reaches = [];

    // --- root motion setup -------------------------------------------------
    const inPlace = new Set(['Walking', 'Running', 'Idle', 'Attack', 'Axe_Spin_Attack']);
    for (const c of Object.values(bank.clips)) {
      if (inPlace.has(c.name)) continue;
      const l = (c.frames - 1) * 3;
      const travel = Math.hypot(c.rawHips[l] - c.rawHips[0], c.rawHips[l + 2] - c.rawHips[2]) * bank.unit;
      if (travel > 0.1) bank.extractRoot(c.name, { xz: true });
    }
    bank.extractRoot(JUMP.clip, { xz: true, y: true });

    // --- locomotion sync ---------------------------------------------------
    this.loco = {
      idle: bank.clips.Idle, walk: bank.clips.Walking, run: bank.clips.Running,
      phase: 0, idleT: 0,
      offW: this._phaseOffset(bank.clips.Walking), offR: this._phaseOffset(bank.clips.Running),
    };

    // --- poses ---------------------------------------------------------------
    this.src = new Pose(bank.nb);
    this.out = new Pose(bank.nb);
    this._pA = new Pose(bank.nb);
    this._pB = new Pose(bank.nb);
    this.inert = new Inertializer(bank.nb);

    // --- kinematics ----------------------------------------------------------
    this.pos = this.root.position;
    this.vel = new THREE.Vector3();
    this.acc = new THREE.Vector3();
    this.yaw = 0;
    this.yawS = { x: 0, v: 0 };
    this.vy = 0;
    this.grounded = true;
    this.speed = 0;

    // --- state ---------------------------------------------------------------
    this.state = 'loco';
    this.t = 0;
    this.move = null;       // current MOVES entry
    this.moveName = '';
    this.queued = null;
    this.hitId = 0;
    this.hitActive = false;
    this.emote = null;
    this.downPhase = 0;
    this.viewer = null;
    this.idleTime = 0;
    this.buffer = { light: 0, heavy: 0, spin: 0, leap: 0, jump: 0 };
    this.events = [];
    this.attackSpeed = 1;
    this.warp = 1;
    this.aimYaw = null;

    // --- procedural layers -----------------------------------------------------
    this.opts = { lean: true, lookAt: true, footIK: true, overlap: true, squash: true, inertialize: true };
    /** Ground height under (x, z): set by the world (flat dojo by default). */
    this.ground = () => 0;
    this.hipDrop = 0;
    this.leanP = { x: 0, v: 0 }; this.leanR = { x: 0, v: 0 };
    this.lagP = 0; this.lagR = 0;
    this.lookYaw = { x: 0, v: 0 }; this.lookPitch = { x: 0, v: 0 }; this.lookW = { x: 0, v: 0 };
    this.squash = { x: 0, v: 0 };
    this.feet = ['Left', 'Right'].map((s) => ({
      side: s, up: this.B[`${s}UpLeg`], low: this.B[`${s}Leg`], foot: this.B[`${s}Foot`], toe: this.B[`${s}ToeBase`],
      locked: false, lockPos: new THREE.Vector3(), lockQuat: new THREE.Quaternion(),
      off: new THREE.Vector3(), offV: new THREE.Vector3(), qOff: new THREE.Quaternion(), stepLen: 0,
      h: 0, prevH: 1, target: new THREE.Vector3(),
    }));
    this.ikWeight = 1;

    // arms are damped toward the idle "carry" pose during jumps so the weapons never read as a strike
    this.armBones = ['Shoulder', 'Arm', 'ForeArm', 'Hand'].flatMap((n) => [bank.index[`Left${n}`], bank.index[`Right${n}`]]);
    this.carry = new Pose(bank.nb);
    bank.sample(this.loco.idle, 0, this.carry, true);
    /** @type {{hand: THREE.Object3D, socket: THREE.Object3D, points: THREE.Vector3[], q: THREE.Quaternion}[]} */
    this.weapons = [];

    this.debug = { state: 'loco', clip: 'Idle', t: 0, rate: 1 };
    bank.sample(this.loco.idle, 0, this.src, true);
  }

  /**
   * The auto-rig leaks a few percent of shoulder weight onto the face and helmet, so every arm
   * swing warps the head. Re-weight the head region so it follows the Head bone rigidly, with a
   * smooth ramp at the neck to avoid a crease.
   */
  _rigidHead() {
    const g = this.bank.mesh.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
    const ix = this.bank.index, head = ix.Head;
    const headSet = new Set([ix.Head, ix.HeadTop_End, ix.headfront]);
    for (let i = 0; i < si.count; i++) {
      let h = 0;
      for (let k = 0; k < 4; k++) if (headSet.has(si.getComponent(i, k))) h += sw.getComponent(i, k);
      if (h < 0.25) continue;
      const h2 = smoothstep(0.25, 0.6, h);
      const rest = h < 0.999 ? (1 - h2) / (1 - h) : 0;
      let placed = false;
      for (let k = 0; k < 4; k++) {
        if (headSet.has(si.getComponent(i, k))) {
          si.setComponent(i, k, head);
          sw.setComponent(i, k, placed ? 0 : h2);
          placed = true;
        } else sw.setComponent(i, k, sw.getComponent(i, k) * rest);
      }
    }
    si.needsUpdate = true; sw.needsUpdate = true;
  }

  /** Phase (0..1) of the left/right foot swing fundamental — lets walk and run share one synced phase. */
  _phaseOffset(c) {
    const N = c.frames - 1, L = c.markers.LeftFoot, R = c.markers.RightFoot;
    let a = 0, b = 0;
    for (let f = 0; f < N; f++) {
      const s = L[f * 3 + 2] - R[f * 3 + 2], ang = (2 * Math.PI * f) / N;
      a += s * Math.cos(ang); b += s * Math.sin(ang);
    }
    return Math.atan2(b, a) / (2 * Math.PI);
  }

  // ---------------------------------------------------------------------------
  // public commands
  // ---------------------------------------------------------------------------

  press(name) { if (name in this.buffer) this.buffer[name] = 0.24; }

  playEmote(name) {
    if (this.state !== 'loco' && this.state !== 'emote' && this.state !== 'viewer') return;
    this.emote = EMOTES[name];
    this.state = 'emote';
    this.t = 0;
    this.inert.transition(0.12);
  }

  knockDown() {
    if (this.state === 'down' || !this.grounded) return;
    this.state = 'down'; this.downPhase = 0; this.t = 0; this.hitActive = false;
    this.inert.transition(0.06);
    this.squashKick(-0.5);
  }

  /** Raw clip preview (loops in place, root motion applied then rewound). */
  viewClip(name) {
    if (!name) { if (this.state === 'viewer') this._toLoco(0.15); return; }
    this.viewer = { clip: this.bank.clips[name], origin: this.pos.clone() };
    this.pos.y = this.ground(this.pos.x, this.pos.z); this.vy = 0; this.grounded = true;
    this.state = 'viewer'; this.t = 0; this.hitActive = false;
    this.inert.transition(0.1);
  }

  squashKick(v) { this.squash.v += v; }

  /**
   * Stand on the ground under the FINAL position (call after the world has confined x, z: otherwise a panda pushing
   * into the pond would follow the pond floor): up quickly, down a little slower, no jitter on uneven ground.
   */
  settle(dt) {
    if (!this.grounded || this.state === 'viewer' || dt <= 0) return;
    const gy = this.ground(this.pos.x, this.pos.z);
    this.pos.y = damp(this.pos.y, gy, gy > this.pos.y ? 0.035 : 0.05, dt);
  }

  /** Register a held prop so the body-avoidance layer can keep it out of the torso and legs. */
  addWeapon(hand, socket, points) { this.weapons.push({ hand, socket, points, q: new THREE.Quaternion() }); }

  _carryArms(w) {
    const a = this.src.q, b = this.carry.q;
    for (const bi of this.armBones) {
      const i = bi * 4;
      const d = a[i] * b[i] + a[i + 1] * b[i + 1] + a[i + 2] * b[i + 2] + a[i + 3] * b[i + 3];
      const tb = d < 0 ? -w : w, sa = 1 - w;
      const x = a[i] * sa + b[i] * tb, y = a[i + 1] * sa + b[i + 1] * tb, z = a[i + 2] * sa + b[i + 2] * tb, ww = a[i + 3] * sa + b[i + 3] * tb;
      const l = 1 / Math.hypot(x, y, z, ww);
      a[i] = x * l; a[i + 1] = y * l; a[i + 2] = z * l; a[i + 3] = ww * l;
    }
  }

  // ---------------------------------------------------------------------------
  // main update
  // ---------------------------------------------------------------------------

  /**
   * @param {number} dt
   * @param {{move: THREE.Vector2, sprint: boolean, walk: boolean, jumpHeld: boolean,
   *          lookTarget: THREE.Vector3|null, aim: (c: Character)=>({yaw:number, dist:number}|null)}} cmd
   */
  update(dt, cmd) {
    for (const k in this.buffer) this.buffer[k] = Math.max(0, this.buffer[k] - dt);
    this.cmd = cmd;
    const moving = cmd.move.lengthSq() > 0.01;

    switch (this.state) {
      case 'loco': this._loco(dt, cmd, moving); break;
      case 'jumpStart': this._jumpStart(dt, cmd); break;
      case 'air': this._air(dt, cmd); break;
      case 'land': this._land(dt, cmd, moving); break;
      case 'action': this._action(dt, cmd, moving); break;
      case 'emote': this._emote(dt, cmd, moving); break;
      case 'down': this._down(dt); break;
      case 'viewer': this._viewer(dt, cmd, moving); break;
    }

    this.speed = Math.hypot(this.vel.x, this.vel.z);
    this.root.rotation.y = this.yaw;

    // source -> inertializer -> bones
    if (!this.opts.inertialize) { this.inert.pending = false; this.inert.off.fill(0); this.inert.offV.fill(0); this.inert.hOff.fill(0); this.inert.hOffV.fill(0); }
    this.inert.update(this.src, dt, this.out);
    this.bank.applyPose(this.out);

    this._procedural(dt, cmd);
    this.debug.state = this.state;
  }

  // ---------------------------------------------------------------------------
  // states
  // ---------------------------------------------------------------------------

  _steer(dt, cmd, maxSpeed, halflife, turnHalflife = 0.075) {
    _v0.set(cmd.move.x * maxSpeed, 0, cmd.move.y * maxSpeed);
    springVec3(this.vel, this.acc, _v0, halflife, dt);
    this.vel.y = 0; this.acc.y = 0;
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;
    if (_v0.lengthSq() > 0.04) this._turnTo(Math.atan2(_v0.x, _v0.z), turnHalflife, dt);
    else this._turnTo(this.yaw, turnHalflife, dt);
  }

  _turnTo(target, halflife, dt) {
    const goal = this.yaw + wrapAngle(target - this.yaw);
    this.yawS.x = this.yaw;
    springScalar(this.yawS, goal, halflife, dt);
    this.yaw = this.yawS.x;
  }

  _locoPose(dt) {
    const L = this.loco, bank = this.bank, T = TUNING;
    const sp = this.speed;
    const ws = T.clipSpeed.Walking, rs = T.clipSpeed.Running;
    const tWR = smoothstep(0, 1, saturate((sp - ws * 1.15) / (rs * 0.8 - ws * 1.15)));
    const moveW = smoothstep(0.05, ws * 0.75, sp);
    const natural = lerp(ws, rs, tWR);
    const cycle = lerp(L.walk.duration, L.run.duration, tWR);
    const rate = sp > 0.05 ? clamp(sp / natural, 0.55, 1.45) : 1;
    L.phase = (L.phase + (dt * rate) / cycle) % 1;
    L.idleT += dt;

    const frac = (x) => x - Math.floor(x);
    if (moveW < 0.999) bank.sample(L.idle, L.idleT, this.src, true);
    if (moveW > 0.001) {
      const a = this._pA, b = this._pB;
      if (tWR < 0.999) bank.sample(L.walk, frac(L.phase + L.offW) * L.walk.duration, a, true);
      if (tWR > 0.001) bank.sample(L.run, frac(L.phase + L.offR) * L.run.duration, b, true);
      const m = tWR <= 0.001 ? a : tWR >= 0.999 ? b : blendPose(a, a, b, tWR);
      if (moveW >= 0.999) this.src.copy(m); else blendPose(this.src, this.src, m, moveW);
    }
    this.debug.clip = moveW < 0.5 ? 'Idle' : tWR < 0.5 ? 'Walking' : 'Running';
    this.debug.t = L.phase; this.debug.rate = rate;
  }

  _loco(dt, cmd, moving) {
    const T = TUNING;
    const max = cmd.walk ? T.walkSpeed : cmd.sprint ? T.sprintSpeed : T.runSpeed;
    this._steer(dt, cmd, max, moving ? 0.11 : 0.085);
    this.speed = Math.hypot(this.vel.x, this.vel.z);
    this._locoPose(dt);

    this.idleTime = this.speed < 0.1 ? this.idleTime + dt : 0;
    if (this.idleTime > 11) { this.idleTime = 0; this.playEmote('alert'); return; }

    if (this.buffer.jump > 0) { this.buffer.jump = 0; this._startJump(); return; }
    for (const k of ['leap', 'spin', 'heavy', 'light']) {
      if (this.buffer[k] > 0) { this._startMove(k === 'light' ? 'light1' : k, 0.05); return; }
    }
  }

  _startJump() {
    this.state = 'jumpStart';
    this.t = JUMP.pre;
    this.inert.transition(0.035);
    this.squashKick(-1.4);
  }

  _jumpStart(dt, cmd) {
    this._steer(dt, cmd, cmd.sprint ? TUNING.sprintSpeed : TUNING.runSpeed, 0.15);
    this.t += dt * 2.4;
    this.bank.sample(this.bank.clips[JUMP.clip], this.t, this.src);
    this._carryArms(0.7);
    this._dbg(JUMP.clip, 2.4);
    if (this.t >= JUMP.takeoff) {
      this.state = 'air'; this.vy = TUNING.jumpSpeed; this.grounded = false; this.cutJump = false;
      this.squashKick(2.6);
      this.events.push({ type: 'jump', pos: this.pos.clone() });
    }
  }

  _air(dt, cmd) {
    const T = TUNING;
    if (!cmd.jumpHeld && this.vy > 3 && !this.cutJump) { this.vy *= 0.55; this.cutJump = true; }
    this.vy -= T.gravity * dt;
    this.pos.y += this.vy * dt;
    this._steer(dt, cmd, cmd.sprint ? T.sprintSpeed : T.runSpeed, 0.28, 0.14);
    // scrub the airborne part of the clip by ballistic phase: pose always matches the arc
    const ph = saturate((T.jumpSpeed - this.vy) / (2 * T.jumpSpeed));
    this.t = lerp(JUMP.takeoff, JUMP.land - 0.03, ph);
    this.bank.sample(this.bank.clips[JUMP.clip], this.t, this.src);
    this._carryArms(0.7);
    this._dbg(JUMP.clip, 0);
    const gLand = this.ground(this.pos.x, this.pos.z);
    if (this.pos.y <= gLand && this.vy < 0) {
      const impact = -this.vy;
      this.pos.y = gLand; this.vy = 0; this.grounded = true;
      this.state = 'land'; this.t = JUMP.land;
      this.inert.transition(0.045);
      this.squashKick(-impact * 0.32);
      this.events.push({ type: 'land', pos: this.pos.clone(), power: saturate(impact / 12) });
    }
  }

  _land(dt, cmd, moving) {
    this._steer(dt, cmd, TUNING.runSpeed * 0.75, 0.1);
    const rate = 1.9;
    this.t += dt * rate;
    this.bank.sample(this.bank.clips[JUMP.clip], this.t, this.src);
    this._carryArms(0.7);
    this._dbg(JUMP.clip, rate);
    const since = this.t - JUMP.land;
    if (since > 0.12) {
      if (this.buffer.jump > 0) { this.buffer.jump = 0; this._startJump(); return; }
      for (const k of ['leap', 'spin', 'heavy', 'light']) if (this.buffer[k] > 0) { this._startMove(k === 'light' ? 'light1' : k, 0.06); return; }
    }
    if ((moving && since > 0.16) || this.t >= JUMP.end) this._toLoco(moving ? 0.11 : 0.16);
  }

  _toLoco(halflife) {
    this.state = 'loco'; this.move = null; this.hitActive = false; this.emote = null; this.viewer = null;
    this.idleTime = 0;
    this.inert.transition(halflife);
  }

  _startMove(name, halflife) {
    this.buffer.light = this.buffer.heavy = this.buffer.spin = this.buffer.leap = 0;
    const m = MOVES[name];
    const contiguous = this.move && this.move.clip === m.clip && Math.abs(this.t - m.t0) < 0.05;
    this.move = m; this.moveName = name; this.queued = null;
    this.state = 'action';
    if (!contiguous) { this.t = m.t0; this.inert.transition(halflife); }
    this._lastHitWin = -1;
    this._slamDone = false;
    // aim: stick direction first, then soft lock-on from the game
    const cmd = this.cmd;
    this.aimYaw = cmd && cmd.move.lengthSq() > 0.04 ? Math.atan2(cmd.move.x, cmd.move.y) : this.yaw;
    this.warp = 1;
    const aim = cmd && cmd.aim ? cmd.aim(this, this.aimYaw) : null;
    if (aim) {
      this.aimYaw = aim.yaw;
      // motion warping: scale root travel so the strike lands at blade reach
      const c = this.bank.clips[m.clip];
      const travel = this.bank.rootAt(c, m.hits[0][0], _v0).z - this.bank.rootAt(c, m.t0, _v1).z;
      if (travel > 0.25) this.warp = clamp((aim.dist - 1.75) / travel, 0.15, 1.5);
    }
    this.events.push({ type: 'attackStart', name });
  }

  _rate(m, t) {
    let r = 1;
    for (const [from, rate] of m.rate) if (t >= from) r = rate;
    return r * this.attackSpeed;
  }

  _applyRoot(clip, t0, t1, scale = 1) {
    this.bank.rootAt(clip, t0, _r0);
    this.bank.rootAt(clip, t1, _r1).sub(_r0);
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw);
    this.pos.x += (_r1.x * c + _r1.z * s) * scale;
    this.pos.z += (-_r1.x * s + _r1.z * c) * scale;
  }

  _action(dt, cmd, moving) {
    const m = this.move, clip = this.bank.clips[m.clip];
    const rate = this._rate(m, this.t);
    const t0 = this.t;
    this.t = Math.min(this.t + dt * rate, m.t1);

    // carry a little momentum into the attack, then let root motion drive
    springVec3(this.vel, this.acc, _v0.set(0, 0, 0), 0.07, dt);
    this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt;
    if (this.t < m.hits[0][0]) this._turnTo(this.aimYaw, 0.05, dt); else this._turnTo(this.yaw, 0.05, dt);
    this._applyRoot(clip, t0, this.t, this.warp);
    this.bank.sample(clip, this.t, this.src);
    this._dbg(m.clip, rate);

    // hit windows
    this.hitActive = false;
    m.hits.forEach(([a, b], i) => {
      if (this.t >= a && this.t <= b) {
        this.hitActive = true;
        if (this._lastHitWin !== i) { this._lastHitWin = i; this.hitId++; this.events.push({ type: 'swing', power: m.power }); }
      }
    });
    if (m.slamAt && !this._slamDone && this.t >= m.slamAt) {
      this._slamDone = true;
      this.events.push({ type: 'slam', power: m.power });
      this.squashKick(-1.2);
    }

    // chaining / cancelling
    if (this.t >= m.cancel) {
      for (const k in m.chain) {
        if (this.buffer[k] > 0) {
          const next = MOVES[m.chain[k]];
          if (next.clip === m.clip && Math.abs(next.t0 - m.t1) < 0.01) { this.queued = m.chain[k]; this.buffer[k] = 0; } else { this._startMove(m.chain[k], 0.07); return; }
        }
      }
      if (this.buffer.jump > 0 && this.t >= m.moveCancel) { this.buffer.jump = 0; this._startJump(); this.move = null; this.hitActive = false; return; }
    }
    if (this.t >= m.moveCancel && moving && !this.queued) { this._toLoco(0.13); return; }
    if (this.t >= m.t1) {
      if (this.queued) this._startMove(this.queued, 0.05); else this._toLoco(0.15);
    }
  }

  _emote(dt, cmd, moving) {
    const e = this.emote, clip = this.bank.clips[e.clip];
    this._steer(dt, { move: _zero2 }, 0, 0.08);
    const t0 = this.t;
    this.t += dt;
    if (e.loop && this.t >= clip.duration) { this.t -= clip.duration; }
    else if (clip.hasRootMotion) this._applyRoot(clip, t0, Math.min(this.t, clip.duration));
    this.bank.sample(clip, this.t, this.src, e.loop);
    this._dbg(e.clip, 1);
    const interrupt = moving || this.buffer.jump > 0 || this.buffer.light > 0 || this.buffer.heavy > 0 || this.buffer.spin > 0 || this.buffer.leap > 0;
    if (interrupt || (!e.loop && this.t >= clip.duration)) this._toLoco(interrupt ? 0.14 : 0.2);
  }

  _down(dt) {
    const K = KNOCKDOWN, clip = this.bank.clips[K.clip];
    springVec3(this.vel, this.acc, _v0.set(0, 0, 0), 0.05, dt);
    const t0 = this.t;
    if (this.downPhase === 0) {
      this.t = Math.min(this.t + dt * 1.15, clip.duration);
      this._applyRoot(clip, t0, this.t);
      if (!this._thud && this.t > 1.55) { this._thud = true; this.events.push({ type: 'land', pos: this.pos.clone(), power: 0.9 }); }
      if (this.t >= clip.duration) { this.downPhase = 1; this._lie = 0; }
    } else if (this.downPhase === 1) {
      this._lie += dt;
      if (this._lie > K.lie) { this.downPhase = 2; this.t = K.upFrom; this.inert.transition(0.1); }
    } else {
      // no get-up clip in the set: play the fall backwards with an eased rate
      const u = saturate((K.upFrom - this.t) / (K.upFrom - K.upTo));
      this.t = Math.max(K.upTo, this.t - dt * K.upRate * lerp(0.55, 1.25, smoothstep(0, 0.5, u)));
      this._applyRoot(clip, t0, this.t);
      if (this.t <= K.upTo) { this._thud = false; this._toLoco(0.2); return; }
    }
    this.bank.sample(clip, this.t, this.src);
    this._dbg(K.clip, this.downPhase === 2 ? -K.upRate : 1.15);
  }

  _viewer(dt, cmd, moving) {
    const v = this.viewer, clip = v.clip;
    springVec3(this.vel, this.acc, _v0.set(0, 0, 0), 0.05, dt);
    const t0 = this.t;
    this.t += dt * (v.rate ?? 1);
    if (this.t >= clip.duration) {
      this._applyRoot(clip, t0, clip.duration);
      this.t = 0; this.pos.copy(v.origin);
      this.inert.transition(0.08);
    } else if (!v.paused) this._applyRoot(clip, t0, this.t);
    this.bank.sample(clip, this.t, this.src);
    this._dbg(clip.name, v.rate ?? 1);
    if (moving || this.buffer.jump > 0 || this.buffer.light > 0 || this.buffer.heavy > 0) this._toLoco(0.15);
  }

  _dbg(clip, rate) { this.debug.clip = clip; this.debug.t = this.t; this.debug.rate = rate; }

  // ---------------------------------------------------------------------------
  // procedural layers (run after the animated pose is on the bones)
  // ---------------------------------------------------------------------------

  _procedural(dt, cmd) {
    const o = this.opts, B = this.B;
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    const fwd = _v0.set(sy, 0, cy);
    const side = _v1.set(cy, 0, -sy); // character local +X in world
    const mobile = this.state === 'loco' || this.state === 'land' || this.state === 'jumpStart';

    // ---- lean into acceleration (banking in turns, pitch on start/stop) ----
    const ax = this.acc.dot(side), az = this.acc.dot(fwd);
    let rollT = 0, pitchT = 0;
    if (o.lean && mobile) {
      rollT = -clamp(ax * 0.017, -0.25, 0.25);
      pitchT = clamp(az * 0.011, -0.16, 0.2) + smoothstep(TUNING.runSpeed, TUNING.sprintSpeed, this.speed) * 0.07;
    } else if (o.lean && this.state === 'air') {
      pitchT = clamp(this.speed * 0.012, 0, 0.1);
    }
    springScalar(this.leanR, rollT, 0.11, dt);
    springScalar(this.leanP, pitchT, 0.11, dt);
    this.tilt.scale.set(1, 1, 1);

    // ---- foot targets are taken from the UN-leaned pose so the feet stay where the animation put them ----
    this.tilt.rotation.set(0, 0, 0);
    this.tilt.position.y = -this.hipDrop;
    const useIK = o.footIK && this.grounded && this.state !== 'down';
    this.ikWeight = damp(this.ikWeight, useIK ? 1 : 0, 0.05, dt);
    const speedLock = this.speed < 0.35;
    for (const f of this.feet) {
      f.foot.getWorldPosition(f.target);
      f.foot.getWorldQuaternion(f.lockQuat0 || (f.lockQuat0 = new THREE.Quaternion()));
      f.toe.getWorldPosition(_v2);
      f.prevH = f.h;
      // heights above the ground the animation was made on (flat, at pos.y): undo the hip drop
      f.h = Math.min(f.target.y + this.hipDrop - this.pos.y - this.bank.ankleGround, _v2.y + this.hipDrop - this.pos.y - this.bank.toeGround);
      // where the real ground is under this foot, relative to the root (uneven terrain)
      f.gOff = clamp(this.ground(f.target.x, f.target.z) - this.pos.y, -0.45, 0.45);
    }
    // lower the hips just enough for the lower foot to reach its ground (slopes, steps)
    const lowest = Math.min(this.feet[0].gOff || 0, this.feet[1].gOff || 0);
    this.hipDrop = damp(this.hipDrop, useIK ? Math.max(0, -lowest) : 0, 0.06, dt);
    this.tilt.rotation.set(this.leanP.x, 0, this.leanR.x);

    // ---- upper body overlap: spine lags behind sharp accelerations ----
    if (o.overlap) {
      this.lagP = damp(this.lagP, this.leanP.x, 0.2, dt);
      this.lagR = damp(this.lagR, this.leanR.x, 0.2, dt);
      const dp = (this.lagP - this.leanP.x) * 0.55, dr = (this.lagR - this.leanR.x) * 0.55;
      if (Math.abs(dp) + Math.abs(dr) > 1e-4) {
        _q0.setFromAxisAngle(side, dp);
        _q1.setFromAxisAngle(fwd, dr);
        _q0.multiply(_q1);
        rotateWorld(B.Spine1, _q0);
        rotateWorld(B.Neck, _q0);
      }
    }

    // ---- look-at: spine2 / neck / head share the aim ----
    let wT = 0, yawT = 0, pitchT2 = 0;
    if (o.lookAt && cmd.lookTarget && (this.state === 'loco' || this.state === 'air' || this.state === 'land' || this.state === 'action')) {
      B.Head.getWorldPosition(_v2);
      const dx = cmd.lookTarget.x - _v2.x, dy = cmd.lookTarget.y - _v2.y, dz = cmd.lookTarget.z - _v2.z;
      const lx = dx * cy - dz * sy, lz = dx * sy + dz * cy;
      const yl = Math.atan2(lx, lz);
      if (Math.abs(yl) < 2.1) {
        yawT = clamp(yl, -1.1, 1.1);
        pitchT2 = clamp(Math.atan2(dy, Math.hypot(lx, lz)), -0.5, 0.45);
        wT = this.state === 'action' ? 0.35 : 1;
      }
    }
    springScalar(this.lookW, wT, 0.12, dt);
    springScalar(this.lookYaw, yawT, 0.1, dt);
    springScalar(this.lookPitch, pitchT2, 0.1, dt);
    if (this.lookW.x > 0.01) {
      const w = this.lookW.x;
      for (const [bone, k] of [[B.Spine2, 0.2], [B.Neck, 0.3], [B.Head, 0.5]]) {
        _q0.setFromAxisAngle(UP, this.lookYaw.x * k * w);
        _q1.setFromAxisAngle(side, -this.lookPitch.x * k * w);
        rotateWorld(bone, _q0.multiply(_q1));
      }
    }

    // ---- arm reaches (hand goes to the holster while sheathing / drawing) ----
    for (const r of this.reaches) {
      if (r.w < 0.005) continue;
      _v2.copy(side).multiplyScalar(r.side).addScaledVector(fwd, -0.35).addScaledVector(UP, 0.25);
      twoBoneIK(r.upper, r.lower, r.hand, r.target, _v2, r.w);
    }

    // ---- keep held weapons out of the body ----
    this._avoidBody(dt);

    // ---- foot IK + foot locking ----
    if (this.ikWeight > 0.01) this._footIK(dt, fwd, speedLock);
    else for (const f of this.feet) { f.locked = false; f.off.set(0, 0, 0); }

    // ---- footstep events ----
    if (this.grounded && this.speed > 0.8 && this.state === 'loco') {
      for (const f of this.feet) if (f.h < 0.04 && f.prevH >= 0.04) this.events.push({ type: 'step', pos: f.target.clone(), speed: this.speed });
    }

    // ---- squash & stretch (volume preserving) ----
    springScalar(this.squash, 0, 0.075, dt);
    if (o.squash) {
      const s = clamp(this.squash.x * 0.03, -0.07, 0.07);
      const k = 1 / Math.sqrt(1 + s);
      this.tilt.scale.set(k, 1 + s, k);
    }
  }

  /**
   * The rig has no fingers and the clips were authored bare-handed, so long props sweep through
   * the torso. Model the body as a vertical capsule and swing the wrist just enough to clear it.
   */
  _avoidBody(dt) {
    if (!this.weapons.length) return;
    const B = this.B;
    B.Hips.getWorldPosition(_v2);
    const cx = _v2.x, cz = _v2.z, y0 = this.pos.y;
    const attacking = this.state === 'action';
    const k = 1 - Math.exp(-dt * (attacking ? 30 : 16));
    for (const w of this.weapons) {
      _q0.identity();
      if (w.socket.visible && !w.socket.userData.holstered) {
        const down = this.state === 'down';
        w.hand.getWorldPosition(_wh);
        w.socket.updateWorldMatrix(true, false);
        const side = Math.sign((_wh.x - cx) * Math.cos(this.yaw) - (_wh.z - cz) * Math.sin(this.yaw)) || 1;
        if (down) {
          // lying on the ground: let the prop rest flat instead of pointing at the sky
          _wa.copy(w.points[w.points.length - 1]).applyMatrix4(w.socket.matrixWorld).sub(_wh);
          _wb.copy(_wa); _wb.y = 0;
          if (_wb.lengthSq() < 0.01) _wb.set(Math.cos(this.yaw) * side, 0, -Math.sin(this.yaw) * side);
          _wb.normalize().multiplyScalar(_wa.length()); _wb.y = y0 + 0.06 - _wh.y;
          _q0.setFromUnitVectors(_wa.normalize(), _wb.normalize());
        }
        for (let it = 0; it < 3; it++) {
          let worst = 0, wx = 0, wy = 0, wz = 0, wr = 0, wd = 0, ground = false;
          for (const pt of w.points) {
            _wp.copy(pt).applyMatrix4(w.socket.matrixWorld).sub(_wh).applyQuaternion(_q0).add(_wh);
            const h = _wp.y - y0;
            if (0.04 - h > worst) { worst = 0.04 - h; wx = _wp.x; wy = _wp.y; wz = _wp.z; ground = true; }
            if (down || h < 0.05 || h > 2.25) continue;
            let r = h < 1.3 ? 0.5 : 0.4;
            if (attacking) r *= 0.62;
            const d = Math.hypot(_wp.x - cx, _wp.z - cz);
            if (r - d > worst) { worst = r - d; wx = _wp.x; wy = _wp.y; wz = _wp.z; wr = r; wd = d; ground = false; }
          }
          if (worst < 0.005) break;
          _wa.set(wx, wy, wz).sub(_wh);
          if (ground) _wb.set(wx, y0 + 0.05, wz).sub(_wh);
          else {
            // push the worst point radially out of the capsule (sideways if it sits on the axis)
            let nx = wx - cx, nz = wz - cz;
            if (wd < 0.05) { nx = Math.cos(this.yaw) * side; nz = -Math.sin(this.yaw) * side; } else { nx /= wd; nz /= wd; }
            _wb.set(cx + nx * (wr + 0.02), wy, cz + nz * (wr + 0.02)).sub(_wh);
          }
          if (_wa.lengthSq() < 1e-4 || _wb.lengthSq() < 1e-4) break;
          _q1.setFromUnitVectors(_wa.normalize(), _wb.normalize());
          _q0.premultiply(_q1);
        }
        const ang = 2 * Math.acos(Math.min(1, Math.abs(_q0.w)));
        if (ang > 1.3 && !down) _q0.slerp(_qi.identity(), 1 - 1.3 / ang);
      }
      w.q.slerp(_q0, k);
      if (Math.abs(w.q.w) < 0.99999) rotateWorld(w.hand, w.q);
    }
  }

  _footIK(dt, fwd, speedLock) {
    const canLock = speedLock && (this.state === 'loco' || this.state === 'emote' || this.state === 'action');
    const other = (f) => this.feet[f === this.feet[0] ? 1 : 0];
    for (const f of this.feet) {
      const anim = f.target; // animated (un-leaned) ankle position, world
      const planted = canLock && f.h < 0.05;
      if (planted) {
        if (!f.locked && f.off.lengthSq() < 0.0004) {
          f.locked = true;
          f.lockPos.copy(anim).add(f.off);
          f.lockQuat.copy(f.lockQuat0);
        }
        if (f.locked) {
          const err = Math.hypot(f.lockPos.x - anim.x, f.lockPos.z - anim.z);
          const twist = f.lockQuat.angleTo(f.lockQuat0);
          const o = other(f);
          const otherStepping = !o.locked && o.off.lengthSq() > 0.0009;
          if (err > 0.34 || twist > 1.0 || ((err > 0.13 || twist > 0.5) && !otherStepping)) this._release(f, anim);
        }
      } else if (f.locked) this._release(f, anim);

      if (f.locked) {
        f.off.set(f.lockPos.x - anim.x, 0, f.lockPos.z - anim.z);
        f.qOff.copy(f.lockQuat).multiply(_q0.copy(f.lockQuat0).invert());
      } else {
        // the released foot "steps" back to its animated spot: spring + small arc
        springVec3(f.off, f.offV, _v2.set(0, 0, 0), 0.055, dt);
        f.qOff.slerp(_q0.identity(), 1 - Math.exp(-dt * 14));
      }
      const lift = f.locked || f.stepLen < 1e-3 ? 0 : Math.sin(Math.PI * saturate(Math.hypot(f.off.x, f.off.z) / f.stepLen)) * Math.min(0.09, f.stepLen * 0.45);
      _v2.copy(anim).add(f.off);
      const gOff = f.gOff || 0;
      _v2.y = Math.max(anim.y + this.hipDrop + gOff + lift, this.pos.y + gOff + this.bank.ankleGround * 0.92);

      _q1.copy(f.qOff).multiply(f.lockQuat0); // desired foot world rotation
      twoBoneIK(f.up, f.low, f.foot, _v2, fwd, this.ikWeight);
      if (this.ikWeight > 0.99) setWorldQuaternion(f.foot, _q1);
      else { f.foot.getWorldQuaternion(_q0); setWorldQuaternion(f.foot, _q0.slerp(_q1, this.ikWeight)); }
    }
  }

  _release(f, anim) {
    f.locked = false;
    f.off.set(f.lockPos.x - anim.x, 0, f.lockPos.z - anim.z);
    f.offV.set(0, 0, 0);
    f.stepLen = Math.hypot(f.off.x, f.off.z);
  }
}

const _zero2 = new THREE.Vector2();
