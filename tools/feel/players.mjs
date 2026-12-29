// Scripted players with human limits: they see the game 0.2 s late, their thumbs need time to travel, tremble a little,
// and they let go of the trigger 20 to 90 ms off the moment they meant.
// node tools/feel/players.mjs <ref|work> [preset] [runs]
import { load, run, rng, gauss } from "./sim.mjs";
import { writeFileSync } from "node:fs";
const REF = process.argv[2] == "work" ? "" : process.argv[2] || "",
  PRESET = process.argv[3] || "Realistic",
  N = +(process.argv[4] || 40);
const g = await load(REF),
  { P, G, K, TW, PRE, wrap, cl } = g;
for (const k in TW) K[k] = TW[k][1];
Object.assign(K, PRE[PRESET]);
const old = !g.IO.stick;
const dz = (v) => (Math.abs(v) < 0.16 ? 0 : (Math.sign(v) * (Math.abs(v) - 0.16)) / 0.84);
const map = (x, y) => (old ? [dz(x), dz(y)] : g.IO.stick(x, y));
export const SKILL = {
  first: { t: 0.09, n: 0.05, d: 0.25, v: 6 }, // first evening
  used: { t: 0.045, n: 0.03, d: 0.2, v: 9 }, // a few hours in
  good: { t: 0.025, n: 0.02, d: 0.18, v: 11 },
};
// a hand: wants raw stick positions, delivers them late, slowly and not quite
class Hand {
  constructor(r, s) {
    this.r = r;
    this.s = s;
    this.p = [0, 0, 0, 0];
    this.w = [0, 0, 0, 0];
    this.tr = 0;
  }
  go(want, tr) {
    const st = this.s.v / 60;
    for (let i = 0; i < 4; i++) {
      this.w[i] = this.w[i] * 0.9 + gauss(this.r) * this.s.n * 0.44;
      const t = (want[i] || 0) * (1 + this.w[i]) + (want[i] ? this.w[i] * 0.5 : 0);
      this.p[i] += cl(t - this.p[i], -st, st);
    }
    this.tr += cl(tr - this.tr, -14 / 60, 10 / 60);
    const l = map(cl(this.p[0], -1, 1), cl(this.p[1], -1, 1)),
      q = map(cl(this.p[2], -1, 1), cl(this.p[3], -1, 1));
    return {
      lx: l[0],
      ly: l[1],
      rx: q[0],
      ry: q[1],
      ...(P.st == "air" && G.air > 0.1 ? { lt: g.IO.trig ? g.IO.trig(this.tr) : this.tr } : {}),
      rt: old ? this.tr : g.IO.trig(this.tr),
    };
  }
}
const M = { x: -70, z: -425, sp: 46, lip: -370 },
  S = { x: -112, z: -425, sp: 36, lip: -385 },
  XL = { x: -18, z: -432, sp: 78, lip: -330 };
export const TASKS = {
  "straight air S": { j: S, k: "air", turn: 0 },
  "straight air M": { j: M, k: "air", turn: 0 },
  "180 M": { j: M, k: "spin", a: 0.6, turn: Math.PI },
  "360 M": { j: M, k: "spin", a: 1, turn: 2 * Math.PI },
  "540 M": { j: M, k: "spin", a: 1, turn: 3 * Math.PI },
  "720 XL": { j: XL, k: "spin", a: 1, turn: 4 * Math.PI },
  "backflip XL": { j: XL, k: "flip", a: -0.8, turn: 2 * Math.PI - 0.7 },
  "cork XL": { j: XL, k: "cork", a: 0.9, turn: 2 * Math.PI },
  "50-50 box": { rail: 1 },
  "50-50 rail": { rail: 0 },
  "s rail": { rail: "s" },
  boardslide: { rail: 0, slide: 1 },
};
export function play(name, skill, seed, watch) {
  const T = TASKS[name],
    r = rng(seed * 7919 + 13),
    s = SKILL[skill],
    H = new Hand(r, s),
    seen = [];
  let j = T.j;
  if (T.rail != null) {
    const q =
      T.rail === "s"
        ? g.world.rails.find((q) => q.type == "s")
        : T.rail
          ? g.world.rails.find((q) => q.type == "box" && q.len > 11)
          : g.world.rails.find((q) => q.type == "rail" && q.len > (T.slide ? 22 : 10));
    j = { x: q.pts[0][0], z: q.pts[0][2] - 34, sp: 32, lip: q.pts[0][2] - 0.6, q };
  }
  const x0 = j.x + (r() - 0.5) * 1.6, // nobody lines up perfectly
    dt = gauss(r) * s.t,
    dw = gauss(r) * s.t * 1.5;
  let out = { landed: 0, rail: 0, max: 0 },
    ph = 0, // how far the body has gone round its tilted axis
    was = 0;
  const lean = {};
  const res = run(
    g,
    { x: x0, z: j.z, sp: j.sp, yaw: (r() - 0.5) * 0.06 },
    (t) => {
      const f = Math.atan2(P.vel.x, P.vel.z);
      seen.push({
        x: P.pos.x,
        vx: P.vel.x,
        z: P.pos.z,
        v: P.vel.length(),
        st: P.st,
        sp: G.spin,
        fl: G.flip,
        tot: (ph += P.st == "air" ? Math.hypot(P.wx, P.wz, P.wy * 0.24) / 60 : 0),
        wp: Math.hypot(P.wx, P.wz, P.wy * 0.24),
        wy: P.wy,
        wx: P.wx,
        tl: g.ttl.t,
        air: G.air,
        bf: P.bf || 0,
        lb: P.lb || 0,
        bx: P.bx || 0,
        bxv: P.bxv || 0,
        rot: P.rot.clone(),
        f,
      });
      const o = seen[Math.max(0, seen.length - 1 - Math.round(s.d * 60))],
        d = s.d;
      let lx = 0,
        ly = 0,
        rx = 0,
        ry = 0,
        tr = 0;
      const eta = (j.lip - P.pos.z) / Math.max(P.vel.length(), 2); // time to the lip is felt, not seen: the timing error carries the mistake
      if (o.st == "ground" && P.st == "ground" && !was) {
        lx = cl((o.x + o.vx * (d + 0.5) - j.x) * 0.16 + o.vx * 0.1, -0.7, 0.7);
        if (Math.abs(lx) < 0.03) lx = 0;
        lx = lx ? lx + Math.sign(lx) * (old ? 0.14 : 0.05) : 0;
      }
      if (T.j) {
        if (eta < (j == XL ? 9 : 0.9) && eta > dt - 0.0) tr = 1;
        if (was && !old) tr = 0;
        if (T.k == "spin" || T.k == "cork") {
          if (eta < 0.75 + dw && P.st == "ground" && !was) rx = T.a;
          if ((P.st == "ground" || G.air < 0.12) && eta < 0.09 + dt && !was) {
            lx = T.a;
            if (T.k == "cork") ly = -0.8;
            rx = T.a;
          }
        } else if (T.k == "flip" && eta < 0.22 + dw && !was) ry = T.a;
        if (P.st == "air" && G.air > 0.12) {
          const spin = T.k == "flip" ? Math.abs(o.fl) : T.k == "cork" ? Math.abs(o.tot) : Math.abs(o.sp),
            w = T.k == "flip" ? Math.abs(o.wx) : T.k == "cork" ? o.wp : Math.abs(o.wy),
            left = T.turn - spin - w * d,
            need = left / Math.max(0.1, o.tl - d);
          if (T.turn && o.st == "air") {
            if (w < need * 1.02 && left > 0.4) tr = 1;
            else if (T.k == "cork") {
              // once the body has come round, only the last part of the spin is left to time
              const y = Math.ceil((Math.abs(o.sp) - 0.5) / Math.PI) * Math.PI - Math.abs(o.sp) - Math.abs(o.wy) * d;
              if (left < 0.6 && y > 0.3 && Math.abs(o.wy) < y / Math.max(0.1, o.tl - d)) tr = 1;
            } else if (w > need * 1.25 && left < 1.2) T.k == "flip" ? (ry = -T.a * 0.6) : (rx = -T.a * 0.7);
          }
          if (o.st == "air" && G.air > 0.35 && (T.k != "flip" || left < 0.4) && (T.k != "cork" || left < 1.2)) {
            // pitch is corrected by eye against the landing ahead
            const u = g.V(0, 1, 0).applyQuaternion(o.rot),
              gr = g.world.grad(P.pos.x, P.pos.z + 10, 2),
              h = Math.hypot(P.vel.x, P.vel.z) || 1,
              e = ((u.x + gr[0]) * P.vel.x + (u.z + gr[1]) * P.vel.z) / h; // + = leaning forward
            if (Math.abs(e) > 0.12) ly = cl(-e * 1.6, -0.7, 0.7);
          }
        }
      } else {
        if (eta < 0.35 && eta > 0.02 + dt && !T.slide) tr = 0.35;
        if (P.st == "rail") {
          const b = o.bx + o.bxv * d;
          const eta2 = (P.rail.r.len - P.rail.s) / Math.max(P.rail.v, 1);
          if (T.slide && ((Math.abs(P.rel) < 0.6 && eta2 > 0.8 && G.railT > 0.15) || (Math.abs(P.rel) > 0.5 && eta2 < 0.55 + dw)))
            lx = eta2 > 0.7 ? 0.9 : -0.9;
          else if (Math.abs(b) > 0.12) old ? (rx = cl(b * 1.2, -0.8, 0.8)) : (lx = cl(-b * 1.1, -0.45, 0.45));
        }
      }
      if (was && P.st == "ground") {
        // catch the landing: push away from the fall
        if (Math.abs(o.bf) > 0.25) ly = cl(-o.bf * 1.6, -1, 1);
        if (Math.abs(o.lb) > 0.25) lx = cl(-o.lb * 1.6, -0.7, 0.7);
      }
      return H.go([lx, ly, rx, ry], tr);
    },
    (t) => {
      watch && watch(t, g, H);
      if (P.st == "rail") out.rail = Math.max(out.rail, P.rail.s / P.rail.r.len);
      if (P.st == "air" && G.air > 0.4) {
        out.air = G.air;
        was = 1;
      }
      if (P.st == "rail") was = 2;
      if (P.st == "rail" && Math.abs(P.rk % 2) == 1) out.slid = 1;
      if (was && P.st == "ground") {
        out.land ??= t;
        out.rep ??= G.rep;
        out.dz ??= P.pos.z - j.lip;
        if (t - out.land > 1.6) return false;
      }
    },
    12,
  );
  Object.assign(out, res);
  const q = out.rep || G.rep || {};
  out.deg = Math.round((T.k == "flip" ? G.flip : G.spin) * 57.3);
  out.name = q.n || "";
  out.E = q.e;
  out.w = q.w;
  return out;
}
if (process.argv[1].endsWith("players.mjs")) {
  console.log(`== ${REF || "work"} ${PRESET}`);
  for (const n in TASKS) {
    const L = [];
    for (const sk in SKILL) {
      let ok = 0,
        right = 0,
        E = 0;
      const why = {};
      for (let i = 0; i < N; i++) {
        const o = play(n, sk, i + 1),
          T = TASKS[n],
          deg = n.match(/\d{3}/)?.[0];
        const hit = T.slide
          ? o.slid && o.rail > 0.85
          : T.rail != null
            ? o.rail > 0.85
            : T.turn == 0
              ? 1
              : n.includes("flip")
                ? /flip/.test(o.name)
                : n.includes("cork")
                  ? /Cork|Rodeo/.test(o.name)
                  : new RegExp(" " + deg).test(o.name);
        if (!o.crash) ok++;
        if (!o.crash && hit) {
          right++;
          E += o.E ?? 0;
        } else {
          const k = o.crash ? o.why.replace("Bail: ", "") : T.rail != null ? (o.rail ? "came off early" : "missed rail") : o.name;
          why[k] = (why[k] || 0) + 1;
        }
        if (process.env.V && sk == "used" && i < 8)
          console.log(
            "   ",
            o.name,
            "|",
            o.why,
            "E",
            o.E,
            o.w,
            "air",
            o.rep?.a,
            "p",
            o.rep?.p,
            "r",
            o.rep?.r,
            "y",
            o.rep?.y,
            "hit",
            o.rep?.i,
            "flew",
            o.dz?.toFixed(0),
          );
      }
      L.push(
        `${sk} ${((right / N) * 100).toFixed(0)}% (up ${((ok / N) * 100).toFixed(0)}%${old ? "" : ` E${(E / (right || 1)).toFixed(2)}`}${
          sk == "used"
            ? " " +
              Object.entries(why)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3)
                .map(([a, b]) => a + " " + b)
                .join(", ")
            : ""
        })`,
      );
    }
    console.log(n.padEnd(16), L.join("  "));
  }
}
