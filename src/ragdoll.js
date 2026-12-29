// Verlet ragdoll: body points held by bones and joint limits, colliding with snow, rails, trees and houses.
import * as T from "three";
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const I = {
  pel: 0,
  nek: 1,
  hed: 2,
  shL: 3,
  shR: 4,
  elL: 5,
  elR: 6,
  haL: 7,
  haR: 8,
  hpL: 9,
  hpR: 10,
  knL: 11,
  knR: 12,
  ftL: 13,
  ftR: 14,
  toL: 15,
  toR: 16,
  tpL: 17,
  tlL: 18,
  tpR: 19,
  tlR: 20,
};
const RAD = [
    0.14, 0.13, 0.125, 0.1, 0.1, 0.06, 0.06, 0.05, 0.05, 0.12, 0.12, 0.085, 0.085, 0.06, 0.06, 0.05, 0.05, 0.02, 0.02, 0.02, 0.02,
  ],
  INV = [0.55, 0.6, 1, 0.9, 0.9, 1.4, 1.4, 1.9, 1.9, 0.8, 0.8, 1.1, 1.1, 1.3, 1.3, 1.6, 1.6, 1.8, 1.8, 1.8, 1.8];
// [a, b, length or min, max, stiffness]
const B = [
  [0, 1, 0.6],
  [1, 2, 0.2],
  [1, 3, 0.195],
  [1, 4, 0.195],
  [3, 4, 0.37],
  [0, 9, 0.1],
  [0, 10, 0.1],
  [9, 10, 0.19],
  [3, 5, 0.29],
  [4, 6, 0.29],
  [5, 7, 0.262],
  [6, 8, 0.262],
  [9, 11, 0.401],
  [10, 12, 0.401],
  [11, 13, 0.36],
  [12, 14, 0.36],
  [13, 15, 0.17],
  [14, 16, 0.17],
].map((q) => [q[0], q[1], q[2], q[2], 1]);
const L = [
  [3, 9, 0.44, 0.6, 0.6],
  [4, 10, 0.44, 0.6, 0.6],
  [3, 10, 0.5, 0.68, 0.6],
  [4, 9, 0.5, 0.68, 0.6],
  [0, 3, 0.52, 0.66, 0.7],
  [0, 4, 0.52, 0.66, 0.7],
  [2, 0, 0.62, 0.8, 0.5],
  [2, 3, 0.19, 0.3, 0.6],
  [2, 4, 0.19, 0.3, 0.6],
  [3, 7, 0.2, 0.545, 0.8],
  [4, 8, 0.2, 0.545, 0.8],
  [9, 13, 0.3, 0.752, 0.8],
  [10, 14, 0.3, 0.752, 0.8],
  [11, 12, 0.13, 0.95, 0.5],
  [13, 14, 0.12, 1.25, 0.5],
  [1, 11, 0.34, 1.02, 0.5],
  [1, 12, 0.34, 1.02, 0.5],
  [11, 15, 0.3, 0.46, 0.7],
  [12, 16, 0.3, 0.46, 0.7],
  [7, 0, 0.14, 0.95, 0.3],
  [8, 0, 0.14, 0.95, 0.3],
  [7, 2, 0.13, 0.9, 0.3],
  [8, 2, 0.13, 0.9, 0.3],
];
const K0 = [
    [17, 18, 1.7],
    [19, 20, 1.7],
  ].map((q) => [q[0], q[1], q[2], q[2], 1]),
  A0 = [
    [13, 17, 0.93, 0.93, 1],
    [13, 18, 0.79, 0.79, 1],
    [15, 17, 0.77, 0.77, 0.9],
    [14, 19, 0.93, 0.93, 1],
    [14, 20, 0.79, 0.79, 1],
    [16, 19, 0.77, 0.77, 0.9],
    [11, 17, 0.8, 1.12, 0.6],
    [12, 19, 0.8, 1.12, 0.6],
  ];
let K = K0,
  A = A0;
// self-collision: keep limbs out of the body
const S = [
  [5, 0, 0.24],
  [6, 0, 0.24],
  [7, 0, 0.2],
  [8, 0, 0.2],
  [7, 2, 0.17],
  [8, 2, 0.17],
  [11, 1, 0.36],
  [12, 1, 0.36],
  [11, 2, 0.27],
  [12, 2, 0.27],
  [13, 14, 0.17],
  [11, 12, 0.16],
  [13, 0, 0.3],
  [14, 0, 0.3],
  [7, 8, 0.1],
  [5, 1, 0.24],
  [6, 1, 0.24],
].map((q) => [q[0], q[1], q[2], 9, 0.8]);
// reflex poses in the pelvis frame [out, up, forward]: hands, elbows, knees, ankles
const POSE = {
  air: { ha: [0.62, 0.62, 0.22], el: [0.44, 0.54, -0.02], kn: [0.17, -0.3, 0.24], ft: [0.2, -0.62, 0.02] },
  brace: { ha: [0.2, 0.62, 0.52], el: [0.34, 0.42, 0.22], kn: [0.15, -0.2, 0.34], ft: [0.15, -0.48, 0.1] },
  curl: { ha: [0.12, 0.62, 0.3], el: [0.27, 0.38, 0.24], kn: [0.12, 0.1, 0.38], ft: [0.12, -0.22, 0.22] },
  slide: { ha: [0.66, 0.52, 0.16], el: [0.44, 0.44, 0.04], kn: [0.22, -0.34, 0.18], ft: [0.3, -0.68, 0.02] },
};
export class Ragdoll {
  constructor(w) {
    this.w = w;
    this.k = 1;
    this.p = RAD.map(() => V());
    this.o = RAD.map(() => V());
    this.on = false;
    this.hits = [];
    this.pose = JSON.parse(JSON.stringify(POSE.air));
  }
  start(pts, vel, om, hard, bd) {
    const D = (a, b) => pts[a].distanceTo(pts[b]);
    if (bd) {
      const l = (a, b, k = 1) => [a, b, D(a, b), D(a, b), k];
      K = [l(17, 18), l(19, 20), l(17, 19), l(18, 20), l(17, 20), l(18, 19)];
      A = [l(13, 17), l(13, 18), l(15, 17, 0.8), l(14, 19), l(14, 20), l(16, 19, 0.8), l(13, 19), l(14, 18)];
    } else {
      K = K0;
      A = A0;
    }
    this.bd = bd;
    const c = pts[0];
    pts.forEach((q, i) => {
      this.p[i].copy(q);
      const r = q.clone().sub(c),
        v = vel.clone().add(om.clone().cross(r));
      this.o[i].copy(q).addScaledVector(v, -1 / 120);
    });
    this.ej = [false, false];
    this.hard = hard;
    this.on = true;
    this.t = 0;
    this.rest = 0;
    this.imp = 0;
    this.vel = vel.clone();
    this.touch = 0;
    this.first = 0;
    this.air = 0;
    this.seed = Math.random() * 9;
    const P = c;
    this.rails = this.w.rails.filter((r) => r.pts.some((q) => Math.abs(q[0] - P.x) < 26 && Math.abs(q[2] - P.z) < 34));
  }
  con(q) {
    const [a, b, mn, mx, k] = q,
      p = this.p[a],
      r = this.p[b],
      dx = r.x - p.x,
      dy = r.y - p.y,
      dz = r.z - p.z,
      d = Math.hypot(dx, dy, dz) || 1e-5;
    let t = d < mn ? mn : d > mx ? mx : d;
    if (t == d) return;
    const wa = INV[a],
      wb = INV[b],
      f = (((d - t) / d) * k) / (wa + wb);
    p.x += dx * f * wa;
    p.y += dy * f * wa;
    p.z += dz * f * wa;
    r.x -= dx * f * wb;
    r.y -= dy * f * wb;
    r.z -= dz * f * wb;
  }
  frame() {
    const P = this.p,
      u = P[1].clone().sub(P[0]).normalize(),
      s = P[9].clone().sub(P[10]);
    s.addScaledVector(u, -s.dot(u)).normalize();
    return { u, s, f: s.clone().cross(u) };
  }
  // muscles pull the limbs toward a reflex pose and push back on the trunk
  muscles(dt) {
    const P = this.p,
      sp = this.vel.length(),
      spin = this.om || 0;
    const tgt =
        this.touch <= 0
          ? spin > 5
            ? "curl"
            : this.t < 0.12
              ? "air"
              : "brace"
          : sp > 3.2
            ? spin > 4.5
              ? "curl"
              : "slide"
            : null,
      F = this.frame();
    if (tgt) {
      const T = POSE[tgt],
        k = 1 - Math.exp(-7 * dt);
      for (const n in T) for (let i = 0; i < 3; i++) this.pose[n][i] += (T[n][i] - this.pose[n][i]) * k;
    }
    let st =
      (tgt ? (this.touch > 0 ? 0.02 : 0.03) : 0.004 * Math.max(0, 1 - this.rest)) * this.k * Math.max(0.25, 1 - this.hurt * 0.55);
    if (st <= 0) return;
    const w = this.t * 9 + this.seed;
    for (const [n, a, b] of [
      ["ha", 7, 8],
      ["el", 5, 6],
      ["kn", 11, 12],
      ["ft", 13, 14],
    ])
      for (let e = 0; e < 2; e++) {
        const i = e ? b : a,
          sg = e ? -1 : 1,
          q = this.pose[n],
          arm = n == "ha" || n == "el",
          fl =
            this.touch <= 0 && arm
              ? Math.sin(w + (e ? 2.6 : 0)) * 0.22
              : this.touch > 0 && sp > 3
                ? Math.sin(w * 0.8 + e * 2 + (arm ? 0 : 1.6)) * 0.1
                : 0,
          x = q[0] * sg,
          y = q[1] + fl,
          z = q[2] + (this.touch <= 0 && arm ? Math.cos(w + (e ? 2.6 : 0)) * 0.22 : fl * 0.6),
          t = P[0].clone().addScaledVector(F.s, x).addScaledVector(F.u, y).addScaledVector(F.f, z),
          d = t.sub(P[i]),
          l = d.length();
        if (l > 0.5) d.multiplyScalar(0.5 / l);
        P[i].addScaledVector(d, st);
        const c = n == "ha" || n == "el" ? 1 : 0;
        P[c].addScaledVector(d, -st * 0.28);
      }
    // hold the head up and eyes on the way down
    const h = P[1].clone().addScaledVector(F.u, 0.185).addScaledVector(F.f, 0.05).sub(P[2]);
    P[2].addScaledVector(h, 0.05 * (0.35 + 0.65 * this.k));
  }
  // the spine twists and bends only so far
  spine() {
    const P = this.p,
      F = this.frame(),
      c = P[3].clone().sub(P[4]);
    c.addScaledVector(F.u, -c.dot(F.u));
    const x = c.dot(F.s),
      z = c.dot(F.f),
      a = Math.atan2(z, x),
      lim = 0.62;
    if (Math.abs(a) > lim) {
      const d = (Math.abs(a) - lim) * Math.sign(a) * 0.35,
        r = 0.185;
      for (const [i, s] of [
        [3, 1],
        [4, -1],
      ]) {
        const m = F.s.clone().multiplyScalar(Math.cos(a)).addScaledVector(F.f, Math.sin(a)),
          t = m.clone().applyAxisAngle(F.u, d).sub(m);
        P[i].addScaledVector(t, s * r);
      }
      for (const [i, s] of [
        [9, 1],
        [10, -1],
      ])
        P[i].addScaledVector(F.f, s * d * 0.05);
    }
    // trunk against thighs: forward fold is easy, backward is not
    const kn = P[11].clone().add(P[12]).multiplyScalar(0.5).sub(P[0]),
      q = kn.dot(F.f);
    if (q < -0.1) {
      const m = (-0.1 - q) * 0.35;
      P[11].addScaledVector(F.f, m);
      P[12].addScaledVector(F.f, m);
      P[0].addScaledVector(F.f, -m * 0.5);
    }
  }
  step(dt, g) {
    this.t += dt;
    const P = this.p,
      O = this.o;
    this.hits.length = 0;
    const up0 = this.up0 || V(0, 1, 0);
    for (let i = 0; i < P.length; i++) {
      const p = P[i],
        o = O[i];
      let x = (p.x - o.x) * 0.9993,
        y = (p.y - o.y) * 0.9993,
        z = (p.z - o.z) * 0.9993;
      const s = Math.hypot(x, y, z);
      if (s > 0.36) {
        x *= 0.36 / s;
        y *= 0.36 / s;
        z *= 0.36 / s;
      }
      o.copy(p);
      p.x += x;
      p.y += y - g * dt * dt;
      p.z += z;
    }
    this.hurt = Math.max(0, (this.hurt || 0) - dt * 0.7);
    this.touch -= dt;
    this.muscles(dt);
    for (let it = 0; it < 10; it++) {
      for (const q of B) this.con(q);
      for (const q of L) this.con(q);
      for (const q of S) this.con(q);
      for (const q of K) this.con(q);
      A.forEach((q, i) => {
        const s = i < 3 || i == 6 ? 0 : 1;
        if (this.bd || !this.ej[s]) this.con(q);
      });
      this.spine();
      const F = this.frame();
      for (const [a, b, c, s] of [
        [9, 11, 13, 1],
        [10, 12, 14, 1],
        [3, 5, 7, -1],
        [4, 6, 8, -1],
      ]) {
        const mx = (P[a].x + P[c].x) / 2,
          my = (P[a].y + P[c].y) / 2,
          mz = (P[a].z + P[c].z) / 2,
          q = (P[b].x - mx) * F.f.x + (P[b].y - my) * F.f.y + (P[b].z - mz) * F.f.z - (s > 0 ? 0.02 : 0);
        if (q * s < 0) {
          const f = -q * 0.5;
          P[b].addScaledVector(F.f, f);
          P[a].addScaledVector(F.f, -f * 0.4);
          P[c].addScaledVector(F.f, -f * 0.4);
        }
      }
      if (it % 3 == 2 || it == 9) this.collide();
    }
    for (const q of B) this.con(q);
    if (this.imp > 2.5) this.hurt = Math.min(1, Math.max(this.hurt, this.imp / 13));
    if (this.touch > 0 && !this.first) this.first = this.t;
    this.vel.set(P[0].x - O[0].x, P[0].y - O[0].y, P[0].z - O[0].z).divideScalar(dt);
    const F = this.frame();
    this.om = (this.om || 0) * 0.9 + 0.1 * Math.min(20, up0.angleTo(F.u) / dt);
    this.up0 = F.u;
    let mv = 0;
    for (let i = 0; i < 17; i++) mv += P[i].distanceTo(O[i]);
    this.rest = mv / 17 / dt < 0.5 ? this.rest + dt : 0;
  }
  collide() {
    const w = this.w,
      P = this.p,
      O = this.o,
      V2 = Math.hypot(P[0].x - O[0].x, P[0].z - O[0].z) * 120;
    for (let i = 0; i < P.length; i++) {
      const p = P[i],
        o = O[i],
        r = RAD[i],
        h = w.height(p.x, p.z) + r;
      if (p.y < h) {
        const e = 0.25,
          nx = -(w.height(p.x + e, p.z) - w.height(p.x - e, p.z)) / (2 * e),
          nz = -(w.height(p.x, p.z + e) - w.height(p.x, p.z - e)) / (2 * e),
          l = 1 / Math.hypot(nx, 1, nz),
          d = (h - p.y) * l,
          ax = nx * l,
          ay = l,
          az = nz * l;
        const vx = p.x - o.x,
          vy = p.y - o.y,
          vz = p.z - o.z,
          vn = vx * ax + vy * ay + vz * az;
        if (i < 17) {
          this.touch = 0.1;
          if (-vn * 120 > 1.4) {
            this.imp = Math.max(this.imp, -vn * 120);
            this.hits.push([p.x, h - r, p.z, -vn * 120]);
          } else this.hits.push([p.x, h - r, p.z, 0]);
        }
        // bindings let go on a hard hit through the boot or ski
        if (this.hard && !this.bd && -vn * 120 > 4.2)
          for (let s = 0; s < 2; s++)
            if ((i == 13 + s || i == 15 + s || i == 17 + s * 2 || i == 18 + s * 2) && !this.ej[s]) {
              this.ej[s] = true;
              this.pop = 1;
            }
        if (d > 0.04) {
          const k = d - 0.04;
          o.x += ax * k;
          o.y += ay * k;
          o.z += az * k;
        }
        p.x += ax * d;
        p.y += ay * d;
        p.z += az * d;
        const tx = vx - ax * vn,
          ty = vy - ay * vn,
          tz = vz - az * vn,
          ts = Math.hypot(tx, ty, tz) || 1e-6,
          sk = i > 16,
          foot = i > 12 && i < 17,
          mu = sk ? 0.035 : foot ? 0.62 : i == 2 ? 0.22 : i == 7 || i == 8 ? 0.5 : V2 > 7 ? 0.24 : 0.44,
          f = Math.min(1, (Math.max(0, -vn) * mu * 1.5 + d * mu * 0.9) / ts);
        o.x += tx * f + ax * vn * 0.9;
        o.y += ty * f + ay * vn * 0.9;
        o.z += tz * f + az * vn * 0.9;
      }
      if (i < 17) {
        const t = w.hitTree(p.x, p.y, p.z, 0.22 + r);
        if (t) {
          const l = Math.hypot(...t) || 1,
            k = 0.22 + r - l;
          p.x -= (t[0] / l) * k;
          p.z -= (t[1] / l) * k;
          const v = ((p.x - o.x) * t[0] + (p.z - o.z) * t[1]) / l;
          if (v > 0.02) {
            this.imp = Math.max(this.imp, v * 120);
            o.x += (t[0] / l) * v * 0.92;
            o.z += (t[1] / l) * v * 0.92;
          }
        }
        for (const R of this.rails)
          for (let k = 1; k < R.pts.length; k++) {
            const a = R.pts[k - 1],
              b = R.pts[k],
              dx = b[0] - a[0],
              dy = b[1] - a[1],
              dz = b[2] - a[2],
              s = cl(((p.x - a[0]) * dx + (p.y - a[1]) * dy + (p.z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz)),
              x = p.x - a[0] - dx * s,
              y = p.y - a[1] - dy * s,
              z = p.z - a[2] - dz * s,
              d = Math.hypot(x, y, z),
              m = r + 0.09 + (R.w > 0.3 ? 0.2 : 0);
            if (d < m && d > 1e-4) {
              const f = (m - d) / d,
                vn = ((p.x - o.x) * x + (p.y - o.y) * y + (p.z - o.z) * z) / d;
              p.x += x * f;
              p.y += y * f;
              p.z += z * f;
              if (vn < 0) {
                this.imp = Math.max(this.imp, -vn * 120);
                o.x += (x / d) * vn * 0.85;
                o.y += (y / d) * vn * 0.85;
                o.z += (z / d) * vn * 0.85;
              }
            }
          }
        if (i < 3) {
          const q = w.hitHouse(p.x, p.y, p.z);
          if (q) {
            for (const z of P) {
              z.x -= q[0] * 0.002;
              z.z -= q[1] * 0.002;
            }
            o.copy(p);
          }
        }
      }
    }
  }
}
