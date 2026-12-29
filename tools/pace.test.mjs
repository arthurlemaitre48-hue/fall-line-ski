// node tools/pace.test.mjs : plays made-up displays and GPUs against the pacing and quality logic
import { Pacer, Governor, ladder } from "../src/pace.js";
let bad = 0, n = 0;
const ok = (w, c, x = "") => { n++; if (!c) { bad++; console.log("FAIL", w, x); } };
const run = (p, hz, sec, jit = 0, cost = () => 0) => { const o = []; let t = 1000, v = 1000 / hz, next = 0; for (let i = 0; i < hz * sec; i++) { t += v; if (t < next) continue; const d = p.tick(t + (Math.random() - 0.5) * jit); if (d) { o.push(d); next = t + cost(o.length); } } return o; };
for (const [hz, want, exp] of [[60, 60, 1 / 60], [59.94, 60, 1 / 60], [120, 60, 1 / 60], [120, 120, 1 / 120], [90, 60, 1 / 90], [144, 60, 1 / 72]]) {
  const p = new Pacer(hz); p.aim(want); const o = run(p, hz, 4, 0.6).slice(3);
  ok(`${hz} Hz aiming ${want}`, o.every((d) => Math.abs(d - exp) < 1e-9), [...new Set(o.map((d) => d.toFixed(4)))].join());
  ok(`${hz} rate`, Math.abs(o.length / 4 - 1 / exp) < 4, o.length);
}
{ const p = new Pacer(60); const o = run(p, 120, 3, 0.4); ok("finds 120 Hz when told 60", p.hz == 120 && p.div == 2, p.hz); ok("then paces evenly", o.slice(-60).every((d) => Math.abs(d - 1 / 60) < 1e-9)); }
{ const p = new Pacer(120); const o = run(p, 60, 3, 0.4); ok("told 120, gets 60", p.div == 1 || o.slice(-60).every((d) => Math.abs(d - 1 / 60) < 1e-9)); ok("frames at 60", o.length > 170, o.length); }
{ const p = new Pacer(60); run(p, 60, 4, 0.4, () => 25); ok("a slow game does not look like a slow display", p.hz == 60, p.hz); }
{ const p = new Pacer(60); p.tick(1000); ok("hitch is capped", p.tick(1600) == 0.05); }
// physics steps per frame, as the loop does them
{ let a = 0, s = new Set(), t = 0; const H = 1 / 120; for (let i = 0; i < 6000; i++) { a += 1 / 60; let k = 0; while (a > H * 1e-3) { a -= H; k++; } s.add(k); t += k; } ok("always two steps at 60", s.size == 1 && s.has(2), [...s]); }
// governor against a GPU that costs `c(level)` ms, with or without a timer
const rate = (c, { timer, cpu = () => 4, n = 5, sec = 60, st = {}, noise = 0.6, hz = 60 }) => {
  const g = new Governor(n, st), log = []; let T = 0, target = 1000 / hz;
  while (T < sec * 1000) { const G = c(g.lv, T) + (Math.random() - 0.5) * noise, C = cpu(g.cpu), v = target, gap = Math.max(1, Math.ceil(Math.max(G, C) / v - 0.02)) * v; T += gap; const r = g.frame(gap, target, timer ? G : 0, C); if (r) { log.push([+(T / 1000).toFixed(1), r, g.lv]); if (r == "rate120") target = 1000 / 120; if (r == "rate60") target = 1000 / 60; } }
  return { g, log, target };
};
const lv = [15, 13, 10.5, 8.5, 7];
for (const timer of [0, 1]) {
  let r = rate((l) => lv[l], { timer }); ok(`fits at once (timer ${timer})`, r.g.lv == 0 && !r.log.length, JSON.stringify(r.log));
  r = rate((l) => lv[l] * 1.45, { timer }); const last = r.log.at(-1); ok(`needs level 2 or 3, timer ${timer}`, r.g.lv >= 2 && r.g.lv <= 3, JSON.stringify(r.log)); ok(`settles in 5 s (timer ${timer})`, r.log[0][0] < 2 && r.log.filter((x) => x[0] < 40).at(-1)[0] < 6, JSON.stringify(r.log)); ok(`does not swing (timer ${timer})`, r.log.length <= 4, JSON.stringify(r.log));
  const r2 = rate((l) => lv[l] * 1.45, { timer, st: r.g.save() }); ok(`next run starts settled (timer ${timer})`, r2.log.length <= 1, JSON.stringify(r2.log));
  r = rate((l) => lv[l] * 9, { timer, sec: 20 }); ok(`hopeless GPU ends at the bottom and stays (timer ${timer})`, r.g.lv == 4 && r.log.length < 8, JSON.stringify(r.log));
  r = rate((l) => 6 - l * 0.5, { timer, cpu: (c) => [21, 18, 15][c], sec: 30 }); ok(`script-bound sheds script work first (timer ${timer})`, r.log[0][1] == "cpu" && r.g.lv == 0, JSON.stringify(r.log));
  r = rate((l, T) => lv[l] * (T > 20000 && T < 20400 ? 6 : 1), { timer, sec: 40 }); ok(`one bad half second costs at most one level (timer ${timer})`, r.log.length <= 2, JSON.stringify(r.log));
}
{ const r = rate((l) => 4 - l * 0.3, { timer: 1, sec: 40 }); ok("fast GPU moves to 120", r.target < 9 && r.log.length == 1, JSON.stringify(r.log)); }
{ const r = rate((l, T) => (T < 15000 ? 4 : 10), { timer: 1, sec: 60 }); ok("120 given up once and for all", r.target > 16 && r.log.length == 2, JSON.stringify(r.log)); }
{ const r = rate(() => 4, { timer: 0, sec: 60 }); ok("no timer, no 120", r.target > 16); }
for (const h of [720, 900, 1080, 1600]) { const l = ladder(h); ok(`ladder ${h} keeps 720 lines`, l.every((x) => x.s * h >= 719.9), JSON.stringify(l)); }
console.log(bad ? `${bad} of ${n} checks failed` : `Pace: ${n} checks passed`); process.exit(bad ? 1 : 0);
