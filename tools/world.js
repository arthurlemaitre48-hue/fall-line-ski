// world shots: node tools/world.js <prefix> <place> <skies,comma> <shots,comma> [q]
// shots: g gameplay camera, w wide from above, b backlit low, c close snow, m mountains, s side carve spray
const { chromium } = require("playwright");
(async () => {
  const [pre, place, skies, shots, q = "medium"] = process.argv.slice(2);
  const o = process.env.OUT || "/tmp/claude-0/s/506415956732/scratchpad/",
    W = +(process.env.W || 1280);
  const b = await chromium.launch({
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
  });
  const p = await b.newPage({ viewport: { width: W, height: (W * 9) / 16 } });
  p.on("pageerror", (e) => console.log(e.stack.slice(0, 600)));
  p.on("console", (m) => m.type() == "error" && console.log(m.text().slice(0, 1500)));
  await p.addInitScript(() => {
    window.__lock = 1;
    window.requestAnimationFrame = () => 0;
  });
  const t0 = Date.now();
  await p.goto(`${process.env.FL || "http://localhost:8206"}/?q=${q}&place=${place}&sky=${skies.split(",")[0]}`);
  await p.waitForFunction(() => window.__g && __g.S.state == "menu", undefined, { timeout: 80000, polling: 200 });
  await p.evaluate((xz) => {
    const g = __g;
    window.T = 1;
    window.adv = (s, i = {}) => {
      for (let k = 0; k < Math.round(s * 60); k++) {
        T += 1 / 60;
        window.__inp = i;
        g.tick(1 / 60, T);
      }
    };
    window.go = (x, z, sp) => {
      Object.assign(g.SP, { x, z, yaw: 0, sp });
      g.start();
      for (const i of document.querySelectorAll(".screen,#hud,#note,#ov")) i.style.visibility = "hidden";
    };
    window.look = (dx, h, dz, tx, ty, tz, fov = 62) => {
      const P = g.P.pos;
      g.cam.clearViewOffset();
      g.cam.position.set(P.x + dx, 0, P.z + dz);
      g.cam.position.y = Math.max(P.y + h, g.world.height(g.cam.position.x, g.cam.position.z) + 0.5);
      g.cam.up.set(0, 1, 0);
      g.cam.lookAt(P.x + tx, P.y + ty, P.z + tz);
      g.cam.fov = fov;
      g.cam.updateProjectionMatrix();
      g.cam.updateMatrixWorld();
    };
    const [x, z, v] = xz;
    window.play = () => go(x, z, v);
  }, (process.env.AT || "0,-440,40").split(",").map(Number));
  for (const sky of skies.split(",")) {
    await p.evaluate((s) => {
      __g.applySky ? __g.applySky(s) : 0;
      play();
      adv(+1.6, {});
      adv(0.5, { lx: 0.75 });
    }, sky);
    for (const s of shots) {
      if (s == ",") continue;
      await p.evaluate((s) => {
        const g = __g,
          S = g.U ? g.U.uSun.value : { x: 0, z: 1 };
        if (s == "g") g.tick(1 / 60, (T += 1 / 60));
        else {
          const su = g.world.constructor && window.__sun;
          if (s == "w") look(14, 26, -48, 0, 6, 90, 62);
          if (s == "m") look(0, 9, 0, 60, 22, 100, 50);
          if (s == "n") look(0, 9, 0, -90, 24, 60, 50);
          if (s == "u") look(0, 9, 0, 10, 40, -100, 55);
          if (s == "c") look(0.6, 1.0, -3.2, -0.5, 0, 6, 50);
          if (s == "s") look(-4.2, 0.9, 2.6, 0, 0.6, 0, 48);
          if (s == "b") look(3.5, 1.0, -5, -6, 1.2, 12, 55);
        }
        g.comp.render(0.016);
      }, s);
      await p.screenshot({ path: `${o}${pre}_${sky}_${s}.png`, animations: "disabled" });
    }
  }
  console.log("ms", Date.now() - t0, await p.evaluate(() => JSON.stringify(__g.R.info.render) + " " + __g.P.pos.toArray().map((v) => v.toFixed(1))));
  await b.close();
})().catch((e) => {
  console.log("FAIL", e.message.slice(0, 400));
  process.exit(1);
});
