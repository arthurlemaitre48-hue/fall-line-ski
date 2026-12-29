// What the machine needs, apart from the game: warm-up, GPU timer, context loss, sleep, and one hidden page of facts.
import * as T from "three";
import { Native } from "./io.js";
// the built-in one is slow and leaves garbage on every call, and the game calls it thousands of times a second
Math.hypot = function (a = 0, b = 0, c = 0) {
  const n = arguments.length;
  if (n < 4) return Math.sqrt(a * a + b * b + c * c);
  let s = 0;
  for (let i = 0; i < n; i++) s += arguments[i] * arguments[i];
  return Math.sqrt(s);
};
export const errs = [];
const err = (s) => {
  s = String(s).slice(0, 220);
  if (errs[errs.length - 1] != s) errs.push(s);
  if (errs.length > 6) errs.shift();
};
addEventListener("error", (e) => err(`${e.message} @${e.lineno}:${e.colno}`));
addEventListener("unhandledrejection", (e) => err(e.reason?.stack || e.reason));
export const gpuName = (gl) => {
  const x = gl.getExtension("WEBGL_debug_renderer_info");
  return String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)).replace(/ANGLE \((.*)\)/, "$1");
};
// where to start on the very first run, before anything was measured
export const guess = (name) => {
  const m = /Adreno[^0-9]*(\d)(\d)/.exec(name);
  if (m) return m[1] >= 7 ? 0 : m[1] == 6 && m[2] >= 5 ? 2 : 3;
  return /Mali-G(6|5|3)|Mali-T|PowerVR/.test(name) ? 3 : 0;
};
// Milliseconds the GPU spent on a frame, a few frames late. Stays 0 where the driver offers no timer.
export class GpuTimer {
  constructor(gl) {
    this.gl = gl;
    this.x = gl.getExtension("EXT_disjoint_timer_query_webgl2");
    this.free = [];
    this.wait = [];
    this.ms = 0;
    this.n = 0;
  }
  begin() {
    if (!this.x || this.wait.length > 5) return;
    const q = this.free.pop() || this.gl.createQuery();
    this.gl.beginQuery(this.x.TIME_ELAPSED_EXT, q);
    this.on = q;
  }
  end() {
    if (!this.x) return 0;
    const g = this.gl;
    if (this.on) {
      g.endQuery(this.x.TIME_ELAPSED_EXT);
      this.wait.push(this.on);
      this.on = null;
    }
    let ms = 0;
    while (this.wait.length && g.getQueryParameter(this.wait[0], g.QUERY_RESULT_AVAILABLE)) {
      const q = this.wait.shift(),
        v = g.getQueryParameter(q, g.QUERY_RESULT) / 1e6;
      this.free.push(q);
      if (v > 0.05 && v < 1000 && !g.getParameter(this.x.GPU_DISJOINT_EXT)) ms = this.ms = v;
    }
    // some drivers accept queries and never answer
    if (this.wait.length > 5 && ++this.n > 300) {
      this.x = null;
      this.ms = 0;
    }
    return ms;
  }
}
// Only the scene is multisampled. The passes after it draw single triangles, and paying four samples for those is pure waste.
export function setupComposer(comp, R) {
  const a = comp.renderTarget1,
    b = comp.renderTarget2,
    render = comp.render,
    gl = R.getContext();
  a.samples = 0;
  a.depthBuffer = false;
  if (a.depthTexture) {
    a.depthTexture.dispose();
    a.depthTexture = null;
  }
  comp.render = function (dt) {
    this.readBuffer = b; // the scene always lands here
    this.writeBuffer = a;
    render.call(this, dt);
  };
  const sp = comp.passes[0],
    draw = sp.render;
  sp.render = function (r, w, rd, ...x) {
    draw.call(this, r, w, rd, ...x);
    // resolved already: a tile GPU can drop the samples instead of writing 60 MB to memory. Not if the next pass blends on top.
    const nx = comp.passes.find((q, i) => i && q.enabled),
      f = b.samples > 0 && nx?.needsSwap && R.properties.get(b).__webglMultisampledFramebuffer;
    if (f) {
      R.state.bindFramebuffer(gl.READ_FRAMEBUFFER, f);
      gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
      R.state.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
    }
  };
}
// three draws all shadows with one material and rebuilds its description each time it meets another kind of mesh.
// One material per kind ends that.
const DM = {};
export function splitDepth(scene) {
  scene.traverse((o) => {
    if (!o.isMesh || !o.castShadow || o.customDepthMaterial || Array.isArray(o.material)) return;
    const m = o.material;
    if (m.alphaTest > 0 || m.displacementMap || m.map || m.alphaMap || o.geometry.morphAttributes.position) return;
    const k = o.isInstancedMesh ? (o.instanceColor ? "ic" : "i") : o.isSkinnedMesh ? "s" : o.isBatchedMesh ? null : "m";
    if (!k || k == "m") return;
    o.customDepthMaterial = DM[k + m.side] ??= new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking });
  });
}
// Everything that will ever be drawn is drawn once behind the loading screen, so no shader is built in the middle of a jump.
export async function prewarm(R, scene, cam, draw) {
  splitDepth(scene);
  const cap = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
  try {
    await cap(R.compileAsync(scene, cam), 9000);
  } catch (e) {
    err(e);
  }
  const was = [];
  scene.traverse((o) => {
    if (o.isLight || o.isCamera) return;
    was.push([o, o.visible, o.frustumCulled]);
    o.visible = true;
    o.frustumCulled = false;
  });
  try {
    draw();
  } finally {
    for (const [o, v, f] of was) {
      o.visible = v;
      o.frustumCulled = f;
    }
  }
  // a shader the driver refuses would only show as something missing: put its message on the facts page
  const gl = R.getContext();
  for (const p of R.info.programs || [])
    if (gl.getProgramParameter(p.program, gl.LINK_STATUS) === false) err(`shader ${p.name}: ${gl.getProgramInfoLog(p.program)}`);
  await new Promise((r) => setTimeout(r, 60));
}
// Losing the GPU: come back by loading again, at most three times in two minutes, the last time on light settings.
export function guard(canvas) {
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    let t = [];
    try {
      t = JSON.parse(sessionStorage.getItem("fl.lost") || "[]").filter((x) => Date.now() - x < 120000);
      t.push(Date.now());
      sessionStorage.setItem("fl.lost", JSON.stringify(t));
    } catch {}
    err(`GPU context lost (${t.length})`);
    if (t.length > 3) return facts.show(true);
    const go = () => {
      if (document.hidden) return document.addEventListener("visibilitychange", go, { once: true });
      const u = new URL(location.href);
      if (t.length > 1) u.searchParams.set("safe", 1);
      location.replace(u);
    };
    setTimeout(go, 400);
  });
}
// ---------- the hidden page of facts: hold L3 and R3 for two seconds, or press F8 ----------
export const facts = {
  el: null,
  on: false,
  held: 0,
  show(v = !this.on) {
    this.on = v;
    if (!this.el) {
      this.el = document.body.appendChild(document.createElement("pre"));
      this.el.style.cssText =
        "position:fixed;left:0;top:0;right:0;margin:0;padding:10px 14px;z-index:99;pointer-events:none;white-space:pre-wrap;color:#fff;background:#000c;font:12px/1.35 monospace";
    }
    this.el.hidden = !v;
    this.t = 0;
  },
  // bits: raw buttons, get: the numbers of the moment
  tick(dt, bits, get) {
    const both = (bits >> 10) & (bits >> 11) & 1;
    this.held = both ? this.held + dt : 0;
    if (this.held > 2) {
      this.held = -1e9;
      this.show();
    }
    if (!this.on || (this.t -= dt) > 0) return;
    this.t = 0.25;
    let s = get();
    try {
      s += Native?.diag
        ? Native.diag()
        : [...(navigator.getGamepads?.() || [])]
            .filter(Boolean)
            .map((g) => `${g.id} ${g.mapping} axes ${g.axes.map((a) => a.toFixed(2)).join(" ")} keys ${g.buttons.map((b, i) => (b.value ? i + ":" + b.value.toFixed(2) : "")).join(" ")}`)
            .join("\n") + `\n${navigator.userAgent}\n`;
    } catch (e) {
      s += e + "\n";
    }
    this.el.textContent = s + errs.map((e) => "! " + e).join("\n");
  },
};
addEventListener("keydown", (e) => e.code == "F8" && facts.show());
