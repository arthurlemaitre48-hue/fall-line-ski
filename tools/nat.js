// views of the park. each arg: g:sky:spotIndex:seconds  or  c:sky:x,h,z:tx,th,tz[:fov]  (h/th above ground)
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const o = process.env.OUT, tag = process.env.TAG || "v", q = process.env.Q || "medium", place = process.env.PLACE || "cloudline";
  const [w, h] = (process.env.WH || "1280x720").split("x").map(Number);
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const er = new Set();
  p.on("pageerror", (e) => er.add("ERR " + e.stack.slice(0, 900)));
  p.on("console", (m) => m.type() == "error" && er.add(m.text().slice(0, 1200)));
  await p.addInitScript(() => { window.__lock = 1; window.requestAnimationFrame = () => 0; });
  const t0 = Date.now();
  await p.goto(`${process.env.FL}/?q=${q}&place=${place}&sky=day`);
  try { await p.waitForFunction(() => window.__g && __g.S.state == "menu", undefined, { timeout: 60000, polling: 100 }); }
  catch { console.log("timeout", [...er].join("\n")); return b.close(); }
  await p.evaluate(() => { const g = __g; g.S.spot = 0; g.start(); window.T = 1; g.R.info.autoReset = false; const st = document.createElement("style"); st.textContent = "body>*:not(canvas){visibility:hidden!important}"; document.head.append(st); });
  let n = 0;
  for (const v of process.argv.slice(2)) {
    const [k, sky, a, c, fov] = v.split(":");
    const r = await p.evaluate(([k, sky, a, c, fov]) => {
      const g = __g, W = g.world;
      if (window.sk != sky) { g.applySky(sky); window.sk = sky; }
      const at = (s) => { const [x, h, z] = s.split(",").map(Number); return [x, W.height(x, z) + h, z]; };
      if (k == "g") {
        const s = W.spots[+a];
        Object.assign(g.SP, { x: s.x, z: s.z, yaw: s.yaw || 0, sp: s.sp }); g.spawn(); g.warm();
        for (let i = 0; i < c * 60; i++) { T += 1 / 60; window.__inp = { e: {} }; g.tick(1 / 60, T); }
      } else {
        const e = at(a), t = at(c);
        g.P.pos.set(e[0], e[1] - 30, e[2]);
        g.sk.g && (g.sk.g.visible = false);
        T += 1 / 60;
        window.__inp = { e: {} };
        g.P.st = "ground";
        const px = t[0], pz = t[2] ; // rider parked at the target so near shadows cover it
        g.P.pos.set(px, W.height(px, pz), pz); g.P.vel.set(0, 0, 0);
        g.tick(1 / 60, T);
        g.cam.clearViewOffset(); g.cam.up.set(0, 1, 0);
        g.cam.position.set(...e); g.cam.lookAt(...t); g.cam.fov = +fov || 62; g.cam.updateProjectionMatrix(); g.cam.updateMatrixWorld();
        W.boot = 1; W.warm(g.cam.position); W.boot = 0;
      }
      g.R.info.reset();
      const t0 = performance.now();
      g.comp.render(0.016);
      return { calls: g.R.info.render.calls, tri: g.R.info.render.triangles, st: g.P.st, pos: g.P.pos.toArray().map((v) => +v.toFixed(1)), ms: Math.round(performance.now() - t0) };
    }, [k, sky, a, c, fov]);
    await p.screenshot({ path: o + `${tag}${n++}.jpg`, type: "jpeg", quality: 88 });
    console.log(n - 1, v, JSON.stringify(r));
  }
  console.log("ms", Date.now() - t0, [...er].slice(0, 5).join("\n"));
  await b.close();
})();
