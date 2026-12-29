import { load, run, rng, gauss } from "./sim.mjs";
const REF = process.argv[2] == "work" ? "" : process.argv[2] || "";
const g = await load(REF),
  { P, G, wrap, cl } = g,
  D = 57.3,
  pr = (...a) => console.log(...a);
const A = { x: +(process.env.AX ?? 0), z: +(process.env.AZ ?? -440) };
const hd = () => Math.atan2(P.vel.x, P.vel.z);
pr("== " + (REF || "work"));
// ---- raw cost
{
  run(g, { ...A, sp: 45 }, () => ({ lx: 0.4 }), null, 4);
  const t = performance.now();
  run(g, { ...A, sp: 45 }, () => ({ lx: 0.4 }), null, 8);
  pr(`cost ${((performance.now() - t) / 480).toFixed(3)} ms per frame`);
}
// ---- latency of a stick step
for (const sp of [15, 30, 45, 75])
  for (const a of [0.3, 1]) {
    let y0, h0, T0, tl, th, tv, t9;
    run(
      g,
      { ...A, sp },
      (t) => ({ lx: t >= 0.5 ? a : 0 }),
      (t) => {
        if (t < 0.49) return;
        if (t < 0.5) {
          y0 = P.yaw;
          h0 = hd();
          T0 = P.tilt;
          return;
        }
        y0 ??= P.yaw;
        h0 ??= hd();
        T0 ??= P.tilt;
        const q = ((t - 0.5) * 1000 + 16.7) | 0;
        if (!tl && Math.abs(P.tilt - T0) > 0.035) tl = q;
        if (!th && Math.abs(wrap(P.yaw - y0)) > 0.02) th = q;
        if (!tv && Math.abs(wrap(hd() - h0)) > 0.02) tv = q;
      },
      2,
    );
    pr(`latency ${sp}km/h stick ${a}: 2deg lean ${tl}ms, ski heading 1.1deg ${th}ms, path 1.1deg ${tv}ms`);
  }
// ---- steady turns
for (const sp of [20, 45, 75])
  for (const a of [0.25, 0.5, 0.75, 0.9, 1]) {
    let w = [],
      h,
      sl = [],
      tl = [],
      v1,
      N = [],
      st = new Set();
    const r = run(
      g,
      { ...A, sp },
      (t) => ({ lx: t > 0.3 ? a : 0 }),
      (t) => {
        st.add(P.st);
        if (t > 0.9 && t < 2) {
          const n = hd();
          if (h != null) w.push(Math.abs(wrap(n - h)) * 60);
          h = n;
          sl.push(Math.abs(wrap(P.yaw - n)) * D);
          tl.push(Math.abs(P.tilt) * D);
          N.push(P.N);
        }
        if (t < 2) v1 = P.vel.length();
      },
      3,
    );
    const m = (q) => q.reduce((a, b) => a + b, 0) / (q.length || 1);
    pr(
      `turn ${sp}km/h stick ${a}: lean ${m(tl).toFixed(0)} rate ${m(w).toFixed(2)}rad/s radius ${(v1 / m(w)).toFixed(0)}m slip ${m(sl).toFixed(0)}deg speed>${(v1 * 3.6).toFixed(0)} N ${(Math.min(...N) / 9.8).toFixed(1)}-${(Math.max(...N) / 9.8).toFixed(1)}g ${[...st]} ${r.crash ? "CRASH " + r.t.toFixed(1) + r.why : ""}`,
    );
  }
// ---- edge to edge
{
  let t0, t1;
  let mx;
  run(
    g,
    { ...A, sp: 45 },
    (t) => ({ lx: t < 1.2 ? 0.8 : -0.8 }),
    (t) => {
      if (t < 1.2) mx = P.tilt;
      else if (!t0 && P.tilt < mx * 0.9) t0 = t - 1.2;
      if (t > 1.2 && !t1 && P.tilt < -mx * 0.8) t1 = t - 1.2;
    },
    3,
  );
  pr(`edge to edge: starts ${((t0 + 0.0167) * 1000).toFixed(0)}ms, opposite 80% ${((t1 + 0.0167) * 1000).toFixed(0)}ms`);
}
// ---- hands off down the lines
for (const [n, x, z, sp] of [
  ["piste", A.x, A.z, 40],
  ["M line", -70, -425, 46],
  ["S line", -112, -425, 36],
  ["XL line", -18, -425, 74],
  ["rollers", 112, 60, 40],
]) {
  let mxd = 0,
    sw = 0,
    l = "ground",
    L = [],
    yaw = 0,
    sh = 0,
    air = 0;
  const r = run(
    g,
    { x, z, sp },
    () => ({}),
    () => {
      mxd = Math.max(mxd, Math.abs(P.pos.x - x));
      if (P.st != l) {
        if (P.st == "air") {
          sw++;
        } else if (l == "air" && G.air < 0.25) sh++;
        l = P.st;
      }
      yaw = Math.max(yaw, Math.abs(wrap(P.yaw)));
      if (P.pos.z > 380) return false;
    },
    40,
  );
  pr(
    `hands off ${n}: drift ${mxd.toFixed(1)}m heading ${(yaw * D).toFixed(0)}deg airs ${sw} of which under .25s ${sh} end z ${P.pos.z.toFixed(0)} ${r.crash ? "CRASH " + r.why : ""}`,
  );
}
// ---- pop timing at the M lip
{
  let lip = 0;
  run(
    g,
    { x: -70, z: -425, sp: 46 },
    () => ({}),
    (t) => {
      if (!lip && P.pos.z >= -370) {
        lip = t;
        return false;
      }
    },
    8,
  );
  const L = [];
  for (const off of [-0.6, -0.4, -0.3, -0.2, -0.15, -0.1, -0.05, 0, 0.05, 0.1, 0.15, 0.25, 9]) {
    let a = 0,
      top = 0;
    const r = run(
      g,
      { x: -70, z: -425, sp: 46 },
      (t) => ({ rt: off < 9 && t > lip - 1.2 && t < lip + off ? 1 : 0 }),
      (t) => {
        if (P.st == "air") {
          a = Math.max(a, G.air);
          top = Math.max(top, P.pos.y - g.world.height(P.pos.x, P.pos.z));
        }
        if (a > 0.5 && P.st != "air") return false;
      },
      8,
    );
    L.push(`${off < 9 ? off * 1000 : "none"}:${a.toFixed(2)}s/${top.toFixed(1)}m${r.crash ? "X" : ""}`);
  }
  pr("pop release vs lip ms : airtime " + L.join("  "));
}
// ---- crouch follows trigger
{
  const L = [];
  run(
    g,
    { ...A, sp: 40 },
    (t) => ({ lt: t < 0.5 ? 0 : t < 1 ? 0.5 : 1 }),
    (t) => {
      if ([0.5, 0.55, 0.6, 0.7, 0.8, 0.98, 1.05, 1.1, 1.2, 1.4, 1.8].some((q) => Math.abs(q - t) < 0.0084))
        L.push(`${t.toFixed(2)}:${P.crouch.toFixed(2)}`);
    },
    2,
  );
  pr("crouch, trigger .5 at .5s, 1 at 1s: " + L.join(" "));
}
