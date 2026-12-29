import * as T from "three";
import { fx, U } from "./world.js";
import { Human, loadHuman } from "./human.js";
const BL = {
  blending: T.CustomBlending,
  blendSrc: T.SrcAlphaFactor,
  blendDst: T.OneMinusSrcAlphaFactor,
  blendSrcAlpha: T.ZeroFactor,
  blendDstAlpha: T.OneFactor,
};
const V = (x, y, z) => new T.Vector3(x, y, z),
  cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
// bones: [name, A, B, hint]
const SX = 0.185,
  HX = 0.095;
const B = [
  ["hips", V(0, 0.9, 0), V(0, 1.12, 0), V(0, 0, 1)],
  ["chest", V(0, 1.12, 0), V(0, 1.46, 0), V(0, 0, 1)],
  ["head", V(0, 1.5, 0), V(0, 1.72, 0), V(0, 0, 1)],
];
for (const s of [1, -1]) {
  B.push(
    ["ua", V(SX * s, 1.42, 0), V((SX + 0.2) * s, 1.21, 0), V(0, 0, 1)],
    ["la", V((SX + 0.2) * s, 1.21, 0), V((SX + 0.385) * s, 1.025, 0.02), V(0, 0, 1)],
    ["ha", V((SX + 0.385) * s, 1.025, 0.02), V((SX + 0.47) * s, 0.94, 0.03), V(0, 0, 1)],
    ["th", V(HX * s, 0.9, 0), V((HX + 0.025) * s, 0.5, 0.02), V(0, 0, 1)],
    ["sh", V((HX + 0.025) * s, 0.5, 0.02), V((HX + 0.03) * s, 0.1, -0.01), V(0, 0, 1)],
  );
}
const basis = (d, h) => {
  const z = d.clone().normalize(),
    x = h.clone().cross(z).normalize(),
    y = z.clone().cross(x);
  return new T.Matrix4().makeBasis(x, y, z);
};
const BM = B.map((b) => basis(b[2].clone().sub(b[1]), b[3]).invert());
// baked by tools/rider.mjs
const GEO = {};
export async function loadRider() {
  await Promise.all([
    loadHuman(),
    ...["boots"].map(async (f) => {
      const b = await (await fetch("data/" + f + ".bin")).arrayBuffer(),
        n = new DataView(b).getUint32(0, true),
        M = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))),
        o = 4 + n,
        G = {};
      for (const m of M) {
        const g = new T.BufferGeometry(),
          q = new Int16Array(b, o + m.p, m.nv * 3),
          P = new Float32Array(q.length);
        for (let i = 0; i < q.length; i++) P[i] = q[i] / 16000;
        g.setAttribute("position", new T.BufferAttribute(P, 3));
        g.setAttribute("normal", new T.BufferAttribute(new Int8Array(b, o + m.no, m.nv * 3), 3, true));
        g.setAttribute("ao", new T.BufferAttribute(new Uint8Array(b, o + m.a, m.nv), 1, true));
        if (m.s != null) {
          g.setAttribute("skinIndex", new T.BufferAttribute(new Uint8Array(b, o + m.s, m.nv * 4), 4));
          g.setAttribute("skinWeight", new T.BufferAttribute(new Uint8Array(b, o + m.w, m.nv * 4), 4, true));
        }
        g.setIndex(new T.BufferAttribute(new Uint16Array(b, o + m.i, m.ni), 1));
        G[m.n] = g;
      }
      GEO[f] = G;
    }),
  ]);
}
export const COL = [
  0x0e0f11, 0x2b2e33, 0x6f7378, 0xe4e2dc, 0x4a3b30, 0xb59468, 0x6a1f22, 0xb8442c, 0xd98a3a, 0xc9a93f, 0x44553a, 0x1f3d33,
  0x2f6a78, 0x1d4fa8, 0x4b3a66, 0xb9857a,
];
// one rider, one cut; the outfits differ in colour only
export const PARTS = {
  gear: ["Skis", "Snowboard"],
  top: ["Panel jacket"],
  pants: ["Snow pants"],
  head: ["Helmet"],
  eye: ["Goggles"],
  skis: ["Black", "White", "Blue", "Slate"],
};
// tc jacket (13 is the original blue), pc trousers, hc helmet, ac goggle lens and strap
export const FITS = [
  { n: "Original", top: 0, tc: 13, ac: 8, pants: 0, pc: 2, head: 0, hc: 0, eye: 0, skis: 0 },
  { n: "Night", top: 0, tc: 1, ac: 13, pants: 0, pc: 0, head: 0, hc: 0, eye: 0, skis: 0 },
  { n: "Pine", top: 0, tc: 11, ac: 9, pants: 0, pc: 5, head: 0, hc: 3, eye: 0, skis: 3 },
  { n: "Rust", top: 0, tc: 7, ac: 12, pants: 0, pc: 1, head: 0, hc: 0, eye: 0, skis: 2 },
  { n: "Chalk", top: 0, tc: 13, ac: 3, pants: 0, pc: 3, head: 0, hc: 3, eye: 0, skis: 1 },
];
// a twin tip: rounded nose and tail, sidecut, rocker, a crowned top, side walls with a steel edge. m = -1 mirrors the graphic
function skiGeo(bd, m = 1) {
  const n = 60,
    L = bd ? 1.56 : 1.78,
    X = [-1, -0.84, -0.42, 0, 0.42, 0.84, 1],
    P = [],
    UV = [],
    I = [],
    S = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n,
      t = u * 0.45 + (0.5 - 0.5 * Math.cos(Math.PI * u)) * 0.55,
      e = Math.abs(t - 0.5) * 2,
      tip = t > 0.5,
      R = (bd ? 0.2 : tip ? 0.17 : 0.13) / L,
      d = Math.min(t, 1 - t),
      w0 = bd ? 0.124 + 0.026 * e * e : 0.047 + (tip ? 0.017 : 0.014) * Math.pow(Math.min(e / 0.8, 1), 2),
      w = w0 * (d < R ? Math.pow(Math.max(0, 1 - Math.pow((R - d) / R, 2.3)), 0.5) : 1) + 0.0004,
      up = Math.max(0, (t - 0.8) / 0.2),
      dn = Math.max(0, (0.18 - t) / 0.18),
      y = 0.17 * Math.pow(up, 2.05) + 0.14 * Math.pow(dn, 2.05) + 0.01 * (1 - Math.min(1, e * e * 1.6));
    S.push({ t, z: (t - 0.47) * L, w, y, h: 0.0145 - 0.0085 * Math.pow(e, 3) });
  }
  const grid = (c, f, flip) => {
    const o = P.length / 3;
    for (const s of S) for (let j = 0; j < c; j++) f(s, j);
    for (let i = 0; i < n; i++)
      for (let j = 0; j < c - 1; j++) {
        const a = o + i * c + j,
          b = a + 1,
          d = a + c,
          e = d + 1;
        flip ? I.push(a, b, d, b, e, d) : I.push(a, d, b, b, d, e);
      }
  };
  grid(7, (s, j) => {
    const x = X[j];
    P.push(x * s.w, s.y + s.h - (Math.abs(x) > 0.9 ? 0.003 : 0), s.z);
    UV.push(0.26 + x * m * 0.21, s.t);
  });
  grid(
    7,
    (s, j) => {
      const x = X[j];
      P.push(x * s.w, s.y, s.z);
      UV.push(0.74 + x * m * 0.21, s.t);
    },
    1,
  );
  for (const k of [1, -1])
    grid(
      3,
      (s, j) => {
        P.push(k * s.w, s.y + [s.h - 0.003, 0.0022, 0][j], s.z);
        UV.push([0.005, 0.014, 0.028][j], s.t);
      },
      k < 0,
    );
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(UV, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  return g;
}
// occlusion, cloth sheen and fine weave shared by every rider material
const RP =
  (sheen, fab, extra = "") =>
  (s) => {
    s.vertexShader = s.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nattribute float ao;varying float vAO;varying vec3 vP;uniform float uFlap,uTime;",
      )
      .replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvAO=ao;vP=position;" +
          (fab
            ? "{float m=smoothstep(.98,.80,position.y)*step(.74,position.y)+smoothstep(.34,.12,position.y)*.8+smoothstep(.22,.45,abs(position.x))*.55;transformed+=normal*(sin(position.y*46.+position.x*30.+uTime*31.)+.6*sin(position.y*83.-uTime*47.+position.z*40.))*.0042*uFlap*m;}"
            : ""),
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying float vAO;varying vec3 vP;uniform sampler2D uBump,uNoise;\n" + extra,
      )
      .replace(
        "#include <lights_fragment_end>",
        `#include <lights_fragment_end>
 {float ao=vAO*vAO;reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.62,1.,vAO);reflectedLight.directSpecular*=vAO;float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);reflectedLight.indirectDiffuse+=(diffuseColor.rgb+.03)*fr*${sheen}*ao;}`,
      );
  };
export class Skier {
  constructor(fit = 0, lo = false) {
    const G = GEO.boots;
    this.root = new T.Group();
    this.bones = B.map(() => {
      const b = new T.Bone();
      this.root.add(b);
      return b;
    });
    this.uf = { value: 0 };
    const flap = { value: 0 },
      std = (c, r = 0.5, m = 0, sh = ".25") =>
        fx(new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m }), (s) => {
          RP(sh, false)(s);
          s.uniforms.uFlap = flap;
        }),
      pl = (c, r = 0.5, m = 0) => fx(new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m }));
    this.accent = std(0xffffff, 0.55);
    this.acc2 = pl(0xffffff, 0.35);
    const add = (par, g, m, x = 0, y = 0, z = 0) => {
      const o = new T.Mesh(g, m);
      o.position.set(x, y, z);
      o.castShadow = true;
      o.receiveShadow = true;
      par.add(o);
      return o;
    };
    const hd = (this.head = new T.Group());
    this.root.add(hd);
    const blk = std(0x121316, 0.55),
      blk2 = pl(0x121316, 0.5);
    // the hat that a fall can knock off belongs to the old riders; helmets stay on
    this.hm = { beanie: new T.Mesh(new T.BufferGeometry(), blk) };
    // skis, boots, bindings
    this.flex = { value: new T.Vector2() };
    this.fv = new T.Vector2();
    this.skis = [];
    this.boots = [];
    this.skP = [];
    this.bdP = [];
    const cv = document.createElement("canvas");
    cv.width = 512;
    cv.height = 2048;
    this.cv = cv;
    this.skTex = new T.CanvasTexture(cv);
    this.skTex.colorSpace = T.SRGBColorSpace;
    this.skTex.anisotropy = 16;
    this.flex = { value: new T.Vector2() };
    this.fv = new T.Vector2();
    const sk = fx(new T.MeshStandardMaterial({ map: this.skTex, roughness: 0.42 }), (s) => {
        s.uniforms.uFx = this.flex;
        s.vertexShader = s.vertexShader
          .replace("#include <common>", "#include <common>\nuniform vec2 uFx;")
          .replace(
            "#include <begin_vertex>",
            "#include <begin_vertex>\n{float a=max(abs(position.z)-.16,0.);transformed.y+=(position.z>0.?uFx.x:uFx.y)*a*a;}",
          );
      }),
      bg = skiGeo(1),
      sg = [skiGeo(0, 1), skiGeo(0, -1)],
      boot = (this.boot = std(0x23262b, 0.34)),
      bk = std(0xc3c8cd, 0.28, 0.95),
      bk2 = pl(0xb8bdc2, 0.3, 0.9);
    for (const s of [1, -1]) {
      const g = new T.Group();
      this.root.add(g);
      const n0 = g.children.length;
      add(g, sg[s > 0 ? 0 : 1], sk);
      add(g, new T.BoxGeometry(0.062, 0.016, 0.34), blk2, 0, 0.026, -0.01);
      add(g, new T.CapsuleGeometry(0.019, 0.03, 6, 12).rotateZ(Math.PI / 2), this.acc2, 0, 0.052, 0.18);
      add(g, new T.BoxGeometry(0.046, 0.03, 0.06), blk2, 0, 0.04, 0.196);
      add(g, new T.BoxGeometry(0.05, 0.026, 0.05), bk2, 0, 0.066, 0.15);
      add(g, new T.CapsuleGeometry(0.024, 0.018, 6, 12).rotateZ(Math.PI / 2), this.acc2, 0, 0.076, -0.188);
      add(g, new T.BoxGeometry(0.046, 0.05, 0.058), blk2, 0, 0.046, -0.196);
      add(g, new T.BoxGeometry(0.03, 0.018, 0.085), blk2, 0, 0.102, -0.205).rotation.x = 0.35;
      for (let k = n0; k < g.children.length; k++) this.skP.push(g.children[k]);
      if (s > 0) {
        this.bdP.push(add(g, bg, sk));
        for (const e of [-1, 1]) {
          this.bdP.push(add(g, new T.BoxGeometry(0.2, 0.022, 0.14), blk2, 0, 0.036, e * 0.25));
          const h = add(g, new T.TorusGeometry(0.085, 0.012, 6, 14, Math.PI * 1.15), blk2, 0.055, 0.12, e * 0.25);
          h.rotation.set(0, Math.PI / 2, 0.2);
          this.bdP.push(h);
        }
      }
      const bt = new T.Group();
      this.root.add(bt);
      add(bt, G.shell, boot);
      add(bt, G.sole, blk);
      add(bt, G.buckle, bk);
      this.boots.push(bt);
      this.skis.push(g);
    }
    this.poles = [1, -1].map(() => {
      const g = new T.Group();
      this.root.add(g);
      add(g, new T.CylinderGeometry(0.008, 0.005, 1.12, 8).translate(0, -0.5, 0), bk2);
      add(g, new T.CylinderGeometry(0.015, 0.013, 0.13, 10), blk2, 0, 0.02, 0);
      add(g, new T.CylinderGeometry(0.043, 0.03, 0.012, 14), this.acc2, 0, -0.97, 0);
      return g;
    });
    this.pose = null;
    this.human = new Human(this, lo);
    this.human.u.uFl = this.uf;
    this.setFit(fit);
    this.hv = [V(0, 0, 0), V(0, 0, 0)];
  }
  setFit(l) {
    this.bd = l.gear == 1;
    for (const o of this.skP) o.visible = !this.bd;
    for (const o of this.bdP) o.visible = this.bd;
    for (const o of this.poles) o.visible = !this.bd;
    const c = (i) => new T.Color(COL[i] ?? COL[0]),
      h = this.human,
      j = c(l.tc);
    // the original blue keeps its own texture; other colours replace only the blue panels
    h.u.cJ.value.set(j.r, j.g, j.b, l.tc == 13 ? 0 : 1);
    h.u.cP.value.copy(c(l.pc));
    h.mat.helmet.color.copy(c(l.hc));
    h.mat.lens.color.copy(c(l.ac)).lerp(new T.Color(0xffffff), 0.12);
    h.u.cS.value.copy(l.tc == 13 ? new T.Color(0x1d4fa8) : j);
    h.mat.strap.color.set(l.hc == 3 ? 0x17181b : 0xdfdcd4);
    this.acc2.color.set(0x2a2d32);
    // top sheet on the left half of the canvas, base on the right, side wall and steel edge in the first columns
    const x = this.cv.getContext("2d"),
      H = 2048,
      [top, blk, lin, bs, bb] = [
        ["#141518", "#e6e3da", "#1d4fa8", "#e6e3da", "#141518"],
        ["#e9e7e0", "#17181b", "#8d9298", "#17181b", "#e9e7e0"],
        ["#1b4796", "#e6e3da", "#101114", "#101114", "#1b4796"],
        ["#4b5058", "#16171a", "#d98a3a", "#16171a", "#4b5058"],
      ][l.skis] || ["#141518", "#e6e3da", "#1d4fa8", "#e6e3da", "#141518"],
      para = (c, x0, x1, y0, y1, sl) => {
        x.fillStyle = c;
        x.beginPath();
        x.moveTo(x0, y0 + sl);
        x.lineTo(x1, y0 - sl);
        x.lineTo(x1, y1 - sl);
        x.lineTo(x0, y1 + sl);
        x.fill();
      };
    x.fillStyle = top;
    x.fillRect(0, 0, 256, H);
    x.save();
    x.beginPath();
    x.rect(20, 0, 236, H);
    x.clip();
    para(blk, 0, 256, 150, 560, 70);
    para(lin, 0, 256, 590, 612, 70);
    para(lin, 0, 256, 1600, 1622, 70);
    para(blk, 0, 256, 1650, 1790, 70);
    x.restore();
    x.fillStyle = bs;
    x.fillRect(256, 0, 256, H);
    para(bb, 256, 512, 420, 980, 120);
    para(lin, 256, 512, 1030, 1110, 120);
    para(bb, 256, 512, 1500, 1720, 120);
    x.fillStyle = "#0b0b0d";
    x.fillRect(0, 0, 8, H);
    x.fillStyle = "#a9afb5";
    x.fillRect(8, 0, 12, H);
    this.skTex.needsUpdate = true;
  }
  // pose: flat parameter array, damped toward target
  static P(o = {}) {
    return {
      by: 0,
      abs: 0,
      c: 0.25,
      fw: 0.4,
      lx: 0,
      tw: 0,
      hx: 0,
      hz: 0,
      head: 0,
      hy: 0,
      L: [0.4, 0.92, 0.34],
      R: [-0.4, 0.92, 0.34],
      sl: [0.15, 0, 0, 0, 0, 0],
      sr: [-0.15, 0, 0, 0, 0, 0],
      pl: [0.18, -0.55, -0.8],
      pr: [-0.18, -0.55, -0.8],
      ...o,
    };
  }
  // legs track tightly; arms, shoulders and head follow on springs, so they lag and swing
  // a pose marked raw is already in motion (src/motion.js) and is shown as it is
  set(t, k, dt = 1 / 60) {
    if (t.raw) {
      this.pose = t;
      return this.apply(t);
    }
    const f = this.pose || (this.pose = JSON.parse(JSON.stringify(t))),
      v = this.pv || (this.pv = {}),
      n = Math.max(1, Math.ceil(dt * 120)),
      h = dt / n;
    const sp = (o, q, tg, w, z) => {
      const id = q.id;
      let x = o[q.k],
        s = v[id] || 0;
      for (let i = 0; i < n; i++) {
        s += ((tg - x) * w * w - 2 * z * w * s) * h;
        x += s * h;
      }
      v[id] = s;
      o[q.k] = x;
    };
    for (const q in t) {
      const S =
        q == "L" || q == "R"
          ? [15, 0.52]
          : q == "tw" || q == "head"
            ? [13, 0.62]
            : q == "pl" || q == "pr"
              ? [12, 0.45]
              : q == "lx" || q == "fw" || q == "hx"
                ? [17, 0.72]
                : null;
      if (q == "abs") {
        f.abs = t.abs;
        continue;
      }
      if (typeof t[q] == "number") {
        if (f[q] === undefined) f[q] = t[q];
        S ? sp(f, { k: q, id: q }, t[q], ...S) : (f[q] += (t[q] - f[q]) * k);
      } else if (t[q].length)
        for (let i = 0; i < t[q].length; i++)
          S ? sp(f[q], { k: i, id: q + i }, t[q][i], ...S) : (f[q][i] += (t[q][i] - f[q][i]) * k);
    }
    this.apply(f);
  }
  bend(a, b, dt) {
    const f = this.flex.value,
      v = this.fv,
      n = Math.max(1, Math.ceil(dt * 240)),
      h = dt / n;
    for (let i = 0; i < n; i++) {
      v.x += ((a - f.x) * 1500 - v.x * 17) * h;
      v.y += ((b - f.y) * 1500 - v.y * 17) * h;
      f.x += v.x * h;
      f.y += v.y * h;
    }
    f.x = cl(f.x, -0.25, 0.55);
    f.y = cl(f.y, -0.25, 0.55);
  }
  kick(y, z = 0) {
    const v = this.pv;
    if (!v) return;
    v.L1 = (v.L1 || 0) + y;
    v.R1 = (v.R1 || 0) + y;
    v.L2 = (v.L2 || 0) + z;
    v.R2 = (v.R2 || 0) + z;
    v.fw = (v.fw || 0) - y * 0.35;
    v.pl1 = (v.pl1 || 0) + y;
    v.pr1 = (v.pr1 || 0) + y;
  }
  bone(i, a, d, h) {
    const b = this.bones[i];
    b.position.copy(a);
    b.quaternion.setFromRotationMatrix(basis(d, h).multiply(BM[i]));
  }
  ik(a, t, l1, l2, pole) {
    const d = t.clone().sub(a);
    let l = d.length();
    const m = (l1 + l2) * 0.998;
    if (l > m) {
      d.multiplyScalar(m / l);
      l = m;
      t = a.clone().add(d);
    }
    const n = d.clone().divideScalar(l || 1),
      x = (l1 * l1 - l2 * l2 + l * l) / (2 * l),
      h = Math.sqrt(Math.max(0, l1 * l1 - x * x)),
      p = pole.clone().addScaledVector(n, -pole.dot(n)).normalize();
    return [a.clone().addScaledVector(n, x).addScaledVector(p, h), t, p];
  }
  parts() {
    return this._p || (this._p = [...this.bones, this.head, ...this.skis, ...this.boots, ...this.poles]);
  }
  // world positions of the 21 ragdoll points in the current pose
  points() {
    this.root.updateMatrixWorld(true);
    const W = (v) => v.applyMatrix4(this.root.matrixWorld),
      b = (i) => this.bones[i].position.clone(),
      e = (i, l) =>
        V(0, 0, 0)
          .copy(b(i))
          .add(
            B[i][2]
              .clone()
              .sub(B[i][1])
              .multiplyScalar(l || 1)
              .applyQuaternion(this.bones[i].quaternion),
          ),
      o = [];
    o[0] = b(0);
    o[1] = b(2);
    o[2] = e(2, 0.85);
    for (let i = 0; i < 2; i++) {
      const k = 3 + i * 5;
      o[3 + i] = b(k);
      o[5 + i] = b(k + 1);
      o[7 + i] = b(k + 2);
      o[9 + i] = b(k + 3);
      o[11 + i] = b(k + 4);
      const m = this.skis[i].matrix,
        mb = this.boots[i].matrix,
        x = this.bd ? (i ? -0.08 : 0.08) : 0;
      o[13 + i] = V(0, 0.17, -0.05).applyMatrix4(mb);
      o[15 + i] = V(0, 0.09, 0.115).applyMatrix4(mb);
      o[17 + i * 2] = V(x, 0.06, this.bd ? 0.74 : 0.86).applyMatrix4(m);
      o[18 + i * 2] = V(x, 0.05, this.bd ? -0.74 : -0.8).applyMatrix4(m);
    }
    return o.map(W);
  }
  drive(r) {
    const P = r.p,
      c = P[0],
      L = (i) => P[i].clone().sub(c);
    this.root.position.copy(c);
    this.root.quaternion.identity();
    const H = V(0, 0, 0),
      N = L(1),
      u = N.clone().normalize(),
      sC = L(3).sub(L(4)),
      sH = L(9).sub(L(10)),
      fC = sC.clone().cross(u).normalize(),
      fH = sH.clone().cross(u).normalize();
    this.bone(0, H, u, fH);
    this.bone(1, N.clone().multiplyScalar(0.37), u, fC);
    const hu = L(2).sub(N).normalize();
    this.bone(2, N, hu, fC);
    const x = hu.clone().cross(fC).normalize(),
      f = x.clone().cross(hu);
    this.head.position.copy(N).addScaledVector(hu, 0.012);
    this.head.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, hu, f));
    for (let i = 0; i < 2; i++) {
      const o = 3 + i * 5,
        s = L(3 + i),
        e = L(5 + i),
        h = L(7 + i),
        hp = L(9 + i),
        k = L(11 + i),
        a = L(13 + i),
        t = L(15 + i),
        hint = (d, f) => {
          const n = d.clone().normalize(),
            q = f.clone().addScaledVector(u, 1.7 * n.dot(f));
          return q.addScaledVector(n, -q.dot(n));
        };
      const ud = e.clone().sub(s),
        fd = h.clone().sub(e),
        td = k.clone().sub(hp),
        sd = a.clone().sub(k);
      this.bone(o, s, ud, hint(ud, fC));
      this.bone(o + 1, e, fd, hint(fd, fC));
      this.bone(o + 2, h, fd, hint(fd, fC));
      this.bone(o + 3, hp, td, hint(td, fH));
      this.bone(o + 4, k, sd, hint(sd, fH));
      const bas = (fw, up) => {
        const z = fw.clone().normalize(),
          y = up.clone().addScaledVector(z, -up.dot(z)).normalize(),
          x = y.clone().cross(z);
        return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z));
      };
      const q = bas(t.clone().sub(a).addScaledVector(k.clone().sub(a).normalize(), 0.05), k.clone().sub(a)),
        bt = this.boots[i];
      bt.quaternion.copy(q);
      bt.position.copy(a).sub(V(0, 0.17, -0.05).applyQuaternion(q));
      const g = this.skis[i];
      if (this.bd) {
        const tp = L(17).add(L(19)).multiplyScalar(0.5),
          tl = L(18).add(L(20)).multiplyScalar(0.5),
          up = L(11).add(L(12)).sub(L(13)).sub(L(14));
        g.quaternion.copy(bas(tp.clone().sub(tl), up));
        g.position
          .copy(tp)
          .lerp(tl, 0.5)
          .sub(V(0, 0.05, 0).applyQuaternion(g.quaternion));
      } else if (r.ej[i]) {
        const tp = L(17 + i * 2),
          tl = L(18 + i * 2);
        g.quaternion.copy(bas(tp.clone().sub(tl), V(0, 1, 0)));
        g.position
          .copy(tp)
          .lerp(tl, 0.52)
          .sub(V(0, 0.02, 0).applyQuaternion(g.quaternion));
      } else {
        g.position.copy(bt.position);
        g.quaternion.copy(q);
      }
      g.updateMatrix();
      const pl = this.poles[i];
      pl.position.copy(h).addScaledVector(fd.normalize(), 0.07);
      {
        const pd = V(-r.vel.x, 0, -r.vel.z);
        if (pd.length() < 0.5) pd.copy(fC).negate();
        pd.normalize();
        const gy = r.w.height(P[7 + i].x + pd.x, P[7 + i].z + pd.z) + 0.03 - P[7 + i].y;
        pd.y = Math.max(-0.9, Math.min(0.5, gy));
        pl.quaternion.slerp(new T.Quaternion().setFromUnitVectors(V(0, -1, 0), pd.normalize()), 0.14);
      }
    }
  }
  snap() {
    this.root.updateMatrixWorld(true);
    this.sn = this.parts().map((o) => ({ p: o.getWorldPosition(V(0, 0, 0)), q: o.getWorldQuaternion(new T.Quaternion()) }));
  }
  // after getting up, ease from where the body lay into the new pose
  blend(k, ks = k) {
    if (!this.sn) return;
    this.root.updateMatrixWorld(true);
    const iq = this.root.quaternion.clone().invert(),
      rp = this.root.position;
    const nb = this.bones.length + 1,
      kb = k;
    this.parts().forEach((o, i) => {
      const k = i >= nb && i < nb + 2 ? ks : kb,
        s = this.sn[i],
        lp = s.p.clone().sub(rp).applyQuaternion(iq),
        lq = iq.clone().multiply(s.q);
      o.position.lerpVectors(lp, o.position.clone(), k);
      o.quaternion.copy(lq.slerp(o.quaternion, k));
    });
    if (k >= 1 && ks >= 1) this.sn = null;
  }
  apply(p) {
    const e = new T.Euler(),
      q = new T.Quaternion(),
      bd = this.bd,
      by = new T.Quaternion().setFromAxisAngle(V(0, 1, 0), bd ? -1.28 + (p.by || 0) : 0);
    const skT = [p.sl, p.sr];
    for (let i = 0; i < 2; i++) {
      const s = skT[i],
        g = this.skis[i];
      g.position.set(s[0], s[1], s[2]);
      g.rotation.set(s[3], s[4], s[5], "YXZ");
      g.updateMatrix();
      this.boots[i].position.copy(g.position);
      this.boots[i].quaternion.copy(g.quaternion);
    }
    if (bd) {
      const m = (k) => (p.sl[k] + p.sr[k]) / 2,
        g = this.skis[0];
      g.position.set(0, Math.min(p.sl[1], p.sr[1]) * 0.5 + m(1) * 0.5, m(2));
      g.rotation.set(m(3), m(4), m(5), "YXZ");
      g.updateMatrix();
      this.skis[1].position.copy(g.position);
      this.skis[1].quaternion.copy(g.quaternion);
      this.skis[1].updateMatrix();
      for (let i = 0; i < 2; i++) {
        const b = this.boots[i];
        b.position.copy(V(0, 0.012, i ? -0.25 : 0.25).applyMatrix4(g.matrix));
        b.quaternion.copy(g.quaternion).multiply(q.setFromAxisAngle(V(0, 1, 0), i ? -1.72 : -1.3));
      }
    }
    for (const b of this.boots) b.updateMatrix();
    const H = V(p.hx + p.lx * 0.1, 0.93 - p.c * 0.46 + p.hy, -0.03 - p.c * 0.2 + p.hz).applyQuaternion(by),
      tq = new T.Quaternion().setFromEuler(e.set(p.fw * (bd ? 0.72 : 1), p.tw, p.lx * -0.5, "YXZ")).premultiply(by),
      hq = new T.Quaternion()
        .setFromEuler(e.set(p.fw * 0.55 * (bd ? 0.72 : 1) + (p.hp || 0), p.tw * 0.35 + (p.hw || 0), p.lx * -0.2 + (p.hl || 0), "YXZ"))
        .premultiply(by);
    const up = V(0, 1, 0),
      fz = V(0, 0, 1);
    this.bone(0, H, up.clone().applyQuaternion(hq), fz.clone().applyQuaternion(hq));
    const C = H.clone().add(V(0, 0.22, 0).applyQuaternion(hq));
    this.bone(1, C, up.clone().applyQuaternion(tq), fz.clone().applyQuaternion(tq));
    const N = C.clone().add(V(0, 0.38, 0).applyQuaternion(tq));
    q.setFromEuler(
      e.set(p.fw * 0.32 - 0.08 + (p.hpitch || 0), p.tw * 0.5 + p.head + (bd ? 0.95 : 0), p.lx * -0.2 + (p.hroll || 0), "YXZ"),
    ).premultiply(by);
    this.head.position.copy(N).add(V(0, 0.012, 0.012).applyQuaternion(tq));
    this.head.quaternion.copy(q);
    this.bone(2, N, up.clone().applyQuaternion(q), fz.clone().applyQuaternion(q));
    for (let i = 0; i < 2; i++) {
      const s = i ? -1 : 1,
        o = 3 + i * 5,
        cv = (i ? p.cr : p.cl) || [0, 0, 0],
        ev = (i ? p.er : p.el) || [0, 0, 0];
      const sh = C.clone().add(V(SX * s + cv[0], 0.3 + cv[1], cv[2]).applyQuaternion(tq)),
        [el, ha] = this.ik(
          sh,
          bd && !p.abs ? V(...(i ? p.R : p.L)).applyQuaternion(by) : V(...(i ? p.R : p.L)),
          0.29,
          0.262,
          V(0.75 * s + ev[0], -0.6 + ev[1], -0.55 + ev[2]).applyQuaternion(tq),
        );
      const hi = V(0, -0.4, 1).applyQuaternion(tq);
      this.bone(o, sh, el.clone().sub(sh), hi);
      const fd = ha.clone().sub(el);
      this.bone(o + 1, el, fd, hi);
      this.bone(o + 2, ha, fd, hi);
      this.hv[i].copy(ha);
      const hj = H.clone().add(V(HX * s, 0, 0).applyQuaternion(hq)),
        an = V(0, 0.17, -0.05).applyMatrix4(this.boots[i].matrix),
        kp = V(0.18 * s + ((i ? p.kr : p.kl) || 0), 0.15, 1)
          .applyQuaternion(hq)
          .add(V(0, 0, 0.6).applyQuaternion(this.boots[i].quaternion));
      const [kn, ft] = this.ik(hj, an, 0.401, 0.36, kp);
      const kh = kp.clone();
      this.bone(o + 3, hj, kn.clone().sub(hj), kh);
      this.bone(o + 4, kn, ft.clone().sub(kn), kh);
      const g = this.poles[i],
        pd = V(...(i ? p.pr : p.pl)).normalize();
      g.position.copy(ha).addScaledVector(fd.normalize(), 0.078);
      g.quaternion.setFromUnitVectors(V(0, -1, 0), pd);
    }
  }
}
// ---------- sky ----------
export const skyMat = () =>
  new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: {
      ...U,
      cZ: { value: new T.Color() },
      cM: { value: new T.Color() },
      cC: { value: new T.Color(1, 1, 1) },
      cH: { value: new T.Color() },
      cS: { value: new T.Color() },
      uCl: { value: 0.5 },
      uStar: { value: 0 },
      uDisc: { value: 1 },
    },
    vertexShader:
      "varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",
    fragmentShader: `varying vec3 d;uniform vec3 cZ,cH,cM,cC,cS,uSun;uniform float uCl,uStar,uDisc,uTime;uniform sampler2D uNoise;
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(mix(cH,cM,smoothstep(0.,.26,y)),cZ,smoothstep(.16,.85,y));float s=max(dot(v,uSun),0.);c+=cS*(pow(s,6.)*.16*(1.-y*.5)+pow(s,60.)*.45+pow(s,900.)*2.5+(uStar>0.?0.:smoothstep(.99985,.99993,s)*60.*uDisc));if(uStar>0.){vec3 mx=normalize(cross(uSun,vec3(0.,1.,0.))),my=cross(mx,uSun);vec2 q=vec2(dot(v,mx),dot(v,my))/.034;if(s>.9){float dm=length(q),d2=length(q-vec2(.42,.22));c+=vec3(1.5,1.55,1.7)*smoothstep(1.,.93,dm)*smoothstep(.80,.92,d2)*1.6;}}
if(v.y>.015){vec2 u=v.xz/(v.y+.16);float a=texture2D(uNoise,u*vec2(.115,.040)+uTime*.0011).x,b=texture2D(uNoise,u*vec2(.35,.21)+a*.25+uTime*.001).y,e=texture2D(uNoise,u*.9+b*.3).x;float n=a*.55+b*.32+e*.13;vec2 so=(uSun.xz-v.xz*dot(uSun.xz,v.xz))*.35;float n2=texture2D(uNoise,(u+so)*vec2(.09,.05)+uTime*.0006).x*.62+texture2D(uNoise,(u+so)*vec2(.35,.21)+a*.25+uTime*.001).y*.38;float k=smoothstep(1.-uCl+.02,1.13-uCl*.70,n+.12)*smoothstep(.015,.16,v.y);float shd=exp(-max(n2-.42,0.)*4.2)*(1.-.35*k);vec3 cc=mix(cH*.7+cM*.3,cC,.72)*1.15+cS*pow(s,10.)*.8;cc*=mix(.55,1.18,shd);c=mix(c,cc,k*.9);
if(uStar>0.){vec2 g=v.xz/(1.+v.y)*190.;vec2 id=floor(g);float h=fract(sin(dot(id,vec2(127.1,311.7)))*43758.5);vec2 f=fract(g)-.5;c+=uStar*(1.-k)*step(.965,h)*smoothstep(.22,.0,length(f))*(h-.95)*30.;}}
gl_FragColor=vec4(c,1.);}`,
  });
// ---------- spray, snowfall, tracks ----------
export class Spray {
  constructor(sc, n) {
    this.n = n;
    this.i = 0;
    this.p = new Float32Array(n * 3);
    this.v = new Float32Array(n * 3);
    this.d = new Float32Array(n * 3);
    this.d.fill(0);
    const g = (this.g = new T.BufferGeometry());
    g.setAttribute("position", new T.BufferAttribute(this.p, 3).setUsage(T.DynamicDrawUsage));
    g.setAttribute("dat", new T.BufferAttribute(this.d, 3).setUsage(T.DynamicDrawUsage));
    this.m = new T.Points(
      g,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        ...BL,
        uniforms: {
          ...U,
          uAmb: { value: new T.Color(0.5, 0.6, 0.8) },
          uLit: { value: 1 },
          uAv: { value: 0 },
          uH: { value: 800 },
        },
        vertexShader:
          "attribute vec3 dat;varying float a;varying vec2 r;uniform float uH;varying float vs;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float l=dat.x/max(dat.y,.01);a=l>0.?min(l*1.6,1.)*min((1.-l)*9.,1.):0.;float s=dat.z<.012?.03:dat.z>2.9?dat.z*(1.+(1.-l)*1.1):dat.z*(1.+(1.-l)*2.6);vs=dat.z;gl_PointSize=a>0.?min(uH*s/-m.z,uH*(dat.z>2.9?.75:.28)):0.;a*=min(1.,-m.z*.6);r=vec2(fract(position.x*7.),dat.z*9.);}",
        fragmentShader:
          "varying float a;varying vec2 r;varying float vs;uniform vec3 uSunCol,uAmb;uniform float uLit,uAv;uniform sampler2D uNoise;void main(){vec2 u=gl_PointCoord-.5;float d=length(u)*2.;if(d>1.||a<=0.)discard;float big=smoothstep(.05,.12,vs);float n=texture2D(uNoise,gl_PointCoord*.35+r).x;float k=mix(smoothstep(1.,.2,d),smoothstep(1.,.0,d)*smoothstep(.25,.75,n+.22*(1.-d)),big);if(vs<.012){gl_FragColor=vec4(vec3(14.,5.2,1.1)*a,smoothstep(1.,.1,d)*a);return;}if(uAv>.5&&vs>1.){vec2 q=gl_PointCoord*.42+r;float n1=texture2D(uNoise,q).x,n3=texture2D(uNoise,q+vec2(-.03,.05)).x,e=smoothstep(1.,.45,d+(.5-n1)*.9);if(e<.02)discard;float li=clamp(.50-u.y*.75+(n1-n3)*3.2,0.,1.);gl_FragColor=vec4(mix(uAmb*.62,uAmb*.8+uSunCol*.62,li),e*a*.80);return;}bool sm=vs>1.;vec3 c=(uAmb+uSunCol*uLit*(.36+.22*(.5-u.y)))*(sm?.62:1.);gl_FragColor=vec4(c,k*a*(sm?.20:mix(.95,.42,big)));}",
      }),
    );
    this.m.frustumCulled = false;
    sc.add(this.m);
  }
  emit(x, y, z, vx, vy, vz, l, s) {
    const i = (this.i = (this.i + 1) % this.n),
      k = i * 3;
    this.p[k] = x;
    this.p[k + 1] = y;
    this.p[k + 2] = z;
    this.v[k] = vx;
    this.v[k + 1] = vy;
    this.v[k + 2] = vz;
    this.d[k] = l;
    this.d[k + 1] = l;
    this.d[k + 2] = s;
  }
  update(dt, wind = 0) {
    for (let k = 0; k < this.n * 3; k += 3) {
      if (this.d[k] <= 0) continue;
      this.d[k] -= dt;
      const big = this.d[k + 2] > 0.08,
        dr = Math.exp(-(big ? 2.4 : 0.7) * dt);
      this.v[k] *= dr;
      this.v[k + 2] *= dr;
      this.v[k + 1] = this.v[k + 1] * dr - (this.d[k + 2] > 1 ? -1.5 : big ? 1.6 : 8.5) * dt;
      if (this.d[k + 2] > 1) this.v[k] += wind * 1.4 * dt;
      this.p[k] += this.v[k] * dt;
      this.p[k + 1] += this.v[k + 1] * dt;
      this.p[k + 2] += this.v[k + 2] * dt;
    }
    this.g.attributes.position.needsUpdate = this.g.attributes.dat.needsUpdate = true;
  }
}
export function snowfall(n) {
  const p = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i++) p[i] = Math.random();
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(p, 3));
  const m = new T.Points(
    g,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      ...BL,
      uniforms: {
        ...U,
        uA: { value: 1 },
        uC: { value: new T.Vector3() },
        uCol: { value: new T.Color(1, 1, 1) },
        uH: { value: 800 },
        uV: { value: new T.Vector3() },
      },
      vertexShader:
        "uniform vec3 uC,uV;uniform float uTime,uH;varying float a;void main(){vec3 b=vec3(44.,30.,44.);vec3 q=position*b+vec3(uTime*1.7+sin(uTime+position.z*40.)*.5,-uTime*(1.6+position.x*1.4),sin(uTime*.7+position.x*50.)*.6);q=mod(q-uC,b)-b*.5+uC;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uH*.035/-m.z,1.,14.);a=smoothstep(22.,9.,-m.z)*smoothstep(.4,1.6,-m.z);}",
      fragmentShader:
        "varying float a;uniform vec3 uCol;uniform float uA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(uCol,uA*a*.85*smoothstep(1.,.2,d));}",
    }),
  );
  m.frustumCulled = false;
  return m;
}
export class Track {
  constructor(sc, n = 1400) {
    this.n = n;
    this.i = 0;
    this.p = new Float32Array(n * 6);
    this.a = new Float32Array(n * 4);
    const I = [];
    for (let i = 0; i < n - 1; i++) {
      const a = i * 2;
      I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    const g = (this.g = new T.BufferGeometry());
    g.setAttribute("position", new T.BufferAttribute(this.p, 3).setUsage(T.DynamicDrawUsage));
    g.setAttribute("q", new T.BufferAttribute(this.a, 2).setUsage(T.DynamicDrawUsage));
    g.setIndex(I);
    this.m = new T.Mesh(
      g,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        ...BL,
        side: T.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -3,
        uniforms: { ...U, uD: { value: new T.Color(0.42, 0.56, 0.8) } },
        vertexShader:
          "attribute vec2 q;varying vec2 v;varying float d;varying vec3 w;void main(){v=q;w=position;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}",
        fragmentShader: `varying vec2 v;varying float d;varying vec3 w;uniform vec3 uD,uSunCol,uSun;uniform sampler2D uMask,uNoise;uniform float uS;void main(){float x=v.x*2.-1.,e=abs(x);vec3 sx=normalize(dFdx(w)*dFdx(v.x)+dFdy(w)*dFdy(v.x)+vec3(1e-6));vec3 up=normalize(cross(dFdx(w),dFdy(w)));if(up.y<0.)up=-up;
 float wall=smoothstep(.40,.62,e)*smoothstep(.80,.62,e),berm=smoothstep(.72,.86,e)*smoothstep(1.,.88,e);float sl=sign(x)*(wall*1.5-smoothstep(.88,1.,e)*berm*1.6+smoothstep(.86,.74,e)*berm*.7);float n=texture2D(uNoise,w.xz*1.3).y-.5;vec3 nn=normalize(up-sx*sl+vec3(n,0.,n)*.35);
 float bk=texture2D(uMask,w.xz/uS+.5).a,df=max(dot(nn,uSun),0.)*bk,in1=1.-smoothstep(.40,.72,e);vec3 c=uD*(.62-.16*in1)+uSunCol*vec3(.93,.95,.97)*df*(.92-.10*in1);float al=clamp(v.y,0.,1.)*(1.-smoothstep(80.,200.,d))*smoothstep(1.,.90,e);gl_FragColor=vec4(c,al*.88);}`,
      }),
    );
    this.m.frustumCulled = false;
    this.m.renderOrder = 1;
    sc.add(this.m);
  }
  add(x, y, z, sx, sy, sz, w, al) {
    const i = this.i,
      k = i * 6;
    this.p.set([x + sx * w, y + sy * w, z + sz * w, x - sx * w, y - sy * w, z - sz * w], k);
    this.a.set([0, al, 1, al], i * 4);
    const j = (i + 1) % this.n;
    this.p.set(this.p.subarray(k, k + 6), j * 6);
    this.a[j * 4 + 1] = this.a[j * 4 + 3] = 0;
    this.a[j * 4 + 2] = 1;
    this.i = j == this.n - 1 ? 0 : j;
    if (this.i == 0) {
      this.a[1] = this.a[3] = 0;
    }
    this.g.attributes.position.needsUpdate = this.g.attributes.q.needsUpdate = true;
  }
  reset() {
    this.a.fill(0);
    this.p.fill(0);
    this.g.attributes.q.needsUpdate = true;
  }
}
