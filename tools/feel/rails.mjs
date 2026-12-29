// every rail in the park, hands off, straight in and then 0.25 m off centre. node tools/feel/rails.mjs <ref|work>
import { load, run } from "./sim.mjs";
const g = await load(process.argv[2] == "work" ? "" : process.argv[2]),
  { P } = g;
for (const off of [0, 0.25]) {
  const by = {};
  for (const r of g.world.rails)
    for (const sp of [26, 34]) {
      const a = r.pts[0];
      let top = 0,
        mb = 0,
        on = 0;
      const o = run(
        g,
        { x: a[0] + off, z: a[2] - 24, sp },
        () => ({}),
        () => {
          if (P.st == "rail" && P.rail.r == r) {
            on = 1;
            top = Math.max(top, P.rail.s / r.len);
            mb = Math.max(mb, Math.abs(P.bx));
          }
          if (P.pos.z > a[2] + r.len + 14) return false;
        },
        9,
      );
      const b = (by[r.type] ??= { n: 0, on: 0, full: 0, crash: 0, mb: 0, w: {} });
      b.n++;
      b.on += on;
      b.full += top > 0.93;
      b.crash += o.crash;
      if (o.crash) b.w[o.why] = (b.w[o.why] || 0) + 1;
      b.mb = Math.max(b.mb, mb);
    }
  console.log(
    `off centre ${off} m: ` +
      Object.entries(by)
        .map(
          ([k, b]) =>
            `${k} on ${b.on}/${b.n} full ${b.full} fell ${b.crash} worst balance ${b.mb.toFixed(2)} ${b.crash ? JSON.stringify(b.w) : ""}`,
        )
        .join("\n    "),
  );
}
