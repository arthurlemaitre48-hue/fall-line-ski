// Forest and rock, from scanned sources (see web/CREDITS.txt). Trees have three levels: branch cards near the
// rider, fewer cards further out, and sixteen-view impostors with normals for the rest of the valley.
import * as T from "three";
import { U, fx, vn, rnd } from "./world.js";
import { snowMat } from "./snow.js";
const cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x),
  ss = (a, b, x) => {
    x = cl((x - a) / (b - a));
    return x * x * (3 - 2 * x);
  };
const gz = async (u) =>
  new Response((await (await fetch(u)).blob()).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
const HASH = "fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))))";
const geo = (buf, q, sc, posN) => {
  const g = new T.BufferGeometry(),
    [a, b, c, d, e] = q.o,
    A = (T_, o, n, k) => new T.BufferAttribute(new T_(buf, o, q.v * n), n, true);
  g.setAttribute("position", A(Int16Array, a, posN));
  g.setAttribute("uv", A(Uint16Array, b, 2));
  g.setAttribute("normal", A(Int8Array, c, 4));
  if (e != null) g.setAttribute("aSw", A(Uint8Array, d, 2));
  g.setIndex(new T.BufferAttribute(new Uint16Array(buf, e ?? d, q.i), 1));
  g.boundingSphere = new T.Sphere(new T.Vector3(), 1.8);
  g.userData.sc = sc;
  return g;
};
export const NATURE = {
  initTrees() {
    U.uN0 = { value: Math.max(26, this.q.nr * 0.55) };
    U.uN1 = { value: Math.max(60, this.q.nr * 1.55) };
    this.nearPos = new T.Vector3(1e9, 0, 0);
    this.rockPos = new T.Vector3(1e9, 0, 0);
    this.treeP = this.loadNature();
  },
  async loadNature() {
    const L = new T.TextureLoader(),
      tx = async (n, srgb) => {
        const t = await L.loadAsync("tex/" + n + ".webp");
        t.flipY = false;
        t.anisotropy = 4;
        t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace;
        t.premultiplyAlpha = false;
        return t;
      };
    const [tb, tm, rb, rm, ta, tn, ia, im, sd, sn] = await Promise.all([
      gz("data/trees.bin"),
      fetch("data/trees.json").then((r) => r.json()),
      gz("data/rocks.bin"),
      fetch("data/rocks.json").then((r) => r.json()),
      tx("tree_a", 1),
      tx("tree_n"),
      tx("imp_a", 1),
      tx("imp_n"),
      tx("scan_d", 1),
      tx("scan_n"),
    ]);
    this.tm = tm;
    this.rmeta = rm;
    U.tTA = { value: ta };
    U.tTN = { value: tn };
    U.tIA = { value: ia };
    U.tIN = { value: im };
    U.tSD = { value: sd };
    U.tSN = { value: sn };
    U.uTM = { value: tm.map((t) => new T.Vector4(t.w, t.ih, t.h, t.R)) };
    U.uSnowK = { value: 1 };
    this.treeMats(ta);
    this.trees = [0, 1].map((l) =>
      tm.map((t) => {
        const m = new T.InstancedMesh(geo(tb, t.l[l], t.h * 1.1, 3), l ? this.midMat : this.nearMat, l ? 170 : 70);
        m.castShadow = m.receiveShadow = true;
        m.frustumCulled = false;
        m.userData.keep = 1;
        m.count = 0;
        m.customDepthMaterial = this.treeD;
        return m;
      }),
    );
    // a well around every trunk close by: wind-scooped hollow with a raised rim
    {
      const P = [],
        N = [],
        I = [],
        D = [],
        R = [
          [0.1, -0.34],
          [0.34, -0.2],
          [0.62, 0.05],
          [0.95, 0.15],
          [1.35, 0.1],
          [1.95, -0.1],
        ],
        n = 14;
      for (let i = 0; i < R.length; i++)
        for (let j = 0; j <= n; j++) {
          const a = (j / n) * 6.2832,
            w = 1 + 0.16 * Math.sin(a * 2 + 1) + 0.09 * Math.sin(a * 5),
            [r, y] = R[i],
            q = R[Math.min(i + 1, R.length - 1)],
            p = R[Math.max(i - 1, 0)],
            sl = (q[1] - p[1]) / (q[0] - p[0]);
          P.push(Math.sin(a) * r * w, y * (0.85 + 0.35 * Math.sin(a + 2)), Math.cos(a) * r * w);
          const v = new T.Vector3(-Math.sin(a) * sl, 1, -Math.cos(a) * sl).normalize();
          N.push(v.x, v.y, v.z);
          D.push(0);
        }
      for (let i = 0; i < R.length - 1; i++)
        for (let j = 0; j < n; j++) {
          const a = i * (n + 1) + j;
          I.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2);
        }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
      g.setAttribute("normal", new T.Float32BufferAttribute(N, 3));
      g.setAttribute("dye", new T.Float32BufferAttribute(D, 1));
      g.setIndex(I);
      const mt = snowMat({ KICK: 1, WELL: 1 }, (s) => {
        s.vertexShader = s.vertexShader.replace(
          "vW=(modelMatrix*vec4(transformed,1.)).xyz;",
          "vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;",
        );
        s.fragmentShader = s.fragmentShader.replace("piste=1.;m.b=0.;", "piste=0.;m.b=0.;");
      });
      this.wells = new T.InstancedMesh(g, mt, 90);
      this.wells.receiveShadow = true;
      this.wells.frustumCulled = false;
      this.wells.userData.keep = 1;
    }
    this.rockMat = fx(new T.MeshStandardMaterial({ roughness: 0.9 }), (s) => {
      s.vertexShader = s.vertexShader
        .replace(
          "#include <common>",
          "#include <common>\nattribute vec2 gpl;varying vec2 vR;varying vec3 vP;varying vec3 vN;varying float vG;varying float vB;uniform sampler2D uMask;uniform float uS;",
        )
        .replace(
          "#include <project_vertex>",
          "#include <project_vertex>\n{vec3 o=instanceMatrix[3].xyz;vP=(instanceMatrix*vec4(transformed,1.)).xyz;vG=vP.y-o.y-dot(gpl,vP.xz-o.xz);vR=uv;vN=normalize(mat3(instanceMatrix)*objectNormal);vB=texture2D(uMask,vP.xz/uS+.5).a;}",
        );
      s.fragmentShader = s.fragmentShader
        .replace(
          "#include <common>",
          "#include <common>\nvarying vec2 vR;varying vec3 vP;varying vec3 vN;varying float vG;varying float vB;uniform sampler2D tSD,tSN,uNoise,uBump,uSnN;uniform float uNight;",
        )
        .replace(
          "#include <normal_fragment_maps>",
          `{vec3 d=texture2D(tSD,vR).rgb,n=texture2D(tSN,vR).xyz;vec2 k=n.xy*2.-1.;
 vec3 q0=dFdx(vViewPosition),q1=dFdy(vViewPosition);vec2 s0=dFdx(vR),s1=dFdy(vR);vec3 N=normal,q1p=cross(q1,N),q0p=cross(N,q0),Tg=q1p*s0.x+q0p*s1.x,Bg=q1p*s0.y+q0p*s1.y;float dt=max(dot(Tg,Tg),dot(Bg,Bg)),sc=dt==0.?0.:faceDirection*inversesqrt(dt);
 normal=normalize(-(Tg*k.x-Bg*k.y)*sc*1.1+N);
 vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);vec4 z1=texture2D(uNoise,vP.xz*.09+vP.y*.05),z2=texture2D(uNoise,vP.xz*.6);
 float sn=smoothstep(.50,.68,mix(vN.y,wn.y,.55)+(z1.x-.5)*.42+(z2.y-.5)*.22);sn=max(sn,smoothstep(.34,.02,vG+(z1.y-.5)*.5+(z2.x-.5)*.16));
 float dr=smoothstep(.62,.9,vN.x*.45+vN.y*.6+(z2.x-.5)*.5)*.5;sn=max(sn,dr*smoothstep(.45,.6,z1.z*.2+z2.y*.8));
 d*=.82+.45*z1.x;d=mix(d,vec3(dot(d,vec3(.33))),.25);
 diffuseColor.rgb=mix(d*n.z,vec3(.91,.94,.97),sn);roughnessFactor=mix(.88,.62,sn);
 vec3 sb=vec3(texture2D(uBump,vP.xz*.31).xy-.5,0.);vec3 ws=normalize(mix(vN,vec3(0.,1.,0.),.35)+vec3(sb.x,0.,sb.y)*.5);normal=normalize(mix(normal,(viewMatrix*vec4(ws,0.)).xyz,sn*.8));gSn=sn;}`,
        )
        .replace("void main() {", "float gSn;\nvoid main() {")
        .replace(
          "#include <lights_fragment_end>",
          "#include <lights_fragment_end>\nreflectedLight.directDiffuse*=vB;reflectedLight.indirectDiffuse*=mix(.72,1.,smoothstep(0.,1.6,vG));",
        );
    });
    this.rockG = rm.map((r) => r.l.map((q) => geo(rb, { ...q, o: [q.o[0], q.o[1], q.o[2], q.o[3]] }, r.s, 4)));
  },
  treeMats(ta) {
    const a2c = !this.q.L?.ssr;
    const mk = (lod) =>
      fx(
        new T.MeshStandardMaterial({ alphaToCoverage: a2c, alphaTest: 0.4, side: T.DoubleSide, roughness: 0.82 }),
        (s) => {
          s.vertexShader = s.vertexShader
            .replace(
              "#include <common>",
              "#include <common>\nattribute vec2 aSw;uniform float uTime,uWind,uS;uniform sampler2D uMask;varying vec2 vT;varying float vAo,vD,vB,vTn;",
            )
            .replace(
              "#include <begin_vertex>",
              "#include <begin_vertex>\n{vec3 ip=instanceMatrix[3].xyz;vT=uv;vAo=aSw.x;vD=distance(cameraPosition.xz,ip.xz);vTn=fract(ip.x*3.17+ip.z*1.31);vB=texture2D(uMask,ip.xz/uS+.5).a;float w=sin(uTime*1.1+ip.x*.1+ip.z*.07)*.6+sin(uTime*2.7+aSw.y*7.+ip.x+position.x*9.)*.4;transformed.x+=w*aSw.y*aSw.y*.010*uWind;transformed.y+=sin(uTime*2.1+position.z*12.+ip.z)*aSw.y*.0022*uWind;}",
            );
          s.fragmentShader = s.fragmentShader
            .replace(
              "#include <common>",
              `#include <common>\n#define LOD${lod}\nvarying vec2 vT;varying float vAo,vD,vB,vTn;uniform sampler2D tTA,tTN;uniform float uN0,uN1,uSnowK;vec4 gT;float gAo;`,
            )
            .replace(
              "#include <map_fragment>",
              `{vec4 a=texture2D(tTA,vT);gT=texture2D(tTN,vT);vec2 tw=fwidth(vT)*vec2(2048.,1024.);float ml=max(0.,.5*log2(max(dot(tw,tw)*.5,1e-6)));a.a*=1.+ml*.30;
 #ifdef LOD0
 float fd=1.-smoothstep(uN0-7.,uN0,vD);
 #else
 float fd=smoothstep(uN0-7.,uN0,vD)*(1.-smoothstep(uN1-12.,uN1,vD));if(${HASH}<1.-smoothstep(uN0-7.,uN0,vD))discard;
 #endif
 #ifdef LOD0
 if(${HASH}>=fd)discard;
 #else
 if(${HASH}>=1.-smoothstep(uN1-12.,uN1,vD))discard;
 #endif
 float top=step(vT.y,.5),sn=smoothstep(.22,.62,gT.b*uSnowK)*mix(1.,gl_FrontFacing?1.:.12,top);
 vec3 c=a.rgb*mix(vec3(.80,.92,.95),vec3(1.12,1.06,.92),vTn);c=mix(c,vec3(.84,.88,.93),sn);diffuseColor=vec4(c,a.a);gAo=vAo*mix(.45,1.,gT.a);}`,
            )
            .replace(
              "#include <normal_fragment_begin>",
              "float faceDirection=gl_FrontFacing?1.:-1.;vec3 normal=normalize(normalize(vNormal)+vec3((gT.xy*2.-1.)*.42,0.));vec3 nonPerturbedNormal=normal;",
            )
            .replace(
              "#include <lights_fragment_end>",
              "#include <lights_fragment_end>\nreflectedLight.directDiffuse*=vB*mix(.35,1.,gAo);reflectedLight.directSpecular*=.15*vB;reflectedLight.indirectDiffuse*=gAo;reflectedLight.indirectSpecular*=gAo*.4;",
            );
        },
      );
    this.nearMat = mk(0);
    this.midMat = mk(1);
    this.nearMat.customProgramCacheKey = () => "tree0" + a2c;
    this.midMat.customProgramCacheKey = () => "tree1" + a2c;
    this.treeD = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: ta, alphaTest: 0.3, side: T.DoubleSide });
    const V = `attribute vec4 ins;attribute vec2 ins2;uniform vec4 uTM[6];
void impo(vec3 toC,float el,out vec3 rt,out vec3 up,out vec3 fw,out vec3 off,out vec3 cell){vec4 tm=uTM[int(ins2.x)];float az=atan(toC.x,toC.z);fw=normalize(vec3(toC.x,0.,toC.z));rt=vec3(fw.z,0.,-fw.x);vec3 dv=el>.5?normalize(fw*.79+vec3(0.,.613,0.)):fw;up=cross(dv,rt);fw=dv;
off=vec3(0.,tm.z*.5,0.)*ins.w+(rt*position.x*tm.x+up*position.y*tm.y)*ins.w;float f=mod((az-ins2.y)/6.2831853*8.+16.,8.);cell=vec3(floor(f),fract(f),el);}`;
    this.bbMat = fx(
      new T.MeshStandardMaterial({ alphaToCoverage: a2c, alphaTest: 0.35, roughness: 0.85, side: T.DoubleSide }),
      (s) => {
        s.vertexShader = s.vertexShader
          .replace(
            "#include <common>",
            `#include <common>\n${V}\nuniform float uN1,uS;uniform sampler2D uMask;varying float vB,vD,vTn;varying vec2 vQ;varying vec3 vRt,vUp,vFw;varying vec4 vC;`,
          )
          .replace("#include <beginnormal_vertex>", "vec3 objectNormal=vec3(0.,1.,0.);")
          .replace(
            "#include <begin_vertex>",
            "vec3 tc=cameraPosition-ins.xyz;vD=length(tc.xz);float el=step(.33,tc.y/max(vD,1.));vec3 off,cc;impo(tc,el,vRt,vUp,vFw,off,cc);vC=vec4(cc,ins2.x);vQ=uv;vTn=fract(ins.x*3.17+ins.z*1.31);vec3 transformed=vD<uN1-14.?vec3(0.,-1e5,0.):ins.xyz+off;vB=texture2D(uMask,ins.xz/uS+.5).a;",
          );
        s.fragmentShader = s.fragmentShader
          .replace(
            "#include <common>",
            "#include <common>\nvarying float vB,vD,vTn;varying vec2 vQ;varying vec3 vRt,vUp,vFw;varying vec4 vC;uniform sampler2D tIA,tIN;uniform float uN1,uSnowK;vec4 gT;",
          )
          .replace(
            "#include <map_fragment>",
            `{if(${HASH}<1.-smoothstep(uN1-12.,uN1,vD))discard;
 vec2 q=vec2(clamp(vQ.x,.012,.988),clamp(1.-vQ.y,.006,.994));float r=(floor(vC.w+.5)+q.y)/6.,k=floor(vC.x+.5),b=vC.z*8.;
 vec2 u0=vec2((k+b+q.x)/16.,r),u1=vec2((mod(k+1.,8.)+b+q.x)/16.,r);vec2 gx=dFdx(vQ)*vec2(.0625,-.16667),gy=dFdy(vQ)*vec2(.0625,-.16667);float w=smoothstep(.22,.78,vC.y);
 vec4 a0=textureGrad(tIA,u0,gx,gy),a1=textureGrad(tIA,u1,gx,gy),a=mix(a0,a1,w);a.rgb=mix(a0.rgb*a0.a,a1.rgb*a1.a,w)/max(a.a,.02);gT=mix(textureGrad(tIN,u0,gx,gy),textureGrad(tIN,u1,gx,gy),w);
 vec2 tw=fwidth(vQ)*vec2(128.,256.);float ml=max(0.,.5*log2(max(dot(tw,tw)*.5,1e-6)));a.a*=1.15+ml*.26;
 float sn=smoothstep(.22,.62,gT.b*uSnowK);vec3 c=a.rgb*mix(vec3(.80,.92,.95),vec3(1.12,1.06,.92),vTn);c=mix(c,vec3(.84,.88,.93),sn);diffuseColor=vec4(c,a.a);}`,
          )
          .replace(
            "#include <normal_fragment_begin>",
            "float faceDirection=1.;vec2 nk=gT.xy*2.-1.;vec3 wN=normalize(vRt*nk.x+vUp*nk.y+vFw*sqrt(max(1.-dot(nk,nk),.05)));vec3 normal=normalize((viewMatrix*vec4(wN,0.)).xyz);vec3 nonPerturbedNormal=normal;",
          )
          .replace(
            "#include <lights_fragment_end>",
            "#include <lights_fragment_end>\n{float ao=mix(.3,1.,gT.a);reflectedLight.directDiffuse*=vB*mix(.4,1.,ao);reflectedLight.indirectDiffuse*=ao;reflectedLight.directSpecular*=0.;reflectedLight.indirectSpecular*=.3;}",
          );
      },
    );
    this.bbMat.customProgramCacheKey = () => "imp" + a2c;
    this.bbD = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, alphaTest: 0.35, side: T.DoubleSide });
    this.bbD.defines = { USE_UV: "" };
    this.bbD.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U);
      s.vertexShader = s.vertexShader
        .replace("#include <common>", `#include <common>\n${V}\nuniform vec3 uRid,uSun;varying vec2 vI;`)
        .replace(
          "#include <begin_vertex>",
          "vec3 rt,up,fw,off,cc;impo(uSun,step(.33,uSun.y),rt,up,fw,off,cc);vI=vec2((cc.x+step(.5,cc.y)+cc.z*8.+clamp(uv.x,.01,.99))/16.,(ins2.x+1.-uv.y)/6.);vec3 transformed=distance(uRid.xz,ins.xz)<62.?vec3(0.,-1e5,0.):ins.xyz+off;",
        );
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vI;uniform sampler2D tIA;")
        .replace("#include <map_fragment>", "diffuseColor.a=texture2D(tIA,vI).a;");
    };
    this.pg = new T.PlaneGeometry(1, 1);
  },
  // trees stand in groups: a slow noise picks the groves, a fast one breaks them up, a few stand alone
  cell(i, j) {
    const k = i * 64 + j;
    let c = this.cells.get(k);
    if (c) return c;
    const s = 128,
      x0 = -this.hd + i * s,
      z0 = -this.hd + j * s,
      n = this.q.tstep > 8 ? 25 : this.q.tstep > 7 ? 30 : 32,
      st = s / n,
      a = [],
      N = this.N;
    let hi = -1e9,
      lo = 1e9;
    for (let q = 0; q < n; q++)
      for (let p = 0; p < n; p++) {
        const gi = i * n + p,
          gj = j * n + q,
          x = x0 + (p + rnd(gi, gj, 1)) * st,
          z = z0 + (q + rnd(gi, gj, 2)) * st,
          f = this.samp(this.mf, x, z);
        if (f < 0.05) continue;
        const cm = vn(x / 26 + 7, z / 26) * 0.62 + vn(x / 9 + 50, z / 9) * 0.38,
          g0 = ss(0.44, 0.66, cm + f * 0.12),
          pr = f * (0.02 + 0.62 * g0);
        if (rnd(gi, gj, 3) > pr) continue;
        const ci = cl((((x + this.hd) / this.S) * N) | 0, 0, N - 1),
          cj = cl((((z + this.hd) / this.S) * N) | 0, 0, N - 1);
        if (this.clr[cj * N + ci] || this.mp[cj * N + ci] > 70) continue;
        const g = this.grad(x, z);
        if (g[0] * g[0] + g[1] * g[1] > 0.95) continue;
        const h = this.base(x, z),
          al = cl((U.uTreeY.value - h) / 240 + 0.45, 0.42, 1),
          r = rnd(gi, gj, 4),
          e = rnd(gi, gj, 5),
          deep = ss(0.35, 0.95, g0 * f * 1.25);
        // old trees inside, young ones at the edge
        const ty = r < 0.18 + 0.62 * deep ? (e < 0.4 ? 0 : e < 0.68 ? 1 : 2) : e < 0.42 ? 3 : e < 0.72 ? 4 : 5,
          v = rnd(gi, gj, 6),
          sc = (ty < 3 ? (ty ? 0.72 : 0.6) + v * 0.3 : v < 0.24 ? 0.32 + v * 1.4 : 0.86 + v * 0.5) * al;
        a.push(x, h - 0.12, z, sc, ty, rnd(gi, gj, 7) * 6.2832);
        hi = Math.max(hi, h);
        lo = Math.min(lo, h);
      }
    c = { a: new Float32Array(a), n: a.length / 6, mesh: null };
    if (c.n) {
      const g = new T.InstancedBufferGeometry(),
        ib = new T.InstancedInterleavedBuffer(c.a, 6);
      g.index = this.pg.index;
      g.setAttribute("position", this.pg.attributes.position);
      g.setAttribute("uv", this.pg.attributes.uv);
      g.setAttribute("normal", this.pg.attributes.normal);
      g.setAttribute("ins", new T.InterleavedBufferAttribute(ib, 4, 0));
      g.setAttribute("ins2", new T.InterleavedBufferAttribute(ib, 2, 4));
      g.instanceCount = c.n;
      g.boundingSphere = new T.Sphere(new T.Vector3(x0 + 64, (hi + lo) / 2 + 8, z0 + 64), 104 + (hi - lo) / 2);
      const m = new T.Mesh(g, this.bbMat);
      m.castShadow = true;
      m.customDepthMaterial = this.bbD;
      m.matrixAutoUpdate = false;
      this.g.add(m);
      c.mesh = m;
    }
    this.cells.set(k, c);
    return c;
  },
  updateTrees(c) {
    if (!this.trees) return;
    if (this.wells.parent != this.g) {
      for (const l of this.trees) for (const m of l) this.g.add(m);
      this.g.add(this.wells);
      this.nearPos.x = 1e9;
    }
    const R = this.q.far,
      s = 128,
      n = this.S / s,
      ci = (c.x + this.hd) / s,
      cj = (c.z + this.hd) / s,
      N1 = U.uN1.value,
      N0 = U.uN0.value;
    let made = 0;
    const lim = this.boot ? 1e9 : 1,
      cand = [];
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const d = Math.hypot(i + 0.5 - ci, j + 0.5 - cj) * s,
          q = this.cells.get(i * 64 + j);
        if (d < R) {
          if (!q) cand.push([d, i, j]);
          else if (q.mesh) {
            q.mesh.visible = true;
            q.mesh.geometry.instanceCount = d > 900 ? Math.ceil(q.n * 0.62) : q.n;
          }
        } else if (q?.mesh) q.mesh.visible = false;
      }
    cand.sort((a, b) => a[0] - b[0]);
    for (const [, i, j] of cand) {
      if (made++ >= lim) break;
      this.cell(i, j);
    }
    this.updateRocks(c);
    if (this.nearPos.distanceTo(c) < 4 && !made) return;
    this.nearPos.copy(c);
    const L = [],
      w = Math.ceil((N1 + 5) / s);
    for (let j = Math.floor(cj - w); j <= cj + w; j++)
      for (let i = Math.floor(ci - w); i <= ci + w; i++) {
        if (i < 0 || j < 0 || i >= n || j >= n) continue;
        const q = this.cells.get(i * 64 + j);
        if (q)
          for (let k = 0; k < q.a.length; k += 6) {
            const d = Math.hypot(q.a[k] - c.x, q.a[k + 2] - c.z);
            if (d < N1 + 5) L.push([d, q.a, k]);
          }
      }
    L.sort((a, b) => a[0] - b[0]);
    const m = new T.Matrix4(),
      e = new T.Euler(),
      q = new T.Quaternion(),
      p = new T.Vector3(),
      sc = new T.Vector3(),
      up = new T.Vector3(0, 1, 0),
      nn = new T.Vector3(),
      cnt = [new Array(6).fill(0), new Array(6).fill(0)];
    let wl = 0;
    for (const [d, a, o] of L) {
      const t = a[o + 4],
        S = a[o + 3],
        u = S * this.tm[t].h * 1.1;
      q.setFromEuler(e.set(0.03 * Math.sin(a[o] * 3.7), a[o + 5], 0.03 * Math.sin(a[o + 2] * 2.9)));
      m.compose(p.set(a[o], a[o + 1], a[o + 2]), q, sc.set(u, u, u));
      const M0 = this.trees[0][t],
        M1 = this.trees[1][t];
      if (d < N0 + 5 && cnt[0][t] < M0.instanceMatrix.count) M0.setMatrixAt(cnt[0][t]++, m);
      if (d > N0 - 12 && cnt[1][t] < M1.instanceMatrix.count) M1.setMatrixAt(cnt[1][t]++, m);
      if (d < 60 && wl < 90) {
        const g = this.grad(a[o], a[o + 2], 1.2),
          r = 0.55 + S * 0.5;
        q.setFromUnitVectors(up, nn.set(-g[0], 1, -g[1]).normalize());
        this.wells.setMatrixAt(wl++, m.compose(p.set(a[o], a[o + 1] + 0.13, a[o + 2]), q, sc.set(r, r, r)));
      }
    }
    for (const l of [0, 1])
      this.trees[l].forEach((M, t) => {
        M.count = cnt[l][t];
        M.visible = M.count > 0;
        M.instanceMatrix.needsUpdate = true;
      });
    this.wells.count = wl;
    this.wells.instanceMatrix.needsUpdate = true;
  },
  hitTree(x, y, z, r) {
    const i = Math.floor((x + this.hd) / 128),
      j = Math.floor((z + this.hd) / 128);
    for (let a = i - 1; a <= i + 1; a++)
      for (let b = j - 1; b <= j + 1; b++) {
        const c = this.cells.get(a * 64 + b);
        if (!c || a < 0 || b < 0) continue;
        const q = c.a;
        for (let k = 0; k < q.length; k += 6) {
          const dx = q[k] - x,
            dz = q[k + 2] - z,
            R = q[k + 3] < 0.6 ? r * 0.6 : r;
          if (dx * dx + dz * dz < R * R && y < q[k + 1] + q[k + 3] * this.tm[q[k + 4]].h * 0.8) return [dx, dz];
        }
      }
    return null;
  },
  // ---------- rock ----------
  addRock(t, x, z, yaw, s, sink, tilt = 0.5, solid = 1) {
    const g = this.grad(x, z, 2),
      y = this.base(x, z),
      m = this.rmeta[t],
      q = new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        new T.Vector3(-g[0] * tilt, 1, -g[1] * tilt).normalize(),
      ),
      M = new T.Matrix4();
    q.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), yaw));
    const u = s * m.s;
    M.compose(new T.Vector3(x, y - sink * m.hi[1] * s, z), q, new T.Vector3(u, u, u));
    const W = m.hi[0] - m.lo[0],
      D = m.hi[2] - m.lo[2],
      cx = (m.hi[0] + m.lo[0]) / 2,
      cz = (m.hi[2] + m.lo[2]) / 2,
      n = Math.max(1, Math.round(W / D)),
      top = y + (1 - sink) * m.hi[1] * s * 0.8,
      p = new T.Vector3();
    this.rk.push({ t, M, x, z, g, r: Math.max(W, m.hi[1]) * s });
    if (solid)
      for (let i = 0; i < n; i++) {
        p.set(cx + ((i + 0.5) / n - 0.5) * W * 0.86, 0, cz)
          .multiplyScalar(1 / m.s)
          .applyMatrix4(M);
        const c = ((p.x + 1024) >> 5) * 4096 + ((p.z + 1024) >> 5);
        this.bl.has(c) || this.bl.set(c, []);
        this.bl.get(c).push([p.x, 0, p.z, Math.min(D, W / n) * 0.44 * s, top]);
      }
    this.mark(x, z, Math.max(W, D) * s * 0.42 + 1);
  },
  placeRocks() {
    this.bl = new Map();
    this.rk = [];
    let id = 0;
    const R = (k) => rnd(id, 77, k);
    // outcrops stand where the ground is already breaking: on the steep, run-facing side of each buttress
    for (const [cx, cz, a, b, h, sd] of this.park.crags || []) {
      const n = Math.max(2, Math.round(b / 12));
      for (let i = 0; i < n; i++) {
        id++;
        const f = ((i + 0.5) / n - 0.5) * 2.1 + (R(1) - 0.5) * 0.35,
          px = cx + sd * Math.cos(f) * a * (0.62 + R(2) * 0.16),
          pz = cz + Math.sin(f) * b * 0.72,
          big = R(3) < 0.62;
        // the scans face +z; turn them to the run
        this.addRock(big ? 0 : 1, px, pz, Math.atan2(sd * Math.cos(f), Math.sin(f) * 0.6) + (R(4) - 0.5) * 0.5, ((big ? 0.62 : 0.52) * h * (0.62 + R(5) * 0.55)) / 8, 0.2 + R(6) * 0.14, 0.3);
      }
      const m = 3 + Math.round(R(7) * 3);
      for (let i = 0; i < m; i++) {
        id++;
        const f = (R(1) - 0.5) * 2.4,
          q = 1.0 + R(2) * 0.28;
        this.addRock(2 + (R(3) < 0.5 ? 1 : 0), cx + sd * Math.cos(f) * a * q, cz + Math.sin(f) * b * q, R(4) * 6.28, 0.55 + R(5) ** 2 * 1.5, 0.34 + R(6) * 0.22);
      }
    }
    for (const [t, x, z, yaw, s, k] of this.park.rocks || []) this.addRock(t, x, z, yaw, s, k ?? 0.3);
    if (this.park.crags || this.id == "nightshift") return;
    // other maps: only on ground steep enough to shed its snow, or beside a cliff band
    const st = 21,
      W = this.hw + 90;
    for (let z = -this.L + 30; z < this.L + 40; z += st)
      for (let x = -W; x < W; x += st) {
        id++;
        const u = x + (R(1) - 0.5) * st,
          w = z + (R(2) - 0.5) * st;
        if (this.samp(this.mp, u, w) > 0.1) continue;
        const g = this.grad(u, w, 4),
          sl = Math.hypot(...g);
        if (sl < 0.46 || vn(u / 45 + 9, w / 45) < 0.5 || R(3) > 0.55) continue;
        const N = this.N,
          a = cl((((u + this.hd) / this.S) * N) | 0, 2, N - 3),
          b = cl((((w + this.hd) / this.S) * N) | 0, 2, N - 3);
        if (this.clr[b * N + a] || (this.gy && Math.abs(u - this.gy(w)) < 24)) continue;
        const big = sl > 0.75 && R(4) < 0.4;
        this.addRock(big ? (R(5) < 0.6 ? 0 : 1) : 2 + (R(5) < 0.5 ? 1 : 0), u, w, big ? Math.atan2(-g[0], -g[1]) + (R(6) - 0.5) * 0.6 : R(6) * 6.28, big ? 0.35 + R(7) * 0.4 : 0.6 + R(7) ** 2 * 1.5, big ? 0.25 : 0.34 + R(8) * 0.2, big ? 0.35 : 0.6);
      }
  },
  buildRocks() {
    this.rockPos.x = 1e9;
    const by = this.rmeta.map((_, t) => this.rk.filter((r) => r.t == t));
    this.rm3 = [];
    by.forEach((L, t) => {
      if (!L.length) return;
      for (const l of [0, 1]) {
        const g0 = this.rockG[t][l],
          g = new T.BufferGeometry();
        for (const k in g0.attributes) g.setAttribute(k, g0.attributes[k]);
        g.setIndex(g0.index);
        const gp = new T.InstancedBufferAttribute(new Float32Array(L.length * 2), 2);
        g.setAttribute("gpl", gp);
        const m = new T.InstancedMesh(g, this.rockMat, L.length);
        m.castShadow = m.receiveShadow = true;
        m.frustumCulled = false;
        this.g.add(m);
        this.rm3.push({ m, L, l, gp });
      }
    });
  },
  updateRocks(c) {
    if (!this.rm3 || this.rockPos.distanceTo(c) < 9) return;
    this.rockPos.copy(c);
    for (const { m, L, l, gp } of this.rm3) {
      let n = 0;
      for (const r of L) {
        const d = Math.hypot(r.x - c.x, r.z - c.z),
          near = d < 45 + r.r * 9;
        if (near == !l && d < 900) {
          m.setMatrixAt(n, r.M);
          gp.setXY(n++, r.g[0], r.g[1]);
        }
      }
      m.count = n;
      m.visible = n > 0;
      m.instanceMatrix.needsUpdate = gp.needsUpdate = true;
    }
  },
  hitRock(x, y, z) {
    if (!this.bl) return null;
    for (let i = -1; i < 2; i++)
      for (let j = -1; j < 2; j++) {
        const L = this.bl.get((((x + 1024) >> 5) + i) * 4096 + ((z + 1024) >> 5) + j);
        if (L)
          for (const b of L) {
            const dx = b[0] - x,
              dz = b[2] - z;
            if (dx * dx + dz * dz < b[3] * b[3] && y < b[4]) return [dx, dz];
          }
      }
    return null;
  },
};
