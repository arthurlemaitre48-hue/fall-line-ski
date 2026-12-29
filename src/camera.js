// The follow camera. Every moving part is a critically damped spring solved exactly, so it behaves the same at any frame rate
// and can never pop: a landing, a rail or a fall only changes where the springs are heading.
import * as T from "three";
const cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x),
  mix = (a, b, t) => a + (b - a) * t,
  ss = (a, b, x) => ((x = cl((x - a) / (b - a))), x * x * (3 - 2 * x)),
  wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)),
  R = Math.PI / 180;
class Spring {
  constructor(x = 0) {
    this.x = x;
    this.v = 0;
  }
  // move toward t, which itself moves at speed vt; w is the stiffness in 1/s
  to(t, w, dt, vt = 0) {
    const a = this.x - t + vt * dt,
      b = this.v - vt + w * a,
      e = Math.exp(-w * dt);
    this.x = t + (a + b * dt) * e;
    this.v = vt + (b - w * (a + b * dt)) * e;
    return this.x;
  }
}
// measured from follow shots: rider a third of the frame, eye above his head, horizon in the upper third
// D distance, th pitch below the slope he rides, fov lens, off how far the camera sits to one side
export const VIEWS = [
  { n: "Follow", D: 3.3, th: 20, fov: 68, off: 1, gain: 0.55 },
  { n: "Far", D: 6.6, th: 19, fov: 58, off: 0.6, gain: 0.6 },
  { n: "Low", D: 2.7, th: 5, fov: 80, off: 1.3, gain: 0.8 },
];
const HIP = 0.92;
export class Rig {
  constructor(cam, world, out) {
    this.cam = cam;
    this.w = world;
    this.o = out;
    this.s = {};
    for (const k of ["x", "y", "z", "yaw", "th", "D", "off", "side", "fov", "roll", "lift", "push", "dip", "ny", "nt"])
      this.s[k] = new Spring();
    this.k = { air: 0, rail: 0, fall: 0, lift: 0, slow: 0 };
    this.sd = 1;
    this.near = [];
    this.nt = 0;
    this.live = false;
  }
  // slope of the ground ahead, seen as a skier sees it: averaged over the next stretch, not under the boots
  ahead(x, y, z, sx, cz, d) {
    const h = (q) => this.w.height(x + sx * q, z + cz * q) - y;
    return Math.atan((h(d * 0.5) * 2 + h(d)) / (d * 2));
  }
  // the next rail or lip on his line, so he does not stand in front of it
  feature(x, z, sx, cz) {
    let rail = 0,
      jump = 0,
      lat = 0,
      best = 0;
    const see = (px, pz, wide) => {
      const u = (px - x) * sx + (pz - z) * cz,
        l = (px - x) * -cz + (pz - z) * sx;
      if (u < 1 || u > 48) return 0;
      const k = ss(48, 30, u) * ss(1, 5, u) * ss(wide + 5, wide, Math.abs(l));
      if (k > best) {
        best = k;
        lat = l;
      }
      return k;
    };
    for (const r of this.w.rails || []) rail = Math.max(rail, see(r.pts[0][0], r.pts[0][2], 1));
    for (const e of this.w.park?.sc || []) if (e.k == "jump") jump = Math.max(jump, see(e.x, e.z, e.w / 2));
    return [rail, jump, lat];
  }
  // tree trunks, poles and boulders around the rider: x, z, clear radius, top
  gather(x, z) {
    const w = this.w,
      L = [];
    for (let i = -1; i < 2; i++)
      for (let j = -1; j < 2; j++) {
        const c = w.cells?.get?.((Math.floor((x + w.hd) / 128) + i) * 64 + Math.floor((z + w.hd) / 128) + j);
        if (!c?.a) continue;
        for (let k = 0; k < c.a.length; k += 4) {
          const a = c.a[k] - x,
            b = c.a[k + 2] - z;
          if (a * a + b * b < 900) L.push([c.a[k], c.a[k + 2], cl(0.5 + c.a[k + 3] * 0.1, 0.8, 1.7), c.a[k + 1] + c.a[k + 3]]);
        }
      }
    for (const t of w.towers || []) if (Math.hypot(t[0] - x, t[2] - z) < 30) L.push([t[0], t[2], t[5] ? 3 : 0.9, 1e9]);
    for (const t of w.park?.lamps || []) if (Math.hypot(t[0] - x, t[1] - z) < 30) L.push([t[0], t[1], 0.75, 1e9]);
    this.near = L;
  }
  update(dt, q) {
    const s = this.s,
      far = Math.hypot(s.x.x - q.pos.x, s.y.x - HIP - q.pos.y, s.z.x - q.pos.z);
    if (!this.live || (this.o.init && far > 1.4) || far > 9) {
      this.live = true;
      s.yaw.x = this.o.yaw;
      this.last = this.o.yaw;
      this.hold = null;
      this.nt = 0;
      this.o.shake = 0;
      for (let i = 0; i < 4; i++) this.solve(20, q);
      s.dip.x = s.dip.v = s.roll.x = s.roll.v = 0;
    }
    this.o.init = 0;
    if (dt > 0) this.solve(dt, q);
    this.place();
  }
  solve(dt, q) {
    const s = this.s,
      k = this.k,
      M = VIEWS[q.view] || VIEWS[0],
      { P, G, ttl, inp } = q,
      st = P.st,
      v = P.vel,
      r = q.rate,
      hs = Math.hypot(v.x, v.z),
      sp = v.length(),
      one = (n, t, w) => (k[n] += (t - k[n]) * (1 - Math.exp(-w * dt)));
    // how much of each situation we are in. A hop over a bump is not a jump.
    const left = st == "air" ? Math.min(ttl.t, 3) : 0,
      T0 = st == "air" ? G.air + left : 0;
    const air = one("air", st == "air" ? ss(0.25, 0.8, T0) : 0, 7),
      big = ss(0.7, 2.4, T0),
      rail = one("rail", st == "rail" ? 1 : 0, 5),
      fall = one("fall", st == "crash" || st == "up" ? 1 : 0, st == "crash" ? 4 : 1.6),
      lift = one("lift", st == "lift" ? 1 : 0, 2);
    // heading follows where he is going, not where he is facing, and arrives late on purpose
    if (this.o.yaw !== this.last) this.hold = this.o.yaw;
    let ty = s.yaw.x;
    if (hs > (st == "crash" ? 3 : 1.4) && !P.pipe) {
      ty = Math.atan2(v.x, v.z);
      this.hold = null;
    } else if (this.hold != null) ty = this.hold;
    let wy = mix(mix(mix(4.6, 1.8, air), 3.4, rail), 1.3, fall) * (this.hold != null ? 1 : cl((hs - 0.8) / 5, 0.12, 1));
    if (P.pipe) wy = 1.5;
    s.yaw.to(s.yaw.x + cl(wrap(ty - s.yaw.x), -1.1, 1.1), wy, dt);
    const yaw = s.yaw.x,
      sx = Math.sin(yaw),
      cz = Math.cos(yaw),
      p = q.pos;
    // the point the camera hangs from: his hips. Springy, so he moves inside the frame when he pops, drops or lands
    const hy = st == "crash" ? 0.12 : HIP;
    s.x.to(p.x, 11, dt, v.x * r);
    s.z.to(p.z, 11, dt, v.z * r);
    s.y.to(p.y + hy, mix(mix(8, 7, air), 5, fall), dt, v.y * r);
    // pitch follows the path: up the lip, over the top, down to the landing
    const pv = hs > 1 || st == "air" ? Math.atan2(v.y, Math.max(hs, 3)) : 0,
      d = cl(hs * 0.75, 5, 15);
    let g;
    if (st == "air" && ttl.t < 3) {
      const l = Math.max(1.5, Math.hypot(ttl.p.x - p.x, ttl.p.z - p.z));
      g = 0.5 * pv + 0.5 * Math.atan2(ttl.p.y - p.y, l);
    } else g = 0.4 * pv + 0.6 * this.ahead(p.x, w0(this.w, p, st), p.z, sx, cz, d);
    const [fr, fj, fl] = st == "ground" ? this.feature(p.x, p.z, sx, cz) : [0, 0, 0];
    const th = cl(
      -(M.th + 2.5 * Math.max(fr, fj * 0.7) + 4 * rail + 3 * air * big + 8 * fall + 1 * lift) * R + M.gain * g,
      -46 * R,
      6 * R,
    );
    s.th.to(th, mix(3.4, 2.6, Math.max(air, fall)), dt);
    // distance: a little with speed, more with the size of the jump
    const zoom = q.portrait ? 1.12 : 1,
      spd = ss(3, 26, sp);
    s.D.to((M.D + 0.55 * spd + 1.7 * big * air + 1.1 * fall + 0.5 * lift - 0.1 * rail) * zoom, 2.4, dt);
    s.fov.to(M.fov + 8 * spd, 1.6, dt);
    // side: never square behind him. Lead room in a turn, clear of the rail he is lining up
    const turn = cl((-s.yaw.v / Math.max(r, 0.2)) * hs * 0.12, -1, 1);
    s.side.to(turn, 1.2, dt);
    if (st == "ground" && Math.abs(s.side.x) > 0.3) this.sd = Math.sign(s.side.x);
    if (fr > 0.3 && Math.abs(fl) > 0.7 && Math.abs(s.side.x) < 0.3) this.sd = -Math.sign(fl);
    const off = this.sd * (0.3 + 0.55 * fr + 0.2 * fj + 0.5 * rail + 0.1 * air) * (1 - 0.7 * fall) * (1 - lift) + 0.4 * turn * (1 - air);
    s.off.to(off * M.off, 2.2, dt);
    // a trace of bank from the real sideways load
    s.roll.to(cl((s.yaw.v / Math.max(r, 0.2)) * hs * 0.1, -1, 1) * 2 * R * (1 - air) * (1 - fall), 3, dt);
    // a landing pushes the camera down once and it comes back. Nothing vibrates
    if (this.o.shake > 0) {
      s.dip.v -= cl(this.o.shake, 0, 0.5) * 5.5;
      s.dip.v = Math.max(s.dip.v, -3.4);
      this.o.shake = 0;
    }
    s.dip.to(0, 7.5, dt);
    // the right stick looks around when the shoulders have nothing to do: on the lift, on the snow, standing still
    const free = st == "lift" || st == "crash" || st == "up" || one("slow", st == "ground" && sp < 0.9 ? 1 : 0, 3) > 0.7;
    s.ny.to(free ? -(inp?.rx || 0) * 1.5 : 0, 4, dt);
    s.nt.to(free ? (inp?.ry || 0) * 0.35 : 0, 4, dt);
    // keep out of the snow and away from trunks and poles, starting before they arrive
    if ((this.nt -= dt) <= 0) {
      this.nt = 0.3;
      this.gather(p.x, p.z);
    }
    const c = this.eye(),
      e = this.e;
    let up = 0,
      pu = 0;
    for (const f of [0.45, 0.75, 1, 1.25]) {
      const x = s.x.x + (c.x - s.x.x) * f + v.x * r * 0.12,
        z = s.z.x + (c.z - s.z.x) * f + v.z * r * 0.12,
        y = s.y.x + (c.y - s.lift.x - s.y.x) * f,
        h = this.w.height(x, z) + 0.75 * Math.min(1, f);
      up = Math.max(up, (h - y) / f);
    }
    s.lift.to(cl(up, 0, 5), up > s.lift.x ? 9 : 2.5, dt);
    const D = s.D.x;
    for (const t of this.near) {
      if (t[3] < s.y.x) continue;
      const a = t[0] - s.x.x,
        b = t[1] - s.z.x,
        u = -(a * e.fx + b * e.fz) / D,
        l = a * e.rx + b * e.rz - s.push.x * cl(u);
      if (u < -2 || u > 1.6) continue;
      const w = ss(-2, 0, u) * ss(1.6, 1.15, u),
        n = t[2] - Math.abs(l - s.off.x * cl(u));
      if (n > 0) {
        const m = -Math.sign(l - s.off.x * cl(u) || 1) * n * w;
        if (Math.abs(m) > Math.abs(pu)) pu = m;
      }
    }
    s.push.to(cl(pu, -2.4, 2.4), 6, dt);
    this.o.yaw = this.last = wrap(yaw);
    s.yaw.x = this.o.yaw;
  }
  eye() {
    const s = this.s,
      y = s.yaw.x + s.ny.x,
      t = cl(s.th.x + s.nt.x, -1.2, 0.3),
      D = s.D.x,
      side = s.off.x + s.push.x,
      f = { fx: Math.sin(y), fz: Math.cos(y) };
    f.rx = -f.fz;
    f.rz = f.fx;
    this.e = f;
    this.t = t;
    const c = (this.c ||= new T.Vector3());
    return c.set(
      s.x.x - f.fx * Math.cos(t) * D + f.rx * side,
      s.y.x - Math.sin(t) * D + s.lift.x + s.dip.x,
      s.z.x - f.fz * Math.cos(t) * D + f.rz * side,
    );
  }
  place() {
    const s = this.s,
      cam = this.cam,
      c = this.eye(),
      e = this.e,
      g = this.w.height(c.x, c.z) + 0.35,
      // last resort, rounded so it cannot kink
      m = 0.18,
      y = c.y - g;
    if (y < m) c.y = g + (y > -m ? ((y + m) * (y + m)) / (4 * m) : 0);
    const D = s.D.x,
      side = s.off.x + s.push.x,
      // aim: mostly parallel to his path, part of the way back to him. He sits off centre, the line he rides stays clear
      a = Math.atan2(side * 0.45, D),
      yw = s.yaw.x + s.ny.x + a,
      // anything that raised the eye tips it down by the same amount
      th = this.t - Math.atan2(s.lift.x * 0.9, D),
      up = 0.1;
    cam.position.set(c.x, c.y + up, c.z);
    cam.up.set(0, 1, 0);
    cam.lookAt(
      cam.position.x + Math.sin(yw) * Math.cos(th),
      cam.position.y + Math.sin(th),
      cam.position.z + Math.cos(yw) * Math.cos(th),
    );
    cam.rotateZ(s.roll.x);
    this.o.pos.copy(cam.position);
    this.o.look.set(s.x.x, s.y.x, s.z.x);
    this.o.fov = lens(s.fov.x, cam.aspect);
    cam.fov = this.o.fov;
    cam.updateProjectionMatrix();
  }
}
const w0 = (w, p, st) => (st == "rail" || st == "lift" ? p.y : w.height(p.x, p.z));
// a tall phone needs a taller lens to keep the same width of slope in view
export const lens = (f, a) => (a >= 1.4 ? f : cl(2 * Math.atan(Math.tan((f * R) / 2) * Math.sqrt(Math.min(1.4 / a, 2.2))) / R, f, 88));
