// loads a park through the real World code in node (no browser): load errors, hillshade map, jump numbers
// usage: node tools/ground.mjs <park> <out.pgm> [x0 z0 x1 z1 step]
import fs from "fs";
import { execSync } from "child_process";
const D = new URL("..", import.meta.url).pathname,
  out = process.env.TMPDIR_ || "/tmp/claude-0/s/506415956732/scratchpad/";
execSync(`cd ${D}build && npx esbuild ../src/world.js --bundle --format=esm --outfile=${out}world.mjs --alias:three=./node_modules/three --log-level=warning`);
execSync(`cd ${D}build && npx esbuild ../src/parks.js --bundle --format=esm --outfile=${out}parks.mjs --log-level=warning`);
const el = () => ({ addEventListener() {}, removeEventListener() {}, style: {}, set src(v) {} });
globalThis.document = { createElementNS: el, createElement: el };
const rf = (u) => { const b = fs.readFileSync(D + "web/" + u); return { json: async () => JSON.parse(b), arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.length), blob: async () => new Blob([b]) }; };
globalThis.fetch = async (u) => rf(u);
const { World, U, initTextures, T3 } = await import(out + "world.mjs"),
  { PARKS } = await import(out + "parks.mjs");
initTextures();
const id = process.argv[2] || "cloudline",
  scene = { add() {} },
  Q = { near: 260, nr: 66, far: 1500, lod: 1.35, tstep: 7.6, farn: 32, gi: 64, L: {} };
const W = new World(scene, Q);
const LA = W.loadNature;
W.loadNature = async function () {
  const o = globalThis.Image;
  this.tm = JSON.parse(fs.readFileSync(D + "web/data/trees.json"));
  this.rmeta = JSON.parse(fs.readFileSync(D + "web/data/rocks.json"));
  this.rockG = this.rmeta.map(() => [0, 1].map(() => ({ attributes: {}, index: null })));
};
W.initTrees();
W.pg = { attributes: { position: {}, uv: {}, normal: {} } };
W.bbMat = {};
W.farH = () => 0;
console.error = (m) => console.log(String(m).slice(0, 200));
let t = Date.now();
W.buildFar = () => {};
await W.load(id, structuredClone(PARKS[id]));
console.log("load ms", Date.now() - t);
let tri = 0;
W.g.traverse((o) => { if (o.geometry?.index && !o.isInstancedMesh) tri += o.geometry.index.count / 3; });
console.log("static triangles", tri, "rocks", W.rk.length, "slabs", Object.keys(W.slabs).length);
const G = 9.81, R = Math.PI / 180;
for (const e of W.park.sc)
  if (e.k == "jump") {
    // flight without and with a 2.4 m/s pop at 0.85, 1 and 1.2 of the design speed, drag 0.0034 v^2
    const fly = (v, pop) => {
      let x = 0, y = e.yl + 0.02, vx = v * Math.cos(e.th * R), vy = v * Math.sin(e.th * R) + pop, dt = 0.004;
      for (let i = 0; i < 3000; i++) {
        const s = Math.hypot(vx, vy);
        vx -= 0.0034 * s * vx * dt; vy -= (G + 0.0034 * s * vy) * dt; x += vx * dt; y += vy * dt;
        const g = W.base(e.x + e.s * x, e.z + e.c * x);
        if (y < g && x > 0.5) { const q = (W.base(e.x + e.s * (x + 0.5), e.z + e.c * (x + 0.5)) - W.base(e.x + e.s * (x - 0.5), e.z + e.c * (x - 0.5))), a = Math.atan(q); return x.toFixed(1) + "m/" + (i * dt).toFixed(1) + "s hit" + Math.abs(vy * Math.cos(a) - vx * Math.sin(a)).toFixed(1); }
      }
      return "never";
    };
    console.log(`jump ${e.x},${e.z} v${e.v} th${e.th} R${e.R} run ${e.L.toFixed(1)} a0 ${(e.a0 / R).toFixed(0)} lip+${e.h.toFixed(1)} T${e.T} end ${e.end.toFixed(0)} | x.85 ${fly(e.v * 0.85, 0)} | x1 ${fly(e.v, 0)} pop ${fly(e.v, 2.4)} | x1.2 pop ${fly(e.v * 1.2, 2.4)}`);
  }
for (const r of W.rails) { let lo = 9, hi = 0; for (let s = 0; s <= r.len; s += 0.5) { const p = W.railAt(r, s).p, h = p.y - W.base(p.x, p.z); lo = Math.min(lo, h); hi = Math.max(hi, h); } if (hi > 2.2 || lo < 0.1) console.log("rail", r.type, r.pts[0].map((v) => +v.toFixed(0)).join(), "len", r.len.toFixed(0), "height", lo.toFixed(2), hi.toFixed(2)); }
{
  const [x0, z0, x1, z1, st] = (process.argv.length > 4 ? process.argv.slice(4) : [-210, -500, 210, 500, 0.7]).map(Number),
    w = Math.floor((x1 - x0) / st), h = Math.floor((z1 - z0) / st), f = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) f[j * w + i] = W.height(x0 + i * st, z0 + j * st);
  fs.writeFileSync(process.argv[3], Buffer.from(f.buffer));
  const tr = [];
  const c = W.S / 128; for (let i = Math.floor((x0 + 1024) / 128); i <= (x1 + 1024) / 128; i++) for (let j = Math.floor((z0 + 1024) / 128); j <= (z1 + 1024) / 128; j++) { const q = W.cell(i, j); for (let k = 0; k < q.a.length; k += 6) tr.push([q.a[k], q.a[k + 2], q.a[k + 3] * W.tm[q.a[k + 4]].h].map((v) => +v.toFixed(1))); }
  let all = 0, cn = 0; for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { const q = W.cell(i, j); all += q.n; cn += q.n > 0; }
  console.log("trees in view", tr.length, "in map", all, "cells", cn);
  const M = []; for (let j = 0; j < h; j += 2) for (let i = 0; i < w; i += 2) M.push(Math.round(W.samp(W.mp, x0 + i * st, z0 + j * st) * 9));
  fs.writeFileSync(process.argv[3] + ".json", JSON.stringify({ x0, z0, st, w, h, trees: tr, rocks: W.rk.map((r) => [r.x, r.z, r.r]), rails: W.rails.map((r) => r.pts.map((p) => [p[0], p[2]])), lamps: W.park.lamps, lifts: W.lifts.map((l) => l.p), b: W.b, spots: W.spots, M }));
}
