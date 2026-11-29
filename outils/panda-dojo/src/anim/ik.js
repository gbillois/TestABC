import * as THREE from 'three';

const _pq = new THREE.Quaternion();
const _t = new THREE.Quaternion();
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
const _dir = new THREE.Vector3(), _pole = new THREE.Vector3(), _k = new THREE.Vector3();
const _u = new THREE.Vector3(), _w = new THREE.Vector3();
const _q = new THREE.Quaternion();

/** Pre-multiply a bone's WORLD rotation by dq (keeps the bone's position, moves its children). */
export function rotateWorld(bone, dq) {
  bone.parent.getWorldQuaternion(_pq);
  _t.copy(_pq).invert().multiply(dq).multiply(_pq);
  bone.quaternion.premultiply(_t).normalize();
}

/** Force a bone's WORLD rotation. */
export function setWorldQuaternion(bone, q) {
  bone.parent.getWorldQuaternion(_pq);
  bone.quaternion.copy(_pq.invert()).multiply(q).normalize();
}

/**
 * Analytic two-bone IK in world space. Keeps the current bend direction (no knee flips),
 * introduces no twist, and is agnostic to the rig's local axes.
 */
export function twoBoneIK(upper, lower, end, target, poleHint, weight = 1) {
  upper.getWorldPosition(_a);
  lower.getWorldPosition(_b);
  end.getWorldPosition(_c);
  const l1 = _a.distanceTo(_b), l2 = _b.distanceTo(_c);
  if (weight < 1) _k.copy(_c).lerp(target, weight); else _k.copy(target);
  _dir.copy(_k).sub(_a);
  const d = Math.min(Math.max(_dir.length(), Math.abs(l1 - l2) + 1e-3), (l1 + l2) * 0.9995);
  _dir.normalize();

  // bend plane: current knee direction, biased by the hint so straight legs stay stable
  _u.copy(_b).sub(_a);
  _pole.copy(_u).addScaledVector(_dir, -_u.dot(_dir));
  _w.copy(poleHint).addScaledVector(_dir, -poleHint.dot(_dir)).normalize();
  _pole.addScaledVector(_w, l1 * 0.25);
  if (_pole.lengthSq() < 1e-8) _pole.copy(_w);
  _pole.normalize();

  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const y = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  _k.copy(_a).addScaledVector(_dir, x).addScaledVector(_pole, y); // desired knee

  _u.copy(_b).sub(_a).normalize();
  _w.copy(_k).sub(_a).normalize();
  rotateWorld(upper, _q.setFromUnitVectors(_u, _w));

  lower.getWorldPosition(_b);
  end.getWorldPosition(_c);
  _u.copy(_c).sub(_b).normalize();
  _w.copy(_a).addScaledVector(_dir, d).sub(_b).normalize();
  rotateWorld(lower, _q.setFromUnitVectors(_u, _w));
}
