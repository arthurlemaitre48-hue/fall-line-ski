// Fits every jump of the three lines to the speed riders really have at its lip. Rewrites v, T, Ld in src/parks.js.
// node tools/feel/tune.mjs [rounds]
import { load, run } from "./sim.mjs";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const F = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../src/parks.js");
const LINES = [
  { n: "big", start: "Big line", tuck: 0.7, xs: [-18, 5, -14, 12] , zs: [-330, -190, -36, 205], k: 1.02, m: 7 },
  { n: "medium", start: "Medium line", tuck: 0, xs: [-70, -77, -62, -70, -56], zs: [-370, -286, -203, -28, 180], k: 1.06, m: 4.5 },
  { n: "small", start: "Small line", tuck: 0, xs: [-112, -111, -93], zs: [-385, -276, -146], k: 1.1, m: 4 },
];
const range = (v, th, T, drop) => { const g = 10.8, a = (th * Math.PI) / 180, s = v * Math.sin(a), t = (s + Math.sqrt(s * s + 2 * g * drop)) / g; return v * Math.cos(a) * t; };
for (let it = 0; it < +(process.argv[2] || 1); it++) {
  const g = await load(""), { P, G } = g, J = g.world.park.sc.filter((e) => e.k == "jump");
  let src = readFileSync(F, "utf8");
  for (const L of LINES) {
    const js = L.xs.map((x, i) => J.find((e) => e.x == x && e.z == L.zs[i])), s = g.world.spots.find((q) => q.n == L.start), got = new Map();
    let was = "ground";
    const r = run(g, { x: s.x, z: s.z, sp: s.sp, yaw: s.yaw || 0 }, () => {
      const n = js.find((e) => e.z > P.pos.z + 0.5);
      if (!n) return {};
      const d = n.z - P.pos.z, u = -d, tx = n.x - (n.s || 0) * Math.min(d, 26), vx = P.vel.x / Math.max(3, P.vel.length());
      const want = Math.max(-0.35, Math.min(0.35, (tx - P.pos.x) / Math.max(12, Math.min(d, 40)) + (d < 26 ? n.s || 0 : 0) * 0.5));
      return P.st == "ground" ? { lx: Math.max(-0.7, Math.min(0.7, (vx - want) * 2.6)), rt: L.tuck && d > 1 ? L.tuck : P.arm == 1 || L.tuck ? L.tuck : 0 } : { ly: 0.2 };
    }, () => {
      for (const e of js) if (!got.has(e) && P.pos.z >= e.z - 0.6 && P.pos.z < e.z + 3) got.set(e, [P.vel.length(), P.pos.x - e.x]);
      if (was == "air" && P.st != "air" && G.rep?.a > 0.3) { const e = js.filter((q) => q.z < P.pos.z).pop(); if (e && got.has(e) && got.get(e).length < 3) got.get(e).push(P.pos.z - e.z, G.rep.i, G.rep.w || ""); }
      was = P.st;
      return P.pos.z < 330;
    }, 60);
    console.log(`${it} ${L.n}: ${js.map((e) => { const q = got.get(e); return q ? `z${e.z} design ${(e.v * 3.6).toFixed(0)} real ${(q[0] * 3.6).toFixed(0)}km/h off-line ${q[1].toFixed(1)}m T${e.T} land ${q[2]?.toFixed(0)} hit ${q[3]} ${q[4]}` : `z${e.z} MISSED`; }).join("\n    ")}${r.crash ? "\n    FELL " + r.why + " z " + P.pos.z.toFixed(0) : ""}`);
    for (const e of js) {
      const q = got.get(e);
      if (!q) continue;
      const v = Math.max(7, Math.min(20, e.v + (q[0] - e.v) * 0.8));
      let T = 6;
      if (q[2]) T = Math.max(6, Math.min(30, Math.round((e.T + 0.4 * (q[2] - L.m - e.T)) * 4) / 4));
      else while (range(v, e.th, T, 0.22 + 0.06 * T) > T * L.k + 0.4 && T < 30) T += 0.25;
      const re = new RegExp(`(K\\(${e.x}, ${e.z}, [-\\d.]+, \\{ )v: [\\d.]+(, th: [\\d.]+, )T: [\\d.]+(, ld: [\\d.]+, )Ld: [\\d.]+`);
      if (!re.test(src)) console.log("no match", e.x, e.z);
      src = src.replace(re, `$1v: ${v.toFixed(1)}$2T: ${T}$3Ld: ${Math.round(12 + T * (L.n == "big" ? 1.7 : 1.3))}`);
    }
  }
  writeFileSync(F, src);
}
