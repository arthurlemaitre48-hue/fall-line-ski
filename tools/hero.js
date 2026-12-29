// pictures of the rider in the running game: node tools/hero.js "back,front,carve,crouch,air,grab" [query]
const { chromium } = require("playwright");
const O = process.env.OUT || "/tmp/",
  FL = process.env.FL || "http://localhost:8201",
  want = (process.argv[2] || "back,front,carve").split(","),
  q = process.argv[3] || "&sky=day",
  look = process.argv[4];
const SC = {
  back: ["go(1.2)", null],
  back4: ["go(1.2)", [3.14, 1.7, 4, 0.95, 50]],
  front: ["go(1.2)", [0.5, 1.25, 2.6, 1.0, 40]],
  face: ["go(1.2)", [0.35, 1.6, 1.1, 1.5, 34]],
  nape: ["go(1.2)", [2.7, 1.75, 1.5, 1.35, 40]],
  legs: ["go(1.2)", [0.7, 0.7, 1.8, 0.4, 40]],
  hands: ["go(1.2)", [1.3, 1.1, 1.6, 0.95, 40]],
  side: ["go(1.2)", [1.57, 1.0, 3.2, 0.9, 40]],
  carve: ["go(.6);adv(.75,{lx:-.85})", [-0.5, 0.9, 3.4, 0.8, 42]],
  carveb: ["go(.6);adv(.75,{lx:.9})", [3.0, 1.5, 4, 0.8, 46]],
  crouch: ["go(.6);adv(.7,{lt:1})", [1.2, 0.9, 2.8, 0.7, 42]],
  crouchb: ["go(.6);adv(.7,{lt:1})", [3.4, 1.5, 3.4, 0.7, 42]],
  tuck: ["go(.6);adv(.9,{rt:1})", [0.8, 0.9, 2.8, 0.7, 42]],
  air: ["jump({})", [1.2, 0.7, 3.8, 0.9, 42]],
  grab: ["jump({lb:1})", [1.2, 0.6, 3.4, 0.8, 42]],
  grabb: ["jump({rb:1})", [2.6, 1.0, 3.4, 0.8, 42]],
  spin: ["jump({rx:1})", [2.2, 0.7, 3.8, 0.9, 42]],
  bail: ["go(.8);__g.crash?.(9,'edge');adv(.5)", [1.2, 1.4, 3.6, 0.2, 42]],
};
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const p = await b.newPage({ viewport: { width: +(process.env.W || 1280), height: +(process.env.H || 720) } });
  p.on("pageerror", (e) => console.log(e.stack.slice(0, 700)));
  p.on("console", (m) => (m.type() == "error" || /THREE|warn/i.test(m.type())) && console.log(m.text().slice(0, 900)));
  await p.addInitScript((l) => {
    window.__lock = 1;
    window.requestAnimationFrame = () => 0;
    if (l) localStorage.setItem("fl.rider", l);
  }, look);
  await p.goto(`${FL}/?q=${process.env.Q || "medium"}&place=cloudline${q}`);
  await p.waitForFunction(() => window.__g && __g.S.state == "menu", undefined, { timeout: 70000, polling: 100 });
  await p.evaluate(() => {
    window.TT = 1;
    window.adv = (s, i = {}) => {
      for (let k = 0; k < Math.round(s * 60); k++) {
        TT += 1 / 60;
        window.__inp = { e: {}, ...i };
        __g.tick(1 / 60, TT);
        if (window.watch && watch(__g)) break;
      }
    };
    window.go = (s) => {
      Object.assign(__g.SP, { x: -70, z: -425, yaw: 0, sp: 46 });
      window.__on ? __g.spawn() : __g.start();
      window.__on = 1;
      adv(s);
    };
    window.jump = (i) => {
      go(0.05);
      window.watch = (g) => g.P.pos.z > -371;
      adv(4, {});
      window.watch = null;
      adv(0.6, i);
    };
    window.view = (a, hh, d, ty, f) => {
      const c = __g.cam,
        q = __g.P.pos,
        y = __g.P.yaw || 0;
      c.clearViewOffset();
      c.position.set(q.x + Math.sin(a + y) * d, q.y + hh, q.z + Math.cos(a + y) * d);
      c.up.set(0, 1, 0);
      c.lookAt(q.x, q.y + ty, q.z);
      c.fov = f;
      c.updateProjectionMatrix();
      c.updateMatrixWorld();
    };
  });
  for (const n of want) {
    await p.evaluate(([f, v]) => {
      eval(f);
      for (const e of ["hud", "note"]) document.getElementById(e).style.visibility = "hidden";
      if (v) view(...v);
      __g.comp.render(0.016);
    }, SC[n]);
    await p.screenshot({ path: `${O}h_${n}.png`, animations: "disabled" });
  }
  await b.close();
})().catch((e) => {
  console.log("FAIL", e.message.slice(0, 500));
  process.exit(1);
});
