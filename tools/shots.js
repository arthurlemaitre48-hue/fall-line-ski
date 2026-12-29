// stills of the merged game from the player's camera. node tools/shots.js <sky> <prefix> "x,z,speed,seconds[,input json]" ...
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const o = process.env.OUT || "/tmp/", [sky, pre, ...L] = process.argv.slice(2);
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  p.on("pageerror", (e) => console.log("ERR", e.stack.slice(0, 600)));
  p.on("console", (m) => /error|warning/.test(m.type()) && console.log(m.type(), m.text().slice(0, 700)));
  await p.addInitScript(() => { window.__lock = 1; window.requestAnimationFrame = () => 0; });
  await p.goto(`${process.env.FL || "http://localhost:8123"}/?q=medium&place=cloudline&sky=${sky}`);
  await p.waitForFunction(() => window.__g && __g.S.state == "menu", undefined, { timeout: 60000, polling: 100 });
  await p.evaluate(() => { window.TT = 1; window.adv = (s, i = {}) => { for (let k = 0; k < Math.round(s * 60); k++) { TT += 1 / 60; window.__inp = { e: {}, ...i }; __g.tick(1 / 60, TT); if (window.watch && watch(__g)) break; } }; });
  let n = 0;
  for (const c of L) {
    console.log(await p.evaluate((c) => { eval(c); for (const e of ["note"]) { const q = document.getElementById(e); if (q) q.style.visibility = "hidden"; } __g.comp.render(0.016); const P = __g.P; return [P.st, P.pos.x | 0, P.pos.z | 0, (P.vel.length() * 3.6) | 0, __g.S.state, __g.R.info.render.calls, __g.R.info.render.triangles].join(" "); }, c));
    await p.screenshot({ path: `${o}${pre}${n++}.png`, animations: "disabled" });
  }
  await b.close();
})().catch((e) => { console.log("FAIL", e.message.slice(0, 400)); process.exit(1); });
