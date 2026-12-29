// The real loop, unstubbed, with a stand-in for the APK's native side. Checks warm-up, pacing, facts page, back key, pause, context loss.
// FL=... OUT=... [W=640 H=360] node tools/live.js
const { chromium } = require("playwright"), E = process.env, OUT = E.OUT || "/tmp/";
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"] });
  const c = await b.newContext({ viewport: { width: +(E.W || 427), height: +(E.H || 240) }, deviceScaleFactor: 2.25, userAgent: "Mozilla/5.0 (Linux; Android 13; AYN Thor) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36" }), p = await c.newPage();
  let bad = 0; const ok = (n, v, x = "") => { if (!v) bad++; console.log(v ? "ok  " : "FAIL", n, x); };
  p.on("pageerror", (e) => { bad++; console.log("PAGE ERROR", e.stack.slice(0, 500)); });
  p.on("console", (m) => m.type() == "error" && console.log("console:", m.text().slice(0, 300)));
  await p.addInitScript(() => {
    const N = (window.N = { p: [0, 0, 0, 0, 0, 0, 0], sent: 0, ready: 0, hz: [], polls: 0 });
    window.FallNative = { pad: () => (N.polls++, N.p.join()), hasPad: () => true, refresh: () => 60, ready: () => N.ready++, setHz: (v) => N.hz.push(v), send: () => N.sent++, diag: () => "native facts\n", rumble() {}, toggleDeck() {}, saveChunk() {} };
    // programs linked after the menu shows are hitches
    const P = WebGL2RenderingContext.prototype, l = P.linkProgram; N.links = 0; P.linkProgram = function (x) { N.links++; if (N.ready) (N.late ??= []).push(new Error().stack.split("\n").slice(2, 5).join("|").slice(0, 200)); return l.call(this, x); };
    if (!sessionStorage.lost) sessionStorage.lost = 0;
  });
  const t0 = Date.now(); await p.goto(`${E.FL || "http://localhost:8209"}/?place=cloudline&sky=day&q=${E.Q || "low"}`);
  await p.waitForFunction(() => window.__g && __g.S.state == "menu" && N.ready, undefined, { timeout: 80000, polling: 200 });
  console.log("menu after", Date.now() - t0, "ms");
  const sz = await p.evaluate(() => [document.getElementById("c").width, document.getElementById("c").height, __g.comp.renderTarget2.width, __g.comp.renderTarget2.height, __g.comp.renderTarget1.samples, __g.comp.renderTarget2.samples]);
  ok("canvas is the panel, pixel for pixel", sz[0] == Math.round(427 * 2.25) || E.W, sz.join()); ok("only the scene is multisampled", sz[4] == 0 && sz[5] == 4);
  await p.evaluate(() => __g.start()); await p.waitForTimeout(6000);
  ok("game time runs", await p.evaluate(() => __g.G.time > 0.3), await p.evaluate(() => __g.G.time.toFixed(2)));
  await p.evaluate(() => { N.p[6] = (1 << 10) | (1 << 11); }); await p.waitForFunction(() => document.querySelector("body>pre:not([hidden])")?.textContent, undefined, { timeout: 45000, polling: 200 });
  const cam0 = await p.evaluate(() => __g.S.cam);
  await p.waitForTimeout(1500); const txt = await p.evaluate(() => document.querySelector("body>pre").textContent); console.log(txt); ok("facts page", /fps/.test(txt) && /native facts/.test(txt)); await p.screenshot({ path: OUT + "facts.png" });
  await p.evaluate(() => { N.p[6] = 0; });
  ok("back key pauses", await p.evaluate(() => (flBack() == "" && __g.S.state)) == "pause"); ok("back again resumes", await p.evaluate(() => (flBack(), __g.S.state)) == "play");
  await p.evaluate(() => flPause()); ok("sleep pauses", (await p.evaluate(() => __g.S.state)) == "pause");
  ok("back in the menu leaves", await p.evaluate(() => { document.querySelector("#pause [data-a=menu]")?.click(); return __g.S.state == "menu" && flBack(); }) == "exit");
  const late = await p.evaluate(() => [N.links, N.late || [], N.polls]); ok("no shader built after the menu showed", !late[1].length, late[0] + " programs, late: " + late[1].join("\n   "));
  await p.evaluate(() => { __g.R.getContext().getExtension("WEBGL_lose_context").loseContext(); }); await p.waitForTimeout(1500);
  await p.waitForFunction(() => window.__g && __g.S.state == "menu" && N.ready, undefined, { timeout: 80000, polling: 200 }); ok("comes back after losing the GPU", true, await p.evaluate(() => location.search));
  console.log(bad ? bad + " failed" : "all good"); await b.close(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.log("FAIL", e.message.slice(0, 500)); process.exit(1); });
