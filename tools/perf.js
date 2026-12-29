// Prints what one build costs: draws, triangles, passes, textures, shader fetches, JS time, garbage. Draw calls are counted, not executed, so it is quick.
// FL=http://localhost:8209 [SRC=/path/to/worktree] [OUT=dir/] [Q=medium] [PLACE=cloudline] [SKY=day] [FR=360] node tools/perf.js
// SRC gives readable function names (an unminified bundle replaces game.js on the fly), which the JS split needs.
const { chromium } = require("playwright"),
  fs = require("fs"),
  cp = require("child_process");
const E = process.env,
  FL = E.FL || "http://localhost:8209",
  Q = E.Q || "medium",
  PLACE = E.PLACE || "cloudline",
  SKY = E.SKY || "day",
  FR = +(E.FR || 360);
const BUDGET = { draws: 220, tris: 900e3, texMB: 260, rtMB: 330, passes: 14, jsMs: 5, kb: 60, snowFetch: 14, treeFetch: 5, late: 0 };
function hook() {
  window.__lock = 1;
  const raf = window.requestAnimationFrame.bind(window);
  window.__raf = raf;
  window.requestAnimationFrame = () => 0;
  const P = WebGL2RenderingContext.prototype,
    M = (window.__gl = { on: 0, draws: 0, tris: 0, inst: 0, pass: new Map(), prog: new Map(), links: 0, linkMs: 0, up: 0, upB: 0, mem: new Map(), rb: new Map(), fb: null, vp: [0, 0, 0, 0], cur: null, ids: new WeakMap(), n: 0 });
  const id = (o) => (o ? (M.ids.has(o) || M.ids.set(o, ++M.n), M.ids.get(o)) : 0);
  const orig = {};
  // bare: hooks off, draws do nothing, so time and garbage are the game's own
  M.bare = () => { for (const n in orig) P[n] = orig[n]; for (const n of ["drawElements", "drawArrays", "drawElementsInstanced", "drawArraysInstanced"]) P[n] = () => {}; const l = orig.linkProgram; P.linkProgram = function (p) { M.linked++; return l.call(this, p); }; };
  const wrap = (n, f) => {
    const o = P[n];
    orig[n] ??= o;
    if (o) P[n] = function (...a) { return f.call(this, (...b) => o.apply(this, b), ...a); };
  };
  const BPP = { 0x8058: 4, 0x8c43: 4, 0x8051: 3, 0x8c41: 3, 0x881a: 8, 0x881b: 6, 0x8814: 16, 0x8229: 1, 0x822b: 2, 0x822d: 2, 0x822f: 4, 0x822e: 4, 0x81a6: 3, 0x81a5: 2, 0x8cac: 4, 0x88f0: 4, 0x8cad: 5, 0x8c3a: 4, 0x8059: 4, 0x1908: 4, 0x1907: 3 };
  const bound = {};
  let unit = 0;
  wrap("activeTexture", (o, u) => { unit = u; o(u); });
  wrap("bindTexture", (o, t, x) => { bound[t] = x; o(t, x); });
  const face = (t) => (t >= 0x8515 && t <= 0x851a ? 0x8513 : t);
  wrap("texStorage2D", (o, t, l, f, w, h) => { M.mem.set(bound[t], { w, h, l, f, b: (BPP[f] || 4) * w * h * (l > 1 ? 1.333 : 1) * (t == 0x8513 ? 6 : 1) }); o(t, l, f, w, h); });
  wrap("texStorage3D", (o, t, l, f, w, h, d) => { M.mem.set(bound[t], { w, h, d, l, f, b: (BPP[f] || 4) * w * h * d * (l > 1 ? 1.333 : 1) }); o(t, l, f, w, h, d); });
  wrap("texImage2D", (o, ...a) => {
    if (a.length == 9 && a[3]) { const m = M.mem.get(bound[face(a[0])]) || { b: 0 }; if (a[1] == 0) m.b = 0; m.w ??= a[3]; m.h ??= a[4]; m.f = a[2]; m.b += (BPP[a[2]] || 4) * a[3] * a[4]; M.mem.set(bound[face(a[0])], m); }
    o(...a);
  });
  for (const n of ["texSubImage2D", "bufferSubData", "bufferData"])
    wrap(n, (o, ...a) => { if (M.on) { M.up++; const d = a.find((x) => x && x.byteLength); if (d) M.upB += n == "bufferSubData" && a[4] ? a[4] * (d.BYTES_PER_ELEMENT || 1) : d.byteLength; } o(...a); });
  wrap("deleteTexture", (o, t) => { M.mem.delete(t); o(t); });
  let rbo = null;
  wrap("bindRenderbuffer", (o, t, r) => { rbo = r; o(t, r); });
  wrap("renderbufferStorageMultisample", (o, t, s, f, w, h) => { M.rb.set(rbo, { w, h, s, f, b: (BPP[f] || 4) * w * h * Math.max(1, s) }); if (rbo) rbo.__s = s; o(t, s, f, w, h); });
  wrap("renderbufferStorage", (o, t, f, w, h) => { M.rb.set(rbo, { w, h, s: 1, f, b: (BPP[f] || 4) * w * h }); o(t, f, w, h); });
  wrap("deleteRenderbuffer", (o, t) => { M.rb.delete(t); o(t); });
  wrap("framebufferRenderbuffer", (o, t, a, rt, r) => { if (M.fb && r) M.fb.__s = Math.max(M.fb.__s || 1, r.__s || 1); o(t, a, rt, r); });
  wrap("bindFramebuffer", (o, t, f) => { if (t != 0x8ca8) M.fb = f; o(t, f); });
  wrap("viewport", (o, x, y, w, h) => { M.vp = [w, h]; o(x, y, w, h); });
  wrap("useProgram", (o, p) => { M.cur = p; o(p); });
  wrap("linkProgram", (o, p) => { if (M.on) M.links++; M.linked = (M.linked || 0) + 1; p.__n = M.linked; o(p); });
  wrap("attachShader", (o, p, s) => { (p.__sh ??= []).push(s); o(p, s); });
  wrap("shaderSource", (o, s, t) => { s.__t = t; o(s, t); });
  const tri = (m, n) => (m == 4 ? n / 3 : m == 5 || m == 6 ? n - 2 : 0);
  const draw = (o, a, m, n, i) => {
    if (!M.on && !M.stub) return o(...a);
    if (M.on) {
      const t = tri(m, n) * i,
        k = id(M.fb) + "|" + M.vp.join("x") + "|" + (M.fb?.__s || 1);
      let p = M.pass.get(k);
      if (!p) M.pass.set(k, (p = { d: 0, t: 0, pr: new Map() }));
      p.d++; p.t += t;
      const c = M.cur, q = p.pr.get(c) || { d: 0, t: 0 };
      q.d++; q.t += t; p.pr.set(c, q);
      M.draws++; M.tris += t; if (i > 1) M.inst++;
    }
    if (!M.stub) o(...a);
  };
  wrap("drawElements", (o, m, n, t, f) => draw(o, [m, n, t, f], m, n, 1));
  wrap("drawArrays", (o, m, f, n) => draw(o, [m, f, n], m, n, 1));
  wrap("drawElementsInstanced", (o, m, n, t, f, i) => draw(o, [m, n, t, f, i], m, n, i));
  wrap("drawArraysInstanced", (o, m, f, n, i) => draw(o, [m, f, n, i], m, n, i));
}
// what a fragment shader fetches at most, from the driver's own translation when it has one, else from the text with loops as written
function report(NAMES) {
  const M = __gl,
    gl = document.getElementById("c").getContext("webgl2"),
    ex = gl.getExtension("WEBGL_debug_shaders"),
    o = { pass: [], sh: [] };
  const src = (p) => (p.__sh || []).find((s) => /gl_FragColor|out\s+(highp|lowp|mediump)?\s*vec4|pc_fragColor/.test(s.__t || ""));
  // a small preprocessor and call counter: what the longest path through the shader reads
  const strip = (t) => {
    const D = {}, st = [], o = [], on = () => st.every((x) => x.v);
    const val = (e) => { e = e.replace(/\/\/.*/, "").replace(/defined\s*\(?\s*(\w+)\s*\)?/g, (_, n) => (n in D ? 1 : 0)); for (let i = 0; i < 6; i++) e = e.replace(/\b[A-Za-z_]\w*\b/g, (n) => (n in D ? D[n] || 0 : 0)); try { return !!(0, eval)(e); } catch { return false; } };
    for (const l of t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\\\n/g, " ").split("\n")) {
      const m = /^\s*#\s*(\w+)\s*(.*)/.exec(l);
      if (!m) { if (on()) o.push(l.replace(/\/\/.*/, "")); continue; }
      const [, k, r] = m, w = r.trim().split(/[\s(]/)[0];
      if (k == "ifdef") st.push({ v: w in D, d: w in D }); else if (k == "ifndef") st.push({ v: !(w in D), d: !(w in D) });
      else if (k == "if") { const v = val(r); st.push({ v, d: v }); } else if (k == "elif") { const x = st.at(-1), v = !x.d && val(r); x.v = v; x.d ||= v; } else if (k == "else") { const x = st.at(-1); x.v = !x.d; x.d = true; } else if (k == "endif") st.pop();
      else if (k == "define" && on()) { const q = /^(\w+)(\([^)]*\))?\s*(.*)/.exec(r); if (q && !q[2]) D[q[1]] = q[3].replace(/\/\/.*/, "").trim(); else if (q) (D.__f ??= {})[q[1]] = q[3]; }
    }
    return [o.join("\n"), D];
  };
  const count = (t) => {
    const [c, D] = strip(t), F = {}, re = /\b(?:void|float|vec[234]|mat[34]|bool|int|[A-Z]\w+)\s+(\w+)\s*\(([^)]*)\)\s*\{/g;
    let m;
    while ((m = re.exec(c))) { let d = 1, i = re.lastIndex; while (d && i < c.length) { if (c[i] == "{") d++; if (c[i] == "}") d--; i++; } F[m[1]] = (F[m[1]] || "") + c.slice(re.lastIndex, i - 1); re.lastIndex = i; }
    const memo = {}, num = (x) => (/^\d+$/.test(x) ? +x : +D[x] || 4);
    const cost = (b, dep) => {
      let n = 0, i = 0;
      const lp = /\bfor\s*\(\s*int\s+\w+\s*=\s*(-?\d+)\s*;\s*\w+\s*(<=?)\s*(\w+)[^)]*\)|\b(\w+)\s*\(/g;
      lp.lastIndex = 0;
      while ((m2 = lp.exec(b))) {
        if (m2[3] != null) {
          let j = lp.lastIndex, k = j; while (/\s/.test(b[k])) k++;
          if (b[k] == "{") { let d = 1; j = ++k; while (d) { if (b[j] == "{") d++; if (b[j] == "}") d--; j++; } } else if (/^for\b/.test(b.slice(k))) { j = b.length; } else { j = b.indexOf(";", k) + 1; }
          const save = lp.lastIndex, inner = cost(b.slice(k, j), dep); n += (num(m2[3]) - +m2[1] + (m2[2] == "<=" ? 1 : 0)) * inner; lp.lastIndex = Math.max(save, j);
        } else { const f = m2[4]; if (/^texture(2D|Lod|Grad|Proj|LodOffset|Offset|2DLodEXT|CubeUV)?$|^texelFetch$/.test(f) && f != "textureCubeUV") n++; else if (F[f] != null && dep < 12) n += memo[f] ??= cost(F[f], dep + 1); else if (D.__f?.[f] && /texture/.test(D.__f[f])) n++; }
      }
      return n;
      var m2;
    };
    return F.main ? cost(F.main, 0) : 0;
  };
  const info = (p) => {
    const s = src(p); if (!s) return {};
    const t = s.__t;
    if (s.__f == null) try { s.__f = count(t); } catch (e) { s.__f = -1; }
    return { name: (t.match(/#define SHADER_NAME (\w+)/) || [])[1] || "?", key: NAMES.find(([, r]) => new RegExp(r).test(t))?.[0] || "", f: s.__f, real: true, len: t.length, vt: count((p.__sh || []).find((x) => x != s)?.__t || "") };
  };
  for (const [k, p] of M.pass) o.pass.push({ k, d: p.d, t: p.t, pr: [...p.pr].map(([c, q]) => ({ ...q, ...info(c) })).sort((a, b) => b.t - a.t) });
  const mb = (m) => [...m.values()].reduce((a, x) => a + x.b, 0) / 1048576;
  const rtT = [...M.mem.values()].filter((x) => [0x881a, 0x81a6, 0x8cac, 0x81a5].includes(x.f) || (x.w > 1000 && x.f == 0x8058 && x.l == 1));
  const big = [...M.mem.values(), ...M.rb.values()].sort((a, b) => b.b - a.b).slice(0, 14).map((x) => `${x.w}x${x.h}${x.d ? "x" + x.d : ""}${x.s > 1 ? " ms" + x.s : ""} ${(x.b / 1048576).toFixed(1)}MB 0x${(x.f || 0).toString(16)}`);
  return Object.assign(o, { draws: M.draws, tris: M.tris, inst: M.inst, links: M.links, linked: M.linked, up: M.up, upB: M.upB, texMB: mb(M.mem), rbMB: mb(M.rb), rtTexMB: rtT.reduce((a, x) => a + x.b, 0) / 1048576, big, ntex: M.mem.size });
}
const NAMES = [["shadow", "packDepthToRGBA\\s*\\(\\s*(fragCoordZ|gl_FragCoord\\.z)"], ["snow", "uSnN|uSnowN|snowTex|uDet"], ["tree", "iTree|uTreeY|needle"], ["ssao", "define AO"], ["resolve", "define SSR"], ["final", "uSunP"], ["bloom", "bloomTexture|KERNEL_RADIUS|luminosityThreshold"], ["sky", "cloud|uStar"]];
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--js-flags=--expose-gc --max-semi-space-size=128 --min-semi-space-size=128", "--enable-precise-memory-info"] });
  const c = await b.newContext({ viewport: { width: 853, height: 480 }, deviceScaleFactor: 2.25, userAgent: "Mozilla/5.0 (Linux; Android 13; AYN Thor) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36" });
  const p = await c.newPage();
  p.on("pageerror", (e) => console.log("PAGE ERROR", e.stack.slice(0, 400)));
  if (E.SRC) {
    const f = `/tmp/perf-${process.pid}.js`;
    cp.execSync(`cd ${E.SRC}/build && npx esbuild ../src/main.js --bundle --outfile=${f} --alias:three=./node_modules/three --log-level=error`);
    const body = fs.readFileSync(f); fs.unlinkSync(f);
    await p.route("**/game.js*", (r) => r.fulfill({ body, contentType: "text/javascript" }));
  }
  await p.addInitScript(hook);
  await p.addInitScript(() => { window.__gl.stub = 1; });
  const cd = await c.newCDPSession(p), t0 = Date.now();
  await p.goto(`${FL}/?place=${PLACE}&sky=${SKY}&q=${Q}`);
  await p.waitForFunction(() => window.__g && __g.S.state == "menu", undefined, { timeout: 80000, polling: 200 });
  const load = Date.now() - t0;
  // let any behind-the-scenes warm-up finish
  await p.waitForFunction(() => !window.__g.warming, undefined, { timeout: 40000, polling: 100 }).catch(() => {});
  const ride = (n, on, rest) => p.evaluate(([n, on, rest]) => {
    const g = __g, M = __gl; if (!window.__T) { g.start(); window.__T = 1; window.__f = 0; }
    const ms = [];
    for (let i = 0; i < n; i++) {
      const f = window.__f++, a = f % 150;
      __inp = { lx: a < 60 ? Math.sin(f / 20) * 0.7 : 0, ly: 0.1, rx: a > 100 ? 0.8 : 0, ry: 0, lt: a > 90 && a < 135 ? 1 : 0, rt: 0, lb: 0, rb: 0, e: {} };
      if (on && i == n - 1) M.on = 1;
      const t = performance.now(); __T += 1 / 60; g.tick(1 / 60, __T); const u = performance.now(); g.comp.render(1 / 60); ms.push([u - t, performance.now() - u]);
      M.on = 0;
      if (g.P.st == "crash" && g.P.ct > 1.5) g.spawn();
    }
    return ms;
  }, [n, on, rest]);
  await ride(140, 0);
  await ride(1, 1);
  const r = await p.evaluate(report, NAMES);
  await p.evaluate(() => { __gl.bare(); __gl.lk = __gl.linked; });
  await ride(60, 0);
  // garbage: big young generation, no collection in between
  const gb = await p.evaluate(() => { gc(); gc(); return performance.memory.usedJSHeapSize; });
  await ride(200, 0);
  const ga = await p.evaluate(() => performance.memory.usedJSHeapSize);
  const kb = (ga - gb) / 200 / 1024;
  await cd.send("HeapProfiler.enable");
  await cd.send("HeapProfiler.startSampling", { samplingInterval: 2048, includeObjectsCollectedByMajorGC: true, includeObjectsCollectedByMinorGC: true });
  await ride(200, 0);
  const hp = (await cd.send("HeapProfiler.stopSampling")).profile, al = {};
  (function w(n) { const k = n.callFrame.functionName || "(anon)"; al[k] = (al[k] || 0) + n.selfSize; n.children.forEach(w); })(hp.head);
  await cd.send("Profiler.enable"); await cd.send("Profiler.setSamplingInterval", { interval: 200 }); await cd.send("Profiler.start");
  const ms = await ride(FR, 0), pr = (await cd.send("Profiler.stop")).profile;
  const late = await p.evaluate(() => __gl.linked);
  const B = { physics: ["step"], animation: ["animate"], world: ["update"], ui: ["hudUpd", "label", "send"], effects: ["effects"], camera: ["camera"], replay: ["rec"], input: ["read"], render: ["render"] };
  const by = new Map(pr.nodes.map((n) => [n.id, n])), par = new Map(), cost = {}, dt = pr.timeDeltas;
  for (const n of pr.nodes) for (const k of n.children || []) par.set(k, n.id);
  const buck = new Map(), bk = (i) => { if (buck.has(i)) return buck.get(i); const n = by.get(i); let v = null; const u = par.get(i); if (u) v = bk(u); const f = n.callFrame.functionName; if (!v) for (const k in B) if (B[k].includes(f)) v = k; if (/garbage/.test(f)) v = "gc"; buck.set(i, v); return v; };
  pr.samples.forEach((s, i) => { const k = bk(s) || (/idle|program|root/.test(by.get(s).callFrame.functionName) ? "idle" : "other"); cost[k] = (cost[k] || 0) + dt[i] / 1000 / FR; });
  const self = {}; pr.samples.forEach((s, i) => { const f = by.get(s).callFrame.functionName || "(anon)"; self[f] = (self[f] || 0) + dt[i] / 1000 / FR; });
  const top = (o, d, u) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 16).map(([k, v]) => `${k} ${(v / d).toFixed(2)}${u}`).join(", ");
  const md = (a) => a.sort((x, y) => x - y)[(a.length * 0.5) | 0], p95 = (a) => a.sort((x, y) => x - y)[(a.length * 0.95) | 0];
  const L = [], out = (s) => L.push(s), chk = (n, v, m) => `${v <= m ? "ok  " : "OVER"} ${n}: ${typeof v == "number" ? +v.toFixed(2) : v} (budget ${m})`;
  out(`# ${FL} ${PLACE} ${SKY} ${Q}  load ${load} ms on this machine`);
  out(chk("draw calls", r.draws, BUDGET.draws)); out(chk("triangles", r.tris, BUDGET.tris)); out(chk("passes", r.pass.length, BUDGET.passes));
  out(chk("textures MB (no render targets)", r.texMB - r.rtTexMB, BUDGET.texMB)); out(chk("render targets MB", r.rtTexMB + r.rbMB, BUDGET.rtMB));
  out(chk("JS ms per frame, median, desktop core", md(ms.map((x) => x[0] + x[1])), BUDGET.jsMs)); out(`     tick ${md(ms.map((x) => x[0])).toFixed(2)} ms, render submit ${md(ms.map((x) => x[1])).toFixed(2)} ms, 95th ${p95(ms.map((x) => x[0] + x[1])).toFixed(2)} ms`);
  out(chk("garbage KB per frame", kb, BUDGET.kb)); out(chk("programs linked while riding (each is a hitch)", late - (await p.evaluate(() => __gl.lk)), BUDGET.late));
  out(`buffer uploads per frame: ${r.up} calls, ${(r.upB / 1024).toFixed(0)} KB; programs in all: ${r.linked}; textures: ${r.ntex}`);
  out(`JS split ms: ${top(cost, 1, "")}`); out(`JS self ms: ${top(self, 1, "")}`); out(`garbage KB/frame by function: ${top(al, 200 * 1024, "")}`);
  out("largest: " + r.big.join("; "));
  out("passes (framebuffer | size | samples): draws, triangles, programs[draws/tris/texture reads per pixel]");
  for (const q of r.pass) out(`  ${q.k}  ${q.d} draws ${q.t | 0} tris  ` + q.pr.slice(0, 9).map((x) => `${x.key || x.name}[${x.d}/${x.t | 0}/${x.f}${x.real ? "" : "~"}]`).join(" "));
  const s = L.join("\n"); console.log(s);
  if (E.OUT) fs.writeFileSync(`${E.OUT}perf-${E.TAG || Q}.txt`, s + "\n");
  await b.close();
})().catch((e) => { console.log("FAIL", e.message.slice(0, 600)); process.exit(1); });
