// films a real run through the game camera. node tools/run9.js <out.jpg> <sky> <scene>
const { chromium } = require("playwright");
const SC = {
  jump: ["{x:-70,z:-425,yaw:0,sp:52}", "g.P.pos.z<-388?{lx:st(-70)}:g.P.st=='ground'&&g.P.pos.z<-371?{lx:st(-70),rt:1}:g.P.st=='air'?(g.G.air>.35&&g.G.air<.95?{lb:1,lx:-.9}:{ly:.2}):{lx:Math.sin(t*2)*.55}", 1.6, 20, 5],
  spin: ["{x:-70,z:-425,yaw:0,sp:52}", "g.P.pos.z<-388?{lx:st(-70)}:g.P.st=='ground'&&g.P.pos.z<-371?{rx:1,rt:1,lx:g.P.pos.z>-374?1:st(-70)}:g.P.st=='air'?{ly:.3,rt:Math.abs(g.G.spin)<4.2?1:0,lt:Math.abs(g.G.spin)<4.2?1:0}:{}", 2.6, 20, 8],
  big: ["{x:-18,z:-432,yaw:0,sp:84}", "g.P.st=='ground'&&g.P.pos.z<-331.5?{lx:st(-18),rt:1,lt:1,ry:g.P.pos.z>-336?-.9:0}:g.P.st=='air'?{rt:Math.abs(g.G.flip)<4.6?1:0,lt:Math.abs(g.G.flip)<4.6?1:0}:{}", 3.2, 20, 6],
  rail: ["{x:33.2,z:-240,yaw:0.05,sp:32}", "g.P.st=='rail'?(t>3.4?{lx:.7}:{}):{lx:0}", 1.4, 20, 6],
  carve: ["{x:-2,z:-300,yaw:0,sp:44}", "{lx:Math.sin(t*2.1)*.8}", 0.4, 20, 5],
  fall: ["{x:-70,z:-425,yaw:0,sp:52}", "g.P.st=='ground'&&g.P.pos.z<-371?{rx:g.P.pos.z>-388?1:0,rt:g.P.pos.z>-388?1:0,lx:st(-70)}:{rt:1,lt:1}", 4.2, 20, 5],
};
(async () => {
  const [out, sky, sc] = process.argv.slice(2), [sp, inp, t0, n, fps] = SC[sc], o = process.env.OUT || "/tmp/";
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const p = await b.newPage({ viewport: { width: 640, height: 360 } });
  p.on("pageerror", (e) => console.log("ERR", e.stack.slice(0, 500)));
  await p.addInitScript(() => { window.__lock = 1; window.requestAnimationFrame = () => 0; });
  await p.goto(`${process.env.FL || "http://localhost:8123"}/?q=medium&place=cloudline&sky=${sky}`);
  await p.waitForFunction(() => window.__g && __g.S.state == "menu", undefined, { timeout: 60000, polling: 100 });
  await p.evaluate(([sp, inp]) => { const g = __g; window.TT = 1; window.RT = 0; const st = (x) => Math.max(-0.5, Math.min(0.5, (g.P.pos.x - x) * 0.1 + g.P.vel.x * 0.16)); const f = new Function("g", "t", "st", "return " + inp); eval("Object.assign(g.SP," + sp + ")"); g.start(); let prev = {}; window.adv = (s) => { for (let k = 0; k < Math.round(s * 60); k++) { TT += 1 / 60; RT += 1 / 60; const i = f(g, RT, st) || {}, e = {}; for (const q of ["lt", "rt"]) if (i[q] > 0.5 && !(prev[q] > 0.5)) e[q] = 1; prev = i; window.__inp = { ...i, e }; g.tick(1 / 60, TT); } }; }, [sp, inp]);
  await p.evaluate((t) => adv(t), t0);
  const F = [];
  for (let i = 0; i < n; i++) { F.push(await p.evaluate((d) => { adv(d); __g.comp.render(0.016); const P = __g.P; return P.st + " " + document.getElementById("trick").textContent; }, 1 / fps)); await p.screenshot({ path: `${o}f_${sc}${i}.png`, animations: "disabled" }); }
  console.log(sc, F.map((s, i) => i + ":" + s).join(" | ").slice(0, 900));
  await b.close();
  require("child_process").execSync(`python3 -c "
from PIL import Image
m=Image.new('RGB',(1920,270*5))
for i in range(${n}):m.paste(Image.open('${o}f_${sc}%d.png'%i).convert('RGB').resize((480,270)),(i%4*480,i//4*270))
m.save('${o}${out}',quality=88)"`);
})().catch((e) => { console.log("FAIL", e.message.slice(0, 400)); process.exit(1); });
