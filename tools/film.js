// filmstrips: node film.js <scene,...>   env FL, OUT, TAG, W, H, FPS, CAM(side|chase|front|back|q)
// Steps the real game and tiles N frames per scene, so motion can be judged frame by frame.
const { chromium } = require("playwright"),
  fs = require("fs");
const E = process.env,
  FPS = +(E.FPS || 12),
  W = +(E.W || 320),
  H = +(E.H || 280);
// pre: code to reach the start. inp: input as a function of seconds since the start. until: optional trigger for the start
const JUMP = "go(-70,-425,46);until(g=>g.P.pos.z>-386,6);",
  POP = "g.P.st=='ground'&&!g.popd?(g.P.pos.z>-371.2?(g.popd=1,{}):{lt:1,...A}):{}";
const RAIL = "{const r=g.world.rails.filter(r=>/rainbow|kink|flat|down/.test(r.type)&&r.len>11)[RN].pts;go(r[0][0],r[0][2]-25,31);until(g=>g.P.st=='rail',5)};";
const SC = {
  carve: { pre: "go(150,-440,46);adv(1)", n: 24, inp: "t<.75?{lx:.7}:t<1.6?{lx:-.75}:{lx:.6}", cam: "q" },
  hard: { pre: "go(150,-440,60);adv(1)", n: 18, inp: "t<.8?{lx:1}:{lx:-1}", cam: "back" },
  stop: { pre: "go(150,-440,46);adv(1)", n: 18, inp: "t<1.4?{lx:1,ly:-1}:{}", cam: "front" },
  land: { pre: JUMP, n: 30, skip: 1.35, inp: POP.replace("...A", ""), cam: "side", fps: 15 },
  landspin: { pre: JUMP, n: 30, skip: 1.35, inp: POP.replace("...A", "rx:.75,lx:g.P.pos.z>-374?.5:0"), cam: "side", fps: 15 },
  jump: { pre: JUMP, n: 24, skip: 0.35, inp: POP.replace("...A", ""), cam: "side" },
  spin: { pre: JUMP, n: 30, inp: POP.replace("...A", "rx:1,lx:g.P.pos.z>-374?1:0"), cam: "side" },
  spinL: { pre: JUMP, n: 30, inp: POP.replace("...A", "rx:-1,lx:g.P.pos.z>-374?-1:0"), cam: "back" },
  flip: { pre: JUMP, n: 30, inp: POP.replace("...A", "ry:-1") .replace(":{}", ":{lt:g.G.air>.3&&g.G.air<.9?1:0,rt:g.G.air>.3&&g.G.air<.9?1:0}"), cam: "side" },
  rail: { pre: RAIL, n: 24, inp: "t<.3?{lx:.85}:{}", cam: "back" },
  railbal: { pre: RAIL, n: 18, inp: "{rx:-.35}", cam: "back" },
  idle: { pre: "go(150,-440,0);g.P.vel.set(0,0,0);", n: 12, inp: "{}", cam: "front", fps: 2 },
  skate: { pre: "go(150,-440,0);g.P.vel.set(0,0,0);adv(.1)", n: 24, inp: "{}", cam: "q" },
  menu: { menu: 1, pre: "", n: 12, inp: "{}", cam: "front", fps: 2 },
  press: { pre: "go(150,-440,40);adv(1)", n: 16, inp: "t<.7?{ly:1}:{ly:-1}", cam: "side" },
  bf: { pre: "go(150,-440,40);adv(.8)", n: 20, inp: "(t<.05?g.P.bfv=3.2:t>.9&&t<.95?g.P.bfv=-3.4:0,{})", cam: "side" },
  roll: { pre: "go(150,-300,50);", n: 30, inp: "{}", cam: "side" },
  fall: { pre: JUMP + "until(g=>g.P.st=='air'&&g.G.air>.7,4);g.P.wx=2.5;g.P.wy=2;g.crash('edge',6)", n: 30, inp: "{}", cam: "side", fps: 8 },
  fall2: { pre: "go(150,-440,55);adv(1);g.crash('edge',3)", n: 30, inp: "{}", cam: "side", fps: 8 },
  fall3: { pre: "go(150,-440,38);adv(1,{lx:1});g.crash('fall',2)", n: 30, inp: "{}", cam: "side", fps: 8 },
  getup: { pre: "go(150,-440,40);adv(.6);g.crash('edge',2);until(g=>g.rag.rest>.6,9);g.P.st=='crash'&&g.getUp()", n: 30, inp: "{}", cam: "q" },
};
for (const [k, i] of Object.entries({ safety: "{lb:1}", mute: "{lb:1,lx:1}", japan: "{lb:1,lx:.7,ly:-.7}", nose: "{lb:1,ly:1}", tail: "{lb:1,ly:-1}", blunt: "{lb:1,lx:-.7,ly:.7}", method: "{lb:1,lx:-1}", truck: "{lb:1,rb:1}" }))
  SC["g_" + k] = { pre: "go(-70,-425,46);until(g=>g.P.pos.z>-379,6);until(g=>g.P.st=='air',1,g=>g.P.pos.z>-371.2?{}:{lt:1});", n: 15, inp: `(t>.12&&t<.95?${i}:{})`, cam: "side", fps: 10 };
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const o = E.OUT || "/tmp/";
  const p = await b.newPage({ viewport: { width: W, height: H } });
  p.on("pageerror", (e) => console.log(e.stack.slice(0, 600)));
  p.on("console", (m) => m.type() == "error" && console.log(m.text().slice(0, 600)));
  await p.addInitScript(() => {
    window.__lock = 1;
    window.requestAnimationFrame = () => 0;
  });
  await p.goto((E.FL || "http://localhost:8202") + `/?q=${E.Q || "low"}&place=cloudline&sky=${E.SKY || "day"}`);
  await p.waitForFunction(() => window.__g && __g.S.state == "menu", undefined, { timeout: 60000, polling: 100 });
  await p.evaluate(() => {
    const g = (window.g = __g);
    window.T = 1;
    window.RN = 0;
    window.tk = (i) => ((T += 1 / 60), (window.__inp = i), g.tick(1 / 60, T));
    window.adv = (s, i = {}) => {
      for (let k = 0; k < Math.round(s * 60); k++) tk(i);
    };
    window.until = (f, m, i) => {
      for (let k = 0; k < m * 60 && !f(g); k++) tk(i ? i(g) : {});
    };
    window.go = (x, z, sp) => {
      Object.assign(g.SP, { x, z, yaw: 0, sp });
      g.popd = 0;
      g.start();
    };
    window.cen = () => {
      const P = g.rag.on ? g.rag.p[0] : g.P.pos;
      return { x: P.x, y: P.y + (g.rag.on ? 0.1 : 0.85), z: P.z };
    };
    window.view = (c) => {
      if (c == "chase") return;
      const [a, h, d, f] = { side: [1.45, 0.25, 4.4, 40], q: [2.6, 0.5, 4.2, 40], front: [0.35, 0.2, 4, 40], back: [3.14, 0.7, 4, 40], f: [0, 0.1, 4, 40] }[c],
        P = cen();
      g.cam.clearViewOffset();
      g.cam.position.set(P.x + Math.sin(a) * d, P.y + h, P.z + Math.cos(a) * d);
      const q = g.world.height(g.cam.position.x, g.cam.position.z) + 0.3;
      if (g.cam.position.y < q) g.cam.position.y = q;
      g.cam.up.set(0, 1, 0);
      g.cam.lookAt(P.x, P.y, P.z);
      g.cam.fov = f;
      g.cam.updateProjectionMatrix();
      g.cam.updateMatrixWorld();
    };
    g.sk.setFit({ gear: 0, top: 0, tc: 10, ac: 3, pants: 0, pc: 5, head: 1, hc: 0, eye: 1, skis: 1 });
  });
  for (const nm of (process.argv[2] || "carve").split(",")) {
    const s = SC[nm];
    const cams = (E.CAM || s.cam).split("+");
    for (const cam of cams) {
      const r = await p.evaluate(
        ([s, cam, W, H, FPS]) => {
          const fps = s.fps || FPS,
            cols = 6,
            rows = Math.ceil(s.n / cols),
            c = document.createElement("canvas"),
            x = c.getContext("2d");
          c.width = cols * W;
          c.height = rows * H;
          if (s.menu) g.demo(false);
          eval(s.pre);
          const f = eval(`(t,g)=>(${s.inp})`),
            sub = Math.round(60 / fps),
            log = [];
          let t = 0;
          for (; t < (s.skip || 0); t += 1 / 60) tk(f(t, g));
          for (let i = 0; i < s.n; i++) {
            for (let k = 0; k < sub; k++) {
              tk(f(t, g));
              t += 1 / 60;
            }
            view(cam);
            g.comp.render(0.016);
            x.drawImage(g.comp.renderer.domElement, (i % cols) * W, ((i / cols) | 0) * H, W, H);
            const P = g.P;
            x.fillStyle = "#000";
            x.font = "13px sans-serif";
            x.fillText(
              `${t.toFixed(2)} ${P.st} T${(P.tilt || 0).toFixed(2)} c${P.crouch.toFixed(2)} bf${(P.bf || 0).toFixed(2)} ${P.st == "air" ? "wy" + P.wy.toFixed(1) + " tl" + g.ttl().t.toFixed(1) : P.st == "rail" ? "bx" + P.bx.toFixed(2) : "v" + P.vel.length().toFixed(0)}`,
              (i % cols) * W + 4,
              ((i / cols) | 0) * H + 14,
            );
          }
          return c.toDataURL("image/jpeg", 0.86);
        },
        [s, cam, W, H, FPS],
      );
      fs.writeFileSync(`${o}${E.TAG || ""}${nm}${cams.length > 1 ? "_" + cam : ""}.jpg`, Buffer.from(r.split(",")[1], "base64"));
    }
  }
  await b.close();
})();
