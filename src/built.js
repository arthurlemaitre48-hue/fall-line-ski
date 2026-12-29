// Everything people built: rails, boxes, masts, lifts, huts, nets. One material, merged in slabs along the hill.
import * as T from "three";
import { U, fx } from "./world.js";
const V = (x, y, z) => new T.Vector3(x, y, z),
  cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x),
  UP = V(0, 1, 0);
// surface kinds: [wood, metalness, roughness, takes snow]
const S = {
  paint: [0, 0.15, 0.42, 0],
  steel: [0, 0.7, 0.36, 0],
  galv: [0, 0.6, 0.55, 0.35],
  plast: [0, 0, 0.3, 0],
  pad: [0, 0, 0.6, 0.25],
  wood: [1, 0, 0.85, 0.5],
  conc: [0, 0, 0.9, 0.6],
  snow: [0, 0, 0.8, 1],
  dark: [0, 0, 0.7, 0],
  glass: [0, 0, 0.08, -1],
};
const C = (h) => {
  const c = new T.Color(h);
  return [c.r, c.g, c.b];
};
const NAVY = C(0x10182e),
  BLACK = C(0x15171b),
  GREY = C(0x4a5056),
  LIGHT = C(0x858c92),
  RED = C(0xb3140f),
  TIMBER = C(0xb9a48c),
  WHITE = [0.87, 0.9, 0.94];
class Geo {
  constructor() {
    this.p = [];
    this.n = [];
    this.c = [];
    this.u = [];
    this.m = [];
    this.i = [];
    this.M = null;
  }
  v(p, n, c, u, v, m) {
    if (this.M) {
      p = p.clone().applyMatrix4(this.M);
      n = n.clone().transformDirection(this.M);
    }
    this.p.push(p.x, p.y, p.z);
    this.n.push(n.x, n.y, n.z);
    this.c.push(...c);
    this.u.push(u, v);
    this.m.push(...m);
    return this.p.length / 3 - 1;
  }
  quad(a, b, c, d, col, m, u0 = 0, v0 = 0, rot = 0, nn) {
    const e = b.clone().sub(a),
      f = d.clone().sub(a),
      n = nn || e.clone().cross(f).normalize(),
      U_ = e.length(),
      V_ = f.length(),
      uv = rot
        ? [
            [v0, u0],
            [v0, u0 + U_],
            [v0 + V_, u0 + U_],
            [v0 + V_, u0],
          ]
        : [
            [u0, v0],
            [u0 + U_, v0],
            [u0 + U_, v0 + V_],
            [u0, v0 + V_],
          ],
      k = [a, b, c, d].map((q, i) => this.v(q, n, col, ...uv[i], m));
    this.i.push(k[0], k[1], k[2], k[0], k[2], k[3]);
  }
  // box with a small chamfer so edges catch light. origin at its centre, axes from a matrix
  box(w, h, d, x, y, z, col, m, o = {}) {
    const b = Math.min(o.b ?? 0.012, w * 0.3, h * 0.3, d * 0.3),
      R = o.r ? new T.Matrix4().makeRotationFromEuler(new T.Euler(...o.r)) : null,
      P = (a, e, f) => {
        const q = V(a, e, f);
        if (R) q.applyMatrix4(R);
        return q.add(V(x, y, z));
      },
      X = w / 2,
      Y = h / 2,
      Z = d / 2,
      r = o.rot || 0,
      u = x * 0.37 + z * 0.21;
    const F = (f, rr) => this.quad(P(...f[0]), P(...f[1]), P(...f[2]), P(...f[3]), col, m, u, y, rr);
    F([[-X + b, -Y + b, Z], [X - b, -Y + b, Z], [X - b, Y - b, Z], [-X + b, Y - b, Z]], r);
    F([[X - b, -Y + b, -Z], [-X + b, -Y + b, -Z], [-X + b, Y - b, -Z], [X - b, Y - b, -Z]], r);
    F([[X, -Y + b, Z - b], [X, -Y + b, -Z + b], [X, Y - b, -Z + b], [X, Y - b, Z - b]], r);
    F([[-X, -Y + b, -Z + b], [-X, -Y + b, Z - b], [-X, Y - b, Z - b], [-X, Y - b, -Z + b]], r);
    F([[-X + b, Y, Z - b], [X - b, Y, Z - b], [X - b, Y, -Z + b], [-X + b, Y, -Z + b]], r);
    F([[-X + b, -Y, -Z + b], [X - b, -Y, -Z + b], [X - b, -Y, Z - b], [-X + b, -Y, Z - b]], r);
    if (b > 0.003)
      for (const s of [-1, 1])
        for (const t of [-1, 1]) {
          const f = (q) => (s * t > 0 ? q : [q[1], q[0], q[3], q[2]]);
          F(f([[s * (X - b), t * Y, -Z + b], [s * (X - b), t * Y, Z - b], [s * X, t * (Y - b), Z - b], [s * X, t * (Y - b), -Z + b]]), 1);
          F(f([[X - b, t * Y, s * (Z - b)], [-X + b, t * Y, s * (Z - b)], [-X + b, t * (Y - b), s * Z], [X - b, t * (Y - b), s * Z]]), 0);
          F(f([[s * X, -Y + b, t * (Z - b)], [s * X, Y - b, t * (Z - b)], [s * (X - b), Y - b, t * Z], [s * (X - b), -Y + b, t * Z]].reverse()), 1);
        }
  }
  // round or profiled bar along a path. prof = [[x,y],...] or a radius
  bar(pts, prof, col, m, o = {}) {
    const n = o.n || 8,
      pf =
        typeof prof == "number"
          ? Array.from({ length: n }, (_, i) => [Math.sin((-i / n) * 6.2832) * prof, Math.cos((i / n) * 6.2832) * prof])
          : prof,
      round = typeof prof == "number",
      q = pts.map((p) => (p.isVector3 ? p : V(...p))),
      fr = q.map((p, i) => {
        const d = q[Math.min(i + 1, q.length - 1)].clone().sub(q[Math.max(i - 1, 0)]).normalize(),
          s = (Math.abs(d.y) > 0.97 ? V(0, 0, 1) : UP).clone().cross(d).normalize();
        return [p, s, d.clone().cross(s), d];
      }),
      at = (f, c) => f[0].clone().addScaledVector(f[1], c[0] * (o.t ? o.t(f[0]) : 1)).addScaledVector(f[2], c[1]);
    let per = 0;
    for (let e = 0; e < pf.length; e++) {
      const a = pf[e],
        b = pf[(e + 1) % pf.length],
        l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      let L = 0;
      const k = [];
      fr.forEach((f, i) => {
        if (i) L += f[0].distanceTo(fr[i - 1][0]);
        for (const [j, c] of [a, b].entries()) {
          const nx = round ? c[0] : -(b[1] - a[1]),
            ny = round ? c[1] : b[0] - a[0],
            N = f[1].clone().multiplyScalar(nx).addScaledVector(f[2], ny).normalize();
          k.push(this.v(at(f, c), N, col, L, per + j * l, m));
        }
      });
      for (let i = 0; i < fr.length - 1; i++) {
        const v = i * 2;
        this.i.push(k[v], k[v + 2], k[v + 1], k[v + 1], k[v + 2], k[v + 3]);
      }
      per += l;
    }
    if (o.cap !== 0)
      for (const [f, s] of [
        [fr[0], -1],
        [fr[fr.length - 1], 1],
      ]) {
        const N = f[3].clone().multiplyScalar(s),
          k = pf.map((c) => this.v(at(f, c), N, col, c[0], c[1], m));
        for (let i = 1; i < pf.length - 1; i++) s < 0 ? this.i.push(k[0], k[i], k[i + 1]) : this.i.push(k[0], k[i + 1], k[i]);
      }
  }
  cyl(r0, r1, x, y0, y1, z, col, m, n = 12, cap = 1) {
    const k = [];
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * 6.2832,
        d = V(Math.sin(a), (r0 - r1) / (y1 - y0), Math.cos(a)).normalize();
      k.push(
        this.v(V(x + Math.sin(a) * r0, y0, z + Math.cos(a) * r0), d, col, a * r0, y0, m),
        this.v(V(x + Math.sin(a) * r1, y1, z + Math.cos(a) * r1), d, col, a * r0, y1, m),
      );
    }
    for (let i = 0; i < n; i++) {
      const v = i * 2;
      this.i.push(k[v], k[v + 2], k[v + 1], k[v + 1], k[v + 2], k[v + 3]);
    }
    if (cap) {
      const c = this.v(V(x, y1, z), UP, col, 0, 0, m),
        q = [];
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * 6.2832;
        q.push(this.v(V(x + Math.sin(a) * r1, y1, z + Math.cos(a) * r1), UP, col, Math.sin(a) * r1, Math.cos(a) * r1, m));
      }
      for (let i = 0; i < n; i++) this.i.push(c, q[i], q[i + 1]);
    }
  }
  wheel(r, w, x, y, z, col, m, n = 10) {
    // axle along x
    const k = [];
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * 6.2832,
        d = V(0, Math.cos(a), Math.sin(a));
      for (const s of [-1, 1]) k.push(this.v(V(x + (s * w) / 2, y + d.y * r, z + d.z * r), d, col, 0, 0, m));
    }
    for (let i = 0; i < n; i++) {
      const v = i * 2;
      this.i.push(k[v], k[v + 1], k[v + 2], k[v + 1], k[v + 3], k[v + 2]);
    }
    for (const s of [-1, 1]) {
      const N = V(s, 0, 0),
        q = [];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.2832;
        q.push(this.v(V(x + (s * w) / 2, y + Math.cos(a) * r, z + Math.sin(a) * r), N, col, 0, 0, m));
      }
      for (let i = 1; i < n - 1; i++) s > 0 ? this.i.push(q[0], q[i], q[i + 1]) : this.i.push(q[0], q[i + 1], q[i]);
    }
  }
  mesh(mat) {
    const g = new T.BufferGeometry(),
      F = (k, a, n) => g.setAttribute(k, new T.Float32BufferAttribute(a, n));
    F("position", this.p, 3);
    F("normal", this.n, 3);
    F("color", this.c, 3);
    F("buv", this.u, 2);
    F("bm", this.m, 4);
    g.setIndex(this.i);
    g.computeBoundingSphere();
    return new T.Mesh(g, mat);
  }
}
const slab = (W, z) => (W.slabs[Math.floor(z / 200)] ||= new Geo());
export const BUILT = {
  builtMat() {
    if (this.bM) return this.bM;
    U.tBT = { value: null };
    new T.TextureLoader().load("tex/built.webp", (t) => {
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.anisotropy = 8;
      t.premultiplyAlpha = false;
      U.tBT.value = t;
    });
    return (this.bM = fx(new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide }), (s) => {
      s.vertexShader = s.vertexShader
        .replace(
          "#include <common>",
          "#include <common>\nattribute vec2 buv;attribute vec4 bm;varying vec2 vU;varying vec4 vM;varying vec3 vWn;varying vec3 vWp;",
        )
        .replace(
          "#include <project_vertex>",
          "#include <project_vertex>\nvU=buv;vM=bm;\n#ifdef USE_INSTANCING\nvWn=mat3(instanceMatrix)*objectNormal;vWp=(instanceMatrix*vec4(transformed,1.)).xyz;\n#else\nvWn=objectNormal;vWp=transformed;\n#endif",
        );
      s.fragmentShader = s.fragmentShader
        .replace(
          "#include <common>",
          "#include <common>\nvarying vec2 vU;varying vec4 vM;varying vec3 vWn;varying vec3 vWp;uniform sampler2D tBT,uNoise;uniform float uNight;",
        )
        .replace(
          "#include <metalnessmap_fragment>",
          `#include <metalnessmap_fragment>
{vec4 w=texture2D(tBT,vU*vec2(.42,.42)),w2=texture2D(tBT,vU*vec2(.9,.31)+.37);float n=texture2D(uNoise,vWp.xz*.31+vWp.y*.27).x;
 metalnessFactor=vM.y;roughnessFactor=vM.z;
 if(vM.w<-.5){roughnessFactor=.08;vec2 g=fract(vU*vec2(.7,.9));float lit=step(.25,fract(sin(dot(floor(vWp.xz*.13),vec2(12.9,78.2)))*437.));totalEmissiveRadiance+=vec3(1.,.50,.17)*(.10+1.5*uNight)*lit*(.55+.45*smoothstep(0.,.6,g.y));}
 else{float wd=vM.x;vec3 pl=w.rgb*w.rgb;diffuseColor.rgb=mix(diffuseColor.rgb*(.72+.56*n),diffuseColor.rgb*pl*3.6*(.75+.5*n),wd);
 float sc=(w2.a-.5)*2.;diffuseColor.rgb*=1.+sc*.55*(1.-wd);roughnessFactor=clamp(roughnessFactor-sc*.35*(1.-wd)+(n-.5)*.2,.12,1.);
 // skis polish whatever faces up on steel and plastic
 float wear=smoothstep(.55,.95,vWn.y)*step(vM.z,.5)*(1.-wd)*step(vM.w,.01);float st=texture2D(uNoise,vec2(vU.y*3.1,vU.x*.13)).x;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.45,.48),wear*smoothstep(.42,.75,st)*.55);roughnessFactor=mix(roughnessFactor,.24,wear*.6);
 float sn=smoothstep(.55,.85,normalize(vWn).y+(n-.5)*.7)*max(vM.w,0.);sn=vM.w>.95?1.:smoothstep(.25,.5,sn);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.90,.93,.96),sn);roughnessFactor=mix(roughnessFactor,.7,sn);metalnessFactor*=1.-sn;}}`,
        );
    }));
  },
  // ---------- jib features ----------
  railMesh(r) {
    const y = r.pts,
      a = y[0],
      G = slab(this, a[2]),
      seed = Math.abs(Math.round(a[0] * 7 + a[2] * 3)),
      foot = (s, top = 0.05) => {
        const q = this.railAt(r, cl(s, 0.02 * r.len, 0.98 * r.len)).p,
          g = this.base(q.x, q.z);
        if (q.y - g < 0.12) return;
        G.bar([[q.x, q.y - top, q.z], [q.x, g - 0.5, q.z]], 0.045, GREY, S.galv, { n: 8 });
        G.cyl(0.07, 0.07, q.x, q.y - top - 0.07, q.y - top - 0.03, q.z, GREY, S.steel, 8, 0);
      };
    if (r.type == "box") {
      G.bar(y, [[-0.3, -0.035], [0.3, -0.035], [0.27, -0.3], [-0.27, -0.3]], NAVY, S.paint);
      G.bar(y, [[-0.27, 0], [0.27, 0], [0.27, -0.035], [-0.27, -0.035]], seed % 2 ? C(0x23262c) : C(0xcfd2d2), S.plast);
      for (const s of [-1, 1]) {
        const e = y.map((p, i) => {
          const q = y[Math.min(i + 1, y.length - 1)],
            o = y[Math.max(i - 1, 0)],
            l = Math.hypot(q[0] - o[0], q[2] - o[2]);
          return [p[0] + ((q[2] - o[2]) / l) * 0.3 * s, p[1] - 0.022, p[2] - ((q[0] - o[0]) / l) * 0.3 * s];
        });
        G.bar(e, 0.028, LIGHT, S.steel, { n: 8 });
      }
      for (let i = 0; i <= 3; i++) foot((i / 3) * r.len, 0.28);
    } else if (r.type == "ledge") {
      G.bar(y, [[-0.42, 0], [0.42, 0], [0.42, -1.5], [-0.42, -1.5]], C(0x7a7c7e), S.conc);
      for (const s of [-1, 1]) {
        const e = y.map((p, i) => {
          const q = y[Math.min(i + 1, y.length - 1)],
            o = y[Math.max(i - 1, 0)],
            l = Math.hypot(q[0] - o[0], q[2] - o[2]);
          return [p[0] + ((q[2] - o[2]) / l) * 0.41 * s, p[1] - 0.012, p[2] - ((q[0] - o[0]) / l) * 0.41 * s];
        });
        G.bar(e, 0.03, GREY, S.steel, { n: 6 });
      }
    } else if (r.type == "log") {
      const n = y.map((p) => [p[0], p[1] - 0.2, p[2]]);
      G.bar(n, 0.2, C(0x8a7460), S.wood, { n: 12 });
      for (let i = 0; i <= 2; i++) foot((0.1 + 0.4 * i) * r.len, 0.3);
    } else if (r.type == "rainbow") {
      // arched ladder: two chords and upright bars
      const lo = y.map((p, i) => {
        const g = this.base(p[0], p[2]);
        return [p[0], Math.max(g - 0.3, p[1] - 0.95), p[2]];
      });
      G.bar(y.map((p) => [p[0], p[1] - 0.055, p[2]]), 0.055, NAVY, S.paint, { n: 12 });
      G.bar(lo, 0.04, NAVY, S.paint, { n: 8 });
      const n = Math.round(r.len / 0.62);
      for (let i = 1; i < n; i++) {
        const t = (i / n) * (y.length - 1),
          j = Math.min(t | 0, y.length - 2),
          f = t - j,
          m = (A) => [0, 1, 2].map((k) => A[j][k] + (A[j + 1][k] - A[j][k]) * f);
        G.bar([m(y), m(lo)], 0.024, NAVY, S.paint, { n: 6, cap: 0 });
      }
    } else if ((/kink|flatdown|up/.test(r.type) && seed % 3) || r.type == "s") {
      // sheet panel rail: a closed steel box that disappears into the snow
      G.bar(y.map((p) => [p[0], p[1] - 0.05, p[2]]), 0.05, seed % 2 ? LIGHT : GREY, S.steel, { n: 12 });
      G.bar(y, [[-0.05, -0.06], [0.05, -0.06], [0.16, -1.3], [-0.16, -1.3]], seed % 2 ? NAVY : BLACK, S.paint);
    } else {
      G.bar(y.map((p) => [p[0], p[1] - 0.055, p[2]]), 0.055, BLACK, S.paint, { n: 12 });
      // the ends turn down into the snow
      for (const [p, q] of [
        [y[0], y[1]],
        [y[y.length - 1], y[y.length - 2]],
      ]) {
        const d = V(p[0] - q[0], 0, p[2] - q[2]).normalize(),
          Y = p[1] - 0.055;
        G.bar(
          [0, 0.4, 0.8, 1.2, 1.57].map((t) => [p[0] + d.x * Math.sin(t) * 0.26, Y - (1 - Math.cos(t)) * 0.26, p[2] + d.z * Math.sin(t) * 0.26]).concat([[p[0] + d.x * 0.26, Y - 1.4, p[2] + d.z * 0.26]]),
          0.055, BLACK, S.paint, { n: 12 },
        );
      }
      const n = Math.max(2, Math.round(r.len / 3.6));
      for (let i = 1; i < n; i++) foot((i / n) * r.len, 0.08);
    }
  },
  stairMesh(e) {
    const n = Math.round(e.h / 0.17),
      G = slab(this, e.z),
      y0 = this.base(e.x, e.z),
      y1 = this.base(e.x, e.z + e.len);
    for (let i = 0; i < n; i++) {
      const z = e.z + ((i + 0.5) / n) * e.len,
        y = y0 + ((y1 - y0) * (i + 1)) / n + 0.1;
      G.box(e.w - 1, 0.5, e.len / n + 0.02, e.x, y - 0.25, z, C(0x7d7f80), S.conc, { b: 0.015 });
    }
  },
  // ---------- floodlight masts ----------
  buildMasts() {
    this.lampP = [];
    this.lampH = null;
    const L = this.park.lamps || [];
    if (!L.length) return;
    const street = this.park.stairRails,
      foc = [...this.park.sc.filter((e) => e.k == "jump" || e.k == "pipe"), ...this.park.rails],
      P = [],
      N = [],
      UV = [],
      I = [];
    for (const [x, z] of L) {
      const G = slab(this, z),
        y = this.base(x, z);
      let b = 1e9,
        f = null;
      for (const e of foc) {
        const ez = e.k == "pipe" ? cl(z, e.z0, e.z1) : e.z + (e.T || e.L || 0) * 0.5,
          d = Math.hypot(e.x - x, ez - z);
        if (d < b && d > 3) {
          b = d;
          f = [e.x - x, ez - z];
        }
      }
      if (!f || street) f = [-Math.sign(x) || 1, 0];
      const a = Math.atan2(f[0], f[1]),
        h = street ? 5.6 : 11.5 + ((x * 7 + z * 3) & 3) * 0.6;
      G.M = new T.Matrix4().makeRotationY(a).setPosition(x, y, z);
      if (street) {
        G.cyl(0.09, 0.06, 0, -0.6, h, 0, BLACK, S.paint, 10);
        G.bar([[0, h - 0.05, 0], [0, h + 0.22, 0.35], [0, h + 0.25, 0.95]], 0.035, BLACK, S.paint, { n: 8 });
        G.box(0.26, 0.09, 0.62, 0, h + 0.24, 1.15, BLACK, S.paint);
      } else {
        // stepped tube: thick lower half, collar, thin top
        G.cyl(0.17, 0.155, 0, -0.8, h * 0.52, 0, GREY, S.galv, 14);
        G.cyl(0.19, 0.19, 0, h * 0.52 - 0.12, h * 0.52 + 0.06, 0, GREY, S.galv, 14);
        G.cyl(0.115, 0.1, 0, h * 0.52, h + 0.25, 0, GREY, S.galv, 12);
        G.box(3.5, 0.11, 0.11, 0, h, 0.1, GREY, S.galv);
        G.bar([[-1.1, h, 0.08], [0, h - 0.75, 0.05]], 0.028, GREY, S.galv, { n: 6 });
        G.bar([[1.1, h, 0.08], [0, h - 0.75, 0.05]], 0.028, GREY, S.galv, { n: 6 });
        G.box(0.34, 0.5, 0.2, 0, 2.95, 0.22, LIGHT, S.galv, { b: 0.02 });
        for (let i = 0; i < 9; i++) G.box(0.3, 0.025, 0.025, 0, 3.6 + i * 0.36, -0.2, GREY, S.galv, { b: 0 });
        // crash pad: four foam panels strapped round the tube
        for (let i = 0; i < 4; i++) {
          const q = (i * Math.PI) / 2 + 0.785;
          G.box(0.5, 2.05, 0.16, Math.sin(q) * 0.27, 0.95, Math.cos(q) * 0.27, RED, S.pad, { r: [0, q, 0], b: 0.05 });
        }
        for (const s of [0.45, 1.5]) G.cyl(0.375, 0.375, 0, s, s + 0.06, 0, C(0x22100e), S.dark, 12, 0);
      }
      const n = street ? 1 : 4;
      for (let i = 0; i < n; i++) {
        const px = street ? 0 : -1.38 + i * 0.92,
          py = street ? h + 0.185 : h + 0.02,
          pz = street ? 1.15 : 0.3,
          tl = street ? 1.571 : 0.62,
          R = new T.Matrix4().makeRotationX(tl).setPosition(px, py, pz),
          M = G.M.clone();
        if (!street) {
          G.M = M.clone().multiply(R);
          G.box(0.72, 0.5, 0.1, 0, 0, 0, BLACK, S.paint, { b: 0.02 });
          for (let k = 0; k < 5; k++) G.box(0.62, 0.035, 0.07, 0, -0.19 + k * 0.095, -0.08, GREY, S.galv, { b: 0 });
          G.box(0.05, 0.28, 0.2, 0, 0.0, -0.14, GREY, S.galv, { b: 0 });
          G.M = M;
        }
        const w = street ? 0.11 : 0.32,
          e = street ? 0.27 : 0.21,
          k = P.length / 3,
          Q = M.clone().multiply(R);
        for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          const q = V(u * w, v * e, 0.054).applyMatrix4(Q),
            nn = V(0, 0, 1).transformDirection(Q);
          P.push(q.x, q.y, q.z);
          N.push(nn.x, nn.y, nn.z);
          UV.push((u * 0.5 + 0.5) * (street ? 2 : 6), (v * 0.5 + 0.5) * 4);
        }
        I.push(k, k + 1, k + 2, k, k + 2, k + 3);
      }
      const hd = V(0, h - 0.2, 0.7).applyMatrix4(G.M);
      this.lampP.push(hd);
      G.M = null;
      this.mark(x, z, 3);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(N, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(UV, 2));
    g.setIndex(I);
    this.lampH = new T.Mesh(
      g,
      fx(new T.MeshStandardMaterial({ color: 0x9fa6ac, roughness: 0.25, emissive: 0xffe2bd, emissiveIntensity: 0, defines: { USE_UV: "" } }), (s) => {
        s.fragmentShader = s.fragmentShader.replace(
          "#include <emissivemap_fragment>",
          "{vec2 q=abs(fract(vUv)-.5);float c=smoothstep(.47,.40,max(q.x,q.y));diffuseColor.rgb*=.25+.75*c;totalEmissiveRadiance*=.12+.88*c;}",
        );
      }),
    );
    this.lampH.frustumCulled = false;
    this.g.add(this.lampH);
  },
  // ---------- lifts ----------
  towerMesh(t) {
    const [x, g, z, H, yaw, drag] = t,
      G = slab(this, z);
    G.M = new T.Matrix4().makeRotationY(yaw).setPosition(x, g, z);
    const sheave = (X, Y, n, sg) => {
      const l = n * 0.42;
      G.box(0.09, 0.16, l, X + 0.13, Y, 0, GREY, S.galv, { b: 0.01 });
      for (let i = 0; i < n; i++) {
        const q = (i - (n - 1) / 2) * 0.42;
        G.wheel(0.17, 0.09, X, Y - sg * 0.12, q, BLACK, S.dark, 10);
        G.wheel(0.06, 0.13, X, Y - sg * 0.12, q, LIGHT, S.galv, 6);
      }
    };
    const ladder = (X, Z, y0, y1) => {
      for (const s of [-0.17, 0.17]) G.bar([[X, y0, Z + s], [X, y1, Z + s]], 0.018, GREY, S.galv, { n: 5, cap: 0 });
      for (let y = y0 + 0.2; y < y1; y += 0.34) G.box(0.022, 0.022, 0.34, X, y, Z, GREY, S.galv, { b: 0 });
    };
    if (drag) {
      // portal frame
      for (const s of [-1, 1]) {
        G.box(0.24, H + 1.4, 0.24, s * 2.75, (H + 0.15) / 2 - 0.55, 0, GREY, S.galv, { b: 0.02, rot: 1 });
        G.box(0.5, 0.06, 0.5, s * 2.75, 0.02, 0, GREY, S.galv, { b: 0.01 });
        G.bar([[s * 2.7, H - 1.1, 0], [s * 1.7, H + 0.05, 0]], 0.05, GREY, S.galv, { n: 6 });
        sheave(s * 2.2, H - 0.05, 3, -1);
        G.box(0.52, 1.7, 0.52, s * 2.75, 0.75, 0, RED, S.pad, { b: 0.07 });
      }
      G.box(6, 0.26, 0.22, 0, H + 0.24, 0, GREY, S.galv, { b: 0.02 });
      ladder(2.95, 0, 1.6, H + 0.1);
    } else {
      G.cyl(0.36, 0.27, 0, -1.2, H - 0.25, 0, GREY, S.galv, 16);
      for (const y of [H * 0.48]) G.cyl(0.36, 0.36, 0, y - 0.07, y + 0.07, 0, GREY, S.galv, 16);
      G.cyl(0.6, 0.6, 0, -0.6, 0.04, 0, C(0x77797a), S.conc, 14);
      ladder(0, -0.44, 2.4, H - 0.4);
      // tapered cross arm in two halves, wheels under the rope on both sides
      for (const s of [-1, 1]) {
        G.bar([[0, H - 0.05, 0], [s * 2.75, H + 0.12, 0]], [[-0.15, 0.17], [0.15, 0.17], [0.15, -0.17], [-0.15, -0.17]], GREY, S.galv);
        G.box(0.5, 0.42, 0.5, s * 0.2, H - 0.1, 0, GREY, S.galv, { b: 0.03 });
        sheave(s * 2.2, H - 0.16, 6, 1);
        G.box(0.5, 0.03, 2.5, s * 2.72, H - 0.42, 0, LIGHT, S.galv, { b: 0 });
        for (const k of [-1.2, 0, 1.2]) G.box(0.03, 0.95, 0.03, s * 2.95, H + 0.05, k, C(0xc79a1c), S.paint, { b: 0 });
        G.box(0.03, 0.03, 2.45, s * 2.95, H + 0.52, 0, C(0xc79a1c), S.paint, { b: 0 });
      }
      for (let i = 0; i < 6; i++) {
        const q = (i * Math.PI) / 3;
        G.box(0.44, 2.05, 0.15, Math.sin(q) * 0.44, 0.95, Math.cos(q) * 0.44, RED, S.pad, { r: [0, q, 0], b: 0.05 });
      }
    }
    G.M = null;
  },
  // bull wheel and frame where a lift turns round
  terminalMesh(x, z, yaw, h, drag) {
    const G = slab(this, z),
      y = this.base(x, z);
    G.M = new T.Matrix4().makeRotationY(yaw).setPosition(x, y, z);
    const r = drag ? 1.9 : 2.1;
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * 6.2832,
        b = ((i + 1) / 20) * 6.2832;
      G.bar([[Math.sin(a) * r, h, Math.cos(a) * r], [Math.sin(b) * r, h, Math.cos(b) * r]], 0.07, GREY, S.galv, { n: 6, cap: 0 });
    }
    for (let i = 0; i < 3; i++) G.box(r * 2, 0.08, 0.1, 0, h, 0, GREY, S.galv, { r: [0, (i * Math.PI) / 3, 0] });
    G.cyl(0.26, 0.26, 0, -1, h + 0.3, 0, GREY, S.galv, 14);
    G.box(1.5, 0.75, 1.1, 0, h + 0.7, 0, C(0x3b4148), S.paint, { b: 0.05 });
    if (!drag) {
      for (const s of [-1, 1]) for (const k of [-1.7, 1.7]) G.box(0.2, h + 2.4, 0.2, s * 2.9, h / 2 + 0.1, k, GREY, S.galv, { rot: 1 });
      G.box(7, 0.24, 5.4, 0, h + 1.5, 0, C(0x2f353b), S.paint, { b: 0.04 });
      G.box(7.1, 0.34, 5.5, 0, h + 1.78, 0, WHITE, S.snow, { b: 0.14 });
    }
    G.M = null;
  },
  buildLiftMeshes(tw, line) {
    const mat = this.builtMat();
    for (const t of tw) this.towerMesh(t);
    for (const l of this.lf.concat(this.tl))
      for (const [i, j] of [[0, 1], [l.path.length - 1, l.path.length - 2]]) {
        const a = l.path[i],
          b = l.path[j];
        this.terminalMesh(a.x, a.z, Math.atan2(b.x - a.x, b.z - a.z), a.y - this.base(a.x, a.z), this.tl.includes(l));
      }
    const lg = new T.BufferGeometry();
    lg.setAttribute("position", new T.Float32BufferAttribute(line, 3));
    const lm = new T.LineSegments(lg, fx(new T.LineBasicMaterial({ color: 0x1a1d20 })));
    lm.frustumCulled = false;
    this.g.add(lm);
    const inst = (G, n) => {
      const g = G.mesh(mat).geometry,
        m = new T.InstancedMesh(g, mat, Math.max(1, n));
      m.frustumCulled = false;
      m.castShadow = true;
      this.g.add(m);
      return m;
    };
    // four-seat chair. grip at the origin, seat 2.6 m below
    const ch = new Geo();
    ch.box(0.16, 0.2, 0.42, 0, 0.02, 0, GREY, S.galv, { b: 0.02 });
    ch.bar([[0, -0.05, 0], [0, -0.55, -0.16], [0, -1.05, -0.2], [0, -1.4, -0.06]], 0.045, LIGHT, S.galv, { n: 8 });
    ch.bar([[-1.24, -2.68, 0.38], [-1.24, -2.62, -0.1], [-1.24, -2.05, -0.3], [-1.24, -1.52, -0.22], [-1.1, -1.4, -0.1], [0, -1.38, -0.06], [1.1, -1.4, -0.1], [1.24, -1.52, -0.22], [1.24, -2.05, -0.3], [1.24, -2.62, -0.1], [1.24, -2.68, 0.38]], 0.032, LIGHT, S.galv, { n: 7 });
    for (let i = 0; i < 4; i++) {
      const X = -0.9 + i * 0.6;
      ch.box(0.55, 0.07, 0.5, X, -2.6, 0.12, BLACK, S.pad, { b: 0.025, r: [0.08, 0, 0] });
      ch.box(0.55, 0.52, 0.06, X, -2.28, -0.19, BLACK, S.pad, { b: 0.025, r: [-0.16, 0, 0] });
    }
    ch.bar([[-1.24, -1.75, -0.26], [-1.3, -1.7, 0.35], [-1.2, -2.05, 0.62], [1.2, -2.05, 0.62], [1.3, -1.7, 0.35], [1.24, -1.75, -0.26]], 0.024, LIGHT, S.galv, { n: 6 });
    for (const X of [-0.6, 0.6]) {
      ch.bar([[X, -2.05, 0.62], [X, -2.95, 0.6]], 0.02, LIGHT, S.galv, { n: 6 });
      ch.bar([[X - 0.36, -2.95, 0.6], [X + 0.36, -2.95, 0.6]], 0.022, LIGHT, S.galv, { n: 6 });
    }
    if (this.tl.length) {
      const tb = new Geo(),
        Y = C(0xd9a406);
      tb.box(0.22, 0.42, 0.3, 0, -0.2, 0, BLACK, S.plast, { b: 0.04 });
      tb.bar([[0, -0.4, 0], [0, -1.9, 0]], 0.009, BLACK, S.dark, { n: 4, cap: 0 });
      tb.bar([[0, -1.9, 0], [0, -3.52, 0]], 0.028, Y, S.paint, { n: 7 });
      tb.bar([[-0.62, -3.52, 0.04], [-0.3, -3.6, 0], [0, -3.62, 0], [0.3, -3.6, 0], [0.62, -3.52, 0.04]], 0.034, BLACK, S.plast, { n: 7 });
      this.tb = inst(tb, this.tl.reduce((a, l) => a + l.n * 2, 0));
    }
    const cab = new Geo();
    cab.box(0.08, 1.9, 0.08, 0, -0.95, 0, GREY, S.galv);
    cab.box(1.75, 0.8, 1.9, 0, -3.35, 0, C(0x9c2a20), S.paint, { b: 0.08 });
    cab.box(1.68, 1.0, 1.82, 0, -2.5, 0, C(0x0c1418), S.glass, { b: 0.05 });
    cab.box(1.8, 0.16, 1.95, 0, -1.95, 0, WHITE, S.snow, { b: 0.05 });
    let nc = 0,
      nh = 0;
    for (const l of this.lf) {
      l.n = Math.min(70, Math.max(1, Math.floor(l.len / l.gap)));
      l.cabin ? (nc += l.n * 2) : (nh += l.n * 2);
    }
    this.cab = inst(cab, nc);
    this.cab.visible = nc > 0;
    this.chr = inst(ch, nh);
    this.chr.visible = nh > 0;
  },
  // ---------- netting ----------
  buildNets() {
    const pos = [],
      uv = [],
      idx = [];
    for (const l of this.park.nets || []) {
      const q = [];
      this.each(l, 1, (x, z) => q.push([x, z]));
      q.push(l[l.length - 1]);
      q.forEach(([x, z], i) => {
        const o = pos.length / 3,
          y = this.base(x, z),
          k = (i % 4) / 4,
          sg = Math.sin(k * Math.PI) * 0.09;
        for (let j = 0; j < 3; j++) {
          const b = Math.sin(j * 1.57) * sg * 1.6;
          pos.push(x + b, y - 0.05 + (j / 2) * (1.55 - sg), z);
          uv.push(i, (j / 2) * 1.6);
        }
        if (i) for (let j = 0; j < 2; j++) idx.push(o - 3 + j, o - 2 + j, o + j, o + j, o - 2 + j, o + 1 + j);
        if (i % 4 == 0 || i == q.length - 1) slab(this, z).bar([[x, y - 0.6, z], [x, y + 1.62, z]], 0.026, C(0xa8261a), S.plast, { n: 6 });
      });
    }
    if (!idx.length) return;
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const a2c = !this.q.L?.ssr,
      m = new T.Mesh(
        g,
        fx(new T.MeshStandardMaterial({ color: 0xc23b22, roughness: 0.8, side: T.DoubleSide, defines: { USE_UV: "" }, alphaToCoverage: a2c, alphaTest: 0.02 }), (s) => {
          s.fragmentShader = s.fragmentShader.replace(
            "#include <map_fragment>",
            "{vec2 k=vec2(vUv.x+vUv.y,vUv.x-vUv.y)*8.,w=fwidth(k)*1.1,q=abs(fract(k)-.5);vec2 l=1.-smoothstep(vec2(.07),vec2(.07)+w,q);float a=max(l.x,l.y);a=mix(a,.30,clamp(max(w.x,w.y)*1.1-.25,0.,1.));float e=step(1.54,vUv.y)+step(vUv.y,.07);diffuseColor.a=max(a,e);diffuseColor.rgb*=mix(1.,.55,e);}",
          );
        }),
      );
    m.frustumCulled = false;
    this.g.add(m);
  },
  // ---------- huts and houses ----------
  buildVillage() {
    this.b.forEach((b, i) => {
      let [x, z, w, d, a, h] = b;
      if (!h) h = Math.min(w, d) > 25 ? 10 : 6.5;
      let lo = 1e9,
        hi = -1e9;
      const c = Math.cos(a),
        s = Math.sin(a);
      for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const g = this.base(x + (u * w * c) / 2 - (v * d * s) / 2, z + (u * w * s) / 2 + (v * d * c) / 2);
        lo = Math.min(lo, g);
        hi = Math.max(hi, g);
      }
      const G = slab(this, z),
        fl = hi + 0.25,
        lng = w >= d,
        W = lng ? w : d,
        D = lng ? d : w,
        rh = Math.min(D * 0.3, 5),
        big = h > 7;
      b.top = fl + h + rh;
      // local frame: x along the ridge, y up from the floor
      G.M = new T.Matrix4().makeRotationY(-a + (lng ? 0 : Math.PI / 2)).setPosition(x, fl, z);
      const wood = [C(0xb39a80), C(0x9a8268), C(0xc4b095), C(0x8a7763)][i % 4],
        X = W / 2,
        Z = D / 2,
        P = (u, y, v) => V(u, y, v),
        bh = big ? Math.min(3.2, h * 0.35) : 0.55;
      G.box(W + 0.12, bh + (fl - lo) + 1, D + 0.12, 0, bh - (bh + fl - lo + 1) / 2, 0, big ? C(0xb9b4a8) : C(0x6f6d69), S.conc, { b: 0.03 });
      const wall = (p, q, y0, y1, r) => G.quad(V(...p).setY(y0), V(...q).setY(y0), V(...q).setY(y1), V(...p).setY(y1), wood, S.wood, i * 0.7, y0, r);
      wall([-X, 0, Z], [X, 0, Z], bh, h, 0);
      wall([X, 0, -Z], [-X, 0, -Z], bh, h, 0);
      for (const e of [-1, 1]) {
        wall([e * X, 0, e * Z], [e * X, 0, -e * Z], bh, h, 0);
        const A = P(e * X, h, e * Z),
          B = P(e * X, h, -e * Z),
          K = P(e * X, h + rh, 0);
        G.quad(A, B, K, K, wood, S.wood, 0, 0, 1);
      }
      for (const u of [-1, 1]) for (const v of [-1, 1]) G.box(0.2, h, 0.2, u * X, h / 2, v * Z, wood.map((q) => q * 0.7), S.wood, { rot: 1 });
      // roof: timber deck, rafters, and a thick rounded slab of snow that overhangs unevenly
      const o = big ? 0.9 : 0.75,
        an = Math.atan2(rh, Z),
        rl = Math.hypot(rh, Z) + o,
        L = W + o * 1.7;
      for (const e of [-1, 1]) {
        const R = [e * an, 0, 0],
          cy = h + rh - (Math.sin(an) * rl) / 2 + 0.06,
          cz = (e * Math.cos(an) * rl) / 2;
        G.box(L, 0.12, rl, 0, cy, cz, C(0x6b5a4a), S.wood, { r: R, b: 0.01 });
        for (let k = 0; k <= Math.round(W / 1.2); k++) G.box(0.1, 0.16, rl - 0.1, -X + (k / Math.round(W / 1.2)) * W, cy - 0.12, cz, C(0x5c4c3e), S.wood, { r: R, b: 0 });
        const n = 14,
          mm = 7,
          q = [];
        for (let k = 0; k <= n; k++)
          for (let j = 0; j <= mm; j++) {
            const f = j / mm,
              u = (k / n - 0.5) * (L + 0.1),
              ed = Math.min(1, (0.5 - Math.abs(k / n - 0.5)) * 9),
              th = (0.42 + 0.1 * Math.sin(u * 1.3 + i) + 0.05 * Math.sin(u * 3.1)) * (0.55 + 0.45 * ed) * Math.sqrt(cl((1.02 - f) * 5)),
              r = f * (rl + 0.14 + 0.07 * Math.sin(u * 2.1 + i * 2)),
              y = h + rh + 0.12 - Math.sin(an) * r + Math.max(th, 0.0) / Math.cos(an) - (f == 1 ? 0.1 : 0);
            q.push(P(u, y, e * Math.cos(an) * r));
          }
        for (let k = 0; k < n; k++)
          for (let j = 0; j < mm; j++) {
            const A = q[k * (mm + 1) + j],
              B = q[(k + 1) * (mm + 1) + j],
              Cc = q[(k + 1) * (mm + 1) + j + 1],
              Dd = q[k * (mm + 1) + j + 1],
              nr = P(0, 1, e * (0.25 + (j / mm) ** 3 * 1.2)).normalize();
            e > 0 ? G.quad(A, Dd, Cc, B, WHITE, S.snow, 0, 0, 0, nr) : G.quad(A, B, Cc, Dd, WHITE, S.snow, 0, 0, 0, nr);
          }
        for (const g of [-1, 1]) for (let j = 0; j < mm; j++) {
          const k = g < 0 ? 0 : n,
            A = q[k * (mm + 1) + j],
            B = q[k * (mm + 1) + j + 1];
          G.quad(A, B, B.clone().add(P(0, -0.45, 0)), A.clone().add(P(0, -0.45, 0)), WHITE, S.snow, 0, 0, 0, P(g, 0.2, 0).normalize());
        }
      }
      // windows, door, chimney
      const win = (px, y, pz, ry, ww, hh) => {
        const M = G.M.clone();
        G.M = M.clone().multiply(new T.Matrix4().makeRotationY(ry).setPosition(px, y, pz));
        G.quad(P(-ww / 2, -hh / 2, 0.02), P(ww / 2, -hh / 2, 0.02), P(ww / 2, hh / 2, 0.02), P(-ww / 2, hh / 2, 0.02), C(0x0d1216), S.glass);
        const t = C(0xd8d2c6);
        for (const e of [-1, 1]) {
          G.box(0.09, hh + 0.18, 0.09, (e * ww) / 2, 0, 0.05, t, S.wood, { rot: 1 });
          G.box(ww + 0.18, 0.09, 0.09, 0, (e * hh) / 2, 0.05, t, S.wood);
        }
        G.box(0.045, hh, 0.05, 0, 0, 0.04, t, S.wood, { b: 0, rot: 1 });
        G.box(ww, 0.045, 0.05, 0, hh * 0.12, 0.04, t, S.wood, { b: 0 });
        G.box(ww + 0.34, 0.1, 0.2, 0, -hh / 2 - 0.08, 0.1, WHITE, S.snow, { b: 0.03 });
        G.M = M;
      };
      const fs = big ? Math.max(2, Math.floor((h - 0.4) / 2.9)) : 1;
      for (let f = 0; f < fs; f++) {
        const y = (big ? 1.75 : 1.75) + f * 2.9,
          n = Math.max(1, Math.floor(W / (big ? 3.1 : 2.8))),
          m = Math.max(1, Math.floor(D / 3.4));
        for (let k = 0; k < n; k++)
          for (const e of [-1, 1]) {
            if (!big && e > 0 && k == n - 1) continue;
            win((k + 0.5 - n / 2) * (W / n), y, e * (Z + 0.01), e > 0 ? 0 : Math.PI, 1.05, big ? 1.35 : 1.0);
          }
        for (let k = 0; k < m; k++) for (const e of [-1, 1]) win(e * (X + 0.01), y, (k + 0.5 - m / 2) * (D / m), (e * Math.PI) / 2, 0.95, big ? 1.35 : 1.0);
      }
      const dx = big ? 0 : X - W / Math.max(1, Math.floor(W / 2.8)) / 2;
      G.box(1.0, 2.05, 0.08, dx, 1.05, Z + 0.05, C(0x6e2f22), S.wood, { rot: 1 });
      for (const e of [-1, 1]) G.box(0.12, 2.2, 0.14, dx + e * 0.56, 1.1, Z + 0.06, wood.map((q) => q * 0.8), S.wood, { rot: 1 });
      G.box(1.3, 0.14, 0.14, dx, 2.2, Z + 0.06, wood.map((q) => q * 0.8), S.wood);
      if (!big) {
        G.box(W, 0.12, 1.9, 0, 0.02, Z + 0.95, C(0xa08a72), S.wood, { b: 0.02 });
        for (let k = 0; k <= 4; k++) G.box(0.09, 1.0, 0.09, -X + (k / 4) * W, 0.55, Z + 1.85, C(0x8a7763), S.wood, { rot: 1 });
        G.box(W * 0.75, 0.07, 0.12, -X + W * 0.375, 1.03, Z + 1.85, C(0x8a7763), S.wood);
      }
      G.box(0.62, rh + 1.1, 0.62, -X * 0.45, h + rh * 0.75, -Z * 0.35, C(0x77736d), S.conc, { b: 0.03 });
      G.box(0.76, 0.24, 0.76, -X * 0.45, h + rh * 1.25 + 0.62, -Z * 0.35, WHITE, S.snow, { b: 0.08 });
      G.M = null;
    });
  },
  // static slabs are rebuilt together: rails can be placed and removed while riding
  buildSlabs() {
    if (this.sgp) {
      this.g.remove(this.sgp);
      this.sgp.traverse((o) => o.geometry?.dispose());
    }
    this.sgp = new T.Group();
    const m = this.builtMat();
    for (const k in this.slabs) {
      const o = this.slabs[k].mesh(m);
      o.castShadow = o.receiveShadow = true;
      this.sgp.add(o);
    }
    this.g.add(this.sgp);
  },
};
