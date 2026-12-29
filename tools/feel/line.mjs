// every landing down a jump line. node tools/feel/line.mjs <ref|work> <x> <kmh> [pop 0..1 released at the lip]
import { load, run } from "./sim.mjs";
const [, , ref, X, sp, pop] = process.argv,
  g = await load(ref == "work" ? "" : ref),
  { P, G } = g,
  J = g.world.park.sc.filter((e) => e.k == "jump" && e.x == +X);
let l = "ground",
  o;
const r = run(
  g,
  { x: +X, z: J[0].z - 55, sp: +sp },
  () => {
    const n = J.find((e) => e.z > P.pos.z - 0.1),
      d = n ? (n.z - P.pos.z) / P.vel.length() : 9;
    return { rt: +pop && P.st == "ground" && d < 0.8 && d > 0.02 ? +pop : 0 };
  },
  (t) => {
    if (l != "air" && P.st == "air") o = { z: P.pos.z, v: P.vel.length() * 3.6, N: P.N };
    if (l == "air" && P.st != "air" && G.rep?.a > 0.12) {
      const q = G.rep,
        j = J.filter((e) => e.z < P.pos.z + 5).pop();
      console.log(
        `t ${t.toFixed(1)} off z ${o.z.toFixed(0)} at ${o.v.toFixed(0)}km/h air ${q.a}s flew ${(P.pos.z - o.z).toFixed(1)}m ${j ? `(deck ${j.T} landing to ${j.T + j.Ld}, came down at ${(P.pos.z - j.z).toFixed(0)})` : ""} pitch ${q.p} roll ${q.r} yaw ${q.y} hit ${q.i} E ${q.e ?? ""} ${q.w ?? ""} x ${(P.pos.x - X).toFixed(1)}`,
      );
    }
    l = P.st;
    if (P.pos.z > 420) return false;
  },
  45,
);
console.log(
  r.crash
    ? `CRASH t ${r.t.toFixed(1)} ${r.why} bf ${P.bf?.toFixed(2)} lb ${P.lb?.toFixed(2)} ext ${P.ext?.toFixed(2)}`
    : "end z " + P.pos.z.toFixed(0),
);
