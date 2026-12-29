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
// On open snow the camera rides low and close, tilted up, so the slope does not become an empty floor. When a lip, a rail or
// a drop comes up it rises to look over him at it. low/high: D distance, th pitch below his slope, aim tilt up from his hips
export const VIEWS = [
  { n: "Follow", low: [2.6, 10, 5.5], high: [2.95, 18.5, 1], fov: 69, off: 1, gain: 0.55 },
  { n: "Far", low: [5.4, 14, 4], high: [6, 20, 1], fov: 58, off: 1.3, gain: 0.6 },
  { n: "Low", low: [2.3, 3, 8], high: [2.5, 8, 5], fov: 80, off: 1.1, gain: 0.8 },
];
const HIP = 0.92;
export class Rig {
  constructor(cam, world, out) {
    this.cam = cam;
    this.w = world;
    this.o = out;
    this.s = {};
    for (const k of ["x", "y", "z", "yaw", "th", "D", "off", "side", "fov", "roll", "lift", "push", "dip", "ny", "nt", "orb", "aim", "need"])
      this.s[k] = new Spring();
    this.k = { air: 0, rail: 0, fall: 0, lift: 0, slow: 0 };
    this.sd = 1;
    this.near = [];
    this.nt = 0;
    this.live = false;
    this.hit = 0;
  }
  // slope of the ground ahead, seen as a skier sees it: averaged over the next stretch, not under the boots
  ahead(x, y, z, sx, cz, d) {
    const h = (q) => this.w.height(x + sx * q, z + cz * q) - y;
    return Math.atan((h(d * 0.5) * 2 + h(d)) / (d * 2));
  }
  // the next rail or lip on his line, so he does not stand in front of it
  feature(x, z, sx, cz, hs) {
    // measured in time to get there, so a fast line rises as early as a slow one
    const far = cl(hs * 2.9, 24, 62),
      full = far * 0.45;
    let rail = 0,
      jump = 0,
      lat = 0,
      best = 0;
    const see = (px, pz, wide) => {
      const u = (px - x) * sx + (pz - z) * cz,
        l = (px - x) * -cz + (pz - z) * sx;
      if (u < 1 || u > far) return 0;
      const k = ss(far, full, u) * ss(1, 4, u) * ss(wide + 5, wide, Math.abs(l));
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
    const kx = (x + 1024) >> 5,
      kz = (z + 1024) >> 5;
    for (let i = -1; i < 2; i++)
      for (let j = -1; j < 2; j++)
        for (const b of w.bl?.get?.((kx + i) * 4096 + kz + j) || []) if (b[3] > 0.5) L.push([b[0], b[2], b[3] + 0.6, b[1] + b[3]]);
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
      this.o.shake = this.hit = 0;
      for (let i = 0; i < 4; i++) this.solve(20, q);
      for (const n of ["dip", "roll", "orb"]) s[n].x = s[n].v = 0;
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
    if (hs > (st == "crash" ? 5 : 1.4) && !P.pipe) {
      ty = Math.atan2(v.x, v.z);
      this.hold = null;
    } else if (this.hold != null) ty = this.hold;
    let wy = mix(mix(mix(4.2, 1.8, air), 3.4, rail), 1.3, fall) * (this.hold != null ? 1 : cl((hs - 0.8) / 5, 0.12, 1));
    if (P.pipe) wy = 1.5;
    const eb = st == "crash" ? 0.5 : 1.1;
    s.yaw.to(s.yaw.x + cl(wrap(ty - s.yaw.x), -eb, eb), wy, dt);
    const yaw = s.yaw.x,
      sx = Math.sin(yaw),
      cz = Math.cos(yaw),
      p = q.pos;
    // the point the camera hangs from: his hips. Springy, so he moves inside the frame when he pops, drops or lands
    const hy = st == "crash" ? 0.12 : HIP,
      // on a wall his hips stand out along the slope, not straight above the boots
      nx = st == "ground" && P.n ? P.n.x * hy : 0,
      nz = st == "ground" && P.n ? P.n.z * hy : 0,
      ny = st == "ground" && P.n ? Math.max(0.1, P.n.y) * hy : hy;
    const wh = st == "crash" ? 7 : 11;
    s.x.to(p.x + nx, wh, dt, v.x * r);
    s.z.to(p.z + nz, wh, dt, v.z * r);
    s.y.to(p.y + ny, mix(mix(8, 7, air), 5, fall), dt, v.y * r);
    // pitch follows the path: up the lip, over the top, down to the landing
    const pv = hs > 1 || st == "air" ? Math.atan2(v.y, Math.max(hs, 3)) : 0,
      d = cl(hs * 0.75, 5, 15);
    let g;
    if (st == "air" && ttl.t < 3) {
      const l = Math.max(1.5, Math.hypot(ttl.p.x - p.x, ttl.p.z - p.z));
      g = 0.5 * pv + 0.5 * Math.atan2(ttl.p.y - p.y, l);
    } else g = 0.4 * pv + 0.6 * this.ahead(p.x, w0(this.w, p, st), p.z, sx, cz, d);
    const [fr, fj, fl] = st == "ground" ? this.feature(p.x, p.z, sx, cz, hs) : [0, 0, 0];
    // how much there is to look at ahead: a feature on his line, the edge of a drop, the landing
    const y0 = w0(this.w, p, st),
      h1 = this.w.height(p.x + sx * d, p.z + cz * d),
      h2 = this.w.height(p.x + sx * d * 2, p.z + cz * d * 2),
      drop = st == "ground" ? ss(0.06, 0.26, (2 * h1 - y0 - h2) / d) : 0,
      n = s.need.to(Math.max(fr, fj, drop, air, rail, fall, lift), 3, dt),
      V = [0, 1, 2].map((i) => mix(M.low[i], M.high[i], n));
    const th = cl(
      -(V[1] + 1.5 * rail + 2 * air * big + 4 * fall + 1 * lift) * R + M.gain * g,
      -46 * R,
      6 * R,
    );
    s.th.to(th, mix(3.4, 2.6, Math.max(air, fall)), dt);
    // distance: a little with speed, more with the size of the jump
    const zoom = q.portrait ? 1.12 : 1,
      spd = ss(3, 26, sp);
    const back = 0.75 * big * air * ss(0.05, 0.6, left);
    s.D.to((V[0] + 0.25 * spd * (1 - fall) + back + fall * (0.9 * ss(2, 10, sp) - 0.25) + 0.5 * lift - 0.1 * rail) * zoom, 3, dt);
    s.aim.to(V[2] * R, 3, dt);
    s.fov.to(M.fov + 5 * spd, 1.6, dt);
    // side: never square behind him. Lead room in a turn, clear of the rail he is lining up
    const turn = cl((-s.yaw.v / Math.max(r, 0.2)) * hs * 0.12, -1, 1);
    s.side.to(turn, 2.4, dt);
    if (st == "ground" && Math.abs(s.side.x) > 0.3) this.sd = Math.sign(s.side.x);
    if (fr > 0.3 && Math.abs(fl) > 0.7 && Math.abs(s.side.x) < 0.3) this.sd = -Math.sign(fl);
    const off = this.sd * (0.56 + 0.22 * Math.max(fr, rail, fj * 0.8)) * (1 - 0.7 * fall) * (1 - lift) + 0.45 * turn * (1 - air);
    s.off.to(off * M.off, 2.6, dt);
    // a trace of bank from the real sideways load
    s.roll.to(cl((s.yaw.v / Math.max(r, 0.2)) * hs * 0.1, -1, 1) * 2 * R * (1 - air) * (1 - fall), 3, dt);
    // a landing pushes the camera down once and it comes back. Nothing vibrates
    if (this.o.shake > 0) {
      this.hit = Math.min(2.8, this.hit + cl(this.o.shake, 0, 0.5) * 7);
      this.o.shake = 0;
    }
    const hit = this.hit * (1 - Math.exp(-22 * dt));
    this.hit -= hit;
    s.dip.v -= hit;
    s.dip.to(0, 7.5, dt);
    // the right stick looks around when the shoulders have nothing to do: on the lift, on the snow, standing still
    const free = st == "lift" || st == "crash" || st == "up" || one("slow", st == "ground" && sp < 0.9 ? 1 : 0, 3) > 0.7;
    s.ny.to(free ? -(inp?.rx || 0) * 1.5 : 0, 4, dt);
    s.nt.to(free ? (inp?.ry || 0) * 0.35 : 0, 4, dt);
    // a fall is watched from the side: the snow he throws up stays out of the way
    s.orb.to(st == "crash" ? -this.sd * 0.75 : 0, st == "crash" ? 1.7 : 1.1, dt);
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
      y = s.yaw.x + s.ny.x + s.orb.x,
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
      a = Math.atan2(side * 0.3, D),
      yw = s.yaw.x + s.ny.x + s.orb.x + a,
      // anything that raised the eye tips it down by the same amount
      th = this.t + s.aim.x - Math.atan2(s.lift.x * 0.9, D),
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
// ---------- filming the clips behind the menu ----------
// Three set-ups a ski crew would use: a long lens beside the jump, a low wide lens under the landing, a dolly along the rail.
// The spot is searched, not typed in: it has to see the whole trick, stand clear of trees and have some light on the rider.
export function plan(w, c, i, sun) {
  const jump = c.big,
    e = jump && w.park.sc.reduce((b, q) => (Math.hypot(q.x - c.x, q.z - c.l) < Math.hypot((b?.x ?? 1e9) - c.x, (b?.z ?? 1e9) - c.l) ? q : b), null),
    T0 = e?.T ?? (c.big ? 12 : 0),
    Ld = e?.Ld ?? 18,
    hw = (e?.w ?? 2) / 2,
    kind = jump ? ["pan", "under", "ride"][i % 3] : i % 2 ? "dolly" : "pan",
    // where he will be, roughly: in-run, lip, top of the arc, landing
    air = jump ? T0 * 0.16 : 0.9,
    path = [
      [c.l - 9, 1],
      [c.l, 1.2],
      [c.l + T0 * 0.5 + 2, 1 + air],
      [c.l + T0 + 5, 1.2],
      [c.l + T0 + (jump ? Ld * 0.5 : 9), 1],
      [c.l + T0 + (jump ? Ld : 14), 1],
    ].map(([z, h]) => new T.Vector3(c.x, (jump && z > c.l && z < c.l + T0 ? w.height(c.x, c.l - 0.4) : w.height(c.x, z)) + h, z));
  if (kind == "ride" || kind == "dolly") return { kind, side: Math.sign(sun.x || 1) };
  let best = null;
  for (const s of [-1, 1])
    for (const k of [0, 1, 2, 3])
      for (const hgt of kind == "pan" && jump ? [1.4, 2.6, 4, 5.5, 7] : [1.3, 2.2, 3.4]) {
        const p = new T.Vector3(
          c.x + s * (kind == "under" ? hw + 3.2 + k : hw + 5 + k * 1.6),
          0,
          kind == "under" ? c.l + T0 + Ld * (0.75 + k * 0.12) : c.l + (jump ? T0 * (0.35 + k * 0.15) : 4 + k * 2),
        );
        p.y = w.height(p.x, p.z) + hgt;
        let sc = -hgt * 0.4 - k * 0.1;
        for (const q of path)
          for (let f = 0.12; f < 0.95; f += 0.12) {
            const y = p.y + (q.y - p.y) * f,
              h = w.height(p.x + (q.x - p.x) * f, p.z + (q.z - p.z) * f);
            if (y < h + 0.25) sc -= 1.2;
          }
        if (w.hitTree?.(p.x, p.y, p.z, 3.5) || w.hitRock?.(p.x, p.y, p.z) || w.hitHouse?.(p.x, p.y, p.z)) sc -= 9;
        for (const r of w.rails || []) if (Math.hypot(r.pts[0][0] - p.x, r.pts[0][2] - p.z) < 2.5) sc -= 2;
        sc += 1.2 * s * Math.sign(sun.x || 1);
        if (!best || sc > best.sc) best = { sc, p, kind };
      }
  // from under the landing he is hidden until the lip: hold the lip, then go with him
  if (kind == "under") best.lip = path[1];
  return best;
}
export class Film {
  constructor(cam, world) {
    this.cam = cam;
    this.w = world;
    this.s = {};
    for (const k of ["x", "y", "z", "px", "py", "pz", "fov"]) this.s[k] = new Spring();
  }
  cut(q, pos, v) {
    this.q = q;
    this.first = true;
    this.step(0.0001, pos, v, 1);
    this.first = false;
  }
  step(dt, pos, v, rate, wide = true) {
    const s = this.s,
      q = this.q,
      cam = this.cam,
      n = this.first ? 60 : 1,
      h = this.first ? 0.2 : dt,
      go = (k, t, w, vt = 0) => {
        for (let i = 0; i < n; i++) s[k].to(t, w, h, vt);
        return s[k].x;
      },
      d0 = q.p ? q.p.distanceTo(pos) : 4,
      l = Math.hypot(v.x, v.z) || 1,
      // look a little ahead of him so he skis into the picture, not out of it
      lead = Math.min(1.6, d0 * 0.07),
      k = q.lip ? ss(q.lip.z - 10, q.lip.z + 1, pos.z) : 1,
      L = q.lip || pos,
      x = go("x", mix(L.x, pos.x + (v.x / l) * lead, k), 8, v.x * rate * k),
      y = go("y", mix(L.y, pos.y + 0.95, k), 5.5, v.y * rate * k),
      z = go("z", mix(L.z, pos.z + (v.z / l) * lead, k), 8, v.z * rate * k);
    if (q.kind == "dolly") {
      const fx = v.x / l,
        fz = v.z / l,
        a = go("px", pos.x + fx * 1.5 - fz * q.side * 3.7, 4, v.x * rate),
        b = go("pz", pos.z + fz * 1.5 + fx * q.side * 3.7, 4, v.z * rate);
      cam.position.set(a, go("py", Math.max(pos.y + 0.75, this.w.height(a, b) + 0.5), 4, v.y * rate), b);
    } else cam.position.copy(q.p);
    const D = Math.max(2, Math.hypot(cam.position.x - x, cam.position.y - y, cam.position.z - z)),
      part = (q.kind == "under" ? 0.3 : 0.34) * (wide ? 1 : 0.72);
    cam.fov = go("fov", cl((2 * Math.atan(1.7 / part / 2 / D)) / R, 15, 56), 2.2);
    cam.up.set(0, 1, 0);
    cam.lookAt(x, y, z);
    cam.updateProjectionMatrix();
  }
}
// the menu sits on the left on a wide screen and at the top on a phone: slide the picture out from under it
export function beside(cam, wide, amount) {
  const w = innerWidth,
    h = innerHeight;
  cam.setViewOffset(w, h, wide ? -w * amount : 0, wide ? 0 : h * 0.2, w, h);
}
