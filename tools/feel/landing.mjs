// what happens when you touch down wrong by a given angle. node tools/feel/landing.mjs <ref|work> [preset]
// "alone": sticks at rest. "caught": left stick pushed away from the fall 0.25 s after touchdown.
import { load, run } from "./sim.mjs";
const g = await load(process.argv[2] == "work" ? "" : process.argv[2]),
  { P, G, K, TW, PRE } = g,
  T3 = g.T;
Object.assign(K, PRE[process.argv[3] || "Realistic"]);
const D = 57.3;
function drop(yaw, pitch, roll, help, wy = 0, h = 0.5) {
  let on = 0,
    td = 0,
    E,
    wob = 0;
  const r = run(
    g,
    { x: -45, z: -300, sp: 50 },
    (t) => {
      const i = {};
      if (help && td && t - td > 0.25) {
        if (Math.abs(P.bf) > 0.2) i.ly = -Math.sign(P.bf);
        if (Math.abs(P.lb ?? P.tilt) > 0.2) i.lx = -0.8 * Math.sign(P.lb ?? P.tilt);
      }
      return i;
    },
    (t) => {
      if (!on) {
        on = 1;
        P.st = "air";
        P.pos.y += h;
        P.vel.y -= 1;
        const q = new T3.Quaternion().setFromEuler(new T3.Euler(pitch / D, yaw / D, roll / D, "YXZ"));
        P.rot.multiply(q);
        P.trm = g.V();
        G.spin = G.flip = G.tot = G.nf = 0;
        G.air = 0.5;
        G.grabs = [];
        P.tk = [0, 0];
        P.arm = 0;
        g.setSpin(wy);
      }
      if (P.st == "ground" && !td) {
        td = t;
        E = G.rep?.e;
      }
      if (td && t - td > 2) return false;
    },
    5,
  );
  return r.crash
    ? td
      ? `falls ${(r.t - td).toFixed(1)}s`
      : "falls at once"
    : E == null
      ? "up"
      : E < 0.32
        ? "clean"
        : E < 0.6
          ? "sketchy"
          : "saved";
}
const A = [0, 10, 20, 30, 35, 40, 45, 50, 60, 75];
const row = (n, f) => console.log(n.padEnd(28) + A.map((a) => `${a}: ${f(a)}`).join(" | "));
for (const h of [0, 1]) {
  const w = h ? "caught" : "alone";
  row("skis across, " + w, (a) => drop(a, 0, 0, h));
  row("too far back, " + w, (a) => drop(0, -a, 0, h));
  row("over the front, " + w, (a) => drop(0, a, 0, h));
  row("leaning, " + w, (a) => drop(0, 0, a, h));
}
