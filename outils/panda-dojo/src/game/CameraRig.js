import * as THREE from 'three';
import { springScalar, springVec3, clamp, damp } from '../anim/springs.js';

const _look = new THREE.Vector3();

/** Third-person orbit camera: sprung follow, FOV kick, trauma-based shake. */
export class CameraRig {
  constructor(camera) {
    this.camera = camera;
    this.yaw = Math.PI; this.pitch = 0.16; this.dist = 7.6;
    this.target = new THREE.Vector3(0, 1.5, 0); this.tv = new THREE.Vector3();
    this.fov = { x: 40, v: 0 };
    this.trauma = 0; this.t = 0;
    this.orbit = false;
    this.lead = new THREE.Vector3();
  }
  /** Yaw of the direction the camera looks along (movement is relative to this). */
  get heading() { return this.yaw + Math.PI; }
  /** Swing behind the character (facing = its yaw). */
  recenter(facing) { this.yaw += Math.atan2(Math.sin(facing - Math.PI - this.yaw), Math.cos(facing - Math.PI - this.yaw)); this.pitch = 0.16; }
  rotate(dx, dy) { this.yaw -= dx; this.pitch = clamp(this.pitch + dy, -0.22, 1.25); }
  zoom(d) { this.dist = clamp(this.dist * (1 + d), 3.2, 16); }
  shake(a) { this.trauma = Math.min(1, this.trauma + a); }
  kick(v) { this.fov.v += v; }

  update(dt, focus, vel, sprintFrac) {
    this.t += dt;
    if (this.orbit) this.yaw += dt * 0.3;
    this.lead.x = damp(this.lead.x, vel.x * 0.16, 0.25, dt);
    this.lead.z = damp(this.lead.z, vel.z * 0.16, 0.25, dt);
    const g0 = this.ground ? this.ground(focus.x, focus.z) : 0;   // follow the ground fully, a jump only partly
    _look.set(focus.x + this.lead.x, 1.45 + g0 + (focus.y - g0) * 0.6, focus.z + this.lead.z);
    springVec3(this.target, this.tv, _look, 0.085, dt);
    springScalar(this.fov, 40 + sprintFrac * 7, 0.18, dt);

    const cp = Math.cos(this.pitch);
    const c = this.camera;
    c.position.set(
      this.target.x + Math.sin(this.yaw) * cp * this.dist,
      this.target.y + Math.sin(this.pitch) * this.dist,
      this.target.z + Math.cos(this.yaw) * cp * this.dist,
    );
    // never under the ground (the valley is not flat any more)
    const gy = this.ground ? this.ground(c.position.x, c.position.z) : 0;
    if (c.position.y < gy + 0.45) c.position.y = gy + 0.45;
    c.lookAt(this.target);

    this.trauma = Math.max(0, this.trauma - dt * 1.9);
    const s = this.trauma * this.trauma, t = this.t;
    if (s > 1e-4) {
      c.position.x += s * 0.14 * Math.sin(t * 61.3) * Math.sin(t * 17.1 + 1);
      c.position.y += s * 0.14 * Math.sin(t * 53.7 + 2) * Math.sin(t * 23.3);
      c.rotation.z += s * 0.035 * Math.sin(t * 47.9 + 4);
      c.rotation.x += s * 0.02 * Math.sin(t * 71.3 + 1.3);
    }
    if (Math.abs(c.fov - this.fov.x) > 0.01) { c.fov = this.fov.x; c.updateProjectionMatrix(); }
  }
}
