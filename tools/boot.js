// the real start, no test hooks: load, warm-up, menu, ride with a pad, pause, second screen
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const c = await b.newContext({ viewport: { width: 480, height: 270 }, userAgent: "Mozilla/5.0 (Linux; Android 13; AYN Thor) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36" });
  const p = await c.newPage(), o = process.env.OUT || "/tmp/", bad = [];
  p.on("pageerror", (e) => bad.push(e.stack.slice(0, 400)));
  p.on("console", (m) => m.type() == "error" && bad.push(m.text().slice(0, 400)));
  p.on("requestfailed", (r) => bad.push("failed " + r.url()));
  p.on("response", (r) => r.status() >= 400 && bad.push(r.status() + " " + r.url()));
  await p.addInitScript(() => { window.PADS = { connected: true, mapping: "standard", id: "t", index: 0, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })), timestamp: 0 }; navigator.getGamepads = () => [PADS]; });
  const t0 = Date.now();
  await p.goto("http://localhost:8123/?q=low");
  await p.waitForFunction(() => window.__g && __g.S.state == "menu", undefined, { timeout: 90000, polling: 300 });
  console.log("menu after", ((Date.now() - t0) / 1000).toFixed(1), "s");
  const press = async (i, ms = 180) => { await p.evaluate((i) => { PADS.buttons[i] = { pressed: true, value: 1 }; }, i); await p.waitForTimeout(ms); await p.evaluate((i) => { PADS.buttons[i] = { pressed: false, value: 0 }; }, i); await p.waitForTimeout(ms); };
  const st = () => p.evaluate(() => { const g = __g; return [g.S.state, g.S.page || "", g.P.st, (g.P.vel.length() * 3.6) | 0, (g.P.pos.z | 0)].join(" "); });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: o + "b_menu.png" });
  await press(0, 500); console.log("A", await st());
  await p.waitForTimeout(3000); console.log("riding", await st());
  await p.screenshot({ path: o + "b_ride.png" });
  await press(9, 500); console.log("start", await st());
  await p.screenshot({ path: o + "b_pause.png" });
  await press(1, 500); console.log("B", await st());
  console.log("touch hidden", await p.evaluate(() => document.getElementById("touch").hidden), "problems", bad.length); for (const x of bad.slice(0, 6)) console.log("  ", x);
  await b.close();
})().catch((e) => { console.log("FAIL", e.message.slice(0, 400)); process.exit(1); });
