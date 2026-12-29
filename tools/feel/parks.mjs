// hands off from every start point of every park: drift, falls, micro hops
import { load, run } from "./sim.mjs";
for (const place of ["cloudline", "crown", "cove", "nightshift", "dropside", "ridge"]) {
  const g = await load(process.argv[2] == "work" ? "" : process.argv[2], place),
    { P, G } = g;
  for (const s of g.world.spots) {
    let w = "ground",
      hops = 0,
      airs = 0,
      bad = "";
    const r = run(
      g,
      { x: s.x, z: s.z, sp: s.sp, yaw: s.yaw },
      () => ({}),
      () => {
        if (w == "air" && P.st != "air") {
          airs++;
          if (G.air < 0.15) hops++;
        }
        w = P.st;
        if (![P.pos.x, P.pos.y, P.vel.x, P.tilt, P.crouch, P.N].every(Number.isFinite)) {
          bad = "NaN";
          return false;
        }
        if (P.st != "crash") g.last = [P.pos.x, P.pos.z, P.vel.length() * 3.6];
      },
      25,
    );
    console.log(`${place} ${s.n}: airs ${airs} hops ${hops} end x ${(g.last[0] - s.x).toFixed(1)} z ${g.last[1].toFixed(0)} ${g.last[2].toFixed(0)}km/h ${r.crash ? "FELL " + r.t.toFixed(1) + "s " + r.why + " hit " + (G.rep?.i ?? "") : ""} ${bad}`);
  }
}
