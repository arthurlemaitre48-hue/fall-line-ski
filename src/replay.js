// Records the last 40 seconds of every body part, then lets you scrub, film and export it.
import * as T from "three";
const V = () => new T.Vector3(),
  HZ = 30,
  MAX = HZ * 40;
export class Replay {
  constructor(sk) {
    this.sk = sk;
    this.f = [];
    this.acc = 0;
    this.tp = V();
    this.tq = new T.Quaternion();
    this.keys = [];
  }
  clear() {
    this.f = [];
    this.keys = [];
  }
  rec(dt, x) {
    this.acc += dt;
    if (this.acc < 1 / HZ) return;
    this.acc = Math.min(this.acc - 1 / HZ, 1 / HZ);
    const s = this.sk,
      ps = s.parts(),
      a = new Float32Array(ps.length * 7);
    s.root.updateMatrixWorld(true);
    ps.forEach((o, i) => {
      o.getWorldPosition(this.tp).toArray(a, i * 7);
      o.getWorldQuaternion(this.tq).toArray(a, i * 7 + 3);
    });
    this.f.push({ a, fx: [s.flex.value.x, s.flex.value.y], ...x });
    if (this.f.length > MAX) this.f.shift();
  }
  get len() {
    return Math.max(0, (this.f.length - 1) / HZ);
  }
  show(t) {
    const n = this.f.length;
    if (!n) return null;
    const u = Math.max(0, Math.min(n - 1.001, t * HZ)),
      i = u | 0,
      k = u - i,
      A = this.f[i],
      B = this.f[Math.min(n - 1, i + 1)],
      s = this.sk,
      ps = s.parts(),
      q2 = new T.Quaternion(),
      p2 = V(),
      cut = Math.hypot(A.p[0] - B.p[0], A.p[2] - B.p[2]) > 4;
    s.root.position.set(0, 0, 0);
    s.root.quaternion.identity();
    ps.forEach((o, j) => {
      o.position.fromArray(A.a, j * 7);
      o.quaternion.fromArray(A.a, j * 7 + 3);
      if (!cut) {
        o.position.lerp(p2.fromArray(B.a, j * 7), k);
        o.quaternion.slerp(q2.fromArray(B.a, j * 7 + 3), k);
      }
    });
    s.flex.value.set(A.fx[0] + (B.fx[0] - A.fx[0]) * k, A.fx[1] + (B.fx[1] - A.fx[1]) * k);
    const L = (a, b) => (cut ? a.slice() : a.map((v, j) => v + (b[j] - v) * k));
    return { ...A, p: L(A.p, B.p), v: L(A.v, B.v) };
  }
  addKey(t, cam) {
    this.keys = this.keys.filter((k) => Math.abs(k.t - t) > 0.15);
    this.keys.push({ t, p: cam.position.clone(), q: cam.quaternion.clone(), f: cam.fov });
    this.keys.sort((a, b) => a.t - b.t);
  }
  // smooth camera path through the keyframes
  path(t, cam) {
    const K = this.keys;
    if (!K.length) return false;
    let i = 0;
    while (i < K.length - 1 && K[i + 1].t <= t) i++;
    const a = K[i],
      b = K[Math.min(K.length - 1, i + 1)],
      o = K[Math.max(0, i - 1)],
      c = K[Math.min(K.length - 1, i + 2)];
    if (a == b || t <= a.t) {
      cam.position.copy(a.p);
      cam.quaternion.copy(a.q);
      cam.fov = a.f;
      return true;
    }
    const u = (t - a.t) / (b.t - a.t),
      u2 = u * u,
      u3 = u2 * u,
      cr = (e) =>
        0.5 *
        (2 * a.p[e] +
          (b.p[e] - o.p[e]) * u +
          (2 * o.p[e] - 5 * a.p[e] + 4 * b.p[e] - c.p[e]) * u2 +
          (3 * a.p[e] - o.p[e] - 3 * b.p[e] + c.p[e]) * u3),
      s = u2 * (3 - 2 * u);
    cam.position.set(cr("x"), cr("y"), cr("z"));
    cam.quaternion.slerpQuaternions(a.q, b.q, s);
    cam.fov = a.f + (b.f - a.f) * s;
    return true;
  }
}
