// Time series of one task, version 8 against the working copy. node tools/feel/plot.mjs [task ...]  -> OUT/ts-<task>.svg and .png
import { load, run, rng, gauss } from "./sim.mjs";
import { writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
const OUT = process.env.OUT || "/home/user/w/out/physics/",
  OLD = "6f1f7a8",
  D = 57.3;
const which = process.argv.slice(2);
// each task: title, start, input(t,g), length, panels [label, unit, value(g), lo, hi]
const dzO = (v) => (Math.abs(v) < 0.16 ? 0 : (Math.sign(v) * (Math.abs(v) - 0.16)) / 0.84);
const raw = (g, x, y = 0) => (g.IO.stick ? g.IO.stick(x, y) : [dzO(x), dzO(y)]);
const p_ = {
  stick: ["Left stick", "", (g) => g.inp.lx, -1, 1],
  trig: ["Trigger", "", (g) => g.inp.rt, 0, 1],
  lean: ["Body lean", "deg", (g) => g.P.tilt * D, -60, 60],
  head: ["Ski heading", "deg", (g) => -g.wrap(g.P.yaw) * D, -90, 90],
  slip: [
    "Skis across travel",
    "deg",
    (g) => (g.P.st == "ground" && g.P.vel.length() > 1.5 ? -g.wrap(g.P.yaw - Math.atan2(g.P.vel.x, g.P.vel.z)) * D : 0),
    -45,
    45,
  ],
  sp: ["Speed", "km/h", (g) => g.P.vel.length() * 3.6, 0, 80],
  N: ["Load on the legs", "g", (g) => (g.P.st == "air" ? 0 : g.P.N / g.K.grav), 0, 5],
  cr: ["Crouch", "", (g) => g.P.crouch, 0, 1.1],
  air: ["Height over snow", "m", (g) => g.P.pos.y - g.world.height(g.P.pos.x, g.P.pos.z), 0, 3],
  bf: ["Fore and aft balance", "", (g) => g.P.bf || 0, -1, 1],
  spin: ["Rotation", "deg", (g) => (g.P.st == "air" ? Math.abs(g.G.spin) * D : NaN), 0, 420],
  wy: ["Spin rate", "deg/s", (g) => (g.P.st == "air" ? Math.abs(g.P.wy) * D : 0), 0, 600],
  bx: ["Rail balance", "", (g) => (g.P.st == "rail" ? g.P.bx : NaN), -1, 1],
};
const noisy = (f) => {
  const r = rng(5);
  let w = 0;
  return (t, g) => {
    w = w * 0.9 + gauss(r) * 0.012;
    return f(t, g, w);
  };
};
const T = {
  carve: [
    "Linked turns, thumb at 75%",
    { x: 0, z: -440, sp: 45 },
    () => noisy((t, g, w) => ({ lx: raw(g, Math.max(-0.75, Math.min(0.75, Math.sin(t * 2.4) * 1.3)) + w)[0] })),
    8,
    ["stick", "lean", "head", "slip", "sp"],
  ],
  tap: [
    "Quarter stick held from 0.5 s, let go at 2.5 s",
    { x: 0, z: -440, sp: 45 },
    () => (t, g) => ({ lx: t > 0.5 && t < 2.5 ? raw(g, 0.3)[0] : 0 }),
    4,
    ["stick", "lean", "head", "sp"],
  ],
  full: [
    "Full stick held at 70 km/h",
    { x: 0, z: -440, sp: 70 },
    () => (t) => ({ lx: t > 0.5 ? 1 : 0 }),
    4,
    ["lean", "head", "slip", "sp"],
  ],
  straight: ["No hands down the XL line", { x: -18, z: -425, sp: 74 }, () => () => ({}), 16, ["head", "sp", "N", "air"]],
  rollers: ["No hands over the rollers", { x: 112, z: 60, sp: 40 }, () => () => ({}), 8, ["N", "cr", "air", "sp"]],
  pop: [
    "Crouch and pop on the M jump, trigger squeezed half then full",
    { x: -70, z: -400, sp: 48 },
    () => (t, g) => {
      const e = (-370 - g.P.pos.z) / g.P.vel.length();
      return { rt: g.P.st == "ground" && e > 0.02 ? (e < 0.7 ? 1 : e < 1.6 ? 0.5 : 0) : 0 };
    },
    5.5,
    ["trig", "cr", "N", "air", "bf"],
  ],
};
const W = 1180,
  PH = 104,
  L = 150,
  RR = 120,
  C = ["#f47230", "#257de0"];
const chart = (key, title, dur, panels, data) => {
  const H = 76 + panels.length * (PH + 14) + 30,
    x = (t) => L + (t / dur) * (W - L - RR);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" font-family="Inter,Arial,sans-serif" font-size="13" fill="#666"><rect width="100%" height="100%" fill="#fff"/><text x="${L}" y="28" font-size="17" font-weight="600" fill="#191919">${title}</text>`;
  ["Version 8", "Version 9"].forEach(
    (n, i) =>
      (s += `<line x1="${L + i * 120}" x2="${L + 22 + i * 120}" y1="48" y2="48" stroke="${C[i]}" stroke-width="2"/><text x="${L + 28 + i * 120}" y="52">${n}</text>`),
  );
  panels.forEach((k, j) => {
    const [n, u, , lo, hi] = p_[k],
      y0 = 70 + j * (PH + 14),
      y = (v) => y0 + PH - ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * PH;
    const mid = (lo + hi) / 2;
    for (const v of [lo, mid, hi])
      s += `<line x1="${L}" x2="${W - RR}" y1="${y(v)}" y2="${y(v)}" stroke="${v == (lo < 0 ? 0 : lo) ? "#c2c2c2" : "#e7e7e7"}"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11">${+v.toFixed(2)}</text>`;
    s += `<text x="12" y="${y0 + PH / 2 - 2}" fill="#191919">${n}</text><text x="12" y="${y0 + PH / 2 + 14}" font-size="11">${u}</text>`;
    data.forEach((d, i) => {
      let p = "",
        on = 0,
        last;
      d.rows.forEach((r) => {
        const v = r[k];
        if (!Number.isFinite(v)) return (on = 0);
        p += `${on ? "L" : "M"}${x(r.t).toFixed(1)} ${y(v).toFixed(1)}`;
        on = 1;
        last = [r.t, v];
      });
      s += `<path d="${p}" fill="none" stroke="${C[i]}" stroke-width="2" stroke-linejoin="round"/>`;
      if (d.end && j == 0)
        s += `<circle cx="${x(last[0])}" cy="${y(last[1])}" r="5" fill="${C[i]}" stroke="#fff" stroke-width="2"/><text x="${x(last[0]) + 9}" y="${y(last[1]) + (i ? 16 : -6)}" font-size="12" fill="#191919">${d.end}</text>`;
    });
  });
  const yb = 70 + panels.length * (PH + 14);
  for (let t = 0; t <= dur; t += dur > 10 ? 2 : 1)
    s += `<text x="${x(t)}" y="${yb + 6}" text-anchor="middle" font-size="11">${t} s</text>`;
  writeFileSync(`${OUT}ts-${key}.svg`, s + "</svg>");
  return [key, W, H];
};
const gs = [await load(OLD), await load("")],
  made = [];
for (const key of which.length ? which : Object.keys(T)) {
  const [title, st, mk, dur, panels] = T[key],
    data = gs.map((g) => {
      const rows = [],
        r = run(
          g,
          st,
          mk(),
          (t) => {
            rows.push({ t, ...Object.fromEntries(panels.map((k) => [k, p_[k][2](g)])) });
          },
          dur,
        );
      return { rows, end: r.crash ? "fell: " + r.why.replace("Bail: ", "") : "" };
    });
  made.push(chart(key, title, dur, panels, data));
}
writeFileSync(
  OUT + "ts.cjs",
  `const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();for(const [k,w,h] of ${JSON.stringify(made)}){await p.setViewportSize({width:w,height:h});await p.goto('file://${OUT}ts-'+k+'.svg');await p.screenshot({path:'${OUT}ts-'+k+'.png'})}await b.close()})()`,
);
execFileSync("/home/user/slot.sh", ["timeout", "60", "node", OUT + "ts.cjs"], { stdio: "inherit" });
