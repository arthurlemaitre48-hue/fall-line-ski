// How the rider moves: an active body, not a set of clips.
//
// The physics in main.js moves the feet. Everything above them is mass on muscles. Each joint is a second order drive
// with its own strength and damping (SPR, arms, poles) that pulls toward a target pose, while the real forces push it:
// every change of speed the snow gives the feet (dV) and every change of rotation (dO) goes into hips, chest, hands
// and poles as a kick. Nothing arrives at the same time because nothing has the same strength:
// skis and knees, then hips, then chest, then arms, then poles.
//   tone       muscle strength of the whole body, 1 = in control. It falls while he fights for balance, and a crash
//              hands the ragdoll the place and speed of every part (rag.pre), so a fall is the same body going slack
//   afterbang  after a landing the pose is held for a moment and then let go part by part (AB)
//
// Output is Skier.set(SkP({raw:1, ...})). raw means "already in motion, do not smooth it again".
// Optional pose channels added to the old ones (all neutral when missing), for whoever draws the body:
//   hp, hw, hl    hip pitch, yaw, roll added to the share the hips take from fw, tw, lx (radians)
//   hroll         head roll (radians). head and hpitch were there already
//   kl, kr        knee direction, sideways, left and right leg (+x). Boots still decide the rest
//   el, er        [x,y,z] added to the elbow direction, in the chest frame
//   cl, cr        [x,y,z] shoulder joint shift in the chest frame, metres (shrug and reach)
import * as T from "three";
import { Skier } from "./skier.js";
import { vn } from "./world.js";
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x),
  mix = (a, b, k) => a + (b - a) * k,
  sm = (a, b, x) => ((x = cl((x - a) / (b - a))), x * x * (3 - 2 * x)),
  damp = (k, dt) => 1 - Math.exp(-k * dt),
  wrap = (a) => {
    a = (a + Math.PI) % (Math.PI * 2);
    return a < 0 ? a + Math.PI : a - Math.PI;
  },
  // squashes x smoothly so it never passes m
  soft = (x, m) => m * Math.tanh(x / m),
  qE = (x, y, z) => new T.Quaternion().setFromEuler(new T.Euler(x, y, z, "YXZ")),
  UP = V(0, 1, 0),
  THIGH = 0.401,
  SHIN = 0.36,
  POLE = 1.03;
// ---------- the drives: strength (rad/s) and damping ratio of each joint. Weak ones arrive late, low damping swings through ----------
const SPR = {
  c: [15, 0.68],
  hx: [13, 0.72],
  hy: [14, 0.8],
  hz: [12, 0.7],
  hp: [11, 0.7],
  hw: [11, 0.65],
  hl: [11, 0.7],
  fw: [8.6, 0.5],
  lx: [8.4, 0.5],
  tw: [7.8, 0.5],
  hY: [12, 0.78],
  hP: [11, 0.72],
  hR: [12, 0.8],
  kl: [20, 0.7],
  kr: [18, 0.7],
};
// afterbang: the landing pose is held, then each part is let go: [seconds until it lets go, seconds it takes]
const AB = { inf: 0.89, hips: [0.11, 0.35], chest: [0.24, 0.45], twist: [0.3, 0.55], low: [0.4, 0.5], high: [0.58, 0.65] };
// ---------- grabs: skis, trunk, where the hand meets which ski, and what the free arm does. Written for the left hand ----------
const GRAB = {
  safety: { fw: 1.05, lx: 0.5, tw: 0.18, sl: [0.13, 0, 0, 0.08, 0.05, 0.16], sr: [-0.12, 0.03, -0.05, 0.12, 0.0, 0.1], at: [0, 0.07, 0.03, 0.02], f: [0.5, 0.42, -0.3] },
  mute: { fw: 1.12, lx: 0.1, tw: -0.5, sl: [0.13, 0.07, 0.02, -0.18, -0.34, 0.1], sr: [-0.1, 0, 0, -0.12, 0.34, -0.08], at: [1, -0.03, 0.04, 0.36], f: [0.56, 0.2, -0.36] },
  japan: { fw: 0.8, lx: 0.45, tw: 0.6, hz: 0.12, sl: [0.15, 0.04, -0.14, 0.42, -0.25, 0.34], sr: [-0.13, 0.02, -0.1, 0.34, -0.25, 0.26], at: [0, 0.07, 0.03, -0.24], f: [0.5, 0.5, 0.2] },
  nose: { fw: 1.3, lx: 0.22, tw: 0.05, hz: -0.1, sl: [0.13, 0.05, 0.12, -0.62, 0, 0.05], sr: [-0.13, 0, 0.04, -0.3, 0, 0], at: [0, 0.05, 0.1, 0.66], f: [0.6, 0.16, -0.4] },
  tail: { fw: 0.5, lx: 0.35, tw: 0.8, hz: 0.14, sl: [0.13, 0.05, -0.1, 0.62, 0, 0], sr: [-0.13, 0.02, 0.02, 0.3, 0, 0], at: [0, 0.05, 0.1, -0.62], f: [0.52, 0.3, 0.42] },
  blunt: { fw: 0.55, lx: 0.2, tw: 0.85, hz: 0.12, sl: [0.06, 0.02, 0, 0.36, 0.34, 0], sr: [-0.04, 0.08, -0.06, 0.52, -0.34, 0], at: [1, 0.04, 0.1, -0.58], f: [0.52, 0.36, 0.4] },
  method: { fw: 0.12, lx: 0.55, tw: 0.3, hz: 0.1, hy: 0.06, sl: [0.24, 0.1, -0.26, 0.62, 0.2, 0.5], sr: [0.02, 0.08, -0.26, 0.62, 0.2, 0.5], at: [0, 0.07, 0.03, 0.02], f: [0.44, 0.62, -0.1] },
  truck: { fw: 1.38, hz: -0.12, sl: [0.13, 0.05, 0.1, -0.56, 0, 0], sr: [-0.13, 0.05, 0.1, -0.56, 0, 0], at: [0, 0.03, 0.1, 0.64], at2: [1, -0.03, 0.1, 0.64] },
};
const mir = (g) => {
  const k = (a) => a && [-a[0], a[1], a[2], a[3], -a[4], -a[5]],
    p = (a) => a && [1 - a[0], -a[1], a[2], a[3]];
  return { ...g, lx: -(g.lx || 0), tw: -(g.tw || 0), sl: k(g.sr), sr: k(g.sl), at: p(g.at), at2: p(g.at2) };
};
// snowboard grabs, hands in the root frame
// board frame: nose +z, toe edge -x, heel edge +x, front hand left
const bs = (y, p, yaw, ro) => ({ sl: [0, y, 0, p, yaw, ro], sr: [0, y, 0, p, yaw, ro] }),
  GPB = {
    L: {
      safety: { fw: 0.75, L: [0.15, 0.1, 0.06], R: [-0.35, 1.25, -0.62], ...bs(0.1, -0.05, 0, 0.25) },
      mute: { fw: 1.15, L: [-0.15, 0.11, 0.1], R: [-0.2, 1.2, -0.7], ...bs(0.08, -0.05, 0, -0.2) },
      japan: { fw: 0.6, tw: 0.3, L: [-0.15, 0.12, 0.14], R: [-0.2, 1.3, -0.6], ...bs(0.14, 0.25, 0.2, -0.5) },
      nose: { fw: 0.9, L: [-0.02, 0.44, 0.56], R: [-0.3, 1.2, -0.66], ...bs(0.1, -0.5, 0, 0) },
      tail: { fw: 0.7, tw: -0.5, L: [0.02, 0.4, -0.5], R: [-0.5, 1.2, -0.3], ...bs(0.1, 0.5, 0, 0) },
      blunt: { fw: 1.1, L: [-0.12, 0.36, 0.44], R: [-0.3, 1.2, -0.6], ...bs(0.1, -0.42, 0, -0.15) },
      method: { fw: -0.15, hz: 0.1, L: [0.16, 0.18, 0.1], R: [-0.62, 1.42, -0.42], ...bs(0.22, 0.12, 0.35, 0.75) },
    },
    R: {
      safety: { fw: 1.1, R: [-0.15, 0.1, -0.05], L: [-0.1, 1.25, 0.66], ...bs(0.08, 0.05, 0, -0.2) },
      mute: { fw: 0.75, R: [0.15, 0.12, -0.12], L: [-0.2, 1.3, 0.62], ...bs(0.12, 0.05, 0, 0.3) },
      japan: { fw: 0.8, R: [0.14, 0.14, 0.02], L: [-0.2, 1.2, 0.62], ...bs(0.12, 0.1, 0, 0.2) },
      nose: { fw: 0.9, tw: 0.5, R: [-0.02, 0.42, 0.5], L: [-0.5, 1.2, 0.4], ...bs(0.1, -0.5, 0, 0) },
      tail: { fw: 0.9, R: [-0.02, 0.44, -0.56], L: [-0.2, 1.25, 0.62], ...bs(0.1, 0.5, 0, 0) },
      blunt: { fw: 1.1, R: [-0.13, 0.32, -0.42], L: [-0.2, 1.25, 0.6], ...bs(0.1, 0.4, 0, -0.15) },
      method: { fw: 0.4, R: [0.16, 0.2, -0.12], L: [-0.4, 1.4, 0.5], ...bs(0.2, 0.05, -0.4, 0.6) },
    },
  };
GPB.L.truck = GPB.R.truck = { fw: 1.1, L: [0.05, 0.46, 0.55], R: [-0.08, 0.46, 0.55], ...bs(0.1, -0.52, 0, 0) };
// getting up. Hands are in the root frame here. [time, pose]
const UPS = [
    // face down, weight on the hands
    [0, { c: 1.18, hy: 0.02, hz: -0.04, fw: 1.38, hY: 0, hP: 0.5, L: [0.29, 0.05, 0.66], R: [-0.25, 0.05, 0.56], sl: [0.17, 0.1, -0.46, 1.05, 0, 0], sr: [-0.13, 0.1, -0.42, 1.0, 0, 0] }],
    [0.55, { c: 1.12, hz: 0.0, fw: 1.2, hY: 0.35, hP: 0.35, L: [0.29, 0.05, 0.6], R: [-0.25, 0.05, 0.5], sl: [0.17, 0.1, -0.44, 1.0, 0, 0], sr: [-0.13, 0.1, -0.42, 1.0, 0, 0] }],
    // one foot through, hand on the knee
    [1.0, { c: 0.98, hz: 0.02, hx: 0.04, fw: 0.85, tw: -0.22, lx: 0.2, hY: 0.1, hP: 0.45, L: [0.2, 0.55, 0.32], R: [-0.28, 0.1, 0.44], sl: [0.17, 0.0, 0.16, 0, 0.06, 0], sr: [-0.14, 0.1, -0.44, 1.0, 0, 0] }],
    // push off that knee
    [1.5, { c: 0.55, hz: -0.02, hx: 0.05, fw: 0.92, tw: 0.1, lx: 0.15, hY: 0, hP: 0.4, L: [0.21, 0.56, 0.26], R: [-0.24, 0.46, 0.24], sl: [0.17, 0, 0.05, 0, 0.05, 0], sr: [-0.15, 0, -0.1, 0, -0.05, 0] }],
    // stand, knock the snow off the leg, look at the slope
    [1.9, { c: 0.16, fw: 0.42, tw: -0.25, lx: -0.2, hY: -0.2, hP: 0.55, L: [0.3, 0.86, 0.16], R: [-0.24, 0.66, 0.2], sl: [0.15, 0, 0, 0, 0, 0], sr: [-0.16, 0, -0.04, 0, 0, 0] }],
    [2.2, { c: 0.2, fw: 0.3, tw: 0.12, hY: 0.15, hP: 0.12, L: [0.42, 0.88, 0.26], R: [-0.4, 0.8, 0.16], sl: [0.14, 0, 0, 0, 0, 0], sr: [-0.14, 0, -0.02, 0, 0, 0] }],
  ],
  UPB = [
    [0, { c: 1.05, hy: -0.16, hz: -0.4, fw: 0.1, hP: 0.3, L: [0.34, 0.12, -0.55], R: [-0.34, 0.12, -0.55] }],
    [0.9, { c: 1.05, hy: -0.1, hz: -0.36, fw: 0.45, hP: 0.3, L: [0.3, 0.35, 0.25], R: [-0.34, 0.1, -0.5] }],
    [1.35, { c: 0.95, hz: -0.05, fw: 0.95, hP: 0.3, L: [0.36, 0.6, 0.4], R: [-0.36, 0.6, 0.4] }],
    [1.8, { c: 0.25, fw: 0.3, hP: 0.15, L: [0.45, 1.0, 0.2], R: [-0.45, 1.0, 0.2] }],
  ];
export function Motion(X) {
  // X hands over the live game: P G S K DM rag world RP inp sk ttl
  const M = { s: {}, h: [], hv: [], p: [], pw: [], hw: [], hvw: [], d: 0, dv: 0, roll: 0, cy: 0, ph: 0, sw: 1, fresh: 1, tip: 0, lift: 0, st: "", gk: 0, sl: 0, tone: 1, ab: { t: 9, s: 1, k: 0 } },
    pv = V(),
    pq = new T.Quaternion(),
    po = V(),
    om = V();
  let sub = 1,
    hh = 1 / 240;
  const drive = (id, x, w, z) => {
    const s = M.s[id] || (M.s[id] = { x, v: 0 });
    if (M.fresh) {
      s.x = x;
      s.v = 0;
      return x;
    }
    for (let i = 0; i < sub; i++) {
      s.v += ((x - s.x) * w * w - 2 * z * w * s.v) * hh;
      s.x += s.v * hh;
    }
    return s.x;
  };
  const kick = (id, v) => M.s[id] && (M.s[id].v += v);
  // small slow drift that never repeats, so no two arms are ever doing the same thing
  const nz = (t, k) => vn(t + 40, k * 17.3) - 0.5;
  // trunk of the current pose in the root frame, exactly as Skier.apply builds it
  const trunk = (o) => {
    const H = V((o.hx || 0) + (o.lx || 0) * 0.1, 0.93 - o.c * 0.46 + (o.hy || 0), -0.03 - o.c * 0.2 + (o.hz || 0)),
      tq = qE(o.fw, o.tw || 0, (o.lx || 0) * -0.5),
      hq = qE(o.fw * 0.55 + (o.hp || 0), (o.tw || 0) * 0.35 + (o.hw || 0), (o.lx || 0) * -0.2 + (o.hl || 0)),
      C = H.clone().add(V(0, 0.22, 0).applyQuaternion(hq));
    return { H, tq, hq, C };
  };
  const shoulder = (b, i, c) =>
    V((i ? -0.185 : 0.185) + (c ? c[0] : 0), 0.3 + (c ? c[1] : 0), c ? c[2] : 0)
      .applyQuaternion(b.tq)
      .add(b.C);
  const onSki = (s, q) => V(q[1], q[2], q[3]).applyQuaternion(qE(s[3], s[4], s[5])).add(V(s[0], s[1], s[2]));
  // how far the trunk has to fold so that his weight stays over his feet at this depth
  const fold = (c) => Math.asin(cl((0.045 + 0.25 * c) / 0.36, 0, 0.9));
  const arms = (o, l, r) => ((o.hl0 = l), (o.hr0 = r));

  // ---------- targets: what each situation asks of the body ----------
  // hands are given in the chest frame, [out, up, forward] from the lower ribs
  function ground(o, dt, t) {
    const { P, K } = X,
      spd = P.vel.length(),
      n = cl((P.N ?? K.grav) / K.grav, 0, 3),
      tr = P.tilt || 0,
      a = Math.abs(tr),
      steer = cl(P.lean || 0, -1, 1),
      w = P.wind || 0,
      stp = P.stop || 0,
      k = P.press || 0,
      bf = P.bf || 0,
      lo = P.arm == 1 ? cl(P.low || 0) : 0,
      load = lo * sm(0.45, 1, P.held || 0), // the last part of the squeeze: hands drop past the hips, ready to swing
      // changing edges: 1 while the body is crossing over the skis
      cross = cl(Math.abs(P.tv || 0) / 3) * cl(1 - a * 1.3),
      to = Math.sign(P.tv || 0),
      wob = M.wob,
      vy = spd > 1.5 ? Math.atan2(P.vel.x, P.vel.z) : P.yaw,
      off = wrap(vy - P.yaw),
      back = Math.abs(off) > Math.PI / 2,
      s1 = nz(t * 0.35, 1),
      s2 = nz(t * 0.3, 2),
      buzz = Math.sin(t * 71) * cl(((P.slip || 0) - 1.5) * 0.004, 0, 0.018) + Math.sin(t * 53) * cl(spd / 30) * 0.004;
    // legs: soft at rest, deeper on the edge and under load, deepest on the trigger
    const depth = 0.17 + a * 0.46 + cl(n - 1.15, 0, 1.4) * 0.2 * a + stp * 0.2 + cl(spd / 30) * 0.08 + s1 * 0.05;
    o.c = Math.max(depth, lo ? P.crouch * 0.9 : 0) + cross * 0.3;
    // the chest looks down the hill while the skis swing under it. It turns late and slowly
    const g = X.world.grad(P.pos.x, P.pos.z, 7),
      fall = Math.hypot(g[0], g[1]) > 0.04 ? Math.atan2(-g[0], -g[1]) : vy,
      want = vy + cl(wrap(fall - vy), -0.9, 0.9) * 0.45;
    if (M.fresh || back) M.cy = P.yaw;
    M.cy += wrap(want - M.cy) * damp(3.6, dt);
    const lag = cl(wrap(M.cy - P.yaw), -1.05, 1.05);
    if (back && Math.abs(steer) > 0.3) M.sw = steer > 0 ? -1 : 1;
    o.tw = (back ? 0.42 * M.sw : lag * 0.85) - w * 0.82 + (P.sv || 0) * 0.13 + 0.05 + s2 * 0.12;
    o.hw = (back ? 0.1 * M.sw : lag * 0.12) - w * 0.14;
    // he tips in from the snow up; the ribs stay stacked over the outside ski
    // hips go over the skis first and the chest comes along after
    o.lx = tr * 1.15 + s2 * 0.1 + cross * to * 0.75;
    o.hl = -tr * 0.1 - cross * to * 0.08;
    o.hx = -tr * 0.17 - cross * to * 0.15;
    o.fw = fold(o.c) * (0.84 - lo * 0.1) + 0.02 + a * 0.1 + stp * 0.1 + cl(spd / 30) * 0.1;
    o.hz = -0.02 - 0.05 * o.c + lo * 0.05 + cross * 0.05;
    o.hp = -0.06 + lo * 0.08;
    // knees go first, on the stick and not on the lean
    o.kl = -(steer * 0.42 + tr * 0.35) - 0.06;
    o.kr = -(steer * 0.42 + tr * 0.35) + 0.06;
    // eyes on the line: ahead of the turn, level with the horizon
    o.hY = back ? 1.75 * M.sw : cl(off + lag * 0.25 - steer * 0.42 - w * 0.5, -1.2, 1.2) + nz(t * 0.23, 5) * 0.25;
    o.hP = 0.1 + lo * 0.02 - M.sl * 0.8;
    o.hR = -tr * 0.72;
    const st = 0.1 + a * 0.05 + Math.max(0, o.c) * 0.035 + stp * 0.03,
      ty = cl(Math.tan(cl(M.roll, -0.95, 0.95)) * st, -0.24, 0.24);
    // the inside ski always leads
    o.sl = [st, -ty + buzz, -tr * 0.15 + 0.015, 0, -steer * 0.035, 0];
    o.sr = [-st, ty - buzz, tr * 0.15 - 0.015, 0, -steer * 0.035, 0];
    // arms: low, wide, never level with each other
    const arm = (s) => {
      const e = s > 0 ? 0 : 1,
        inn = cl(-s * tr * 1.5),
        out = cl(s * tr * 1.5),
        ld = cl(s * -w), // right stick right: right arm swings back, left arm comes across
        cr = cl(s * w),
        // the hand that will be inside comes forward to touch the snow and start the turn
        tap = to == -s ? cross : 0;
      return [
        0.42 + inn * 0.1 + out * 0.08 + ld * 0.06 - cr * 0.34 + lo * (e ? 0.02 : -0.03) + load * 0.1,
        -0.23 + (e ? -0.03 : 0.04) + inn * 0.02 + out * 0.17 + lo * (e ? -0.06 : 0.04) - load * 0.1 + ld * 0.12 + cr * 0.12 + tap * 0.08 + nz(t * 0.4, 7 + e) * 0.1,
        0.29 + (e ? -0.06 : 0.05) - inn * 0.24 + out * 0.08 + lo * (e ? 0.08 : 0.2) - load * (e ? 0.52 : 0.4) - ld * 0.42 + cr * 0.02 + tap * 0.18 + nz(t * 0.33, 9 + e) * 0.12,
      ];
    };
    arms(o, arm(1), arm(-1));
    o.pd = [
      [0.12, -0.34 - lo * 0.16, -1],
      [-0.16, -0.42 + lo * 0.1, -1],
    ];
    o.el = [0.1 + lo * 0.5, 0.25 + lo * 0.7, 0];
    o.er = [-0.1 - lo * 0.5, 0.2 + lo * 0.7, 0];
    // afterbang
    if (M.ab.t < 1.6) {
      const { s, k: z, t: u } = M.ab,
        r = (q) => (1 - sm(q[0], q[0] + q[1], u)) * z * AB.inf,
        h = r(AB.hips),
        c = r(AB.chest),
        tws = r(AB.twist),
        l = r(AB.low),
        u2 = r(AB.high),
        A = s > 0 ? o.hl0 : o.hr0,
        B = s > 0 ? o.hr0 : o.hl0;
      o.c += 0.2 * h;
      o.fw += 0.3 * c;
      o.tw += s * 0.42 * tws;
      o.hw -= s * 0.1 * tws;
      o.lx += s * 0.3 * tws;
      // one hand drops back past the knee, the other floats out high and stays there longest
      A[0] += 0.08 * l;
      A[1] -= 0.14 * l;
      A[2] -= 0.34 * l;
      B[0] += 0.16 * u2;
      B[1] += 0.36 * u2;
      B[2] += 0.08 * u2;
    }
    // weight fore and aft: the hips leave the feet, the trunk answers, the arms reach the other way
    if (Math.abs(bf) > 0.02) {
      const b = cl(bf, -1.1, 1.1),
        f = Math.max(0, b),
        r = Math.max(0, -b);
      o.hz += b * 0.27;
      o.c += r * 0.42 - f * 0.12;
      o.fw += r * 0.12 + f * 0.62;
      o.hp += f * 0.22 - r * 0.32;
      o.hP += -r * 0.1 - f * 0.25;
      for (const q of [o.hl0, o.hr0]) {
        q[0] += Math.abs(b) * 0.16;
        q[1] += r * 0.42 + f * 0.34;
        q[2] += r * 0.36 - f * 0.62;
      }
      o.hl0[1] += r * 0.1;
      o.hr0[2] -= f * 0.12;
      const lift = cl(Math.abs(b) - 0.45, 0, 0.6);
      o.sl[3] += Math.sign(b) * lift * 0.2;
      o.sr[3] += Math.sign(b) * lift * 0.34;
      o.sl[1] += lift * 0.03;
      o.sr[1] += lift * 0.05;
    }
    // washing out: the inside hand goes for the snow, the outside arm flies up
    if ((P.imb || 0) > 0.03) {
      const i = cl(P.imb * 2.4),
        s = tr > 0 ? -1 : 1,
        inn = s > 0 ? o.hl0 : o.hr0,
        out = s > 0 ? o.hr0 : o.hl0;
      inn[0] += 0.12 * i;
      inn[1] -= 0.16 * i;
      out[1] += 0.62 * i;
      out[0] += 0.12 * i;
      o.lx += tr * 0.5 * i;
      o.c += 0.18 * i;
    }
    // fighting for balance: each arm circles at its own pace
    if (wob > 0.05) {
      const p1 = t * 11.5,
        p2 = t * 9.2 + 2.1;
      o.hl0[0] = mix(o.hl0[0], 0.52, wob * 0.8);
      o.hr0[0] = mix(o.hr0[0], 0.52, wob * 0.8);
      o.hl0[1] += (0.26 + Math.sin(p1) * 0.3) * wob;
      o.hl0[2] += Math.cos(p1) * 0.3 * wob;
      o.hr0[1] += (0.14 + Math.sin(p2) * 0.34) * wob;
      o.hr0[2] += Math.cos(p2) * 0.28 * wob;
      o.tw += Math.sin(t * 7.3) * 0.2 * wob;
      o.lx += Math.sin(t * 8.9) * 0.3 * wob;
      o.c += (0.1 + Math.sin(t * 10.7) * 0.05) * wob;
    }
    // press: stand on the noses or tails, front or back leg long
    if (Math.abs(k) > 0.08) {
      const q = Math.abs(k),
        f = k > 0 ? 1 : 0;
      o.sl[1] += 0.075 * q;
      o.sr[1] += 0.06 * q;
      o.sl[3] += 0.28 * k;
      o.sr[3] += 0.25 * k;
      o.sl[4] += 0.04 * k;
      o.sr[4] -= 0.04 * k;
      o.hz += k * 0.2;
      o.c = mix(o.c, 0.42, q);
      o.fw = mix(o.fw, f ? 0.5 : 0.62, q);
      o.hp -= (1 - f) * 0.2 * q;
      const m = (v, a) => v.map((x, i) => mix(x, a[i], q));
      arms(o, m(o.hl0, f ? [0.56, 0.05, -0.2] : [0.56, 0.12, 0.4]), m(o.hr0, f ? [0.6, 0.22, 0.12] : [0.6, -0.02, 0.22]));
    }
    // hockey stop: edges across the hill, chest still down it
    if (stp > 0.1) {
      const s = steer > 0 ? -1 : 1;
      o.sl[5] = o.sr[5] = -s * 0.36 * stp;
      o.hl = -tr * 0.1 + s * 0.05 * stp;
      const up = s < 0 ? o.hr0 : o.hl0,
        dn = s < 0 ? o.hl0 : o.hr0;
      up[1] += 0.2 * stp;
      up[0] += 0.12 * stp;
      dn[2] += 0.12 * stp;
    }
    const kS = cl(((P.skate || 0) - 0.12) * 2);
    if (kS > 0 && !X.sk.bd) skate(o, dt, kS, spd);
    else M.ph = 0;
  }
  // skating: glide on one foot, push off the other, the hips travel over the gliding ski, arms swing against the legs
  function skate(o, dt, k, spd) {
    M.ph = (M.ph + dt * mix(0.62, 0.85, cl(spd / 3))) % 1;
    const leg = (s, u) => {
      // u: 0 land and glide, .45 push, .75 lift and bring it back under
      const push = sm(0.38, 0.72, u) * (1 - sm(0.74, 1, u)),
        lift = Math.sin(cl((u - 0.72) / 0.28) * Math.PI);
      return [
        s * (0.09 + push * 0.26),
        lift * 0.075,
        0.06 - push * 0.3 + (1 - sm(0, 0.3, u)) * 0.05,
        lift * 0.12,
        s * (0.13 + push * 0.27),
        s * push * 0.2,
      ];
    };
    const u = M.ph,
      a = leg(1, u),
      b = leg(-1, (u + 0.5) % 1),
      sw = Math.sin((u + 0.03) * Math.PI * 2), // + while he glides left
      L = Math.sin((u - 0.06) * Math.PI * 2);
    for (let i = 0; i < 6; i++) {
      o.sl[i] = mix(o.sl[i], a[i], k);
      o.sr[i] = mix(o.sr[i], b[i], k);
    }
    const to = {
      hx: sw * 0.12,
      c: 0.34 - 0.1 * Math.cos((u * 2 - 0.1) * Math.PI * 2),
      fw: 0.56 + 0.05 * Math.cos(u * 4 * Math.PI),
      lx: sw * 0.18,
      tw: sw * 0.24,
      hw: -sw * 0.1,
      hY: sw * 0.05,
      hP: 0.08,
    };
    for (const n in to) o[n] = mix(o[n], to[n], k);
    arms(
      o,
      [0.33, -0.26 + Math.max(0, -L) * 0.12, mix(o.hl0[2], 0.12 - L * 0.34, k)],
      [0.35, -0.28 + Math.max(0, L) * 0.12, mix(o.hr0[2], 0.1 + L * 0.32, k)],
    );
    o.pd = [
      [0.12, -0.62, -0.8 - L * 0.1],
      [-0.12, -0.62, -0.8 + L * 0.1],
    ];
  }
  // standing about: weight on one leg, then the other, hands on planted poles, never quite still
  function idle(o, dt, t) {
    const { P, world } = X,
      s = V(1, 0, 0).applyQuaternion(P.rot),
      h = (q) => world.height(P.pos.x + s.x * q, P.pos.z + s.z * q) - P.pos.y - s.y * q,
      a = h(0.16),
      b = h(-0.15),
      r = Math.atan2(a - b, 0.31),
      sh = sm(0.42, 0.58, vn(t * 0.13 + 9, 3.7)) * 2 - 1, // -1 right leg, +1 left leg
      br = Math.sin(t * 1.5) * 0.5 + 0.5,
      lk = sm(0.55, 0.75, vn(t * 0.17, 8.1)) - sm(0.55, 0.75, vn(t * 0.17 + 30, 8.1));
    o.c = 0.1 + br * 0.012;
    o.hx = sh * 0.055;
    o.hl = sh * 0.09;
    o.lx = -sh * 0.12;
    o.hz = -0.005;
    o.fw = 0.17 + br * 0.025 + Math.abs(lk) * 0.04;
    o.hp = -0.04;
    o.tw = lk * 0.2 - sh * 0.06;
    o.hY = lk * 0.75 + nz(t * 0.3, 5) * 0.3;
    o.hP = 0.06 + nz(t * 0.21, 6) * 0.22;
    o.hR = -sh * 0.03;
    o.kl = sh < 0 ? 0.12 : -0.02;
    o.kr = sh > 0 ? -0.12 : 0.02;
    o.sl = [0.16, a + 0.045, 0.03, 0, 0.05, r];
    o.sr = [-0.15, b + 0.045, -0.04, 0, -0.07, r];
    arms(o, [0.3, -0.11, 0.24], [0.27, -0.13, 0.2]);
    o.plant = [
      [0.44, 0.3],
      [-0.4, 0.17],
    ];
    o.sw = [6, 0.8];
  }
  function air(o, dt, t) {
    const { P, G, inp, ttl } = X,
      y = P.wy || 0,
      x = P.wx || 0,
      sy = cl(y / 4.6, -1, 1),
      sa = Math.abs(sy),
      ta = G.air,
      tl = ttl.t,
      small = cl((ta + tl) / 1.1, 0.35, 1), // a hop is not a jump
      ph = cl(ta / Math.max(ta + tl, 0.3)), // where he is on the arc, 0 lip, 1 snow
      top = Math.sin(cl((ph - 0.1) / 0.84) * Math.PI) ** 1.2, // the knees float up over the top and drop again
      ext = (P.popped ? 1 : 0.35) * (1 - sm(0.1, 0.36, ta)),
      tk = cl((P.tk[0] + P.tk[1]) / 2),
      open = G.grab ? 1 - sm(0.06, 0.2, tl) : 1 - sm(0.1, 0.36, tl), // the legs reach for the snow
      up = V(0, 1, 0).applyQuaternion(P.rot).y,
      flip = cl(Math.abs(x) / 3) * (1 - sa * 0.5),
      dr = [Math.sin(t * 3.3 + 1.2), Math.sin(t * 4.1)];
    // long at the lip, then the knees come up, then the legs reach for the snow
    o.c = mix(mix(0.1 + (0.3 * top + sa * 0.16 + dr[0] * 0.05) * small + 0.55 * tk + flip * 0.2, -0.06, ext), 0.05, open);
    o.fw = mix(mix(0.06 + 0.3 * top * small + tk * 0.55 + cl(x * 0.05, -0.12, 0.35) * (1 - tk), 0.02, ext), 0.36, open) + inp.ry * 0.2;
    o.hz = mix(-0.03 + 0.07 * top * (1 - tk), 0.05, ext) - 0.03 * open;
    o.hp = mix(-0.1, 0.06, ext) - 0.12 * tk;
    if (x < -1.5 && ta < 0.4) o.fw -= 0.3 * (1 - ta / 0.4); // backflip: chest and head go back first
    // head, then shoulders, then hips, and the skis last
    o.tw = sy * 0.55 * (1 - open * 0.8) - (P.wind || 0) * 0.25 - P.sh * 0.6 + (1 - sa) * small * (1 - open) * (0.38 * Math.cos(ph * 4.4 - 0.6));
    o.hw = sy * 0.02 + P.sh * 0.1;
    o.lx = sy * 0.34 + dr[1] * 0.06 + (P.wz || 0) * 0.06 - (1 - sa) * small * (1 - open) * 0.42 * Math.sin(ph * 4.4 + 0.2);
    o.hl = sy * 0.12;
    // spot the landing as soon as the neck allows it
    {
      const d = ttl.p.clone().sub(P.pos).add(V(0, -0.9, 0)).normalize().applyQuaternion(P.rot.clone().invert()),
        ly = Math.atan2(d.x, d.z),
        see = 1 - sm(1.35, 2.0, Math.abs(ly));
      o.hY = mix(sy - P.sh * 0.3, cl(ly, -1.25, 1.25), see * (sa > 0.25 || open > 0.2 ? 1 : 0.6));
      o.hP = mix(flip > 0.3 ? cl(x * 0.2, -0.75, 0.6) : 0.12, cl(Math.asin(cl(-d.y, -1, 1)) * 0.75, -0.6, 0.75), up > 0.2 ? see : 0);
      o.hR = -o.lx * 0.1;
    }
    const ys = P.sh * 0.95 - sy * 0.3 * (1 - open),
      sc = (0.05 + sa * 0.04 + dr[1] * 0.03) * small * (1 - open),
      tr = top * small * (1 - open) * (1 - tk), // how far the feet trail behind him
      pt = inp.ly * 0.26 + (0.12 + 0.4 * tr) * (1 - open) - 0.1 * open;
    o.sl = [0.09 + open * 0.03, 0.26 * P.tk[0] * (1 - P.tk[1]), sc - 0.26 * tr + 0.06 * open, pt - sc * 0.6, ys + 0.05, sy * 0.06];
    o.sr = [-0.09 - open * 0.03, 0.26 * P.tk[1] * (1 - P.tk[0]), -sc - 0.3 * tr + 0.02 * open, pt + sc * 0.8, ys - 0.03, sy * 0.06];
    o.kl = -0.04;
    o.kr = 0.04;
    // arms: thrown up off the lip, then one high and one low, wide enough to steer with
    const arm = (s) => {
      const e = s > 0 ? 0 : 1,
        ld = cl(s * sy), // leading side drops back and low
        tr = cl(-s * sy), // trailing side comes high across the front
        z = 1 - sa,
        th = e ? [0.52, -0.02, 0.2] : [0.5, 0.26, 0.34],
        // no spin: one arm swings up and back over the top while the other sinks, then both come round to the front
        c = Math.cos(ph * 5.2 + (e ? 2.5 : 0)),
        d = Math.sin(ph * 5.2 + (e ? 2.5 : 0)),
        tu = e ? [0.24, -0.42, 0.34] : [0.28, -0.34, 0.4],
        ln = e ? [0.52, -0.08, 0.22] : [0.48, 0.04, 0.36];
      return [
        0.5 - tr * 0.12 + d * 0.05 * z + dr[e] * 0.03,
        (0.05 + c * 0.24) * z - ld * 0.14 + tr * 0.32 + dr[1 - e] * 0.07,
        (0.06 - d * 0.3) * z - ld * 0.26 + tr * 0.3 + dr[e] * 0.06,
      ].map((v, i) => mix(mix(mix(v, tu[i], tk * 0.85), th[i], ext), ln[i], open * 0.85));
    };
    arms(o, arm(1), arm(-1));
    o.pd = [
      [0.55, -0.25, -0.6],
      [-0.65, -0.35, -0.35],
    ];
    o.pk = 3.4;
    o.hk = ext > 0.3 ? [11.5, 0.6] : [7.6, 0.5];
    if (ta < 0.2) o.ck = [30, 0.8];
    if (G.grab) grab(o, t);
  }
  function grab(o, t) {
    const { G, sk } = X;
    if (sk.bd) {
      Object.assign(o, GPB[G.grab.s > 0 ? "L" : "R"][G.grab.g], { abs: 1, c: 1.05 });
      return;
    }
    let g = GRAB[G.grab.g];
    const r = G.grab.s < 0,
      hi = r ? 1 : 0;
    if (r) g = mir(g);
    o.c = 1.04;
    o.fw = g.fw;
    o.lx = g.lx || 0;
    o.tw = g.tw || 0;
    o.hw = 0;
    o.hz = g.hz || 0;
    o.hy = g.hy || 0;
    o.hp = -0.1;
    o.sl = g.sl.slice();
    o.sr = g.sr.slice();
    // bring the ski to the hand and the shoulder to the ski until the arm can reach with a bend in it
    for (let i = 0; i < 7; i++) {
      const b = trunk(o),
        d = shoulder(b, hi).distanceTo(onSki(g.at[0] ? o.sr : o.sl, g.at)) - 0.47;
      if (d < 0.005) break;
      o.sl[1] += d * 0.55;
      o.sr[1] += d * 0.5;
      if (G.grab.g != "method") o.fw = Math.min(1.5, o.fw + d * 0.5);
      o.lx += (r ? -1 : 1) * d * (g.at2 ? 0 : 0.5);
    }
    o.at = [];
    o.at[hi] = g.at;
    if (g.at2) o.at[1 - hi] = g.at2;
    const f = g.f || [0.5, 0.3, 0],
      fr = [f[0], f[1] + Math.sin(t * 3.7) * 0.05, f[2] + Math.cos(t * 3.1) * 0.05];
    if (r) o.hl0 = fr;
    else o.hr0 = fr;
    o.hY = (r ? -1 : 1) * 0.35 + o.tw * 0.6;
    o.hP = cl(o.fw * 0.45, 0, 0.6);
    o.pd = [
      [0.5, 0.1, -1],
      [-0.5, 0.1, -1],
    ];
    o.pk = 5;
    o.el = [0.4, 0.4, 0];
    o.er = [-0.4, 0.4, 0];
  }
  function rail(o, dt, t) {
    const { P } = X,
      rel = wrap(P.yaw - Math.atan2(P.vel.x, P.vel.z)),
      cs = Math.cos(rel),
      sn = Math.sin(rel),
      side = Math.abs(sn),
      b = cl(P.bx || 0, -1.15, 1.15),
      // he answers before he is far gone: where he is plus where it is heading
      q = cl(b + cl(P.bxv || 0, -2.5, 2.5) * 0.16, -1.2, 1.2),
      pan = cl(Math.abs(q) - 0.25, 0, 0.9),
      lo = P.arm == 1 ? P.low || 0 : 0,
      w = P.wind || 0,
      rs = P.rs || 0,
      p1 = nz(t * 0.9, 1),
      p2 = nz(t * 0.8, 2);
    o.c = 0.36 + side * 0.06 + lo * 0.6 + pan * 0.22;
    // hips over the feet, trunk folds toward the fall and the hips shoot out the other way
    o.fw = 0.34 + side * 0.08 + lo * 0.35 + q * sn * 0.62 + pan * 0.1;
    o.lx = q * cs * 1.25 + p1 * 0.1;
    o.hx = -q * cs * 0.13;
    o.hz = -0.02 - q * sn * 0.12;
    o.hl = q * cs * 0.16;
    o.hp = -0.06;
    // shoulders open toward the end of the rail, the eyes stay on it
    const tv = -rel;
    o.tw = cl(tv, -1.5, 1.5) * 0.5 * (Math.abs(rel) > 2.2 ? 0.5 : 1) - w * 0.7 + cl(rs * 0.09, -0.5, 0.5);
    o.hw = cl(tv, -1.5, 1.5) * 0.12;
    o.hY = Math.abs(tv) > 2.2 ? 1.7 * Math.sign(tv || 1) : cl(tv, -1.35, 1.35);
    o.hP = 0.3;
    o.hR = q * cs * 0.2;
    const st = mix(0.105, 0.17, side);
    o.sl = [st, 0, 0.03 * cs, 0, 0.03, 0];
    o.sr = [-st, 0, -0.03 * cs, 0, -0.05, 0];
    o.kl = 0.12 * side;
    o.kr = -0.12 * side;
    // wings: they tip with the fall and circle when it gets bad
    const lead = -Math.sign(sn || 1), // +1 when the left hand points down the rail
      arm = (s) => {
        const e = s > 0 ? 0 : 1,
          fr = side * (lead * s > 0 ? 1 : 0),
          bk = side - fr,
          ph = t * 10.5 + (e ? 2.3 : 0);
        return [
          0.56 + fr * 0.02 - bk * 0.04 + pan * 0.06,
          0.02 + (e ? -0.05 : 0.06) + fr * 0.08 + bk * 0.14 - s * q * cs * 0.52 + Math.abs(q) * side * 0.24 + (e ? p1 : p2) * 0.16 + Math.sin(ph) * 0.26 * pan,
          0.12 + fr * 0.08 - bk * 0.06 - q * sn * 0.42 + s * p2 * 0.1 + Math.cos(ph) * 0.26 * pan - lo * 0.25,
        ];
      };
    arms(o, arm(1), arm(-1));
    o.pd = [
      [0.75, -0.5, -0.3],
      [-0.7, -0.6, -0.35],
    ];
    o.pk = 3.6;
    o.hk = [9, 0.5];
    M.want = -b * 0.17;
    M.tx = V(-sn, 0, cs);
  }
  function lift(o, dt, t) {
    const { P } = X,
      s = Math.sin(t * 1.3) * 0.05;
    if (P.lift?.tb) {
      Object.assign(o, { c: 0.18, fw: 0.02, hz: -0.06, tw: 0.15, hY: 0.2 + nz(t * 0.3, 5) * 0.8, hP: 0.05 });
      o.sl = [0.13, 0, 0.03, 0, 0, 0];
      o.sr = [-0.13, 0, -0.03, 0, 0, 0];
      arms(o, [0.3, -0.12, 0.3], [0.32, -0.34, 0.2]);
      o.pd = [
        [0.1, -0.5, -0.9],
        [-0.1, -0.5, -0.9],
      ];
      return;
    }
    Object.assign(o, { c: 0.92, hz: -0.12, hy: 0.06, hp: -0.05, lx: 0.12 });
    o.fw = 0.1 + nz(t * 0.25, 3) * 0.12;
    o.tw = 0.1 + nz(t * 0.2, 4) * 0.3;
    o.hY = nz(t * 0.22, 5) * 1.8;
    o.hP = 0.12 + nz(t * 0.3, 6) * 0.4;
    o.sl = [0.17, 0.02, 0.24, 0.14 + s, 0.05, 0];
    o.sr = [-0.15, 0.03, 0.2, 0.08 - s * 0.7, -0.08, 0];
    arms(o, [0.24, -0.36, 0.3], [0.44, -0.16, 0.16]);
    o.pd = [
      [0.1, -0.5, 0.7],
      [0.35, -0.4, 0.7],
    ];
  }
  function up(o) {
    const { P, sk } = X,
      F = sk.bd ? UPB : UPS;
    let i = 0;
    while (i < F.length - 1 && P.ut >= F[i + 1][0]) i++;
    // ease between the keys, so nothing snaps and nothing waits
    const a = F[i][1],
      b = F[Math.min(F.length - 1, i + 1)][1],
      u = i < F.length - 1 ? sm(0.35, 1, (P.ut - F[i][0]) / (F[i + 1][0] - F[i][0])) : 0;
    for (const k in b) {
      const p = a[k] ?? (Array.isArray(b[k]) ? b[k] : 0);
      o[k] = Array.isArray(b[k]) ? b[k].map((v, j) => mix(p[j], v, u)) : mix(p, b[k], u);
    }
    o.abs = 1;
    o.pd = [
      [0.4, -0.15, -1],
      [-0.45, -0.1, -1],
    ];
  }

  // ---------- one frame: forces in, muscles pull, body out ----------
  function frame(dt, t) {
    const { P, G, S, K, DM, rag, world, RP, sk, ttl } = X,
      spd = P.vel.length(),
      still = S.state == "menu" && !DM.on,
      kd = Math.max(dt, 1e-3);
    if (P.st == "crash" && rag.on) {
      sk.uf.value = cl(spd / 20, 0.05, 1);
      sk.bend(cl(rag.imp * 0.03, 0, 0.3), cl(rag.imp * 0.03, 0, 0.3), dt);
      sk.drive(rag);
      M.fresh = 1;
      M.st = "crash";
      return;
    }
    if (po.distanceTo(P.pos) > 4 || (M.st == "still") != still) M.fresh = 1;
    po.copy(P.pos);
    const st = still ? "still" : P.st,
      was = M.st;
    M.st = st;
    sub = Math.max(1, Math.ceil(dt * 240));
    hh = dt / sub;
    if (M.fresh) {
      pv.copy(P.vel);
      M.d = M.dv = M.lift = M.tip = M.sl = M.gk = 0;
      M.roll = P.tilt || 0;
      M.ab.t = 9;
    }
    // what the world just did to him, as a change of speed
    const dV = P.vel.clone().sub(pv).clampLength(0, 14);
    pv.copy(P.vel);
    const feet = st == "ground" || st == "rail",
      nrm = st == "rail" ? UP : P.n,
      hit = feet && !still ? cl(dV.dot(nrm), -5, 9) : 0;
    // muscle tone: full while in control, draining as he loses it
    M.wob = feet ? Math.min(1, Math.max((P.wob || 0) * 1.6, cl((Math.abs(P.bf || 0) - 0.4) * 1.7), cl((P.imb || 0) * 2.6))) : 0;
    M.tone = mix(M.tone, (0.7 + 0.3 * K.brace) * (1 - 0.4 * M.wob), M.fresh ? 1 : damp(8, dt));
    const tn = Math.sqrt(cl(M.tone, 0.3, 1.4));
    // hips: a mass on the legs. Feet pushed up: the legs fold and the head stays where it was
    M.dv += hit * 0.9;
    {
      const a = Math.abs(P.tilt || 0);
      if (st == "ground" && was == "ground") M.dv += cl(a - (M.at0 ?? a), -0.2, 0.2) * 1.4;
      M.at0 = a;
    }
    {
      const w = feet ? 7.6 * tn : 20,
        z = feet ? 0.56 : 1;
      for (let i = 0; i < sub; i++) {
        M.dv += (-M.d * w * w - 2 * z * w * M.dv) * hh;
        M.d += M.dv * hh;
      }
    }
    const sink = M.d > 0 ? soft(M.d, 0.4) : soft(M.d, 0.12);
    // the slope he is on against the slope he has been on: keeps the eyes level over rollers
    {
      const p = Math.asin(cl(V(0, 0, 1).applyQuaternion(P.rot).y, -1, 1));
      M.sp0 = M.fresh ? p : mix(M.sp0, p, damp(1.6, dt));
      M.sl = feet ? cl(M.sp0 - p, -0.5, 0.5) : 0;
    }
    M.ab.t += dt;
    if (st == "ground" && was == "air" && G.air > 0.3 && !M.fresh) {
      // which way he settles: with the spin, or toward the hand that was low
      const s = Math.abs(P.wy) > 1 ? Math.sign(P.wy) : (M.ab.s = -M.ab.s);
      M.ab = { t: 0, s, k: cl(0.35 + hit * 0.09, 0, 1) };
    }
    const o = { c: 0.2, fw: 0.3, lx: 0, tw: 0, hx: 0, hy: 0, hz: 0, hp: 0, hw: 0, hl: 0, hY: 0, hP: 0, hR: 0, kl: 0, kr: 0 };
    M.want = 0;
    if (still) idle(o, dt, t);
    else if (st == "ground") ground(o, dt, t);
    else if (st == "air") air(o, dt, t);
    else if (st == "rail") rail(o, dt, t);
    else if (st == "lift") lift(o, dt, t);
    else up(o);
    o.sl ||= [0.13, 0, 0, 0, 0, 0];
    o.sr ||= [-0.13, 0, 0, 0, 0, 0];

    // ---------- root: where the whole body sits ----------
    const q = P.rot.clone();
    M.roll = still ? 0 : feet ? mix(M.roll, (P.tilt || 0) * (P.stop > 0.2 ? 0.5 : 1), damp(st == "rail" ? 9 : 40, dt)) : M.roll * Math.exp(-5 * dt);
    M.tip = mix(M.tip, M.want, damp(10, dt));
    if (Math.abs(M.tip) > 1e-3 && M.tx) q.multiply(new T.Quaternion().setFromAxisAngle(M.tx, M.tip));
    if (Math.abs(M.roll) > 1e-4) q.multiply(new T.Quaternion().setFromAxisAngle(V(0, 0, 1), M.roll));
    const iq = q.clone().invert(),
      dq = pq.clone().invert().multiply(q);
    if (dq.w < 0) dq.set(-dq.x, -dq.y, -dq.z, -dq.w);
    pq.copy(q);
    const o0 = om.clone();
    om.set(dq.x, dq.y, dq.z)
      .multiplyScalar(M.fresh ? 0 : 2 / kd)
      .clampLength(0, 9);
    const dO = M.fresh ? V() : om.clone().sub(o0).clampLength(0, 4),
      dB = dV.clone().applyQuaternion(iq);

    // ---------- forces on the trunk ----------
    if (!still && st != "up" && M.s.fw) {
      // the chest is a weight on top of the hips: push the feet and it falls the other way
      const b = trunk({ ...o, c: M.s.c.x, fw: M.s.fw.x, tw: M.s.tw.x, lx: M.s.lx.x }),
        r = b.C.sub(b.H).add(V(0, 0.2, 0).applyQuaternion(b.tq)),
        T0 = r.clone().cross(dB.clone().negate()).divideScalar(0.19);
      const g = st == "air" ? 0.12 : 0.34;
      kick("fw", cl(T0.x * g, -4, 4));
      kick("lx", cl(-2 * T0.z * g * 0.8, -4, 4));
      kick("tw", cl(T0.y * g - (feet ? dO.y * 0.35 : 0), -3, 3));
      kick("hP", cl(T0.x * g * 0.5, -2, 2));
      // legs trail when the body starts to turn
      if (st == "air") {
        kick("sl4", -dO.y * 0.5);
        kick("sr4", -dO.y * 0.42);
        kick("sl3", -dO.x * 0.2);
        kick("sr3", -dO.x * 0.24);
      }
    }
    if (st == "ground" && was == "air" && sk.fv) {
      sk.fv.x += hit * 0.9;
      sk.fv.y += hit * 0.7;
    }
    if (st == "air" && was == "ground" && P.popped && !M.fresh) {
      // ankles, knees, hips, back, arms: each starts with less push and later than the one below it
      kick("c", -7);
      kick("fw", -1.2);
      for (let i = 0; i < 2; i++) {
        M.hv[i].y += i ? 1.2 : 2.6;
        M.hv[i].z += i ? 2.2 : 3.0;
      }
    }
    P.lk = 0;
    // ---------- muscles ----------
    const e = {};
    for (const k in SPR) {
      const d = (k == "c" && o.ck) || o.sw || SPR[k];
      e[k] = drive(k, o[k] || 0, d[0] * tn, d[1]);
    }
    e.c = cl(e.c + sink / 0.46, -0.1, 1.16);
    // the chest folds because the hips sank, not together with them: it chases the finished depth
    e.fw += drive("ff", feet ? cl(sink, 0, 0.4) * 1.5 : 0, feet ? 7 : 6, feet ? 0.6 : 0.9);
    const lg = feet ? [34, 0.9] : st == "up" ? [9, 0.9] : [11, 0.55];
    for (const n of ["sl", "sr"]) e[n] = o[n].map((v, i) => drive(n + i, v, lg[0] * (n == "sr" ? 0.9 : 1), lg[1]));

    const root = RP.clone();
    if (st == "air") {
      // he turns about his middle, and tucking brings the feet up to it
      const k = 1 - Math.exp(-G.air * 5);
      M.lift = mix(M.lift, cl(e.c, 0, 1.1) * 0.34 * sm(0, 0.28, ttl.t), damp(8, dt));
      root.add(V(0, 0.92 * k, 0)).sub(V(0, 0.92 * k - M.lift, 0).applyQuaternion(P.rot));
      if (ttl.t < 0.25) root.lerp(RP, 1 - ttl.t / 0.25);
    } else {
      M.lift = mix(M.lift, 0, damp(20, dt));
      if (M.lift > 1e-3) root.add(V(0, M.lift, 0).applyQuaternion(P.rot));
    }
    sk.root.quaternion.copy(q);
    sk.root.position.copy(root);

    // ---------- skis follow the snow under tip, boot and tail ----------
    let fl = [0, 0];
    if (st == "ground" && !sk.bd) {
      const u = V(0, 1, 0).applyQuaternion(q),
        k = P.n.y / Math.max(0.5, u.dot(P.n)),
        at = (s, z) => {
          const p = V(s[0], s[1], s[2] + z).applyQuaternion(q).add(root);
          return cl((world.height(p.x, p.z) + 0.012 - p.y) * k, -0.03, 0.22);
        };
      for (const s of [e.sl, e.sr]) {
        const f = at(s, 0.8),
          m = at(s, 0),
          b = at(s, -0.7),
          h = cl((f - b) / 1.5, -0.12, 0.12);
        const w = 1 - Math.min(1, Math.abs(P.press));
        s[1] += m * w;
        s[3] -= h * w;
        fl[0] += (cl((f - m - h * 0.8) / 0.41, -0.05, 0.4) * w) / 2;
        fl[1] += (cl((b - m + h * 0.7) / 0.29, -0.05, 0.4) * w) / 2;
      }
    }
    // ---------- arms: a weight on the end of a soft arm ----------
    const b = trunk(e),
      qA = qE(e.fw * 0.62, e.tw, e.lx * -0.34),
      hs = [],
      gt = st == "air" && o.at ? 1 : 0;
    M.gk = gt ? Math.min(1, M.gk + dt / 0.24) : Math.max(0, M.gk - dt / 0.16);
    if (gt) M.at = o.at;
    for (let i = 0; i < 2; i++) {
      const s = i ? -1 : 1,
        a0 = i ? o.hr0 : o.hl0,
        cv = [0, 0, 0],
        tg = o.abs ? V(...((i ? o.R : o.L) || [s * 0.4, 0.8, 0.2])) : V(a0[0] * s, a0[1], a0[2]).applyQuaternion(qA).add(b.C),
        [w0, z] = o.sw || o.hk || (i ? [8.4, 0.5] : [9.4, 0.46]),
        w = w0 * tn;
      if (M.fresh || !M.h[i]) {
        M.h[i] = tg.clone();
        M.hv[i] = V();
      }
      const h = M.h[i],
        v = M.hv[i],
        cf = V();
      if (!still && st != "up") {
        v.addScaledVector(dB, -0.3);
        v.addScaledVector(dO.clone().cross(h.clone().sub(b.C)), -0.35);
        cf.copy(om).cross(om.clone().cross(V(h.x, 0, h.z))).multiplyScalar(-0.45);
      }
      for (let k = 0; k < sub; k++) {
        v.x += ((tg.x - h.x) * w * w - 2 * z * w * v.x + cf.x) * hh;
        v.y += ((tg.y - h.y) * w * w - 2 * z * w * v.y + cf.y) * hh;
        v.z += ((tg.z - h.z) * w * w - 2 * z * w * v.z + cf.z) * hh;
        h.addScaledVector(v, hh);
      }
      const p = h.clone(),
        at = M.at && M.at[i];
      if (at && M.gk > 0) {
        // the hand travels to the ski, round the knee and not through it, and then belongs to it
        const k = sm(0, 1, M.gk),
          g = onSki(at[0] ? e.sr : e.sl, at);
        p.lerp(g, k);
        p.x += s * Math.sin(k * Math.PI) * 0.12;
        if (gt && k >= 1) {
          h.copy(g);
          v.multiplyScalar(0.5);
        }
        cv[0] = 0.02 * s * k;
        cv[1] = -0.03 * k;
        cv[2] = 0.05 * k;
      } else {
        // keep out of the ribs and off the thighs
        const ax = V(0, 1, 0).applyQuaternion(b.tq),
          rr = p.clone().sub(b.H);
        rr.addScaledVector(ax, -cl(rr.dot(ax), 0, 0.62));
        const l = rr.length();
        if (l < 0.23) p.addScaledVector(l > 1e-3 ? rr.divideScalar(l) : V(s, 0, 0), 0.23 - l);
        if (!o.abs) {
          const kn = knee(e, i, b);
          push(p, kn[0], kn[1], 0.14, s);
        }
        cv[1] = cl((p.y - shoulder(b, i).y) * 0.35, -0.02, 0.06);
      }
      const sj = shoulder(b, i, cv),
        d = p.clone().sub(sj),
        l = d.length();
      if (l > 0.535) p.copy(sj).addScaledVector(d, 0.535 / l);
      hs[i] = p;
      e[i ? "cr" : "cl"] = cv;
    }
    e.el = (o.el || [0.1, 0.1, 0]).map((v, i) => drive("el" + i, v, 9, 0.8));
    e.er = (o.er || [-0.1, 0.1, 0]).map((v, i) => drive("er" + i, v, 9, 0.8));
    const pd = poles(o, e, b, hs, q, iq, root, dt);

    // ---------- skis bend ----------
    if (st == "ground" || st == "rail" || st == "air") {
      const k = st == "ground" ? P.press : 0,
        lo = P.arm == 1 && st == "ground" ? P.low || 0 : 0,
        ld = st == "ground" ? Math.abs(P.tilt || 0) * 0.15 + cl(((P.N ?? K.grav) / K.grav - 1) * 0.08, -0.03, 0.2) : st == "rail" ? -0.03 : 0;
      sk.bend(ld * 0.7 + fl[0] + Math.max(0, k) * 0.42 + lo * 0.04 - Math.max(0, -k) * 0.03, ld * 0.7 + fl[1] + Math.max(0, -k) * 0.46 + lo * 0.03, dt);
    } else sk.bend(0, 0, dt);
    sk.uf.value = cl(spd / 24, 0.06, 1.2);

    // the neck turns and nods only so far from the chest
    const yaw = e.tw + cl(e.hY - e.tw, -1.3, 1.3),
      pit = cl(e.hP, e.fw - 1.15, e.fw + 0.55),
      bg = sk.bd && o.abs && st != "up";
    sk.set(
      Skier.P({
        raw: 1,
        ...e,
        hY: undefined,
        head: yaw - e.tw * 0.5,
        hpitch: pit - e.fw * 0.32 + 0.08,
        hroll: e.hR + e.lx * 0.2,
        L: bg ? o.L : hs[0].toArray(),
        R: bg ? o.R : hs[1].toArray(),
        abs: bg ? 1 : 0,
        pl: pd[0],
        pr: pd[1],
      }),
      1,
      dt,
    );
    M.e = e;
    M.fresh = 0;
    if (st == "up") sk.blend(sm(0, 0.65, P.ut), sk.bd ? sm(0, 0.65, P.ut) : sm(1.2, 1.7, P.ut));
    else {
      if (sk.sn) sk.sn = null;
      // place and speed of every part, in case the muscles give up on the next step
      if (!still) {
        const a = sk.points(),
          z = rag.pre;
        rag.pre = { p: a, v: z && z.p.length == a.length && was == st ? a.map((x, i) => x.clone().sub(z.p[i]).divideScalar(kd)) : null, t };
      }
    }
  }
  // hip joint, knee, ankle: close enough to keep hands and poles off the leg
  function knee(e, i, b) {
    const s = i ? -1 : 1,
      hj = V(0.095 * s, 0, 0).applyQuaternion(b.hq).add(b.H),
      an = onSki(i ? e.sr : e.sl, [0, 0, 0.17, -0.05]),
      d = an.clone().sub(hj),
      l = Math.min(d.length(), (THIGH + SHIN) * 0.998),
      n = d.normalize(),
      x = (THIGH * THIGH - SHIN * SHIN + l * l) / (2 * l),
      h = Math.sqrt(Math.max(0, THIGH * THIGH - x * x)),
      p = V(0.18 * s + (i ? e.kr : e.kl), 0.15, 1.6);
    p.addScaledVector(n, -p.dot(n)).normalize();
    return [hj, hj.clone().addScaledVector(n, x).addScaledVector(p, h), an];
  }
  function push(p, a, b, r, s) {
    const u = b.clone().sub(a),
      k = cl(p.clone().sub(a).dot(u) / (u.lengthSq() || 1)),
      d = p.clone().sub(a).addScaledVector(u, -k),
      l = d.length();
    if (l >= r) return;
    d.x += s * 0.05;
    p.addScaledVector(d.normalize(), r - l);
  }
  // poles hang from the wrist and swing with every kick, never through snow or legs
  function poles(o, e, b, hs, q, iq, root, dt) {
    const { P, world, sk } = X,
      out = [];
    for (let i = 0; i < 2; i++) {
      const s = i ? -1 : 1,
        hw = hs[i].clone().applyQuaternion(q).add(root),
        rest = V(...(o.pd ? o.pd[i] : [0.18 * s, -0.55, -0.8]))
          .normalize()
          .applyQuaternion(q);
      if (M.fresh || !M.p[i]) {
        M.p[i] = rest.clone();
        M.pw[i] = V();
        M.hw[i] = hw.clone();
        M.hvw[i] = P.vel.clone();
      }
      const d = M.p[i],
        w = M.pw[i],
        hv = hw
          .clone()
          .sub(M.hw[i])
          .divideScalar(Math.max(dt, 1e-3)),
        dh = hv.clone().sub(M.hvw[i]).clampLength(0, 2.2);
      M.hw[i].copy(hw);
      M.hvw[i].copy(hv);
      if (o.plant && !sk.bd) {
        // standing on the pole: the basket stays where it was put
        const x = V(o.plant[i][0], 0, o.plant[i][1]).applyQuaternion(q).add(root);
        x.y = world.height(x.x, x.z) + 0.02;
        d.copy(x.sub(hw).normalize());
        w.set(0, 0, 0);
      } else {
        w.addScaledVector(dh, -0.7);
        const k = o.pk || 6.5,
          f = V();
        for (let j = 0; j < sub; j++) {
          f.copy(rest)
            .sub(d)
            .multiplyScalar(k * k);
          f.y -= 6.7;
          f.addScaledVector(d, -f.dot(d)).addScaledVector(w, -0.64 * k);
          w.addScaledVector(f, hh);
          w.addScaledVector(d, -w.dot(d)).clampLength(0, 9);
          d.addScaledVector(w, hh).normalize();
        }
        // the basket rides over the snow
        const lim = world.height(hw.x + d.x * POLE, hw.z + d.z * POLE) + 0.04;
        if (hw.y + d.y * POLE < lim) {
          const y = cl((lim - hw.y) / POLE, -0.98, 0.9),
            m = Math.sqrt(1 - y * y) / (Math.hypot(d.x, d.z) || 1);
          d.set(d.x * m, y, d.z * m);
          if (w.y < 0) w.y *= -0.15;
        }
      }
      // back to the body frame, and clear of both legs
      const L = d.clone().applyQuaternion(iq),
        k0 = knee(e, i, b);
      for (const u of [0.35, 0.6, 0.85]) {
        const p = hs[i].clone().addScaledVector(L, u * POLE),
          p0 = p.clone();
        push(p, k0[0], k0[1], 0.13, s);
        push(p, k0[1], k0[2], 0.11, s);
        if (p.x * s < 0.1 && p.y < 0.75) p.x = s * 0.1;
        L.addScaledVector(p.sub(p0), 1 / (u * POLE)).normalize();
      }
      out[i] = L.toArray();
    }
    return out;
  }
  frame.M = M;
  return frame;
}
