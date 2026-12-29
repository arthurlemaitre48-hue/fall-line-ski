import * as T from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { LightPass } from "./post.js";
import { World, U, initTextures, loadTex, softShadows, fx, vn } from "./world.js";
import { Skier, FITS, COL, PARTS, loadRider, skyMat, Spray, snowfall, Track } from "./skier.js";
import { Input, Link, Sound, Native } from "./io.js";
import { Pacer, Governor, ladder } from "./pace.js";
import { GpuTimer, setupComposer, splitDepth, prewarm, guard, facts, gpuName, guess } from "./device.js";
const $ = (i) => document.getElementById(i),
  cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x),
  lerp = (a, b, t) => a + (b - a) * t,
  V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  wrap = (a) => {
    a = (a + Math.PI) % (2 * Math.PI);
    return a < 0 ? a + Math.PI : a - Math.PI;
  },
  damp = (k, dt) => 1 - Math.exp(-k * dt);
const store = {
  get(k, d) {
    try {
      return JSON.parse(localStorage.getItem("fl." + k)) ?? d;
    } catch {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem("fl." + k, JSON.stringify(v));
    } catch {}
  },
};
import { Replay } from "./replay.js";
import { Ragdoll } from "./ragdoll.js";
import { PARKS } from "./parks.js";
const SKY = {
  day: {
    n: "Midday",
    el: 36,
    az: -38,
    sun: [1, 0.95, 0.86],
    si: 4.7,
    z: [0.018, 0.13, 0.47],
    m: [0.09, 0.36, 0.74],
    h: [0.5, 0.75, 0.92],
    c: [1.05, 1.05, 1.08],
    s: [1, 0.88, 0.66],
    env: 0.72,
    fog: 1 / 17000,
    fs: [0.95, 0.92, 0.85],
    cl: 0.5,
    snow: 0,
    ex: 0.74,
    vol: 0.00005,
    night: 0,
    wind: 0.35,
  },
  teal: {
    n: "Morning",
    el: 25,
    az: -58,
    sun: [1, 0.8, 0.6],
    si: 5.8,
    z: [0.018, 0.14, 0.36],
    m: [0.13, 0.42, 0.62],
    h: [0.86, 0.72, 0.62],
    c: [1.15, 0.8, 0.7],
    s: [1, 0.66, 0.4],
    env: 0.72,
    fog: 1 / 16000,
    fs: [1.05, 0.74, 0.52],
    cl: 0.56,
    snow: 0,
    ex: 0.96,
    vol: 0.00011,
    night: 0,
    wind: 0.3,
  },
  sunset: {
    n: "Sunset",
    el: 11,
    az: 14,
    sun: [1, 0.6, 0.38],
    si: 6.0,
    z: [0.035, 0.075, 0.25],
    m: [0.26, 0.24, 0.44],
    h: [1.05, 0.52, 0.36],
    c: [1.3, 0.66, 0.52],
    s: [1, 0.5, 0.24],
    env: 0.76,
    fog: 1 / 13000,
    fs: [1.1, 0.5, 0.3],
    cl: 0.58,
    snow: 0,
    ex: 0.92,
    vol: 0.00009,
    night: 0,
    wind: 0.3,
  },
  violet: {
    n: "Dusk",
    el: 24,
    az: -105,
    sun: [1, 0.62, 0.46],
    si: 5.8,
    z: [0.06, 0.11, 0.29],
    m: [0.3, 0.33, 0.5],
    h: [0.95, 0.62, 0.6],
    c: [0.92, 0.74, 0.86],
    s: [0.95, 0.52, 0.42],
    env: 0.82,
    fog: 1 / 16000,
    fs: [0.95, 0.52, 0.55],
    cl: 0.54,
    snow: 0,
    ex: 1.12,
    vol: 0.0001,
    night: 0,
    wind: 0.3,
  },
  haze: {
    n: "Pink haze",
    el: 14,
    az: 6,
    sun: [1, 0.6, 0.5],
    si: 3.4,
    z: [0.82, 0.42, 0.48],
    m: [0.95, 0.46, 0.52],
    h: [1.02, 0.52, 0.55],
    c: [1.05, 0.6, 0.62],
    s: [1, 0.5, 0.4],
    env: 0.85,
    fog: 1 / 520,
    fs: [1.3, 0.72, 0.62],
    cl: 0.2,
    snow: 0,
    ex: 0.98,
    vol: 0.0006,
    night: 0,
    wind: 0.6,
  },
  night: {
    n: "Night",
    el: 40,
    az: 30,
    sun: [0.5, 0.66, 1],
    si: 0.85,
    z: [0.004, 0.007, 0.03],
    m: [0.007, 0.012, 0.045],
    h: [0.016, 0.026, 0.075],
    c: [0.05, 0.06, 0.11],
    s: [0.08, 0.11, 0.2],
    env: 0.8,
    fog: 1 / 9000,
    fs: [0.03, 0.05, 0.1],
    cl: 0.36,
    snow: 0,
    ex: 1.7,
    vol: 0.0003,
    night: 1,
    wind: 0.25,
  },
  storm: {
    n: "Snowfall",
    el: 40,
    az: 20,
    sun: [0.86, 0.92, 1],
    si: 1.05,
    z: [0.42, 0.48, 0.55],
    m: [0.5, 0.56, 0.63],
    h: [0.62, 0.68, 0.75],
    c: [0.7, 0.75, 0.8],
    s: [0.4, 0.4, 0.4],
    env: 1.25,
    fog: 1 / 520,
    fs: [0.7, 0.75, 0.8],
    cl: 0.98,
    snow: 1,
    ex: 0.92,
    vol: 0.0011,
    night: 0,
    wind: 1.6,
  },
};
const QS = {
  low: {
    hp: 720,
    ms: 4,
    sh: 1024,
    near: 110,
    nr: 42,
    far: 620,
    lod: 1.05,
    tstep: 9,
    bloom: 0,
    spray: 900,
    farn: 256,
    gi: 192,
    sh2: 1024,
    L: null,
    npc: 2,
    soft: 0,
  },
  medium: {
    hp: 900,
    ms: 4,
    sh: 2048,
    near: 260,
    nr: 66,
    far: 1500,
    lod: 1.35,
    tstep: 7.6,
    bloom: 1,
    spray: 1800,
    farn: 320,
    gi: 256,
    sh2: 1024,
    L: { ao: 6, vol: 7, ssr: 0 },
    npc: 3,
    soft: 0,
  },
  high: {
    hp: 1080,
    ms: 4,
    sh: 2048,
    near: 340,
    nr: 80,
    far: 1600,
    lod: 1.7,
    tstep: 6.8,
    bloom: 1,
    spray: 3200,
    farn: 512,
    gi: 384,
    sh2: 2048,
    L: { ao: 12, vol: 14, ssr: 20, hq: 1 },
    npc: 5,
    soft: 16,
  },
  ultra: {
    hp: 1600,
    ms: 4,
    sh: 4096,
    near: 520,
    nr: 110,
    far: 2300,
    lod: 2.2,
    tstep: 6.4,
    bloom: 1,
    spray: 5000,
    farn: 640,
    gi: 512,
    sh2: 4096,
    L: { ao: 20, vol: 26, ssr: 34, hq: 1 },
    npc: 6,
    soft: 20,
  },
};
const mob =
  /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
const S = {
  place: store.get("park", "cloudline"),
  spot: 0,
  sky: null,
  q: store.get("q", mob ? "medium" : "high"),
  look: { gear: 0, ...FITS[0], ...store.get("look", {}) },
  snd: store.get("snd", true),
  cam: store.get("cam", 0),
  mus: store.get("mus", true),
  ov: store.get("ov2", false),
  state: "boot",
};
if (!PARKS[S.place]) S.place = "cloudline";
const qp = new URLSearchParams(location.search);
if (qp.get("q")) S.q = qp.get("q");
if (qp.get("safe")) S.q = "low";
if (qp.get("sky")) S.sky = qp.get("sky");
if (qp.get("place")) S.place = qp.get("place");
const Q = { ...(QS[S.q] || QS.medium) };
// ---------- renderer ----------
const R = new T.WebGLRenderer({ canvas: $("c"), antialias: false, powerPreference: "high-performance", stencil: false });
R.shadowMap.enabled = true;
R.shadowMap.type = T.PCFSoftShadowMap;
R.toneMapping = T.NoToneMapping;
R.outputColorSpace = T.LinearSRGBColorSpace;
R.debug.checkShaderErrors = false; // asking stalls the GPU; prewarm() asks once for all
guard(R.domElement);
const scene = new T.Scene();
scene.fog = new T.FogExp2(0xffffff, 1e-5);
const cam = new T.PerspectiveCamera(62, 1, 0.12, 60000);
const sun = new T.DirectionalLight(0xffffff, 4);
sun.castShadow = true;
sun.shadow.mapSize.set(Q.sh, Q.sh);
const SR = 34;
Object.assign(sun.shadow.camera, { left: -SR, right: SR, top: SR, bottom: -SR, near: 1, far: 420 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.05;
sun.shadow.radius = 2.2;
scene.add(sun, sun.target);
const sun2 = new T.DirectionalLight(0xffffff, 0);
sun2.castShadow = true;
sun2.shadow.mapSize.set(Q.sh2, Q.sh2);
const SR2 = 190;
Object.assign(sun2.shadow.camera, { left: -SR2, right: SR2, top: SR2, bottom: -SR2, near: 1, far: 1100 });
sun2.shadow.bias = -0.0009;
sun2.shadow.normalBias = 0.35;
sun2.shadow.autoUpdate = false;
sun2.shadow.needsUpdate = true;
scene.add(sun2, sun2.target);
const s2at = V(1e9, 0, 0);
softShadows(Q.soft);
initTextures();
const skm = skyMat(),
  dome = new T.Mesh(new T.SphereGeometry(100, 48, 32), skm);
dome.frustumCulled = false;
dome.renderOrder = 5;
scene.add(dome);
const snowp = snowfall(mob ? 2200 : 5000);
scene.add(snowp);
const world = new World(scene, Q);
world.initTrees(R);
const spray = new Spray(scene, Q.spray),
  trL = new Track(scene),
  trR = new Track(scene);
let sk = null;
const input = new Input(),
  snd = new Sound();
snd.on = S.snd;
snd.mus = S.mus;
const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: Q.ms });
const comp = new EffectComposer(R, rt);
comp.renderToScreen = true;
const rpass = new RenderPass(scene, cam);
comp.addPass(rpass);
let lp = null;
if (Q.L) {
  for (const t of [comp.renderTarget1, comp.renderTarget2]) {
    t.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType);
  }
  lp = new LightPass(cam, Q.L);
  lp.lights = [sun, sun2];
  comp.addPass(lp);
}
const bloom = new UnrealBloomPass(new T.Vector2(256, 256), 0.22, 0.55, 1.15);
bloom.enabled = !!Q.bloom;
comp.addPass(bloom);
const fin = new ShaderPass({
  uniforms: {
    tDiffuse: { value: null },
    uEx: { value: 1 },
    uSp: { value: 0 },
    uSunP: { value: new T.Vector3() },
    uSunC: { value: new T.Color() },
    uT: { value: 0 },
    uA: { value: 1 },
    uN: { value: 0 },
    uFl: { value: 0 },
    uPx: { value: new T.Vector2(0.001, 0.001) },
    uShp: { value: 0.5 },
  },
  vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",
  fragmentShader: `varying vec2 u;uniform sampler2D tDiffuse;uniform float uEx,uSp,uT,uA,uN,uFl,uShp;uniform vec2 uPx;uniform vec3 uSunP,uSunC;
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
void main(){vec2 d=u-.5;float r2=dot(d,d);vec3 c=texture2D(tDiffuse,u).rgb;
{vec3 a=texture2D(tDiffuse,u+vec2(uPx.x,0.)).rgb,b=texture2D(tDiffuse,u-vec2(uPx.x,0.)).rgb,e=texture2D(tDiffuse,u+vec2(0.,uPx.y)).rgb,f=texture2D(tDiffuse,u-vec2(0.,uPx.y)).rgb;vec3 lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c-(a+b+e+f)*.25)*uShp,lo*.92,hi*1.08);}
if(uSp>.01){float k=uSp*smoothstep(.09,.5,r2)*.024;for(int i=1;i<6;i++)c+=texture2D(tDiffuse,u-d*k*float(i)).rgb;c/=6.;}
if(uSunP.z>0.){vec2 s=uSunP.xy-u;vec3 g=vec3(0.);float n=fract(sin(dot(u,vec2(12.9898,78.233))+uT)*43758.5);for(int i=0;i<10;i++){vec3 q=texture2D(tDiffuse,clamp(u+s*(float(i)+n)/10.*.85,0.,1.)).rgb;g+=max(min(q,vec3(9.))-1.6,0.)*(1.-float(i)*.06);}vec2 a=s*vec2(uA,1.);c+=g*.028*uSunC*exp(-dot(a,a)*2.2)*uSunP.z;}
if(uSunP.z>0.&&uSunP.x>0.&&uSunP.x<1.&&uSunP.y>0.&&uSunP.y<1.){float vis=smoothstep(2.5,8.,dot(texture2D(tDiffuse,uSunP.xy).rgb,vec3(.33)));vec2 q=(u-uSunP.xy)*vec2(uA,1.);float rr=length(q),an=atan(q.y,q.x);float st=pow(abs(cos(an*3.+.4)),60.)*exp(-rr*9.)+pow(abs(cos(an*7.+1.)),90.)*exp(-rr*16.)*.7;c+=uSunC*vis*(st*2.2+exp(-rr*26.)*1.6);}
c*=uEx;c=aces(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.14);c=mix(c,c*c*(3.-2.*c),.42);c=mix(c*vec3(.95,.99,1.06),c*vec3(1.03,1.005,.965),smoothstep(.15,.85,l));c*=1.-r2*.42;c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23))+uT)*43758.5)-.5)/170.;gl_FragColor=vec4(c+uFl,1.);}`,
});
comp.addPass(fin);
setupComposer(comp, R);
// the canvas always matches the panel, pixel for pixel; only the 3D buffer behind it scales, then gets sharpened
let dyn = 1,
  px = null;
function resize() {
  const w = innerWidth || 2,
    h = innerHeight || 2,
    d = devicePixelRatio || 1,
    bw = px ? px[0] : Math.round(w * d),
    bh = px ? px[1] : Math.round(h * d),
    kc = Math.min(1, Math.max(1080, Q.hp) / Math.min(bw, bh)),
    cw = Math.round(bw * kc),
    ch = Math.round(bh * kc),
    kb = Math.min(1, Q.hp / Math.min(cw, ch)) * dyn,
    rw = Math.round((cw * kb) / 2) * 2,
    rh = Math.round((ch * kb) / 2) * 2,
    pc = ch / h,
    p = rh / h;
  R.setPixelRatio(1);
  if (R.domElement.width != cw || R.domElement.height != ch) R.setSize(cw, ch, false);
  comp._pixelRatio = 1;
  comp.setSize(rw, rh);
  cam.aspect = w / h;
  cam.updateProjectionMatrix();
  spray.m.material.uniforms.uH.value = snowp.material.uniforms.uH.value = h * p;
  fin.uniforms.uA.value = w / h;
  fin.uniforms.uPx.value.set(1 / (w * p), 1 / (h * p));
  fin.uniforms.uShp.value = lerp(0.85, 0.45, cl((p / pc - 0.6) / 0.4));
}
addEventListener("resize", () => {
  px = null;
  resize();
});
resize();
try {
  // fractional pixel ratios round the page to 1919 or 1921 pixels, this is the real number
  new ResizeObserver(([e]) => {
    const b = e.devicePixelContentBoxSize?.[0],
      d = devicePixelRatio || 1;
    // only trusted as a correction of the last pixel or two
    if (!b || Math.abs(b.inlineSize - innerWidth * d) > 3 || Math.abs(b.blockSize - innerHeight * d) > 3) return;
    px = [b.inlineSize, b.blockSize];
    resize();
  }).observe(R.domElement, { box: "device-pixel-content-box" });
} catch {}
// night: headlamp plus the nearest floodlights
const NL = Q.L ? (Q.L.hq ? 5 : 3) : 2,
  lamp = new T.SpotLight(0xfff0d8, 0, 60, 0.62, 0.65, 1.4),
  pls = Array.from({ length: NL }, () => new T.PointLight(0xffc98a, 0, 46, 1.5));
lamp.visible = false;
scene.add(lamp, lamp.target);
for (const p of pls) {
  p.visible = false;
  scene.add(p);
}
function setNight(n) {
  lamp.visible = !!n;
  for (const p of pls) p.visible = !!n;
  lamp.intensity = 60 * cl(n * 1.6);
  if (world.lampH) world.lampH.material.emissiveIntensity = 9 * n;
}
let env = null;
const pm = new T.PMREMGenerator(R);
let SN = SKY.day;
for (const k in SKY) SKY[k].k = k;
const DC = { h: 16.6, last: 0, ev: 0, busy: false, w: null, sun: null },
  DK = [
    [0, "night"],
    [4.9, "night"],
    [6.1, "teal"],
    [8.6, "day"],
    [15.8, "day"],
    [17.9, "sunset"],
    [19.0, "violet"],
    [20.3, "night"],
    [24, "night"],
  ];
function mixSky(h) {
  let i = 0;
  while (i < DK.length - 2 && h >= DK[i + 1][0]) i++;
  const A = SKY[DK[i][1]],
    B = SKY[DK[i + 1][1]],
    k = cl((h - DK[i][0]) / (DK[i + 1][0] - DK[i][0])),
    o = {};
  for (const n in A)
    o[n] =
      typeof A[n] == "number"
        ? lerp(A[n], B[n], k)
        : Array.isArray(A[n])
          ? A[n].map((v, j) => lerp(v, B[n][j], k))
          : (k < 0.5 ? A : B)[n];
  const day = h > 5.3 && h < 19.7,
    u = day ? (h - 5.3) / 14.4 : ((h + 4.3) % 24) / 9.6,
    edge = cl(Math.min(u, 1 - u) * (day ? 14 : 9));
  o.el = Math.max(2.5, (day ? 43 : 46) * Math.sin(Math.PI * u));
  o.az = day ? lerp(-98, 64, u) : lerp(-60, 70, u);
  o.sun = day ? o.sun : SKY.night.sun;
  o.si = (day ? lerp(5.2, 4.2, cl(o.el / 30)) : 0.85) * edge * edge * (3 - 2 * edge);
  o.night = day ? cl(1 - (o.el - 1) / 9) * 0.6 * (h > 12 || h < 7 ? 1 : 0) : 1;
  o.k = "cycle";
  return o;
}
function applySky(k) {
  S.sky = k;
  store.set("sky", k);
  if (k == "cycle") {
    DC.sun = null;
    setSky(mixSky(DC.h), "cycle", 1);
    return;
  }
  setSky(SKY[k] || SKY.day, k, 1);
}
// the world keeps turning: colours every frame, reflections and traced shadows in the background
function cycleTick(dt) {
  if (S.sky != "cycle") return;
  DC.h = (DC.h + (dt * 24) / 780) % 24;
  if ((DC.last += dt) < 0.2) return;
  DC.last = 0;
  setSky(mixSky(DC.h), "cycle", 0);
  if ((DC.ev += 0.2) > 4) {
    DC.ev = 0;
    envSky();
  }
  const v = U.uSun.value;
  if (DC.w && !DC.busy && (!DC.sun || DC.sun.angleTo(v) > 0.035)) {
    DC.busy = true;
    DC.sun = v.clone();
    DC.w.postMessage({ sun: v.toArray() });
  }
}
function bakeInit() {
  if (!DC.w) {
    try {
      DC.w = new Worker("bake.js");
    } catch {
      return;
    }
    DC.w.onmessage = (e) => {
      DC.busy = false;
      if (S.sky != "cycle" || DC.id != S.place) return;
      const { a, b } = e.data,
        M = world.M,
        Q2 = world.Qd;
      for (let i = 0, j = 0; i < a.length; i++, j += 4) {
        M[j + 3] = a[i];
        Q2[j + 1] = b[i];
      }
      U.uMask.value.needsUpdate = true;
      U.uNrm.value.needsUpdate = true;
    };
  }
  DC.id = S.place;
  DC.busy = false;
  DC.w.postMessage({ H: world.HS, N: world.N, S: world.S, n: world.q.gi });
}
function setSky(s, k, full) {
  SN = s;
  const e = (s.el * Math.PI) / 180,
    a = (s.az * Math.PI) / 180 + Math.PI;
  U.uSun.value.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)).normalize();
  sun.color.setRGB(...s.sun);
  sun.intensity = s.si;
  U.uSunCol.value.setRGB(...s.sun).multiplyScalar(s.si / 4);
  U.uFogSun.value.setRGB(...s.fs);
  U.uNight.value = s.night;
  U.uWind.value = s.wind;
  U.uCloud.value = k == "day" ? 0.5 : k == "storm" || k == "haze" ? 0 : 0.35;
  setNight(k == "cycle" ? Math.max(0.001, s.night) : s.night);
  scene.fog.color.setRGB(...s.h);
  scene.fog.density = s.fog;
  const u = skm.uniforms;
  u.cZ.value.setRGB(...s.z);
  u.cM.value.setRGB(...s.m);
  u.cC.value.setRGB(...s.c);
  u.cH.value.setRGB(...s.h);
  u.cS.value.setRGB(...s.s);
  u.uCl.value = s.cl;
  u.uStar.value = s.night;
  u.uDisc.value = 0;
  fin.uniforms.uEx.value = s.ex;
  fin.uniforms.uSunC.value.setRGB(...s.s).multiplyScalar(k == "storm" ? 0 : k == "sunset" ? 0.22 : lp ? 0.5 : 1);
  if (lp) {
    lp.a.uniforms.uDen.value = s.vol;
    lp.a.uniforms.uVC.value.setRGB(...s.sun).multiplyScalar(s.si);
    lp.b.uniforms.uK.value = k == "storm" ? 0.2 : 1;
  }
  if (full) s2at.x = 1e9;
  spray.m.material.uniforms.uAmb.value
    .setRGB(...s.h)
    .multiplyScalar(0.7)
    .addScalar(s.night ? 0.02 : 0.12);
  snowp.visible = true;
  snowp.material.uniforms.uA.value = s.snow ? 1 : 0.1;
  snowp.material.uniforms.uCol.value.setRGB(...s.h).multiplyScalar(1.35);
  u.uDisc.value = k == "storm" ? 0 : 1;
  for (const [t] of [[trL], [trR]])
    t.m.material.uniforms.uD.value.setRGB(
      s.h[0] * 0.42 + s.m[0] * 0.25,
      s.h[1] * 0.46 + s.m[1] * 0.3,
      s.h[2] * 0.5 + s.m[2] * 0.4,
    );
  if (full) {
    envSky();
    if (world.H) world.bakeSun(U.uSun.value);
  }
}
function envSky() {
  const s = SN,
    u = skm.uniforms;
  u.uDisc.value = 0;
  const es = new T.Scene(),
    d2 = new T.Mesh(dome.geometry, skm);
  es.add(d2);
  const gc = new T.Color(...s.h).lerp(new T.Color(...s.sun), 0.25).multiplyScalar(s.night ? 0.7 : 0.62);
  const fl = new T.Mesh(new T.CircleGeometry(90, 32).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: gc }));
  fl.position.y = -6;
  es.add(fl);
  env?.dispose();
  env = pm.fromScene(es, 0.02, 0.1, 200);
  scene.environment = env.texture;
  scene.environmentIntensity = s.env;
  u.uDisc.value = 1;
  u.uDisc.value = s.k == "storm" ? 0 : 1;
}
// ---------- tweak menu ----------
// name, default, min, max, step. Multipliers, except gravity (m/s2) and balance help (0 to 1).
// Gravity is a little over the real 9.8: our tables are short for their speed, and at 9.8 the same jump hangs long enough to look weightless.
const TW = {
  grav: ["Gravity", 10.8, 5, 18, 0.1],
  slow: ["Time scale", 1, 0.2, 1, 0.05],
  turn: ["Turn speed", 1, 0.5, 1.8, 0.05],
  grip: ["Edge hold", 1, 0.4, 2, 0.05],
  pop: ["Pop strength", 1, 0.3, 2, 0.05],
  spin: ["Spin speed", 1, 0.4, 2, 0.05],
  flip: ["Flip speed", 1, 0.4, 2, 0.05],
  land: ["Balance help", 0.45, 0, 1, 0.05],
  tough: ["Forgiving landings", 1, 0.4, 2.5, 0.05],
  mag: ["Rail magnet", 1, 0, 2, 0.05],
  brace: ["Strength in a fall", 1, 0, 2, 0.05],
};
const TS = [
  ["General", ["grav", "slow"]],
  ["Skis", ["turn", "grip"]],
  ["Jump", ["pop", "spin", "flip"]],
  ["Help", ["land", "tough", "mag"]],
  ["Ragdoll", ["brace"]],
];
const PRE = {
  Realistic: {},
  Easy: { land: 1, tough: 1.35, mag: 1.7, pop: 1.1, spin: 1.12, flip: 1.1 },
  "No assists": { land: 0, tough: 0.85, mag: 0.35 },
};
const K = Object.fromEntries(Object.entries(TW).map(([k, v]) => [k, v[1]]));
// the sliders changed meaning in version 9: setups saved by older versions start over
if (store.get("twv", 0) != 9) {
  for (const k of ["tw5", "pn5", "mine5"]) store.set(k, null);
  store.set("twv", 9);
}
for (const [k, v] of Object.entries(store.get("tw5", {}))) if (TW[k]) K[k] = v;
let PN = store.get("pn5", "Realistic");
// ---------- rider ----------
const P = {
    pos: V(),
    vel: V(),
    yaw: 0,
    rot: new T.Quaternion(),
    st: "ground",
    lean: 0,
    slip: 0,
    crouch: 0,
    prev: V(),
    n: V(0, 1, 0),
    rail: null,
    wind: 0,
    press: 0,
    sh: 0,
    tk: [0, 0],
    pr: 0,
    wx: 0,
    wy: 0,
  },
  G = { air: 0, spin: 0, flip: 0, grab: null, grabs: [], butter: 0, time: 0, maxv: 0, tr: "" },
  SP = { x: 0, z: 0, yaw: 0, sp: 36, sw: false, n: "" };
let inp = input.read();
const up = V(0, 1, 0),
  fwd = (q = P.rot) => V(0, 0, 1).applyQuaternion(q);
function ground(x, z, vx, vz) {
  const l = Math.hypot(vx, vz),
    e = 0.45;
  let dx = vx / l,
    dz = vz / l;
  if (l < 0.5) {
    dx = Math.sin(P.yaw);
    dz = Math.cos(P.yaw);
  }
  const h = world.height(x, z),
    b = (h - world.height(x - dx * e, z - dz * e)) / e,
    s = (world.height(x + dz * 0.4, z - dx * 0.4) - world.height(x - dz * 0.4, z + dx * 0.4)) / 0.8;
  return { h, n: V(-dx * b - dz * s, 1, -dz * b + dx * s).normalize() };
}
// Unit vector along the slope that points to compass direction yaw. Lifted straight up onto the slope, so the heading
// stays exactly yaw; projecting along the normal instead turns the skis uphill on a side slope.
function along(n, yaw) {
  const x = Math.sin(yaw),
    z = Math.cos(yaw);
  return V(x, -(n.x * x + n.z * z) / Math.max(n.y, 0.2), z).normalize();
}
function yawQ(n, yaw) {
  const f = along(n, yaw);
  const x = n.clone().cross(f);
  return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, n, f));
}
function warm() {
  world.boot = 1;
  world.warm(P.pos);
  world.boot = 0;
}
function spawn() {
  const v = SP.sp / 3.6;
  P.pos.set(SP.x, world.height(SP.x, SP.z), SP.z);
  P.prev.copy(P.pos);
  RP.copy(P.pos);
  P.yaw = SP.yaw + (SP.sw ? Math.PI : 0);
  P.vel.set(Math.sin(SP.yaw) * v, 0, Math.cos(SP.yaw) * v);
  rag.on = false;
  if (sk) {
    sk.sn = null;
    hat(0);
  }
  P.st = "ground";
  P.rail = null;
  P.n = ground(SP.x, SP.z, P.vel.x, P.vel.z).n;
  // drop in along the slope, not off it
  P.vel.addScaledVector(P.n, -P.vel.dot(P.n)).setLength(v);
  P.rot.copy(yawQ(P.n, P.yaw));
  P.bf = P.bfv = P.imb = P.cat = P.sv = P.wz = P.bx = P.bxv = 0;
  P.N = K.grav;
  P.pp = null;
  P.lean = P.wind = P.sh = P.slip = P.press = P.wx = P.wy = P.tilt = P.tv = 0;
  P.arm = P.held = P.low = 0;
  settle();
  G.butter = G.butT = 0;
  G.line = [];
  trL.reset();
  trR.reset();
  cs.yaw = SP.yaw;
  cs.init = 1;
  label("");
}
// everything the ground, pop and wind-up code carries from step to step starts from rest
function settle() {
  P.ext =
    P.q =
    P.th =
    P.lb =
    P.lbv =
    P.ed =
    P.om =
    P.ov =
    P.stop =
    P.chg =
    P.lr =
    P.pw =
    P.pth =
    P.chk =
    P.kv =
    P.offr =
    P.wob =
    P.land =
      0;
  P.pend = null;
}
let nT = 0;
function note(a, b = "") {
  $("n1").textContent = a;
  $("n2").textContent = b;
  $("note").className = "on";
  nT = 1.8;
}
let lbT = 0;
function label(t, done) {
  const e = $("trick");
  if (!t) {
    if (!done && lbT <= 0) e.className = "";
    return;
  }
  e.textContent = t;
  e.className = "live";
  if (done) {
    lbT = 2.2;
    link.send({ t: "trick", n: t, p: "" });
  }
}
function buzz(ms, s) {
  try {
    if (Native && Native.rumble) Native.rumble(ms, s);
    else
      for (const g of navigator.getGamepads?.() || [])
        g?.vibrationActuator?.playEffect?.("dual-rumble", { duration: ms, strongMagnitude: s, weakMagnitude: s * 0.6 });
  } catch {}
}
function burst(n, k = 1) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28,
      r = Math.random();
    spray.emit(
      P.pos.x + Math.cos(a) * r * 0.5,
      P.pos.y + 0.05,
      P.pos.z + Math.sin(a) * r * 0.5,
      P.vel.x * 0.55 + Math.cos(a) * r * 3.4 * k,
      P.vel.y * 0.3 + (1 + Math.random() * 2.6) * k,
      P.vel.z * 0.55 + Math.sin(a) * r * 3.4 * k,
      0.5 + Math.random() * 0.8,
      Math.random() < 0.45 ? 0.03 + Math.random() * 0.03 : 0.22 + Math.random() * 0.3,
    );
  }
}
const rag = new Ragdoll(world),
  UT = 2.5;
function crash(kind = "fall", force = 0) {
  if (P.st == "crash" || !sk) return;
  const v = P.vel,
    sp = v.length(),
    q = P.rot,
    om = V(P.wx || 0, P.wy || 0, 0).applyQuaternion(q),
    d = V(v.x, 0, v.z);
  if (d.lengthSq() > 0.01) d.normalize();
  // tripping: feet stop, the body keeps going
  const side = up.clone().cross(d);
  if (kind == "edge" || kind == "rail")
    om.addScaledVector(side, Math.min(7, sp * 0.38)).addScaledVector(d, (Math.random() - 0.5) * 5);
  else if (kind == "solid") om.addScaledVector(side, -Math.min(4, sp * 0.2)).add(V(0, (Math.random() - 0.5) * 7, 0));
  else om.addScaledVector(side, Math.min(3, sp * 0.12));
  om.clampLength(0, 11);
  P.st = "crash";
  P.ct = 0;
  P.rail = null;
  rag.k = K.brace;
  const hard = force + sp * 0.45;
  rag.start(sk.points(), v, om, hard > 7 / Math.max(0.5, K.tough), sk.bd);
  P.big = hard > 10;
  P.slo = 0;
  hat(0);
  P.pos.copy(rag.p[0]);
  P.prev.copy(P.pos);
  if (P.pend) {
    P.pend.r.ok = 0;
    if (why) P.pend.r.w = why;
    link.send(P.pend.r);
    P.pend = null;
  }
  label(why && kind != "solid" ? "Bail: " + why.toLowerCase() : "Bail", 1);
  why = "";
  G.grab = null;
  for (const t of [trL, trR]) t.add(P.pos.x, P.pos.y, P.pos.z, 0, 0, 0, 0.05, 0);
}
// a big hit can knock the hat off
const HT = { o: null, v: V() };
function hat(m) {
  if (m == 0) {
    if (HT.o) {
      scene.remove(HT.o);
      HT.o = null;
      sk.hm.beanie.visible = S.look.head == 0;
    }
    return;
  }
  if (HT.o || S.look.head != 0) return;
  const b = sk.hm.beanie;
  b.updateWorldMatrix(true, false);
  const o = (HT.o = new T.Mesh(b.geometry, b.material));
  b.matrixWorld.decompose(o.position, o.quaternion, o.scale);
  o.castShadow = true;
  scene.add(o);
  b.visible = false;
  HT.v
    .copy(rag.vel)
    .multiplyScalar(0.7)
    .add(V(Math.random() * 2 - 1, 2.6, Math.random() * 2 - 1));
  HT.w = V(Math.random() * 8 - 4, Math.random() * 6 - 3, Math.random() * 8 - 4);
}
function hatTick(dt) {
  const o = HT.o;
  if (!o || HT.v.lengthSq() < 0.01) return;
  HT.v.y -= 9 * dt;
  HT.v.multiplyScalar(Math.exp(-0.5 * dt));
  o.position.addScaledVector(HT.v, dt);
  const c = V(0, 0.2, 0).applyQuaternion(o.quaternion).add(o.position),
    h = world.height(c.x, c.z) + 0.07;
  if (c.y < h) {
    o.position.y += h - c.y;
    HT.v.y = Math.abs(HT.v.y) * 0.2;
    HT.v.multiplyScalar(Math.exp(-6 * dt));
    HT.w.multiplyScalar(Math.exp(-7 * dt));
    if (HT.v.length() < 0.25) HT.v.set(0, 0, 0);
  }
  const w = HT.w.length();
  if (w > 0.05) o.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(HT.w.clone().divideScalar(w), w * dt));
}
function getUp() {
  const p = rag.p[0],
    gx = world.grad(p.x, p.z, 8),
    y = Math.atan2(-gx[0], -gx[1]);
  sk.snap();
  rag.on = false;
  P.pos.set(p.x, world.height(p.x, p.z), p.z);
  P.prev.copy(P.pos);
  RP.copy(P.pos);
  P.yaw = y;
  P.st = "up";
  P.ut = 0;
  P.vel.set(0, 0, 0);
  P.n = ground(p.x, p.z, Math.sin(y), Math.cos(y)).n;
  P.rot.copy(yawQ(P.n, y));
  P.wind = P.sh = P.lean = P.wy = P.wx = P.press = P.bf = P.bfv = P.imb = P.cat = P.sv = P.tilt = P.tv = 0;
  settle();
  P.N = K.grav;
  P.pp = null;
  P.arm = 2;
  cs.yaw = y;
  trL.reset();
  trR.reset();
}
// ---------- tricks are read back from the motion, never from a button ----------
const GB = {
  safety: ["Melon", "Indy"],
  mute: ["Mute", "Stalefish"],
  japan: ["Japan", "Roast Beef"],
  nose: ["Nose", "Nose"],
  tail: ["Tail", "Tail"],
  blunt: ["Nose Mute", "Tail Indy"],
  method: ["Method", "Stale Tweak"],
  truck: ["Rocket", "Rocket"],
};
const GN = {
  safety: "Safety",
  mute: "Mute",
  japan: "Japan",
  nose: "Nose",
  tail: "Tail",
  blunt: "Blunt",
  method: "Method",
  truck: "Double Nose",
};
function pickGrab(I) {
  const l = I.lb,
    r = I.rb;
  if (!l && !r) return null;
  if (l && r) return { g: "truck", s: 1 };
  const s = l ? 1 : -1,
    a = Math.hypot(I.lx, I.ly) > Math.hypot(I.rx, I.ry) ? [I.lx, I.ly] : [I.rx, I.ry],
    m = Math.hypot(...a);
  if (m < 0.35) return { g: "safety", s };
  const x = a[0] * s * -1,
    y = a[1]; // x>0 = outward
  if (Math.abs(y) > Math.abs(x) * 1.6) return { g: y > 0 ? "nose" : "tail", s };
  if (Math.abs(x) > Math.abs(y) * 1.6) return { g: x > 0 ? "method" : "mute", s };
  return { g: y > 0 ? "blunt" : "japan", s };
}
function airName() {
  const cork = G.nf > 0 && Math.abs(G.spin) > 1.4,
    s = Math.round(Math.abs(cork ? G.tot : G.spin) / Math.PI) * 180,
    f = G.nf || 0,
    D = ["", "", "Double ", "Triple ", "Quad "][f] || "",
    n = [];
  if (f && s >= 180) n.push(`${D}${G.fd > 0 ? "Rodeo" : "Cork"} ${s}`);
  else if (f) n.push(`${D}${G.flip > 0 ? "Frontflip" : "Backflip"}`);
  else if (s) n.push(`${G.spin > 0 ? "Left" : "Right"} ${s}`);
  if (G.shT > 0.35 && !s) n.push("Shifty");
  const g = [...new Set(G.grabs)].map((q) => (sk.bd ? GB[q][G.gs > 0 ? 0 : 1] : GN[q]));
  if (g.length) n.push(g.join(" to "));
  if (!n.length) n.push("Straight Air");
  return (G.sw ? "Switch " : "") + n.join(" ");
}
// ---------- the body in the air is a real spinning body: momentum is set at the lip and then conserved ----------
// Body frame: x = the rider's left, y = head, z = ski tips. Spin turns about y, flips about x.
const AIR = {
  I: [13, 3.1], // kg m2, a standing body end over end and about its long axis
  tuck: 0.5, // share of that left in a full tuck: tucking doubles the speed of a spin
  check: 1.4, // arms thrown wide against the spin: this much more inertia, so slower
  spin: 4.3, // rad/s from a full wind-up released with the left stick, standing tall
  hold: 0.6, // share of that you get when only the shoulders go and the left stick stays still
  flip: 3.6, // rad/s from a full pull or push of the right stick
  drag: 0.0026, // 1/m, air drag. Light, so speed carries through a jump
  late: 0.16, // s after the lip in which the trigger and the left stick still count, fading to nothing
  trim: 1.25, // rad/s, how fast the left stick pitches the whole body in flight
  yaw: 1.05, // rad/s, the same for turning the skis
  look: 0.8, // s before touchdown that balance help starts to level the rider
  cone: 1.25, // rad, further off than this and nothing helps
};
// one trigger pulls one leg up and gives most of a tuck, both give all of it
const tucked = () => 0.65 * Math.max(P.tk[0], P.tk[1]) + 0.35 * Math.min(P.tk[0], P.tk[1]);
const RB = { L: V(), I: V(13, 3.1, 13) };
function inertia(open) {
  const t = open ? 0 : cl(tucked() + (G.grab ? 0.3 : 0)),
    k = 1 - (1 - AIR.tuck) * t;
  RB.I.set(AIR.I[0] * k, AIR.I[1] * k * (open ? 1 : lerp(1, AIR.check, P.chk || 0)), AIR.I[0] * k);
  return RB.I;
}
function setL() {
  const I = inertia(1);
  RB.L.set(P.wx * I.x, P.wy * I.y, (P.wz || 0) * I.z).applyQuaternion(P.rot);
  // you throw the spin around a nearly vertical axis, not around the slope of the ramp
  const s = P.wy * I.y;
  if (Math.abs(s) > 1 && P.st == "air") {
    const u = up.clone().applyQuaternion(P.rot),
      q = u.clone().lerp(up, 0.12).normalize();
    RB.L.addScaledVector(q, s).addScaledVector(u, -s);
  }
}
// left stick pushed the way the shoulders are wound: this is what lets the stored spin go
const relStick = (I, w) => cl((Math.sign(w) * I.lx - 0.08) * 1.5);
function takeoff(pop = 0) {
  const v = P.vel,
    I = inp,
    snow = P.st == "ground",
    w = snow ? P.chg || 0 : 0,
    aw = Math.abs(w),
    rel = Math.max(P.lr || 0, relStick(I, w)),
    pw = snow ? (P.pw || 0) * 0.78 + cl((P.pth || 0) * 0.35, -0.4, 0.4) : 0,
    f = Math.sign(pw) * Math.max(0, Math.abs(pw) - 0.12) * 1.14,
    k = 0.8 + 0.2 * pop;
  G.sw = fwd().dot(v) < 0 && Math.hypot(v.x, v.z) > 2;
  P.popped = pop ? 1 : 0;
  G.air = 0;
  G.spin = G.flip = G.tot = 0;
  G.nf = 0;
  G.inv = 0;
  G.top = P.pos.y;
  G.grab = null;
  G.grabs = [];
  G.shT = 0;
  P.chk = 0;
  // the curve of the ramp is already tipping you backwards when you leave it; the rider presses most of that away
  const lip = cl((P.N - g0()) / Math.max(7, v.length()), 0, 2) * lerp(0.42, 0.1, cl(K.land)) * (G.sw ? -1 : 1);
  P.wy = -w * AIR.spin * lerp(AIR.hold, 1, rel) * K.spin * k + (snow ? (P.om || 0) * (aw > 0.2 ? 0.8 : 0.25) : 0);
  P.chg = w * (1 - rel); // what is still wound can be let go for a moment after the lip
  P.wx = f * AIR.flip * K.flip * k - lip + (snow ? cl(P.bf || 0, -0.6, 0.6) * 0.45 * (1 - 0.5 * cl(K.land)) : 0);
  P.wz = 0;
  // cork: shoulders wound, left stick in the lower corner on the same side
  P.wx -= 2.3 * K.flip * cl((aw - 0.3) * 2.5) * cl((Math.sign(w) * I.lx - 0.1) * 1.8) * cl((-I.ly - 0.12) * 1.4);
  G.fd = P.wx; // which way the body was thrown over
  P.st = "air";
  P.trm = V();
  setL();
  for (const e of world.pipes || []) {
    const u = P.pos.x - e.x;
    if (P.pos.z > e.z0 - 10 && P.pos.z < e.z1 + 10 && Math.abs(u) > 7.5 && Math.abs(u) < 12.5 && v.y > 1.5) {
      v.x = -Math.sign(u) * (0.35 + v.y * 0.03);
      P.pipe = 1;
    }
  }
}
const g0 = () => K.grav * 0.97;
let why = "";
// How far off a landing may be before straight legs cannot save it. 1 = the edge of falling.
const TOL = {
  back: 0.66, // rad, weight behind the feet
  front: 0.56, // rad, over the toes: less room, the boots stop you
  roll: 0.52, // rad, leaning to a side
  yaw: 0.74, // rad, skis across the direction of travel
  hit: 9, // m/s into the slope
  spin: 8.5, // rad/s still turning
};
function land(gr) {
  const n = gr.n,
    iq = P.rot.clone().invert(),
    nb = n.clone().applyQuaternion(iq),
    pe = -Math.atan2(nb.z, nb.y),
    ro = Math.atan2(nb.x, nb.y),
    f = fwd(),
    hv = Math.hypot(P.vel.x, P.vel.z),
    yaw = Math.atan2(f.x, f.z),
    vy = Math.atan2(P.vel.x, P.vel.z),
    raw = wrap(yaw - vy),
    sw = Math.abs(raw) > Math.PI / 2,
    off = hv > 2.5 ? (sw ? wrap(raw + Math.PI) : raw) : 0,
    imp = -P.vel.dot(n),
    tg = K.tough * lerp(0.86, 1.17, cl(K.land)) * (P.pipe ? 1.7 : 1),
    legs = 1 - 0.3 * cl(tucked() + (G.grab ? 0.6 : 0)), // tucked legs have less room to give
    fb = pe * (sw ? -1 : 1),
    wy = P.wy || 0,
    big = G.air > 0.3 || !!P.offr;
  P.pos.y = gr.h;
  const rep = {
    t: "land",
    p: +(fb * 57.3).toFixed(0),
    r: +(ro * 57.3).toFixed(0),
    y: +(off * 57.3).toFixed(0),
    i: +imp.toFixed(1),
    a: +G.air.toFixed(2),
    h: +((G.top || 0) - P.pos.y).toFixed(1),
    n: "",
    ok: 1,
  };
  G.rep = rep;
  let E = 0,
    eb = 0,
    es = 0;
  if (big) {
    const nm = airName(),
      soft = 1.35 - 0.35 * world.piste(P.pos.x, P.pos.z), // deep snow takes a harder hit
      hard = Math.max(0, imp - 4) / ((TOL.hit * legs * soft - 4) * tg),
      e = [
        [Math.abs(fb) / ((fb < 0 ? TOL.back : TOL.front) * tg), fb < 0 ? "Too far back" : "Over the front"],
        [Math.abs(ro) / (TOL.roll * tg), "Leaning sideways"],
        [
          (Math.abs(off) / (TOL.yaw * tg)) * cl(hv / 6),
          Math.abs(wy) > 1.2 ? (Math.sign(off) == Math.sign(wy) ? "Over-rotated" : "Under-rotated") : "Skis sideways",
        ],
        [hard, "Landed too hard"],
        [Math.max(0, Math.abs(wy) - 3.5) / ((TOL.spin - 3.5) * tg), "Still spinning"],
        [G.grab && G.air > 0.6 ? 0.45 : 0, "Still holding the grab"],
      ],
      rest = 1 + 0.25 * hard + e[5][0] * 0.6; // a hard hit makes every other mistake worse
    eb = e[0][0] * rest;
    es = Math.hypot(e[1][0], e[2][0], e[4][0]) * rest;
    E = Math.hypot(...e.map((q) => q[0]));
    e.sort((a, b) => b[0] - a[0]);
    why = nb.y < 0.3 ? "Landed upside down" : e[0][1];
    rep.n = nm;
    rep.e = +E.toFixed(2);
    rep.w =
      E < 0.32
        ? "Clean"
        : { "Too far back": "Backseat", "Over the front": "Weight forward", "Leaning sideways": "Off balance" }[why] ||
          (/rotated|Skis|spinning/.test(why) ? "Skidded" : /hard/.test(why) ? "Heavy" : "Off balance");
    // only a hopeless landing throws you at once. Anything closer goes into the balance below and can still be saved
    if (nb.y < 0.3 || Math.max(eb, es) > 1.7 || hard > 1.25) {
      P.yaw = yaw;
      P.pend = { r: rep, t: 0 };
      return crash(/rotated|sideways$/.test(why) ? "edge" : "fall", imp * 0.6);
    }
    label(nm, 1);
    G.tr = nm;
    if (E < 0.6) link.send(rep);
    else P.pend = { r: rep, t: 0.8 };
  }
  P.st = "ground";
  P.offr = P.pipe = 0;
  P.yaw = yaw;
  P.n = n;
  P.ext = big ? 0 : (P.ext || 0) * 0.5;
  P.land = cl(imp / 7.5, 0.05, 1);
  P.lk = P.land * (G.air > 0.25 ? 1 : 0);
  // What was wrong in the air has to be saved on the snow, by the balance in step(). 0.85 is about the limit with
  // no help from the player, 1.25 with the left stick pushed the right way in time.
  P.bf = cl(P.bf || 0, -0.3, 0.3) * 0.3 + Math.sign(fb) * eb * 0.5;
  P.bfv = Math.sign(fb) * eb * 1.75;
  {
    // skis across the travel stop the feet and the body topples on along it
    const s = Math.abs(ro) / TOL.roll > Math.abs(off) / TOL.yaw ? Math.sign(ro) : Math.sign(off) * (sw ? -1 : 1);
    P.lb = s * es * 0.5;
    P.lbv = s * es * 1.75;
  }
  P.th = cl(ro + (P.tilt || 0), -0.9, 0.9) - (P.lb || 0) * LB;
  P.tv = 0;
  P.q = -imp;
  P.sv = cl(wy * 0.8, -5, 5) * Math.min(1, G.air * 1.6);
  P.N = g0() + imp * 4;
  P.ed = 0;
  P.wob = E > 0.45 ? Math.min(E, 1.2) * 0.8 : 0;
  if (big) P.vel.multiplyScalar(1 - 0.12 * cl(E - 0.35));
  if (G.air > 0.22) {
    snd.hit(cl(imp / 10, 0.12, 0.9), 220);
    burst(Math.round(cl(imp * 6, 6, 90)), cl(imp / 7, 0.4, 1.4));
    buzz(90 + imp * 10, cl(imp / 11, 0.1, 1));
    cs.shake = Math.max(cs.shake, cl(imp / 20, 0, 0.5));
  }
  if (big) P.wind = P.chg = P.pw = P.pth = P.lr = 0;
  P.sh = 0;
  G.grab = null;
}
let ttl = { t: 9, p: V() },
  ttlc = 0;
function timeToLand() {
  const p = P.pos.clone(),
    v = P.vel.clone();
  for (let t = 0; t < 3.2; t += 0.08) {
    p.addScaledVector(v, 0.08);
    v.y -= K.grav * 0.08;
    if (p.y < world.height(p.x, p.z)) return { t, p };
  }
  return { t: 9, p };
}
// The start of a rail you are already riding at: how far ahead (al) and how far to the left of your line (la), in m
function railAhead() {
  const p = P.pos,
    v = P.vel,
    h = Math.hypot(v.x, v.z);
  let o = null;
  if (h > 3)
    for (const r of world.rails) {
      const a = r.pts[0],
        dx = a[0] - p.x,
        dz = a[2] - p.z;
      if (dx * dx + dz * dz > 170) continue;
      const ux = v.x / h,
        uz = v.z / h,
        al = dx * ux + dz * uz,
        la = dx * uz - dz * ux,
        b = r.pts[1],
        l = Math.hypot(b[0] - a[0], b[2] - a[2]);
      if (al < 0.3 || al > h * 1.1 || Math.abs(la) > 0.9 || ((b[0] - a[0]) * ux + (b[2] - a[2]) * uz) / l < 0.92) continue;
      if (!o || al < o.al) o = { al, la, h };
    }
  return o;
}
function tryRail() {
  if (P.vel.y > 3.2) return false;
  const p = P.pos;
  for (const r of world.rails) {
    const a = r.pts[0],
      b = r.pts[r.pts.length - 1];
    if (
      p.x < Math.min(a[0], b[0]) - 2.5 ||
      p.x > Math.max(a[0], b[0]) + 2.5 ||
      p.z < Math.min(a[2], b[2]) - 1 ||
      p.z > Math.max(a[2], b[2]) + 1
    )
      continue;
    for (let i = 1; i < r.pts.length; i++) {
      const A = r.pts[i - 1],
        B = r.pts[i],
        l = r.cum[i] - r.cum[i - 1],
        dx = (B[0] - A[0]) / l,
        dy = (B[1] - A[1]) / l,
        dz = (B[2] - A[2]) / l,
        s = (p.x - A[0]) * dx + (p.y - A[1]) * dy + (p.z - A[2]) * dz;
      if (s < -0.25 || s > l + 0.05) continue;
      const cx = p.x - A[0] - dx * s,
        cy = p.y - A[1] - dy * s,
        cz = p.z - A[2] - dz * s,
        lat = Math.hypot(cx, cz),
        R = 0.22 + r.w * 0.75 + 0.12 * K.mag; // half a ski stance plus the width of the rail, m
      if (lat > R || cy < -0.42 || cy > 0.2 || (P.vel.y > 0.9 && cy > 0.02)) continue;
      const vs = P.vel.x * dx + P.vel.y * dy + P.vel.z * dz;
      if (Math.abs(vs) < 1.2) continue;
      const S = r.cum[i - 1] + s;
      if ((vs > 0 && S > r.len - 0.7) || (vs < 0 && S < 0.7)) continue;
      G.on = G.air > 0.35 && Math.abs(G.spin) > 1.2 ? Math.round(Math.abs(G.spin) / (Math.PI / 2)) * 90 : 0;
      P.st = "rail";
      P.rail = { r, s: cl(S, 0.02, r.len - 0.02), v: vs, off: V(cx, cy, cz), h: null };
      G.railT = 0;
      G.sws = 0;
      const f = fwd(),
        pth = Math.atan2(dx * Math.sign(vs), dz * Math.sign(vs));
      P.yaw = Math.atan2(f.x, f.z);
      P.rel = wrap(P.yaw - pth);
      P.rk = Math.round(P.rel / (Math.PI / 2));
      // bx > 0: leaning to the right of travel, in the picture, on the gauge and in which way the stick must go
      const sx = cx * Math.cos(pth) - cz * Math.sin(pth),
        vp = P.vel.x * Math.cos(pth) - P.vel.z * Math.sin(pth);
      P.bx = cl((-sx / R) * 0.4, -0.45, 0.45);
      P.bxv = cl(-vp * 0.5, -1.2, 1.2);
      P.bal = Math.abs(P.bx);
      P.rs = cl(P.wy * 0.5, -3, 3);
      P.ext = 0;
      P.wind = P.chg = P.lr = 0;
      snd.hit(0.5, 900);
      buzz(60, 0.4);
      return true;
    }
  }
  return false;
}
function railName() {
  const k = ((P.rk % 4) + 4) % 4,
    n = (G.on ? G.on + " On, " : "") + (k % 2 ? "Rail Slide" : k == 2 ? "Switch 50-50" : "50-50");
  return n + (G.sws ? `, ${G.sws > 1 ? G.sws + " " : ""}Switch-up` : "");
}
// Hold a trigger: the rider sinks exactly as deep as the trigger. Let go: the legs spring.
// Letting go counts from the moment the trigger falls quickly below 60% of its depth, not at zero: about 40 ms sooner.
// Easing it up slowly just stands the rider up again.
function popInput(I, dt) {
  P.kv = I.hold ? Math.min(1, (P.kv || 0) + dt / 0.14) : 0; // a key has no depth, so it sinks over 0.14 s
  const v = Math.max(I.lt, I.rt, P.kv);
  if (P.arm == 2) {
    if (v < 0.06) P.arm = 0;
    P.held = P.low = 0;
    return 0;
  }
  if (P.arm != 1) {
    P.low = 0;
    if (v < 0.04) return 0;
    P.arm = 1;
    P.held = P.dep = 0;
  }
  P.held += dt;
  P.dep = Math.max(v, P.dep - 1.5 * dt);
  P.low = v;
  if (v < 0.6 * P.dep) {
    const s = cl(P.dep) * (0.4 + 0.6 * cl(P.held / 0.3)); // legs need 0.3 s under load to give everything back
    P.arm = v < 0.06 ? 0 : 2;
    P.low = 0;
    return Math.max(0.08, s);
  }
  if (v < 0.04) P.arm = P.low = 0;
  return 0;
}
// ---------- physics ----------
// Seconds, metres, radians, and force per kilo of rider (m/s2), so 1 g is K.grav.
const SKI = {
  edge: 0.05, // s, the ankles roll the skis onto the edge about this fast
  rMin: 6.5, // m, the tightest arc a bent park ski draws
  aMax: 14, // m/s2, sideways push a good carve holds: about 1.3 g, or 52 degrees of lean
  lead: 0.06, // rad, the feet point into a new turn by this much as the edge bites, before the body follows
  lean: 9.5, // 1/s, how briskly the body swings across from edge to edge
  skid: 0.52, // rad, full stick lets the tails out this far. 80% stick is the end of the clean carve
  stop: 1.3, // rad, stick in a lower corner: skis almost across
  follow: 5.5, // 1/s, how fast skis swing to the angle asked for, and back in line when flat
  flat: 0.32, // friction sideways with flat skis: they slide, but not far
  hard: 1.55, // friction sideways on the edge on a groomed piste: the edge cuts in, so more than 1
  soft: 1.05, // the same in loose snow
  glide: 0.055, // friction along the ski
  air: 0.0064, // 1/m, wind on a rider standing tall: settles near 57 km/h on a park run, the speed the jumps are built for
  airLow: 0.0026, // 1/m, the same crouched: going down on the trigger is how you gain speed
  leg: 11, // 1/s, legs as a spring: they give and come back in about half a second
  damp: 0.8, // 1 = no bounce at all
  push: 80, // m/s2, the most legs can push back, about 7 g for an instant
  give: 0.5, // m, how far they fold before the rider sits on the skis
};
const LB = 0.75; // rad of visible body tilt at the moment sideways balance is lost
// A body over its feet is a stick standing on end: it tips by itself with a time constant of 1/sqrt(TIP) = 0.44 s,
// and the legs can only push back with a limited force. Inside that limit it looks steady, outside you watch it go.
const TIP = 5.2;
const hold = (x, v, to, max, dt) => v + (x * TIP + cl((to - x) * 24 - v * 7, -max, max)) * dt;
const ss = (a, b, x) => ((x = cl((x - a) / (b - a))), x * x * (3 - 2 * x));
// Right stick winds the shoulders. The skeleton turns at once (P.wind), the stored spin (P.chg) fills over 0.6 s of holding.
function windUp(I, dt) {
  P.wind = lerp(P.wind, I.rx * (0.8 + 0.5 * Math.abs(P.chg || 0)), damp(11, dt));
  const d = I.rx - (P.chg || 0),
    fill = I.rx * P.chg >= 0 && Math.abs(I.rx) > Math.abs(P.chg);
  P.chg += cl(d, -dt / (fill ? 0.6 : 0.22), dt / (fill ? 0.6 : 0.22));
  // letting it go on the snow only turns the skis: a push up to 0.15 s before the pop still counts, earlier ones leak away
  const r = Math.abs(P.chg) > 0.1 ? relStick(I, P.chg) : 0;
  P.lr = Math.max(r, (P.lr || 0) - dt / 0.15);
  if (P.lr >= r && r > 0.3) P.chg *= Math.exp(-1.6 * r * dt);
  // flips: position of the stick at the lip, plus a little for a quick throw from the other side
  const o = P.pw || 0;
  P.pw = lerp(o, I.ry, damp(12, dt));
  P.pth = ((P.pth || 0) + P.pw - o) * Math.exp(-dt / 0.25);
}
function railStep(I, pop, dt) {
  if (G.railT < 0.2) pop = 0; // letting go a moment late, already on the rail, is still the pop that got you there
  const p = P.pos,
    v = P.vel,
    g = K.grav,
    q = P.rail,
    r = q.r,
    at = (s) => world.railAt(r, cl(s, 0, r.len));
  G.railT += dt;
  windUp(I, dt);
  let c = at(q.s);
  const sg = Math.sign(q.v);
  q.v += (-c.d.y * g - sg * 0.06 * g) * dt; // 0.06: a waxed base on steel
  q.s += q.v * dt;
  c = at(q.s);
  // the entry is off centre by up to a ski width; slide onto the rail instead of jumping onto it
  q.off.multiplyScalar(Math.exp(-11 * dt));
  p.copy(c.p).add(q.off);
  v.copy(c.d).multiplyScalar(q.v);
  // direction over 1.2 m, so the joints of a curved rail are not felt as kicks
  const d = at(q.s + 0.6)
      .p.sub(at(q.s - 0.6).p)
      .multiplyScalar(sg),
    pth = Math.atan2(d.x, d.z),
    bend = q.h == null ? 0 : wrap(pth - q.h) / dt;
  q.h = pth;
  q.b = lerp(q.b || 0, bend, damp(12, dt));
  // left stick: a small push leans and keeps you centred, past about half way it turns the skis, up to 5.2 rad/s.
  // In between the skis rest at 0, 90 and 180 degrees.
  const al = Math.abs(I.lx),
    tn = cl((al - 0.38) / 0.62),
    k = Math.round((P.rel + 0.09 * (P.rs || 0)) / (Math.PI / 2)); // a flick that is already turning carries on
  P.rs = lerp(P.rs || 0, -Math.sign(I.lx) * tn * 5.2 - 9 * (1 - tn) * (1 - tn) * (P.rel - (k * Math.PI) / 2), damp(15, dt));
  P.rel += P.rs * dt;
  P.yaw = pth + P.rel;
  if (k != P.rk) {
    if ((k - P.rk) % 4) G.sws++;
    P.rk = k;
  }
  {
    // bx > 0 leans right, and the stick to the left brings it back. Nothing random: what tips you is how you got on,
    // how hard you turn, and the bends of the rail
    const lean = Math.sign(I.lx) * cl(al / 0.38) * (1 - tn) * 3.8 + I.rx * 2.2,
      legs = 1 + 2.4 * cl(K.land);
    P.bxv = hold(P.bx, P.bxv, 0, legs, dt) + (lean + 0.22 * q.v * q.b * sg + 0.12 * P.rs) * dt;
    P.bx += P.bxv * dt;
    P.bal = Math.abs(P.bx);
  }
  const un = up.clone().addScaledVector(c.d, -c.d.y).normalize();
  P.rot.slerp(yawQ(un, P.yaw), damp(28, dt));
  P.crouch = lerp(P.crouch, Math.max(0.36, 0.1 + 0.9 * (P.low || 0)), damp(12, dt));
  P.tilt = P.th = 0;
  if (P.bal > 1) {
    // lost it: step off to the side you were leaning to. The landing decides whether you stay up
    const s = Math.sign(P.bx),
      h = Math.hypot(v.x, v.z) || 1,
      x = v.x,
      z = v.z;
    v.x -= (z / h) * s * 1.3;
    v.z += (x / h) * s * 1.3;
    label(railName() + ", lost balance", 1);
    p.y += 0.04;
    P.chg = 0;
    takeoff();
    P.wz = s * 1.5;
    setL();
    P.rcd = 0.6;
    P.rail = null;
    P.offr = 1;
    return;
  }
  if (pop || (q.v > 0 ? q.s >= r.len : q.s <= 0) || Math.abs(q.v) < 0.4) {
    const nm = railName(),
      rs = P.rs;
    p.y += 0.05;
    takeoff(pop);
    if (pop) v.y += (0.7 + 1.9 * pop) * K.pop;
    P.wy += rs * 0.8;
    setL();
    P.rail = null;
    P.rcd = 0.4;
    label(nm, 1);
  }
}
// returns true when the air ended in this step
function airStep(I, pop, dt) {
  const p = P.pos,
    v = P.vel,
    g = K.grav;
  if (pop && G.air < AIR.late && !P.popped) {
    v.y += (0.6 + 2.2 * pop) * K.pop * (1 - (G.air / AIR.late) ** 2);
    P.popped = 1;
    snd.hit(0.12 + 0.2 * pop, 500);
  }
  G.air += dt;
  G.top = Math.max(G.top, p.y);
  v.y -= g * dt;
  v.multiplyScalar(1 - AIR.drag * v.length() * dt);
  if ((ttlc -= dt) < 0) {
    ttl = timeToLand();
    ttlc = 0.08;
  } else ttl.t -= dt;
  const gb = pickGrab(I);
  if (gb && G.air > 0.12) {
    if (!G.grab || G.grab.g != gb.g || G.grab.s != gb.s) {
      G.grab = gb;
      G.gH = 0;
      G.gs = gb.s;
    }
    G.gH += dt;
    if (G.gH > 0.2 && G.grabs[G.grabs.length - 1] != gb.g) G.grabs.push(gb.g);
  } else G.grab = null;
  const opp = cl((-I.lx * I.rx - 0.08) * 4), // sticks pulled apart: a shifty
    free = G.grab ? 0 : 1;
  P.sh = lerp(P.sh, opp * cl(I.lx - I.rx, -1.6, 1.6) * 0.75, damp(8, dt));
  if (opp > 0.4) G.shT += dt;
  P.wind = lerp(P.wind, I.rx, damp(6, dt));
  // a shifty, or shoulders against the spin, opens the body and brakes it
  const against = free * Math.max(opp, cl(I.rx * P.wy * 0.5));
  P.chk = lerp(P.chk || 0, against, damp(10, dt));
  const J = inertia(),
    iq = P.rot.clone().invert(),
    Lb = RB.L.clone().applyQuaternion(iq);
  // the left stick a moment late still lets the wind-up go, for less
  if (P.chg && G.air < AIR.late) {
    const r = relStick(I, P.chg) * (1 - G.air / AIR.late);
    if (r > 0) {
      Lb.y -= P.chg * r * (1 - AIR.hold) * AIR.spin * K.spin * AIR.I[1];
      P.chg *= 1 - r;
    }
  } else P.chg = 0;
  // Momentum is conserved. Arms can only nudge it: 1.6 rad/s2 along the spin, 4 rad/s2 to brake it
  if (free) {
    Lb.y -= I.rx * (I.rx * P.wy > 0 ? 4 : 1.6) * (1 - opp) * K.spin * J.y * dt;
    Lb.x += I.ry * (I.ry * P.wx < 0 ? 2.6 : 1.4) * K.flip * J.x * dt;
  }
  Lb.multiplyScalar(Math.exp(-(0.03 + 0.9 * opp) * dt));
  RB.L.copy(Lb).applyQuaternion(P.rot);
  const w = V(Lb.x / J.x, Lb.y / J.y, Lb.z / J.z),
    gn = world.grad(ttl.p.x, ttl.p.z, 1.2),
    nn = V(-gn[0], 1, -gn[1]).normalize(),
    h = Math.hypot(v.x, v.z) || 1,
    u = V();
  {
    // Balance help. It looks 0.8 s ahead, only acts when you are nearly right, and is slow, so a bad takeoff stays a bad takeoff
    const A = K.land * (0.6 + 1.7 * ss(AIR.look, AIR.look - 0.4, ttl.t)) * (free ? 1 : 0.6),
      nb = nn.clone().applyQuaternion(iq),
      tl = Math.acos(cl(nb.y, -1, 1)),
      on = ss(AIR.cone, AIR.cone - 0.3, tl) * ss(2.6, 1.6, Math.abs(w.x)) * cl(1.4 - 3 * Math.abs(I.ry)),
      l = Math.hypot(nb.x, nb.z) || 1;
    u.x = ((nb.z / l) * tl * 3.2 - w.x) * on;
    u.z = ((-nb.x / l) * tl * 3.2 - w.z) * on;
    // and turns the skis the last bit into the direction of travel, forwards or backwards
    const f = fwd(),
      y = wrap(Math.atan2(f.x, f.z) - Math.atan2(v.x, v.z)),
      e = Math.abs(y) > Math.PI / 2 ? wrap(y + Math.PI) : y;
    if (nb.y > 0.5)
      u.y =
        (-e * 3.2 - w.y) *
        ss(0.95, 0.6, Math.abs(e)) *
        ss(2.8, 1.8, Math.abs(w.y)) *
        cl(1.4 - 3 * Math.abs(I.rx)) *
        ss(AIR.look, AIR.look - 0.3, ttl.t);
    u.clampLength(0, A);
  }
  u.y -= I.lx * AIR.yaw * free * (1 - opp);
  if (free)
    u.add(
      V(v.z / h, 0, -v.x / h)
        .applyQuaternion(iq)
        .multiplyScalar(I.ly * AIR.trim),
    );
  P.trm.lerp(u.applyQuaternion(P.rot), damp(10, dt));
  w.add(P.trm.clone().applyQuaternion(iq));
  {
    const l = P.trm.length();
    if (l > 1e-3) RB.L.applyQuaternion(new T.Quaternion().setFromAxisAngle(P.trm.clone().divideScalar(l), l * dt));
  }
  P.wx = w.x;
  P.wy = w.y;
  P.wz = w.z;
  const wl = w.length();
  if (wl > 1e-4) P.rot.multiply(new T.Quaternion().setFromAxisAngle(w.clone().divideScalar(wl), wl * dt)).normalize();
  G.spin += w.y * dt;
  G.flip += w.x * dt;
  G.tot += RB.L.lengthSq() > 1 ? w.clone().applyQuaternion(P.rot).dot(RB.L.clone().normalize()) * dt : w.y * dt;
  {
    const uy = up.clone().applyQuaternion(P.rot).y;
    if (uy < -0.25) G.inv = 1;
    else if (uy > 0.25 && G.inv) {
      G.inv = 0;
      G.nf++;
    }
  }
  if (K.mag && ttl.t < 0.8) {
    const r = railAhead();
    if (r) {
      const t = r.al / r.h,
        a = cl((2 * r.la) / (t * t), -1, 1) * K.mag * dt; // m/s2, too little to see
      v.x += (v.z / h) * a;
      v.z -= (v.x / h) * a;
    }
  }
  p.addScaledVector(v, dt);
  const tuck = tucked();
  P.crouch = lerp(P.crouch, G.grab ? 1.06 : G.air < 0.22 && P.popped ? -0.04 : 0.2 + 0.85 * tuck, damp(7, dt));
  P.tilt = P.th = (P.tilt || 0) * Math.exp(-(0.5 + 7 * ss(0.1, 0.5, G.air)) * dt); // a hop in the middle of a turn keeps the lean
  P.N = 0;
  if (!P.rcd && tryRail()) return true;
  if (p.y <= world.height(p.x, p.z)) {
    land(ground(p.x, p.z, v.x, v.z));
    return true;
  }
}
// returns true when the rider fell in this step
function groundStep(I, pop, dt) {
  const p = P.pos,
    v = P.vel,
    g = K.grav,
    n = ground(p.x, p.z, v.x, v.z).n,
    bd = sk.bd,
    pi = world.piste(p.x, p.z),
    lx = I.lx,
    ax = Math.abs(lx),
    fall = (w, kind, f) => {
      why = w;
      crash(kind, f);
      return true;
    };
  P.n.lerp(n, damp(34, dt)).normalize();
  windUp(I, dt);
  const f = along(n, P.yaw),
    side = n.clone().cross(f); // to the rider's left
  // ---- the legs: a spring between the body and the skis. The skis stay on the snow while the legs can still reach it
  v.y -= g * dt;
  let q = v.dot(n);
  if (q - (P.q || 0) < -5.5 && v.length() > 6) return fall("Hit a wall of snow", "solid", -q * 0.6);
  // folding is quick, standing up again is slower, so a landing sinks in and does not bounce
  const k = SKI.leg * (q > 0 ? 0.75 : 1),
    N = cl(g * n.y - k * k * (P.ext || 0) - 2 * (q > 0 ? 1.1 : SKI.damp) * k * q, 0, SKI.push);
  v.addScaledVector(n, N * dt);
  q = v.dot(n);
  if (P.ext < -SKI.give && q < 0) {
    // sat right down on the skis
    if (q < -3 * K.tough) return fall("Landed too hard", "fall", -q);
    v.addScaledVector(n, -q);
    q = 0;
  }
  let a = v.dot(f),
    l = v.dot(side),
    sp = Math.hypot(a, l);
  const sp0 = sp,
    load = cl(N / g, 0, 1.6);
  // ---- what the left stick asks for
  const cut = ss(0.6, 0.25, Math.abs(P.chg || 0)), // wound up, the lower corner means cork, not brake
    stop = ss(0.4, 0.75, ax) * ss(0.4, 0.75, -I.ly) * cut,
    press = I.ly * ss(0.3, 0.6, Math.abs(I.ly)) * (1 - ss(0.45, 0.8, ax));
  P.press = lerp(P.press, press, damp(10, dt));
  P.stop = lerp(P.stop || 0, stop, damp(10, dt));
  const but = ss(0.3, 0.7, Math.abs(P.press)), // riding the nose or the tail
    e0 = P.ed || 0;
  P.ed = lerp(e0, lx, damp(1 / SKI.edge, dt));
  P.lean = P.ed;
  const ed = P.ed,
    ae = Math.abs(ed),
    dir = Math.sign(ed),
    out = ss(0.8, 1, ae) * (1 - P.stop) * cl((sp - 1.5) / 7); // tails let out: a skid you can feather between 80 and 100% stick
  // ---- sideways grip
  const edged = cl(ae * 3 + P.stop + Math.abs(P.th || 0) * 2),
    mu = lerp(lerp(SKI.flat, lerp(SKI.soft, SKI.hard, pi) * K.grip, edged) * (1 - 0.35 * out), 0.1, but),
    dl = Math.min(Math.abs(l), mu * N * dt * lerp(1, Math.abs(l) / Math.max(sp, 0.1), P.stop));
  l -= Math.sign(l) * dl;
  a -= Math.sign(a) * Math.min(Math.abs(a), (mu * N * dt * P.stop * Math.abs(a)) / Math.max(sp, 0.1)); // in a hockey stop you slide on straight
  P.N = lerp(P.N ?? g, Math.hypot(N, dl / dt), damp(40, dt)); // what the legs carry, turning force included
  // ---- steering. yaw grows to the left, so a right turn is negative
  const vy = Math.atan2(f.x * a + side.x * l, f.z * a + side.z * l),
    o = sp > 1 ? wrap(P.yaw - vy) : 0,
    back = Math.abs(o) > Math.PI / 2,
    be = back ? wrap(o + Math.PI) : o, // angle between skis and travel
    ab = Math.abs(be),
    aM = SKI.aMax * lerp(0.75, 1, pi) * Math.min(1, K.grip),
    wM = 1 / Math.hypot(SKI.rMin / Math.max(sp, 0.5), sp / aM); // tightest turn at this speed, rad/s
  const arc = -ed * (wM * K.turn * cl(load * 1.4) * cl(sp / 3) + 1.4 * cl(1 - sp / 5)) * (1 - but) * (1 - 0.8 * P.stop),
    want = -dir * (out * SKI.skid + P.stop * SKI.stop),
    free = want ? 1 : cl((Math.PI / 2 - ab) / 0.25); // exactly sideways, flat skis have no way to choose
  let om = arc + cl((want - be) * SKI.follow, -3.6, 3.6) * free * (1 - but) * cl(sp / 2);
  om += (P.sv || 0) - but * (I.rx * 3.9 + lx * 1.9);
  if (K.mag && ax < 0.5) {
    const r = railAhead();
    if (r) om += cl((r.la / r.al) * 1.5, -0.08, 0.08) * K.mag * (1 - 2 * ax); // at most 4 degrees a second
  }
  P.sv = (P.sv || 0) * Math.exp(-(5 + 4 * load) * dt);
  P.yaw += om * dt - (ed - e0) * SKI.lead * cl(sp / 4) * (1 - but);
  P.om = lerp(P.om || 0, om, damp(18, dt));
  G.butter = but > 0.3 ? (G.butter || 0) + om * dt : G.butter;
  if (but > 0.3) {
    G.butT = (G.butT || 0) + dt;
    if (G.butT > 0.3) {
      const s = Math.round(Math.abs(G.butter) / Math.PI) * 180;
      label((P.press > 0 ? "Nose" : "Tail") + " Butter" + (s ? " " + s : ""));
    }
  } else {
    if (G.butT > 0.3) {
      const s = Math.round(Math.abs(G.butter) / Math.PI) * 180;
      label("Butter" + (s ? " " + s : ""), 1);
    }
    G.butT = G.butter = 0;
  }
  P.wy = but > 0.3 ? om : 0;
  // ---- the body leans so that weight and turning force point through the feet
  const eq = Math.atan(cl((-arc * sp) / g, -1.25, 1.25) * (1 - 0.3 * out)) + dir * P.stop * 0.3 * cl(sp / 5),
    w0 = SKI.lean * (bd ? 0.86 : 1);
  P.tv = (P.tv || 0) + ((eq * (back ? -1 : 1) - (P.th || 0)) * w0 * w0 - (P.tv || 0) * 1.75 * w0) * dt;
  P.th = cl((P.th || 0) + P.tv * dt, -1.05, 1.05);
  // ---- balance. Leaning on the stick shifts the weight fore and aft; against a fall it gives the legs more to push with
  const pt = Math.asin(cl(f.y * (back ? -1 : 1), -1, 1)),
    dp = cl((pt - (P.pp ?? pt)) / dt, -6, 6),
    legs = TIP * (0.98 + 0.3 * cl(K.land)) * (1 + 0.12 * (P.low || 0)),
    catchF = I.ly * P.bf < 0 ? 4 * Math.abs(I.ly) : 0,
    catchS = lx * (P.lb || 0) < 0 ? 4 * ax : 0;
  P.pp = pt;
  P.bf = P.bf || 0;
  P.bfv = hold(P.bf, P.bfv || 0, I.ly * 0.45 * (1 - P.stop), legs + catchF, dt);
  P.lbv = hold(P.lb || 0, P.lbv || 0, 0, legs + catchS, dt);
  // ---- friction along the skis and air
  const lo = cl(P.crouch),
    dr = lerp(SKI.air, SKI.airLow, lo) * sp * sp + SKI.glide * N + (1 - pi) * (0.22 + sp * 0.03);
  a -= Math.sign(a) * Math.min(Math.abs(a), ((dr * Math.abs(a)) / Math.max(sp, 0.3)) * dt);
  l -= Math.sign(l) * Math.min(Math.abs(l), ((dr * Math.abs(l)) / Math.max(sp, 0.3)) * dt);
  P.skate = 0;
  if (sp < 4 && P.stop < 0.2 && but < 0.3) {
    // too slow to glide: skate, harder uphill
    P.skate = 1 - sp / 4;
    a += (P.skate * 2.2 + Math.max(0, f.y * (back ? -1 : 1)) * g) * (back ? -1 : 1) * dt;
  }
  if (sp < 1.2 && P.stop < 0.2) {
    const gd = world.grad(p.x, p.z, 4);
    P.yaw += wrap(Math.atan2(-gd[0], -gd[1]) - P.yaw) * damp(ax > 0.05 ? 0 : 1.2, dt);
  }
  sp = Math.hypot(a, l);
  P.bfv += (cl((sp0 - sp) / dt, -8, 16) * 0.12 - dp * 0.7 * Math.min(1, sp / 8)) * dt;
  P.bf += P.bfv * dt;
  P.lb = (P.lb || 0) + P.lbv * dt;
  v.copy(f).multiplyScalar(a).addScaledVector(side, l).addScaledVector(n, q);
  P.q = q;
  P.tilt = cl(P.th + P.lb * LB, -1.3, 1.3);
  P.slip = lerp(P.slip, Math.abs(l) + Math.abs(P.th) * sp * 0.06, damp(14, dt));
  // ---- warnings grow before anything lets go: P.imb 0 to 0.42, P.wob for the shaking
  P.ov = cl((P.ov || 0) + (cl(Math.abs(arc) * sp - mu * N - 3, -6, 6) * 0.16 - 0.25) * dt, 0, 0.42);
  P.cat = ab > 1.05 && sp > 8 && P.stop < 0.3 && but < 0.5 ? (P.cat || 0) + dt : 0;
  P.imb = Math.max(P.ov, 0.42 * cl(P.cat / (0.34 * K.tough)), 0.42 * cl(Math.abs(P.lb)) ** 1.5);
  const bad = Math.max(Math.abs(P.bf), Math.abs(P.lb));
  if (bad > 0.5) P.wob = Math.max(P.wob || 0, bad - 0.35);
  if (P.ov >= 0.42 && K.land < 0.2) return fall("Edge washed out", "fall", 2);
  if (P.cat > 0.34 * K.tough) return fall("Caught an edge", "edge", 3);
  if (bad > 1 && sp > 3) {
    const side = Math.abs(P.lb) > Math.abs(P.bf),
      w = why || (side ? "Leaning sideways" : P.bf < 0 ? "Too far back" : "Over the front");
    P.wx = side ? 0 : P.bf * 2.4;
    return fall(w, /rotated|sideways$|edge/.test(w) ? "edge" : "fall", 2);
  }
  if (!P.pend && bad < 0.4) why = "";
  // ---- pose: what the camera and the body read
  P.land = Math.max(0, (P.land || 0) - dt * 2.6);
  P.wob = Math.max(0, (P.wob || 0) - dt);
  P.cr = lerp(P.cr || 0, P.arm == 1 ? 0.08 + 0.92 * (P.low || 0) : 0, damp(26, dt));
  P.crouch = lerp(
    P.crouch,
    Math.max(P.cr, 0.06, Math.abs(P.th) * 0.34, Math.abs(P.wind) * 0.16) + cl(-(P.ext || 0) * 1.9, -0.1, 0.95),
    damp(30, dt),
  );
  P.rot.slerp(yawQ(P.n, P.yaw), damp(P.land > 0.5 ? 26 : 70, dt));
  // ---- move
  const ex = P.ext || 0,
    yb = p.y + ex + v.y * dt;
  p.x += v.x * dt;
  p.z += v.z * dt;
  const h = world.height(p.x, p.z);
  if (pop) {
    const w = (0.6 + 2.2 * pop) * K.pop; // m/s, 0.35 m straight up on the flat for a full, loaded pop
    if (q < 0) v.addScaledVector(n, -q * pop); // the push also straightens legs that were still giving
    v.addScaledVector(P.n, w * 0.78);
    v.y += w * 0.24;
    p.y = Math.max(yb - ex, h) + 0.03;
    takeoff(pop);
    P.crouch = -0.06;
    sk.kick(3.6 * pop, 0.4);
    sk.fv.set(-3 * pop, -6 * pop);
    snd.hit(0.12 + 0.2 * pop, 500);
    return true;
  }
  P.ext = Math.max(yb - h, -SKI.give - 0.1);
  // legs reach 0.1 m further than standing, more from a crouch, and at up to 3.2 m/s. Past that the snow is gone
  if (P.ext > 0.1 + 0.22 * cl(P.crouch) || P.ext - ex > 3.2 * dt) {
    p.y = Math.max(h, yb - ex);
    takeoff();
    if (!P.rcd) tryRail();
  } else p.y = h;
}
function step(dt) {
  const I = inp,
    p = P.pos,
    v = P.vel,
    g = K.grav;
  P.prev.copy(p);
  P.tk[0] = lerp(P.tk[0], Math.max(I.lt, I.tl || 0, I.hold && !I.tr ? 1 : 0), damp(14, dt));
  P.tk[1] = lerp(P.tk[1], Math.max(I.rt, I.tr || 0, I.hold && !I.tl ? 1 : 0), damp(14, dt));
  if (P.st == "crash") {
    P.ct += dt;
    rag.imp = 0;
    rag.step(dt, g);
    p.copy(rag.p[0]);
    v.copy(rag.vel);
    if (rag.pop) {
      rag.pop = 0;
      snd.hit(0.8, 1400);
    }
    if (rag.imp > 7 && P.big && !P.slo) {
      P.slo = 1;
      hat(1);
    }
    {
      const s = v.length();
      for (const q of rag.hits)
        if (Math.random() < Math.min(0.5, q[3] * 0.1 + s * 0.018)) {
          const k = q[3] > 2 ? 1.5 : 1,
            a = Math.random() * 6.28;
          spray.emit(
            q[0],
            q[1] + 0.04,
            q[2],
            v.x * 0.55 + Math.cos(a) * k,
            0.7 + Math.random() * (0.8 + s * 0.16 + q[3] * 0.16),
            v.z * 0.55 + Math.sin(a) * k,
            0.35 + Math.random() * 0.7,
            Math.random() < 0.5 ? 0.02 + Math.random() * 0.035 : 0.18 + Math.random() * 0.28,
          );
        }
      if (rag.touch > 0 && s > 1.2 && (P.tr = (P.tr || 0) + s * dt) > 0.22) {
        P.tr = 0;
        const l = Math.hypot(v.x, v.z) || 1;
        trL.add(p.x, world.height(p.x, p.z) + 0.025, p.z, v.z / l, 0, -v.x / l, 0.24 + Math.random() * 0.1, 0.9);
      }
    }
    hatTick(dt);
    if (rag.imp > 1.6 && (P.hc = (P.hc || 0) - dt) <= 0) {
      P.hc = 0.09;
      const k = cl(rag.imp / 9);
      snd.hit(0.12 + k * 0.7, 180 + 120 * Math.random());
      burst((3 + k * 26) | 0, 0.35 + k * 0.7);
      if (k > 0.4) {
        buzz(80, k);
        cs.shake = Math.max(cs.shake, k * 0.3);
      }
    } else if (P.hc > 0) P.hc -= dt;
    const lim = world.hd - 30;
    if (Math.abs(p.x) > lim || Math.abs(p.z) > lim || P.ct > 14) return spawn();
    if (world.lake && p.y < world.lake[3] - 0.1 && Math.hypot(p.x - world.lake[0], p.z - world.lake[1]) < world.lake[2] * 1.4) {
      note("Splash");
      return spawn();
    }
    if (rag.rest > 1.1 || (P.ct > 1 && rag.vel.length() < 4 && (I.e.hold || I.e.lt || I.e.rt || I.e.a))) getUp();
    return;
  }
  if (P.st == "up") {
    P.ut += dt * (Math.abs(I.lx) + I.lt + I.rt + (I.hold ? 1 : 0) > 0.4 ? 1.7 : 1);
    if (P.ut >= UT) {
      P.st = "ground";
      P.arm = 2;
      P.held = 0;
      hat(0);
      const y = P.yaw;
      v.set(Math.sin(y) * 0.6, 0, Math.cos(y) * 0.6);
    }
    return;
  }
  const pop = popInput(I, dt);
  if (P.st == "lift") {
    const l = P.lift,
      q = world.liftPos(l.l, l.i, l.s, l.tb);
    P.yaw += wrap(q.yaw - P.yaw) * damp(6, dt);
    const ty = l.tb ? world.height(q.p.x, q.p.z) : q.p.y - 3.18;
    P.lt = Math.min(1, P.lt + dt * 1.6);
    p.lerp(
      V(q.p.x + (l.tb ? 0 : Math.sin(q.yaw) * 0.16), ty + (l.tb ? 0 : 0.08), q.p.z + (l.tb ? 0 : Math.cos(q.yaw) * 0.16)),
      damp(4 + P.lt * 26, dt),
    );
    v.set(Math.sin(q.yaw) * 4, 0, Math.cos(q.yaw) * 4);
    const n = l.tb ? ground(p.x, p.z, v.x, v.z).n : up;
    P.rot.slerp(yawQ(n, P.yaw), damp(8, dt));
    P.n = n;
    if ((P.lt >= 1 && (pop || I.e.x)) || q.left < 3) {
      P.lift = null;
      if (l.tb || p.y < world.height(p.x, p.z) + 1.2) {
        P.st = "ground";
        p.y = world.height(p.x, p.z);
      } else {
        takeoff();
        v.y = 0.5;
      }
      note("Off the lift");
    }
    return;
  }
  if (P.pend && (P.pend.t -= dt) <= 0) {
    link.send(P.pend.r);
    P.pend = null;
  }
  if (P.st == "rail") return railStep(I, pop, dt);
  P.rcd = Math.max(0, (P.rcd || 0) - dt);
  if (P.st == "air") {
    if (airStep(I, pop, dt)) return;
  } else if (groundStep(I, pop, dt)) return;
  if (P.st != "crash" && P.st != "rail") {
    const sp = v.length(),
      t = world.hitTree(p.x, p.y, p.z, 0.5) || world.hitRock(p.x, p.y, p.z) || world.hitHouse(p.x, p.y, p.z);
    if (t) {
      const l = Math.hypot(...t) || 1;
      if (sp > 5.5) {
        v.x = v.x * 0.1 - (t[0] / l) * 3;
        v.z = v.z * 0.1 - (t[1] / l) * 3;
        v.multiplyScalar(1);
        crash("solid", sp * 0.6);
      } else {
        p.x -= (t[0] / l) * 0.3;
        p.z -= (t[1] / l) * 0.3;
        v.multiplyScalar(0.5);
      }
    }
  }
  if (world.lake && p.y < world.lake[3] + 0.05 && Math.hypot(p.x - world.lake[0], p.z - world.lake[1]) < world.lake[2] * 1.4) {
    note("Splash");
    snd.hit(0.8, 150);
    spawn();
  }
  const lim = world.hd - 40;
  if (Math.abs(p.x) > lim || Math.abs(p.z) > lim) spawn();
}
// ---------- animation ----------
let wasR = false;
const SkP = Skier.P,
  mir = (o) => {
    const n = (a) => a && [-a[0], a[1], a[2]],
      k = (a) => a && [-a[0], a[1], a[2], a[3], -a[4], -a[5]];
    return {
      ...o,
      L: n(o.R),
      R: n(o.L),
      pl: n(o.pr),
      pr: n(o.pl),
      sl: k(o.sr),
      sr: k(o.sl),
      lx: -(o.lx || 0),
      tw: -(o.tw || 0),
      head: -(o.head || 0),
      hx: -(o.hx || 0),
    };
  };
const GP = {
  safety: {
    fw: 1.0,
    lx: -0.35,
    L: [0.27, 0.07, 0.05],
    R: [-0.72, 1.16, -0.18],
    sl: [0.17, 0.03, 0, -0.1, 0, 0.22],
    sr: [-0.17, 0.03, 0, -0.1, 0, 0.22],
  },
  mute: {
    fw: 1.0,
    tw: -0.3,
    L: [-0.05, 0.1, 0.42],
    R: [-0.7, 1.2, -0.2],
    sl: [0.14, 0.1, 0.1, -0.3, -0.42, 0.2],
    sr: [-0.1, 0.03, 0, -0.1, 0.34, 0],
  },
  japan: {
    fw: 0.7,
    tw: 0.5,
    L: [0.24, 0.1, -0.3],
    R: [-0.7, 1.2, 0.1],
    sl: [0.16, 0.05, 0, 0.32, -0.3, 0.4],
    sr: [-0.16, 0.05, 0.05, 0.25, -0.3, 0.3],
  },
  nose: {
    fw: 1.25,
    hz: -0.1,
    L: [0.15, 0.36, 0.62],
    R: [-0.74, 1.1, -0.1],
    sl: [0.15, 0.05, 0.1, -0.52, 0, 0],
    sr: [-0.17, 0.05, 0.1, -0.42, 0, 0],
  },
  tail: {
    fw: 0.35,
    tw: 0.75,
    hz: 0.12,
    L: [0.18, 0.32, -0.6],
    R: [-0.72, 1.2, 0.2],
    sl: [0.17, 0.05, -0.05, 0.52, 0, 0],
    sr: [-0.17, 0.05, -0.05, 0.38, 0, 0],
  },
  blunt: {
    fw: 0.4,
    tw: 0.7,
    hz: 0.1,
    L: [-0.02, 0.3, -0.58],
    R: [-0.72, 1.2, 0.2],
    sl: [0.1, 0.02, 0, 0.42, 0.3, 0],
    sr: [-0.1, 0.06, 0, 0.45, -0.38, 0],
  },
  method: {
    fw: 0.25,
    lx: -0.5,
    tw: 0.35,
    hz: 0.05,
    L: [0.36, 0.12, -0.1],
    R: [-0.66, 1.45, 0.1],
    sl: [0.26, 0.1, -0.18, 0.4, 0.15, 0.5],
    sr: [-0.08, 0.1, -0.18, 0.4, 0.15, 0.5],
  },
  truck: {
    fw: 1.3,
    hz: -0.12,
    L: [0.16, 0.38, 0.6],
    R: [-0.16, 0.38, 0.6],
    sl: [0.16, 0.05, 0.08, -0.5, 0, 0],
    sr: [-0.16, 0.05, 0.08, -0.5, 0, 0],
  },
};
// board frame: nose +z, toe edge -x, heel edge +x, front hand left
const bs = (y, p, yaw, ro) => ({ sl: [0, y, 0, p, yaw, ro], sr: [0, y, 0, p, yaw, ro] }),
  GPB = {
    L: {
      safety: { fw: 0.75, L: [0.15, 0.1, 0.06], R: [-0.35, 1.25, -0.62], ...bs(0.1, -0.05, 0, 0.25) },
      mute: { fw: 1.15, L: [-0.15, 0.11, 0.1], R: [-0.2, 1.2, -0.7], ...bs(0.08, -0.05, 0, -0.2) },
      japan: { fw: 0.6, tw: 0.3, L: [-0.15, 0.12, 0.14], R: [-0.2, 1.3, -0.6], ...bs(0.14, 0.25, 0.2, -0.5) },
      nose: { fw: 0.9, L: [-0.02, 0.44, 0.56], R: [-0.3, 1.2, -0.66], ...bs(0.1, -0.5, 0, 0) },
      tail: { fw: 0.7, tw: -0.5, L: [0.02, 0.4, -0.5], R: [-0.5, 1.2, -0.3], ...bs(0.1, 0.5, 0, 0) },
      blunt: { fw: 1.1, L: [-0.12, 0.36, 0.44], R: [-0.3, 1.2, -0.6], ...bs(0.1, -0.42, 0, -0.15) },
      method: { fw: -0.15, hz: 0.1, L: [0.16, 0.18, 0.1], R: [-0.62, 1.42, -0.42], ...bs(0.22, 0.12, 0.35, 0.75) },
    },
    R: {
      safety: { fw: 1.1, R: [-0.15, 0.1, -0.05], L: [-0.1, 1.25, 0.66], ...bs(0.08, 0.05, 0, -0.2) },
      mute: { fw: 0.75, R: [0.15, 0.12, -0.12], L: [-0.2, 1.3, 0.62], ...bs(0.12, 0.05, 0, 0.3) },
      japan: { fw: 0.8, R: [0.14, 0.14, 0.02], L: [-0.2, 1.2, 0.62], ...bs(0.12, 0.1, 0, 0.2) },
      nose: { fw: 0.9, tw: 0.5, R: [-0.02, 0.42, 0.5], L: [-0.5, 1.2, 0.4], ...bs(0.1, -0.5, 0, 0) },
      tail: { fw: 0.9, R: [-0.02, 0.44, -0.56], L: [-0.2, 1.25, 0.62], ...bs(0.1, 0.5, 0, 0) },
      blunt: { fw: 1.1, R: [-0.13, 0.32, -0.42], L: [-0.2, 1.25, 0.6], ...bs(0.1, 0.4, 0, -0.15) },
      method: { fw: 0.4, R: [0.16, 0.2, -0.12], L: [-0.4, 1.4, 0.5], ...bs(0.2, 0.05, -0.4, 0.6) },
    },
  };
GPB.L.truck = GPB.R.truck = { fw: 1.1, L: [0.05, 0.46, 0.55], R: [-0.08, 0.46, 0.55], ...bs(0.1, -0.52, 0, 0) };
function animate(dt, t) {
  const sp = P.vel.length(),
    still = S.state == "menu" && !DM.on;
  if (P.st == "crash" && rag.on) {
    sk.uf.value = cl(sp / 20, 0.05, 1);
    sk.bend(cl(rag.imp * 0.03, 0, 0.3), cl(rag.imp * 0.03, 0, 0.3), dt);
    sk.drive(rag);
    wasR = true;
    return;
  }
  let o = {};
  const ln = P.lean * cl(sp / 11, 0.25, 1),
    w = P.wind || 0;
  if (still) {
    const s = V(1, 0, 0).applyQuaternion(P.rot),
      h = (q) => world.height(P.pos.x + s.x * q, P.pos.z + s.z * q) - P.pos.y - s.y * q,
      a = h(0.15),
      b = h(-0.15),
      r = Math.atan2(a - b, 0.3);
    o = {
      c: 0.12,
      fw: 0.12,
      L: [0.36, 0.92, 0.22],
      R: [-0.36, 0.92, 0.22],
      pl: [0.12, -1, -0.05],
      pr: [-0.12, -1, -0.05],
      head: Math.sin(t * 0.5) * 0.25,
      hx: Math.sin(t * 0.8) * 0.012,
      sl: [0.15, a + 0.045, 0, 0, 0, r],
      sr: [-0.15, b + 0.045, 0, 0, 0, r],
    };
  } else if (P.st == "ground") {
    const c = P.crouch,
      k = P.press,
      T = P.tilt || 0,
      aT = Math.abs(T),
      vy = sp > 1.5 ? Math.atan2(P.vel.x, P.vel.z) : P.yaw,
      o2 = wrap(vy - P.yaw),
      df = Math.abs(o2) > Math.PI / 2 ? wrap(o2 + Math.PI) : o2,
      sw = Math.abs(o2) > Math.PI / 2,
      lo = P.arm == 1 ? P.low || 0 : 0;
    // tall and loose: feet close, hips stacked, the whole body tips in and the chest stays quiet
    o = {
      c,
      fw: 0.13 + Math.max(0, c) * 0.62 + aT * 0.16,
      lx: T * 0.62,
      hx: -T * 0.07,
      hz: 0.02,
      tw: cl(df, -1, 1) * 0.75 - w * 1.15,
      head: cl(df, -1, 1) * 0.5 - T * 0.35 - w * 0.35 + (sw ? 1.5 * (P.lean > 0 ? -1 : 1) : 0),
    };
    if (sw) {
      o.tw += 0.45 * (P.lean > 0 ? -1 : 1);
    }
    const sy = Math.sin(t * 1.7) * 0.02,
      st = 0.092 + aT * 0.055 + Math.max(0, c) * 0.03,
      ty = cl(Math.tan(cl(T, -0.95, 0.95)) * st, -0.2, 0.2),
      wa = w * 0.34;
    o.L = [0.47 + aT * 0.06, 0.86 - c * 0.22 + T * 0.2 + sy, 0.17 + wa - lo * 0.42];
    o.R = [-0.47 - aT * 0.06, 0.86 - c * 0.22 - T * 0.2 - sy, 0.17 - wa - lo * 0.42];
    o.L[1] -= lo * 0.1;
    o.R[1] -= lo * 0.1;
    o.pl = [0.3, -0.62, -0.72];
    o.pr = [-0.3, -0.62, -0.72];
    o.sl = [st, -ty, T * 0.1, 0, 0, 0];
    o.sr = [-st, ty, -T * 0.1, 0, 0, 0];
    const bp = world.height(P.pos.x, P.pos.z),
      dy = bp - (P.by ?? bp);
    P.by = bp;
    P.bs = lerp(P.bs || 0, cl(dy / Math.max(dt, 0.008) / Math.max(sp, 4) + 0.25, -0.5, 0.7), damp(16, dt));
    P.bv2 = (P.bv2 || 0) + ((P.bs * 0.32 - (P.bo || 0)) * 150 - (P.bv2 || 0) * 13) * dt;
    P.bo = cl((P.bo || 0) + P.bv2 * dt, -0.14, 0.24);
    o.c += P.bo + Math.sin(t * 2.1) * 0.012 + Math.sin(t * 19) * 0.05 * (P.wob || 0);
    o.lx += Math.sin(t * 13) * 0.35 * (P.wob || 0);
    if (P.wob > 0.1) {
      const a = t * 15,
        k = Math.min(1, P.wob * 2.4);
      o.L = [0.62, 1.1 + Math.sin(a) * 0.3 * k, 0.1 + Math.cos(a) * 0.32 * k];
      o.R = [-0.62, 1.1 + Math.sin(a + 2.4) * 0.3 * k, 0.1 + Math.cos(a + 2.4) * 0.32 * k];
      o.tw += Math.sin(a * 0.7) * 0.25 * k;
    }
    if (Math.abs(k) > 0.15) {
      o.sl = [st, 0.07 * Math.abs(k), 0, 0.27 * k, 0.05 * k, 0];
      o.sr = [-st, 0.07 * Math.abs(k), 0, 0.27 * k, -0.05 * k, 0];
      o.hz = k * 0.28;
      o.fw = 0.24 + k * 0.26;
      o.c = 0.3;
      o.L = [0.66, 1.16, 0.02];
      o.R = [-0.66, 1.1, 0.02];
    }
    {
      const b = P.bf || 0;
      o.fw += b * 0.42;
      o.hz = (o.hz || 0) + b * 0.13;
      if (Math.abs(b) > 0.3) {
        const m = (Math.abs(b) - 0.3) * 1.3;
        o.L = [0.6, 1.02 + m * 0.35, (b < 0 ? 0.42 : -0.3) * m + 0.1];
        o.R = [-0.6, 1.02 + m * 0.35, (b < 0 ? 0.42 : -0.3) * m + 0.1];
      }
    }
    if (P.stop > 0.2) {
      const s = P.lean > 0 ? -1 : 1,
        b = P.stop;
      o.sl = [st, 0, 0.05, 0, 0, -s * 0.42 * b];
      o.sr = [-st, 0, -0.05, 0, 0, -s * 0.42 * b];
      o.c = 0.34;
      o.tw = -s * 0.1;
      o.lx = s * 0.25;
      o.L = [0.6, 1.0, 0.22];
      o.R = [-0.6, 1.0, 0.22];
    }
    if ((P.skate || 0) > 0.15) {
      const q = Math.sin(t * 6.4),
        k = Math.min(1, P.skate * 2);
      o.sl[4] = 0.3 * k;
      o.sr[4] = -0.3 * k;
      o.sl[0] += Math.max(0, q) * 0.16 * k;
      o.sr[0] -= Math.max(0, -q) * 0.16 * k;
      o.sl[1] += Math.max(0, -q) * 0.09 * k;
      o.sr[1] += Math.max(0, q) * 0.09 * k;
      o.L[2] += q * 0.24 * k;
      o.R[2] -= q * 0.24 * k;
    }
  } else if (P.st == "air") {
    const y = P.wy || 0,
      x = P.wx || 0,
      tk = P.tk,
      z = Math.min(1, Math.abs(y) / 6),
      fr = Math.min(1, G.air * 3.2),
      q = Math.sin(t * 5.3) * 0.06,
      p2 = Math.cos(t * 4.1) * 0.07,
      ys = P.sh * 0.95 + cl(-y * 0.045, -0.28, 0.28);
    // long body, feet together, arms thrown wide and high, lazily chasing the spin
    o = {
      c: P.crouch,
      fw: 0.1 + cl(x * 0.07, -0.35, 0.5) + inp.ry * 0.3 + (0.5 * (tk[0] + tk[1])) / 2,
      tw: cl(-w * 0.55 + y * 0.1, -1, 1) - P.sh * 0.6,
      head: cl(y * 0.13, -0.85, 0.85) - P.sh * 0.3,
      lx: cl(y * 0.05, -0.3, 0.3),
    };
    o.L = [0.6 + 0.04 * fr, 1.02 + 0.38 * fr + q - (y < 0 ? 0.34 : 0) * z, 0.06 + p2 + (y > 0 ? -0.32 : 0.26) * z];
    o.R = [-0.6 - 0.04 * fr, 1.02 + 0.38 * fr - q - (y > 0 ? 0.34 : 0) * z, 0.06 - p2 + (y > 0 ? 0.26 : -0.32) * z];
    const pt = inp.ly * 0.3 - 0.05;
    o.sl = [0.095, 0.3 * tk[0] * (1 - tk[1]), 0.05 * z, pt + 0.05 * z, ys + 0.05, 0];
    o.sr = [-0.095, 0.3 * tk[1] * (1 - tk[0]), -0.05 * z, pt - 0.05 * z, ys - 0.05, 0];
    o.pl = [0.55, -0.1, -0.8];
    o.pr = [-0.55, -0.1, -0.8];
    if (ttl.t < 0.32 && !G.grab) {
      o.c = 0.1;
      o.L[1] -= 0.22;
      o.R[1] -= 0.22;
    }
    if (G.grab && sk.bd) o = { ...o, ...GPB[G.grab.s > 0 ? "L" : "R"][G.grab.g], abs: 1, c: 1.05 };
    else if (G.grab) {
      let g = GP[G.grab.g];
      g = { pl: [0.3, -0.2, -1], pr: [-0.3, -0.2, -1], ...g };
      if (G.grab.s < 0) g = mir(g);
      o = { ...o, ...g, c: 1.12 };
    }
  } else if (P.st == "up") {
    const u = P.ut,
      F = sk.bd
        ? [
            [0, { c: 1.05, hy: -0.16, hz: -0.4, fw: 0.1, L: [0.34, 0.12, -0.55], R: [-0.34, 0.12, -0.55] }],
            [0.9, { c: 1.05, hy: -0.1, hz: -0.36, fw: 0.45, L: [0.3, 0.35, 0.25], R: [-0.34, 0.1, -0.5] }],
            [1.35, { c: 0.95, hz: -0.05, fw: 0.95, L: [0.36, 0.6, 0.4], R: [-0.36, 0.6, 0.4] }],
            [1.8, { c: 0.25, fw: 0.3, L: [0.45, 1.0, 0.2], R: [-0.45, 1.0, 0.2] }],
          ]
        : [
            [
              0,
              {
                c: 1.18,
                hy: 0.02,
                hz: -0.1,
                fw: 1.38,
                hpitch: -0.9,
                L: [0.27, 0.06, 0.62],
                R: [-0.27, 0.06, 0.62],
                sl: [0.15, 0.1, -0.46, 1.05, 0, 0],
                sr: [-0.15, 0.1, -0.46, 1.05, 0, 0],
              },
            ],
            [
              0.75,
              {
                c: 1.1,
                hz: -0.06,
                fw: 1.15,
                hpitch: -0.8,
                L: [0.27, 0.06, 0.58],
                R: [-0.27, 0.06, 0.58],
                sl: [0.15, 0.1, -0.44, 1.0, 0, 0],
                sr: [-0.15, 0.1, -0.44, 1.0, 0, 0],
              },
            ],
            [
              1.15,
              {
                c: 0.95,
                hz: -0.04,
                fw: 0.72,
                hpitch: -0.3,
                L: [0.2, 0.52, 0.34],
                R: [-0.3, 0.12, 0.46],
                sl: [0.16, 0.0, 0.16, 0, 0, 0],
                sr: [-0.15, 0.1, -0.44, 1.0, 0, 0],
              },
            ],
            [
              1.6,
              {
                c: 0.52,
                fw: 0.72,
                L: [0.17, 0.52, 0.3],
                R: [-0.18, 0.5, 0.3],
                sl: [0.16, 0, 0.05, 0, 0, 0],
                sr: [-0.16, 0, -0.08, 0, 0, 0],
              },
            ],
            [
              1.95,
              {
                c: 0.14,
                fw: 0.16,
                head: 0.25,
                tw: -0.15,
                L: [0.24, 0.74, 0.14],
                R: [0.1, 1.1, 0.26],
                sl: [0.16, 0, 0, 0, 0, 0],
                sr: [-0.16, 0, 0, 0, 0, 0],
              },
            ],
            [2.2, { c: 0.12, fw: 0.14, head: -0.1, tw: 0.1, L: [0.3, 0.82, 0.12], R: [0.04, 0.98, 0.3] }],
            [2.5, { c: 0.26, fw: 0.36, L: [0.44, 0.95, 0.32], R: [-0.44, 0.95, 0.32] }],
          ];
    let i = 0;
    while (i < F.length - 1 && u >= F[i + 1][0]) i++;
    o = F[i][1];
  } else if (P.st == "lift") {
    const q = Math.sin(t * 1.3) * 0.05;
    o = P.lift.tb
      ? { c: 0.16, fw: 0.1, L: [0.34, 0.95, 0.16], R: [-0.34, 0.95, 0.16] }
      : {
          c: 0.92,
          hz: -0.12,
          hy: 0.06,
          fw: 0.02,
          head: Math.sin(t * 0.4) * 0.5,
          L: [0.34, 0.72, 0.3],
          R: [-0.34, 0.72, 0.3],
          sl: [0.16, 0.02, 0.22, 0.1 + q, 0, 0],
          sr: [-0.16, 0.02, 0.22, 0.1 - q, 0, 0],
          pl: [0.1, -0.6, 0.6],
          pr: [-0.1, -0.6, 0.6],
        };
  } else if (P.st == "rail") {
    const b = Math.sin(t * 4.4) * 0.09 + (P.bal || 0) * Math.sin(t * 9) * 0.18 - (P.rs || 0) * 0.05,
      k = ((P.rk % 4) + 4) % 4,
      d = k == 1 ? -1 : k == 3 ? 1 : 0;
    o = {
      c: 0.24 + Math.max(0, P.arm == 1 ? P.low || 0 : 0) * 0.7 + Math.abs(P.rs || 0) * 0.02,
      fw: 0.16,
      lx: b * 1.0 + (P.bx || 0) * 0.75,
      hx: -b * 0.1 - (P.bx || 0) * 0.1,
      L: [0.7, 1.22 + b * 0.9, 0.02],
      R: [-0.7, 1.22 - b * 0.9, 0.02],
      sl: [0.115, 0, 0.03, 0, 0, 0],
      sr: [-0.115, 0, -0.03, 0, 0, 0],
      tw: d * 0.62 - w * 0.8 + (P.rs || 0) * 0.1,
      head: d * 0.75,
      pl: [0.6, -0.2, -0.6],
      pr: [-0.6, -0.2, -0.6],
    };
  }
  {
    const k = P.st == "ground" ? P.press : 0,
      ld =
        P.st == "ground"
          ? (P.land || 0) * 0.3 + Math.abs(P.tilt || 0) * 0.13 + cl((P.bs || 0) - 0.2) * 0.12
          : P.st == "rail"
            ? -0.03
            : 0.0,
      pp = P.arm == 1 && P.st == "ground" ? (P.low || 0) * 0.07 : 0;
    sk.bend(
      ld + Math.max(0, k) * 0.42 + pp - Math.max(0, -k) * 0.03,
      ld + Math.max(0, -k) * 0.46 + (P.st == "ground" && P.arm == 1 ? (P.low || 0) * 0.05 : 0),
      dt,
    );
  }
  sk.uf.value = cl(sp / 24, 0.06, 1.2);
  if (P.st == "ground" && P.lk > 0.05) {
    sk.kick(-P.lk * 5.2, P.lk * 1.1);
    P.lk = 0;
  }
  sk.set(SkP({ hpitch: 0, ...o }), damp(P.st == "up" ? 7 : 14, dt), dt);
  const q = P.rot,
    ps = RP,
    pv = 0.92;
  sk.root.quaternion.copy(q);
  if (P.st == "ground")
    sk.root.quaternion.multiply(new T.Quaternion().setFromAxisAngle(V(0, 0, 1), (P.tilt || 0) * (P.stop > 0.2 ? 0.4 : 1)));
  if (P.st == "air") {
    const k = 1 - Math.exp(-G.air * 5);
    sk.root.position
      .copy(ps)
      .add(V(0, pv * k, 0))
      .sub(V(0, pv * k, 0).applyQuaternion(q));
    if (ttl.t < 0.25) sk.root.position.lerp(ps, 1 - ttl.t / 0.25);
  } else sk.root.position.copy(ps);
  if (P.st == "up") {
    const S3 = (a, b) => {
      const x = cl((P.ut - a) / (b - a));
      return x * x * (3 - 2 * x);
    };
    sk.blend(S3(0, 0.65), sk.bd ? S3(0, 0.65) : S3(1.35, 1.95));
  } else if (sk.sn) sk.sn = null;
}
let ta = 0;
function effects(dt) {
  const sp = P.vel.length();
  if (P.st == "ground" && P.pos.y < world.height(P.pos.x, P.pos.z) + 0.06) {
    const f = fwd(),
      s = V(1, 0, 0).applyQuaternion(P.rot),
      pi = world.piste(P.pos.x, P.pos.z);
    ta += sp * dt;
    if (ta > 0.28) {
      ta = 0;
      const w = (sk.bd ? 0.09 : 0.055) + Math.min(0.1, P.slip * 0.012) + (1 - pi) * 0.07,
        al = 0.65 + 0.35 * (1 - pi) + P.slip * 0.03;
      for (const [t, o] of sk.bd
        ? [[trL, 0]]
        : [
            [trL, 0.1],
            [trR, -0.1],
          ]) {
        const x = P.pos.x + s.x * o,
          z = P.pos.z + s.z * o;
        t.add(x, Math.max(world.height(x, z), P.pos.y - 0.05) + 0.022, z, s.x, s.y, s.z, w, al);
      }
    }
    const k =
      (P.slip * 0.3 + (P.stop || 0) * sp * 0.5 + Math.abs(P.press) * sp * 0.1 + (1 - pi) * sp * 0.15) * Math.min(1, sp / 7);
    let n = k * dt * 44;
    n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0);
    const dir = (P.tilt || 0) > 0.08 ? 1 : (P.tilt || 0) < -0.08 ? -1 : 0;
    for (let i = 0; i < Math.min(n, 14); i++) {
      const b = Math.random() - 0.55,
        d = dir || (Math.random() < 0.5 ? 1 : -1),
        sd = 0.2 * (Math.random() < 0.5 ? 1 : -1),
        pw = Math.random();
      spray.emit(
        P.pos.x + f.x * b * 1.3 + s.x * sd,
        P.pos.y + 0.03,
        P.pos.z + f.z * b * 1.3 + s.z * sd,
        P.vel.x * (0.35 + pw * 0.4) + s.x * d * sp * 0.24 * pw,
        P.vel.y * 0.4 + 0.5 + pw * Math.min(sp * 0.17, 3.2),
        P.vel.z * (0.35 + pw * 0.4) + s.z * d * sp * 0.24 * pw,
        0.35 + Math.random() * 0.75,
        Math.random() < 0.5 ? 0.02 + Math.random() * 0.03 : 0.16 + Math.random() * 0.26,
      );
    }
  } else if (ta < 9) {
    for (const t of [trL, trR]) t.add(P.pos.x, P.pos.y, P.pos.z, 0, 0, 0, 0.05, 0);
    ta = 10;
  }
  if (P.st == "rail" && !/box|log/.test(P.rail.r.type) && Math.random() < dt * 50) {
    const p = P.pos;
    spray.emit(
      p.x,
      p.y + 0.02,
      p.z,
      P.vel.x * 0.45 + Math.random() * 4 - 2,
      1 + Math.random() * 2.6,
      P.vel.z * 0.45 + Math.random() * 4 - 2,
      0.2 + Math.random() * 0.35,
      0.006,
    );
  }
  {
    const N = world.N,
      i = cl(((P.pos.x / world.S + 0.5) * N) | 0, 0, N - 1),
      j = cl(((P.pos.z / world.S + 0.5) * N) | 0, 0, N - 1),
      u = spray.m.material.uniforms.uLit;
    u.value = lerp(u.value, world.M[(j * N + i) * 4 + 3] / 255, damp(6, dt));
  }
  const w = SN.wind;
  if (Math.random() < dt * w * 24) {
    const a = Math.random() * 6.28,
      r = 4 + Math.random() * 24,
      x = P.pos.x + P.vel.x + Math.cos(a) * r,
      z = P.pos.z + P.vel.z + Math.sin(a) * r;
    spray.emit(x, world.base(x, z) + 0.15, z, 3 + w * 4, 0.35, 1.2, 0.9 + Math.random(), 0.3 + Math.random() * 0.35);
  }
  spray.update(dt, w);
}
function lights() {
  if (!SN.night) return;
  if (S.state == "menu") cs.yaw = 0;
  const f = S.state == "drone" ? V(0, 0, -1).applyQuaternion(cam.quaternion) : V(Math.sin(cs.yaw), 0, Math.cos(cs.yaw)),
    c = S.state == "drone" ? cam.position : RP;
  lamp.position
    .copy(c)
    .add(V(0, 1.5, 0))
    .addScaledVector(f, 0.3);
  lamp.target.position
    .copy(c)
    .addScaledVector(f, 12)
    .add(V(0, -1.2, 0));
  lamp.target.updateMatrixWorld();
  const L = (world.lampP || [])
    .map((p) => [p.distanceToSquared(c.clone().addScaledVector(f, 10)), p])
    .sort((a, b) => a[0] - b[0]);
  pls.forEach((p, i) => {
    const q = L[i];
    p.intensity = q && q[0] < 16000 ? 150 * cl(SN.night * 1.5) : 0;
    if (q) p.position.copy(q[1]);
  });
}
// ---------- camera ----------
const cs = { yaw: 0, pos: V(), look: V(), init: 1, shake: 0, fov: 62 },
  RP = V(),
  CAMS = ["Follow", "Low and close", "Wide", "Rider view"];
function camera(dt, t) {
  const v = P.vel,
    h = Math.hypot(v.x, v.z),
    sp = v.length();
  if (h > (P.st == "crash" ? 3 : 1.5) && !P.pipe)
    cs.yaw += wrap(Math.atan2(v.x, v.z) - cs.yaw) * damp(P.st == "air" ? 1.4 : P.st == "crash" ? 0.8 : 4, dt);
  const m = S.cam,
    y = cs.yaw,
    air = P.st == "air" ? Math.min(1, G.air * 1.2) : 0,
    [D, H, L] = [
      [4.1, 1.55, 0.92],
      [2.9, 0.65, 0.85],
      [8, 3.6, 1.0],
      [0, 0, 0],
    ][m],
    pt = cam.aspect < 1 ? 1.35 : 1,
    f = V(Math.sin(y), 0, Math.cos(y)),
    tgt = RP.clone();
  if (m == 3) {
    sk.root.updateMatrixWorld();
    const hp = sk.head.getWorldPosition(V()),
      q = sk.root.quaternion;
    hp.add(V(0, 0.17, 0.14).applyQuaternion(q));
    cam.position.copy(hp);
    cam.up.copy(up).applyQuaternion(q);
    cam.lookAt(hp.clone().add(V(0, -0.22, 1).applyQuaternion(q)));
    sk.head.visible = false;
  } else {
    const want = tgt.clone().addScaledVector(f, -(D + air * 0.8 + sp * 0.025) * pt);
    want.y = tgt.y + (H + air * 0.2) * pt - cl(v.y / Math.max(h, 3), -0.75, 0.3) * D * 0.55;
    const gh = world.height(want.x, want.z) + 0.45;
    if (want.y < gh) want.y = gh;
    sk.head.visible = true;
    cam.up.set(0, 1, 0);
    const lk = tgt
      .clone()
      .add(V(0, L, 0))
      .addScaledVector(f, 1.0 + sp * 0.03);
    if (cs.init) {
      cs.pos.copy(want);
      cs.look.copy(lk);
      cs.init = 0;
    }
    cs.pos.x = lerp(cs.pos.x, want.x, damp(13, dt));
    cs.pos.z = lerp(cs.pos.z, want.z, damp(13, dt));
    cs.pos.y = lerp(cs.pos.y, want.y, damp(P.st == "air" ? 5 : 10, dt));
    cs.look.lerp(lk, damp(18, dt));
    const g2 = world.height(cs.pos.x, cs.pos.z) + 0.35;
    if (cs.pos.y < g2) cs.pos.y = g2;
    cam.position.copy(cs.pos);
    cam.lookAt(cs.look);
    cam.rotateZ(-(P.tilt || 0) * 0.05);
  }
  cs.shake *= Math.exp(-5 * dt);
  const s = cs.shake * 0.12 + cl((sp - 22) / 40) * 0.012;
  cam.position.x += Math.sin(t * 47) * s;
  cam.position.y += Math.sin(t * 59) * s;
  cs.fov = lerp(cs.fov, (m == 3 ? 84 : 62) + cl(sp / 32) * 20, damp(3, dt));
  cam.fov = cs.fov * (cam.aspect < 1 ? 1.12 : 1);
  cam.updateProjectionMatrix();
}
const MC = { y: 0, c: 0 };
function menuCam(t, dt) {
  const cu = S.page == "cust" ? 1 : 0;
  MC.c = lerp(MC.c, cu, damp(5, dt));
  MC.y += -(inp.rx || 0) * 2.2 * dt;
  const w = innerWidth > innerHeight,
    p = P.pos,
    su = U.uSun.value,
    y = P.yaw + cl(wrap(Math.atan2(su.x, su.z) - P.yaw), -0.95, 0.95) + MC.y + (cu ? 0 : Math.sin(t * 0.09) * 0.22),
    d = lerp(w ? 3.7 : 4.6, w ? 3.0 : 3.8, MC.c),
    h = lerp(0.62, 1.02, MC.c);
  cam.position.set(p.x + Math.sin(y) * d, p.y + h, p.z + Math.cos(y) * d);
  const g = world.height(cam.position.x, cam.position.z) + 0.35;
  if (cam.position.y < g) cam.position.y = g;
  cam.up.set(0, 1, 0);
  cam.lookAt(p.x, p.y + lerp(1.22, 1.0, MC.c), p.z);
  cam.fov = w ? 46 : 58;
  cam.updateProjectionMatrix();
  if (w) cam.setViewOffset(innerWidth, innerHeight, -innerWidth * 0.2, 0, innerWidth, innerHeight);
  else cam.setViewOffset(innerWidth, innerHeight, 0, innerHeight * 0.22, innerWidth, innerHeight);
  sk.head.visible = true;
}
// ---------- the menu plays real tricks behind it, filmed like a ski edit ----------
const DM = { i: -1, c: null, t: 0, on: false, L: [] };
// tuck while the turn that is left needs more speed than there is
const tuckFor = (left, w) => (P.st == "air" && G.air > 0.12 && left > 0.3 && left / Math.max(0.1, ttl.t) > w ? 1 : 0);
const mv = {
  spin: (P, l, a) => {
    const s = P.st == "ground" && P.pos.z > l - 15;
    return {
      rx: s ? a : 0,
      lx: P.st == "ground" && P.pos.z > l - 3 ? a : 0,
      ...(P.st == "air" && G.air > 1.0 ? { rx: -a * 0.4 } : {}),
      rt: P.st == "ground" && P.pos.z > l - 9 && P.pos.z < l - 1 ? 1 : 0,
      ...(P.st == "air" && G.air > 0.35 && G.air < 1.3 ? { lb: 1, ly: 0 } : {}),
    };
  },
  flip: (P, l, a) => {
    const t = tuckFor(2 * Math.PI + 0.7 * a - Math.abs(G.flip), Math.abs(P.wx));
    return {
      ry: P.st == "ground" && P.pos.z > l - 3 ? a : 0,
      rt: (P.st == "ground" && P.pos.z > l - 9 && P.pos.z < l - 1) || t ? 1 : 0,
      lt: t,
      ...(P.st == "air" && G.air > 0.5 && G.air < 1.3 && !t ? { rb: 1 } : {}),
    };
  },
  grab: (P, l, a) => ({
    rt: P.st == "ground" && P.pos.z > l - 9 && P.pos.z < l - 1 ? 1 : 0,
    ...(P.st == "air" && G.air > 0.22 && G.air < 1.45 ? (a > 0 ? { lb: 1, lx: -1 } : { rb: 1, ly: -1 }) : {}),
  }),
  cork: (P, l, a) => {
    const g = P.st == "ground",
      t = tuckFor(2 * Math.PI - DM.r, Math.hypot(P.wx, P.wz, P.wy * 0.24));
    return {
      rx: g && P.pos.z > l - 12 ? 0.75 * a : 0,
      lx: g && P.pos.z > l - 3 ? 0.7 * a : 0,
      ly: g && P.pos.z > l - 3 ? -0.8 : 0,
      lt: (g && P.pos.z > l - 9 && P.pos.z < l - 1) || t ? 1 : 0,
      rt: t,
    };
  },
  shifty: (P, l, a) => ({
    rt: P.st == "ground" && P.pos.z > l - 9 && P.pos.z < l - 1 ? 1 : 0,
    ...(P.st == "air" && G.air > 0.3 && G.air < 1.2 ? { lx: a, rx: -a } : {}),
  }),
  rail: (P, l, a) => {
    if (P.st != "rail") return {};
    const e = (P.rail.r.len - P.rail.s) / Math.max(1, P.rail.v); // turn across, and back before the end
    return {
      lx: e > 0.9 && G.railT > 0.12 && Math.abs(P.rel) < 1 ? 0.85 * a : e < 0.45 && Math.abs(P.rel) > 0.6 ? -0.85 * a : 0,
    };
  },
  none: () => ({}),
};
function demoList() {
  const L = [],
    js = world.park.sc.filter((e) => e.k == "jump" && e.h > 2),
    rs = world.rails.filter((r) => /rainbow|kink|s|flatdown/.test(r.type) && r.len > 11),
    cs2 = world.park.sc.filter((e) => e.k == "cliff"),
    T = [
      ["cork", 1],
      ["grab", 1],
      ["flip", -1],
      ["spin", -1],
      ["shifty", 1],
      ["grab", -1],
      ["spin", 1],
    ];
  js.forEach((e, i) =>
    L.push({
      x: e.x,
      z: e.z - e.R - (e.h > 4 ? 52 : 42),
      l: e.z,
      sp: e.h > 4 ? 62 : e.h > 3 ? 53 : 46,
      m: T[i % 7][0],
      a: T[i % 7][1],
      e: [e.x + (i % 2 ? 1 : -1) * (e.w / 2 + 4.5), e.z + e.T * 0.75],
      big: 1,
    }),
  );
  rs.slice(0, 8).forEach((q, i) => {
    const a = q.pts[0],
      b = q.pts[q.pts.length - 1];
    L.push({
      x: a[0],
      z: a[2] - 25,
      l: a[2],
      sp: 31,
      m: "rail",
      a: i % 2 ? 1 : -1,
      e: [a[0] + (i % 2 ? 3.4 : -3.4), (a[2] + b[2]) / 2 + 3],
    });
  });
  cs2.forEach((e, i) =>
    L.push({ x: e.x, z: e.z - 38, l: e.z, sp: 36, m: i % 2 ? "grab" : "none", a: 1, e: [e.x + 5, e.z + 13], big: 1 }),
  );
  const o = [],
    A = L.filter((q) => q.big),
    B = L.filter((q) => !q.big);
  for (let i = 0; i < Math.max(A.length, B.length); i++) {
    if (A[(i * 3) % A.length]) o.push(A[(i * 3) % A.length]);
    if (B[i]) o.push(B[i]);
  }
  return o;
}
function demo(on) {
  DM.on = on;
  if (on) {
    DM.L = demoList();
    DM.t = 99;
    DM.i = -1;
    demoNext();
  } else $("fade").className = "";
}
function demoNext() {
  DM.i++;
  const c = (DM.c = DM.L[DM.i % DM.L.length]);
  if (!c) return;
  const u = { ...SP };
  Object.assign(SP, { x: c.x, z: c.z, yaw: 0, sp: c.sp, sw: false });
  spawn();
  Object.assign(SP, u);
  DM.t = 0;
  DM.cam = DM.i % 3;
  DM.land = 0;
  DM.s = 1;
  cs.init = 1;
  warm();
}
function demoTick(dt, t) {
  const c = DM.c;
  if (!c) return;
  DM.t += dt;
  const real = inp,
    air = P.st == "air" && G.air > 0.15,
    tg = P.st == "crash" ? 0.75 : air ? 0.55 : 1;
  DM.s = lerp(DM.s, tg, damp(6, dt));
  inp = {
    ...Z,
    ...(P.st == "ground"
      ? { lx: cl((P.pos.x - c.x) * 0.1 + P.vel.x * 0.16, -0.5, 0.5) }
      : P.st == "air" && G.air > 0.25 && c.m != "flip" && c.m != "cork"
        ? { ly: 0.35 }
        : {}),
    ...(DM.t > 0.1 ? mv[c.m](P, c.l, c.a) : {}),
    e: {},
  };
  DM.r = P.st == "air" ? (DM.r || 0) + Math.hypot(P.wx, P.wz, P.wy * 0.24) * dt * DM.s : 0;
  acc += dt * DM.s;
  {
    const k = { land: K.land, tough: K.tough, mag: K.mag };
    K.land = 1.3;
    K.tough = 1.6;
    K.mag = 1.6;
    while (acc >= H) {
      step(H);
      acc -= H;
    }
    Object.assign(K, k);
  }
  RP.lerpVectors(P.prev, P.pos, acc / H);
  if (P.pos.distanceTo(P.prev) > 3) RP.copy(P.pos);
  animate(dt * DM.s, t);
  effects(dt * DM.s);
  inp = real;
  if (P.pos.z > c.l + 6 && (P.st == "ground" || P.st == "crash")) DM.land += dt;
  const lim = P.st == "crash" ? 3.6 : 1.5,
    end = DM.land > lim || DM.t > 11;
  $("fade").className = end || DM.t < 0.18 ? "on" : "";
  if (DM.land > lim + 0.32 || DM.t > 11.4) demoNext();
  const f = RP,
    w = innerWidth > innerHeight,
    k = w ? 1 : 1.3;
  let q;
  if (DM.cam == 0 || P.pos.z < c.l - 26) {
    q = V(f.x + (DM.i % 2 ? 4.2 : -4.2) * k, f.y + 1.0, f.z + 2.6);
    cs.pos.lerp(q, cs.init ? 1 : damp(7, dt));
  } else if (DM.cam == 1) {
    q = V(c.e[0], world.height(c.e[0], c.e[1]) + 1.1, c.e[1]);
    cs.pos.lerp(q, 1);
  } else {
    q = V(f.x + 2.2, f.y + 2.4, f.z - 5.4 * k);
    cs.pos.lerp(q, cs.init ? 1 : damp(5, dt));
  }
  cs.init = 0;
  const g = world.height(cs.pos.x, cs.pos.z) + 0.4;
  if (cs.pos.y < g) cs.pos.y = g;
  cam.position.copy(cs.pos);
  cam.up.set(0, 1, 0);
  cs.look.lerp(f.clone().add(V(0, 0.95, 0)), damp(16, dt));
  if (DM.t < 0.05) cs.look.copy(f);
  cam.lookAt(cs.look);
  const d = cam.position.distanceTo(f);
  cam.fov = cl(2 * Math.atan((2.5 * k) / d) * 57.3, 17, 62);
  cam.updateProjectionMatrix();
  if (w) cam.setViewOffset(innerWidth, innerHeight, -innerWidth * 0.17, 0, innerWidth, innerHeight);
  else cam.setViewOffset(innerWidth, innerHeight, 0, innerHeight * 0.2, innerWidth, innerHeight);
  sk.head.visible = true;
  const n = P.st == "crash" ? "Bail" : P.st == "rail" ? railName() : G.air > 0.75 ? airName() : "";
  if (n) $("dtr").textContent = n;
}
// ---------- replay editor ----------
let rp = null;
const RS = { t: 0, play: true, sp: 1, cam: 0, ui: true, rec: null, tri: V() },
  RC = ["Follow", "Side", "Front", "Tripod", "Free camera", "Keyframes"],
  SPD = [0.1, 0.25, 0.5, 1, 2];
function replayOpen() {
  if (!rp || rp.len < 1) {
    note("Ride first, then replay");
    return;
  }
  show("hud");
  S.state = "replay";
  document.body.dataset.v = "replay";
  $("hud").hidden = true;
  $("rep").hidden = false;
  hat(0);
  Object.assign(RS, { t: Math.max(0, rp.len - 8), play: true, sp: 3, cam: 0, ui: true, rec: null });
  const f = rp.show(RS.t);
  RS.tri.fromArray(f.p).add(V(4, 1.6, 7));
  DR.p.copy(RS.tri);
  repUI();
}
function replayClose() {
  if (RS.rec) RS.rec.stop();
  $("rep").hidden = true;
  S.state = "pause";
  sk.head.visible = true;
  spdUI();
  show("pause");
}
function repUI() {
  $("rpl").textContent = RS.play ? "Pause" : "Play";
  $("rsp").textContent = SPD[RS.sp] + "x";
  $("rcm").textContent = RC[RS.cam];
  $("rky").textContent = rp.keys.length ? `Keyframe (${rp.keys.length})` : "Keyframe";
  $("rtl").max = rp.len;
  $("rkm").innerHTML = rp.keys.map((k) => `<i style="left:${(k.t / rp.len) * 100}%"></i>`).join("");
  $("rep").className = RS.ui ? "" : "off";
}
const repDo = {
  play() {
    RS.play = !RS.play;
    if (RS.t >= rp.len - 0.05) RS.t = 0;
  },
  speed() {
    RS.sp = (RS.sp + 1) % SPD.length;
  },
  cam(d = 1) {
    RS.cam = (RS.cam + d + RC.length) % RC.length;
    if (RS.cam == 3) RS.tri.copy(cam.position);
    if (RS.cam == 4) {
      DR.p.copy(cam.position);
      const d = V(0, 0, -1).applyQuaternion(cam.quaternion);
      DR.yaw = Math.atan2(d.x, d.z);
      DR.pit = Math.asin(cl(d.y, -1, 1));
    }
  },
  key() {
    rp.addKey(RS.t, cam);
    snd.ui(1);
  },
  clear() {
    rp.keys = [];
  },
  hide() {
    RS.ui = !RS.ui;
  },
  close: replayClose,
  save: exportClip,
};
function exportClip() {
  if (RS.rec) return;
  const c = $("c");
  if (!c.captureStream || !window.MediaRecorder) {
    $("rst").textContent = "This device cannot record video";
    return;
  }
  const ty =
    ["video/mp4;codecs=avc1.42E01E", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find((q) =>
      MediaRecorder.isTypeSupported(q),
    ) || "";
  const st = c.captureStream(60),
    B = [],
    m = (RS.rec = new MediaRecorder(st, { mimeType: ty || undefined, videoBitsPerSecond: 14e6 }));
  m.ondataavailable = (e) => e.data.size && B.push(e.data);
  m.onstop = () => {
    RS.rec = null;
    RS.ui = true;
    repUI();
    const mp = /mp4/.test(ty),
      bl = new Blob(B, { type: mp ? "video/mp4" : "video/webm" }),
      n = `fall-line-${Date.now()}.${mp ? "mp4" : "webm"}`;
    if (Native && Native.saveChunk) {
      const R2 = new FileReader();
      R2.onload = () => {
        const d = R2.result.split(",")[1];
        for (let i = 0; i < d.length; i += 700000) Native.saveChunk(n, d.slice(i, i + 700000), i + 700000 >= d.length);
      };
      R2.readAsDataURL(bl);
    } else {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(bl);
      a.download = n;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 9e3);
    }
    $("rst").textContent = "Saved " + n;
  };
  RS.end = RS.t < rp.len - 1 ? rp.len : rp.len;
  if (RS.t > rp.len - 1) RS.t = 0;
  RS.play = true;
  RS.ui = false;
  repUI();
  m.start(500);
}
function replayTick(dt, t) {
  const e = inp.e;
  if (!RS.rec) {
    if (e.start || e.b) return replayClose();
    if (e.a || e.hold) repDo.play();
    if (e.x) repDo.key();
    if (e.y) repDo.hide();
    if (e.right) repDo.cam(1);
    if (e.left) repDo.cam(-1);
    if (e.up) RS.sp = Math.min(4, RS.sp + 1);
    if (e.down) RS.sp = Math.max(0, RS.sp - 1);
    const sc = inp.rt - inp.lt;
    if (Math.abs(sc) > 0.1) {
      RS.t += sc * dt * 6;
      RS.play = false;
    }
    if (e.a || e.hold || e.x || e.y || e.nx || e.ny || e.rt || e.lt || e.left || e.right || e.up || e.down) repUI();
  }
  if (RS.play) RS.t += dt * SPD[RS.sp];
  if (RS.t >= rp.len) {
    if (RS.rec) RS.rec.stop();
    else RS.t = 0;
  }
  RS.t = cl(RS.t, 0, rp.len);
  const f = rp.show(RS.t);
  RP.fromArray(f.p);
  const p = RP,
    v = V().fromArray(f.v),
    h = Math.hypot(v.x, v.z),
    y = h > 1 ? Math.atan2(v.x, v.z) : cs.yaw;
  cs.yaw += wrap(y - cs.yaw) * damp(5, dt);
  const F = V(Math.sin(cs.yaw), 0, Math.cos(cs.yaw)),
    R3 = V(F.z, 0, -F.x),
    lk = p.clone().add(V(0, 0.95, 0));
  sk.head.visible = true;
  cam.up.set(0, 1, 0);
  let q = null;
  if (RS.cam == 0)
    q = p
      .clone()
      .addScaledVector(F, -4.6)
      .add(V(0, 1.9, 0));
  else if (RS.cam == 1)
    q = p
      .clone()
      .addScaledVector(R3, 4.4)
      .addScaledVector(F, 0.6)
      .add(V(0, 0.95, 0));
  else if (RS.cam == 2)
    q = p
      .clone()
      .addScaledVector(F, 4.4)
      .addScaledVector(R3, 1.2)
      .add(V(0, 0.8, 0));
  else if (RS.cam == 3) q = RS.tri.clone();
  if (RS.cam == 5 && rp.path(RS.t, cam)) {
  } else if (RS.cam == 4 || RS.cam == 5) {
    if (RS.cam == 5) $("rst").textContent = "Add keyframes with the free camera first";
    const I = inp,
      f2 = V(Math.sin(DR.yaw), 0, Math.cos(DR.yaw)),
      r2 = V(-f2.z, 0, f2.x),
      k = 9 * dt;
    DR.yaw -= I.rx * 1.7 * dt;
    DR.pit = cl(DR.pit + I.ry * 1.2 * dt, -1.45, 1.2);
    DR.p.addScaledVector(f2, I.ly * k).addScaledVector(r2, I.lx * k);
    DR.p.y += ((I.rb || I.kup ? 1 : 0) - (I.lb || I.kdn ? 1 : 0)) * k * 0.7;
    const g = world.height(DR.p.x, DR.p.z) + 0.3;
    if (DR.p.y < g) DR.p.y = g;
    cam.position.copy(DR.p);
    cam.lookAt(DR.p.clone().add(V(Math.sin(DR.yaw) * Math.cos(DR.pit), Math.sin(DR.pit), Math.cos(DR.yaw) * Math.cos(DR.pit))));
    cam.fov = 50;
  } else {
    const g = world.height(q.x, q.z) + 0.35;
    if (q.y < g) q.y = g;
    if (q.distanceTo(cs.pos) > 25) cs.pos.copy(q);
    cs.pos.lerp(q, RS.cam == 3 ? 1 : damp(8, dt));
    cam.position.copy(cs.pos);
    cam.lookAt(lk);
    cam.fov = RS.cam == 3 ? cl(2 * Math.atan(2.6 / cam.position.distanceTo(p)) * 57.3, 12, 60) : 54;
  }
  cam.updateProjectionMatrix();
  if (RS.play && f.st != "air") {
    const s = v.length(),
      n = (f.sl * 0.3 + (f.st == "crash" ? 1 : 0.1)) * Math.min(1, s / 7) * dt * 40 * SPD[RS.sp];
    for (let i = 0; i < Math.min(12, n + (Math.random() < n % 1 ? 1 : 0)); i++)
      spray.emit(
        p.x + Math.random() * 0.6 - 0.3,
        p.y + (f.st == "crash" ? -0.1 : 0.04),
        p.z + Math.random() * 0.6 - 0.3,
        v.x * 0.5 + Math.random() * 2 - 1,
        0.6 + Math.random() * 2,
        v.z * 0.5 + Math.random() * 2 - 1,
        0.4 + Math.random() * 0.7,
        Math.random() < 0.5 ? 0.03 : 0.2 + Math.random() * 0.25,
      );
  }
  spray.update(RS.play ? dt * SPD[RS.sp] : 0, 0);
  if (document.activeElement != $("rtl") || RS.play) $("rtl").value = RS.t;
  $("rtm").textContent = `${RS.t.toFixed(1)} / ${rp.len.toFixed(1)} s`;
  $("rnm").textContent = f.tr || "";
  if ((RS.lk = (RS.lk || 0) - dt) < 0) {
    RS.lk = 0.1;
    link.send({
      t: "rep",
      tm: RS.t,
      len: rp.len,
      play: RS.play,
      sp: SPD[RS.sp] + "x",
      cam: RC[RS.cam],
      keys: rp.keys.length,
      tr: f.tr || "",
      msg: $("rst").textContent,
    });
  }
}
// ---------- drone: spawn selector, session marker, object placer ----------
const DR = { p: V(), yaw: 0, pit: -0.35, obj: 0 },
  OBJ = [
    ["Rail", { t: "rail", L: 12 }],
    ["Box", { t: "box", L: 10 }],
    ["Kinked rail", { t: "kink", L: 15 }],
    ["Rainbow rail", { t: "rainbow", L: 14, A: 1.9 }],
    ["Ledge", { t: "ledge", L: 12 }],
    ["Small kicker", { t: "kicker", L: 7, h: 1.5 }],
    ["Big kicker", { t: "kicker", L: 12, h: 3.2 }],
  ];
const ring = new T.Group();
{
  const a = new T.Mesh(
      new T.RingGeometry(0.55, 0.8, 40).rotateX(-Math.PI / 2),
      new T.MeshBasicMaterial({ color: 0xff5a1f, transparent: true, opacity: 0.9, side: T.DoubleSide, depthTest: false }),
    ),
    b = new T.Mesh(
      new T.ConeGeometry(0.3, 0.9, 4).rotateX(Math.PI / 2).translate(0, 0.02, 1.5),
      new T.MeshBasicMaterial({ color: 0xff5a1f, depthTest: false }),
    );
  ring.add(a, b);
  ring.visible = false;
  scene.add(ring);
}
function drone(on) {
  if (on) {
    S.state = "drone";
    DR.p.copy(P.pos).add(V(-Math.sin(cs.yaw) * 7, 5, -Math.cos(cs.yaw) * 7));
    DR.yaw = cs.yaw;
    DR.pit = -0.35;
    ring.visible = true;
    $("drone").hidden = false;
    objUI();
  } else {
    S.state = "play";
    ring.visible = false;
    $("drone").hidden = true;
    cs.init = 1;
  }
}
const objUI = () => {
  $("dobj").textContent = OBJ[DR.obj][0];
};
function droneTick(dt, I) {
  const f = V(Math.sin(DR.yaw), 0, Math.cos(DR.yaw)),
    r = V(-f.z, 0, f.x),
    k = (10 + Math.max(0, DR.p.y - world.height(DR.p.x, DR.p.z)) * 0.8) * dt;
  DR.yaw -= I.rx * 1.9 * dt;
  DR.pit = cl(DR.pit + I.ry * 1.3 * dt, -1.45, 0.7);
  DR.p.addScaledVector(f, I.ly * k).addScaledVector(r, I.lx * k);
  DR.p.y += ((I.rb || I.kup ? 1 : 0) - (I.lb || I.kdn ? 1 : 0)) * k * 0.7;
  const lim = world.hd - 45;
  DR.p.x = cl(DR.p.x, -lim, lim);
  DR.p.z = cl(DR.p.z, -lim, lim);
  const g = world.height(DR.p.x, DR.p.z) + 1;
  if (DR.p.y < g) DR.p.y = g;
  cam.position.copy(DR.p);
  cam.up.set(0, 1, 0);
  const d = V(Math.sin(DR.yaw) * Math.cos(DR.pit), Math.sin(DR.pit), Math.cos(DR.yaw) * Math.cos(DR.pit));
  cam.lookAt(DR.p.clone().add(d));
  cam.fov = 62;
  cam.updateProjectionMatrix();
  const q = DR.p.clone();
  for (let i = 0; i < 160; i++) {
    q.addScaledVector(d, 0.6);
    if (q.y < world.height(q.x, q.z)) break;
  }
  DR.t = q;
  ring.position.set(q.x, world.height(q.x, q.z) + 0.06, q.z);
  ring.rotation.y = DR.yaw;
  const e = I.e;
  if (e.a || e.x) mark(q.x, q.z, DR.yaw, e.a);
  if (e.y) {
    DR.obj = (DR.obj + 1) % OBJ.length;
    objUI();
  }
  if (e.rt || e.hold) putObj();
  if (e.lt || e.b) undoObj();
  if (e.up || e.start) drone(false);
}
function mark(x, z, yaw, go) {
  Object.assign(SP, { x, z, yaw, n: "Session marker" });
  note(go ? "Spawn set" : "Session marker set");
  snd.ping(1);
  if (go) {
    drone(false);
    spawn();
    warm();
  }
}
function placeAt(o, x, z, a) {
  world.placed.push({ ...o, x: +x.toFixed(2), z: +z.toFixed(2), a: +a.toFixed(3) });
  store.set("ob." + S.place, world.placed);
  world.addObj(world.placed[world.placed.length - 1]);
  world.buildFeatures();
  snd.ping(2);
  sendObj();
}
function putObj() {
  const q = DR.t;
  if (q) placeAt(OBJ[DR.obj][1], q.x, q.z, DR.yaw);
}
function undoObj() {
  if (!world.placed.length) return;
  world.placed.pop();
  store.set("ob." + S.place, world.placed);
  world.features = [];
  world.rails = [];
  world.placeFeatures();
  for (const o of world.placed) world.addObj(o);
  world.buildFeatures();
  snd.hit(0.3, 300);
  sendObj();
}
// ---------- UI ----------
const link = new Link("game", (m) => {
  if (m.t == "hello") {
    sendMap();
    deckState();
  }
  if (m.t != "cmd") return;
  snd.init();
  const a = m.a,
    ride = () => {
      if (S.state == "drone") drone(false);
      if (S.state == "pause" || (S.state == "tweak" && !S.tm)) pause();
      if (S.state == "replay") {
        replayClose();
        pause();
      }
      if (S.state == "menu" && world.H) start();
    };
  if (a == "reset") {
    const w = S.state;
    ride();
    if (w != "menu" && S.state == "play") spawn();
  }
  if (a == "mark" && S.state == "play") mark(P.pos.x, P.pos.z, Math.atan2(P.vel.x, P.vel.z));
  if (a == "cam") nextCam();
  if (a == "sky" && world.H) {
    applySky(m.k);
    if (S.state == "menu") menuUI();
  }
  if (a == "pause") pause();
  if (a == "spot" && world.H) {
    setSpot(m.i);
    ride();
    spawn();
    warm();
    note(SP.n);
  }
  if (a == "tp" && world.H) {
    const g = world.grad(m.x, m.z, 8);
    ride();
    mark(cl(m.x, -960, 960), cl(m.z, -960, 960), Math.atan2(-g[0], -g[1]), 1);
  }
  if (a == "park" && PARKS[m.k] && m.k != S.place && S.state != "load") loadPlace(m.k);
  if (a == "put" && world.H && OBJ[m.o]) {
    placeAt(OBJ[m.o][1], cl(m.x, -960, 960), cl(m.z, -960, 960), m.r);
  }
  if (a == "undo" && world.H) undoObj();
  if (a == "clear" && world.H) {
    world.placed.length = 1;
    if (world.placed[0]) undoObj();
    else world.placed.length = 0;
  }
  if (a == "speed") SP.sp = cl(SP.sp + m.d, 0, 110);
  if (a == "stance") SP.sw = !SP.sw;
  if (a == "preset") {
    PN = m.k;
    preset(0);
  }
  if (a == "tw" && TW[m.k]) {
    K[m.k] = cl(+m.v, TW[m.k][2], TW[m.k][3]);
    store.set("tw5", K);
    store.set("mine5", { ...K });
    PN = "My setup";
    store.set("pn5", PN);
    if (S.state == "tweak") tweakUI();
  }
  if (a == "rep") {
    if (m.k == "open") {
      if (S.state == "play") pause();
      if (S.state == "pause") replayOpen();
    } else if (S.state == "replay") {
      if (m.k == "seek") {
        RS.t = cl(+m.v, 0, rp.len);
        RS.play = false;
      } else if (repDo[m.k]) repDo[m.k]();
      if (S.state == "replay") repUI();
    }
  }
  deckState();
});
function deckState() {
  link.send({
    t: "v",
    v: S.state,
    park: S.place,
    parks: Object.entries(PARKS).map(([k, p]) => [k, p.n]),
    spots: (world.spots || []).map((q) => q.n),
    sky: S.sky,
    skies: [["cycle", "Full day"], ...Object.entries(SKY).map(([k, q]) => [k, q.n])],
    pn: PN,
    pre: Object.keys(PRE),
    tw: Object.keys(TW)
      .filter((k) => k != "stab")
      .map((k) => [k, TW[k][0], TW[k][2], TW[k][3], TW[k][4], K[k]]),
    obj: OBJ.map((o) => o[0]),
    sp: SP.sp,
    sw: SP.sw,
    bd: !!sk?.bd,
    np: (world.placed || []).length,
  });
}
function sendMap() {
  if (!world.H) return;
  const n = 288,
    h = new Array(n * n),
    f = new Array(n * n);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1) - 0.5) * world.S * 0.995,
        z = (j / (n - 1) - 0.5) * world.S * 0.995;
      h[j * n + i] = Math.round(world.base(x, z) * 4) / 4;
      f[j * n + i] = +world.samp(world.mf, x, z).toFixed(1);
    }
  link.send({
    t: "map",
    n,
    h,
    f,
    S: world.S,
    place: PARKS[S.place].n,
    runs: [],
    lifts: world.lifts.map((l) => l.p),
    route: null,
    lake: world.lake,
    hw: world.hw,
    L: world.L,
    ...objMap(),
  });
}
function objMap() {
  return {
    kick: world.features.filter((f) => f.L > 5).map((f) => [f.x, f.z, f.s, f.c, f.L, f.w]),
    rails: world.rails.map((r) =>
      r.pts.filter((p, i, a) => i % 3 == 0 || i == a.length - 1).map((p) => [+p[0].toFixed(1), +p[2].toFixed(1)]),
    ),
  };
}
const sendObj = () => {
  link.send({ t: "obj", ...objMap() });
  deckState();
};
function show(id) {
  for (const e of ["menu", "hud", "pause", "tweak", "load"]) $(e).hidden = e != id;
  if (id != "hud") {
    $("drone").hidden = true;
    ring.visible = false;
  }
  $("rep").hidden = true;
  document.body.dataset.v = id;
  setTimeout(deckState, 0);
  setTimeout(() => {
    if (id != "hud") (id == "menu" ? document.querySelector(".mm button") : focusables()[0])?.focus({ preventScroll: true });
    else document.activeElement?.blur();
  }, 30);
}
const focusables = () =>
  [...document.querySelectorAll(".screen:not([hidden]) button,.screen:not([hidden]) a,.screen:not([hidden]) input")].filter(
    (e) => e.offsetParent && !e.disabled,
  );
function nav(e) {
  const L = focusables();
  if (!L.length) return;
  const c = document.activeElement;
  if (!L.includes(c)) {
    L[0].focus();
    return;
  }
  if (c.dataset.c && e.nx) {
    look(c.dataset.c, e.nx);
    return;
  }
  if (c.type == "range" && e.nx) {
    c.value = +c.value + e.nx * c.step;
    c.dispatchEvent(new Event("input", { bubbles: true }));
    return;
  }
  if (e.nx || e.ny) {
    const a = c.getBoundingClientRect(),
      ax = a.x + a.width / 2,
      ay = a.y + a.height / 2;
    let b = null,
      bs = 1e9;
    for (const o of L) {
      if (o == c) continue;
      const r = o.getBoundingClientRect(),
        dx = r.x + r.width / 2 - ax,
        dy = r.y + r.height / 2 - ay,
        al = dx * e.nx + dy * (e.nx ? 0 : e.ny),
        ac = Math.abs(e.nx ? dy : dx);
      if (al <= 4) continue;
      const s = al + ac * 2.4;
      if (s < bs) {
        bs = s;
        b = o;
      }
    }
    if (b) {
      b.focus();
      b.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }
  if (e.a && input.kind == "pad") c.click();
}
const btn = (k, v, on, t) => `<button data-${k}="${v}" aria-pressed="${on}">${t}</button>`;
function page(p) {
  const was = S.page;
  S.page = p;
  if (p == "cust") {
    demo(false);
    pose0();
    RP.copy(P.pos);
    warm();
  } else if (!DM.on || was == "cust") demo(true);
  for (const e of document.querySelectorAll("#menu [data-pg]")) e.hidden = e.dataset.pg != p;
  $("go").hidden = p != "park";
  document.querySelector(".foot").hidden = p != "main";
  $("dem").hidden = p == "cust";
  document.body.dataset.pg = p;
  const f = document.querySelector(`#menu [data-pg="${p}"] button`);
  setTimeout(
    () => (document.querySelector(`#menu [data-pg="${p}"] [aria-pressed=true]`) || f)?.focus({ preventScroll: true }),
    30,
  );
}
function menuUI() {
  $("mpark").textContent = PARKS[S.place].n;
  $("dpk").textContent = PARKS[S.place].n;
  $("places").innerHTML = Object.entries(PARKS)
    .map(([k, p]) => btn("p", k, k == S.place, `<img src="img/${k}.jpg" alt=""><b>${p.n}</b><span>${p.d}</span>`))
    .join("");
  $("spots").innerHTML = (world.spots || []).map((s, i) => btn("r", i, i == S.spot, s.n)).join("");
  $("skies").innerHTML = [["cycle", { n: "Full day" }], ...Object.entries(SKY)]
    .map(([k, s]) => btn("s", k, k == S.sky, s.n))
    .join("");
  $("quals").innerHTML = Object.keys(QS)
    .map((k) => btn("q", k, k == S.q, k[0].toUpperCase() + k.slice(1)))
    .join("");
  custUI();
}
const hx = (i) => "#" + COL[i].toString(16).padStart(6, "0"),
  CR = [
    ["gear", "Ride"],
    ["top", "Top"],
    ["tc", "Top colour"],
    ["ac", "Second colour"],
    ["pants", "Pants"],
    ["pc", "Pants colour"],
    ["head", "Head"],
    ["hc", "Head colour"],
    ["eye", "Eyewear"],
    ["skis", "Graphic"],
  ];
function custUI() {
  $("fits").innerHTML = FITS.map(
    (f, i) => `<button data-f="${i}"><u style="background:${hx(f.tc)}"></u><u style="background:${hx(f.pc)}"></u>${f.n}</button>`,
  ).join("");
  $("cust").innerHTML = CR.map(
    ([k, n]) =>
      `<button class="row" data-c="${k}"><span>${n}</span><i data-step="-1">‹</i><b>${PARTS[k] ? PARTS[k][S.look[k]] : `<em style="background:${hx(S.look[k])}"></em>`}</b><i data-step="1">›</i></button>`,
  ).join("");
}
function look(k, d) {
  const n = PARTS[k] ? PARTS[k].length : COL.length;
  S.look[k] = (S.look[k] + d + n) % n;
  store.set("look", S.look);
  sk.setFit(S.look);
  custUI();
  document.querySelector(`[data-c=${k}]`)?.focus();
}
let TO = "General";
function tweakUI() {
  $("pn").textContent = PN;
  $("tws").innerHTML = TS.map(
    ([n, ks]) =>
      `<button class="sec" data-o="${n}" aria-expanded="${n == TO}">${n}</button>` +
      (n == TO
        ? ks
            .map((k) => {
              const [l, , a, b, s] = TW[k];
              return `<label for="t_${k}"><span>${l}: <output id="o_${k}"></output></span><input type="range" id="t_${k}" data-t="${k}" min="${a}" max="${b}" step="${s}" value="${K[k]}"></label>`;
            })
            .join("")
        : ""),
  ).join("");
  for (const [n, ks] of TS) if (n == TO) ks.forEach(twOut);
}
const twOut = (k) => {
  $("o_" + k).textContent = k == "stab" ? (K[k] ? "On" : "Off") : (+K[k]).toFixed(k == "grav" ? 1 : 2);
};
function preset(d) {
  const mine = store.get("mine5", null),
    L = [...Object.keys(PRE), ...(mine ? ["My setup"] : [])];
  PN = L[(Math.max(0, L.indexOf(PN)) + d + L.length) % L.length];
  for (const k in TW) K[k] = TW[k][1];
  Object.assign(K, PN == "My setup" ? mine : PRE[PN]);
  store.set("tw5", K);
  store.set("pn5", PN);
  tweakUI();
}
document.addEventListener("input", (e) => {
  if (e.target.id == "rtl") {
    RS.t = +e.target.value;
    RS.play = false;
    repUI();
    return;
  }
  const k = e.target.dataset?.t;
  if (!k) return;
  K[k] = +e.target.value;
  twOut(k);
  store.set("tw5", K);
  if (PN != "My setup") {
    PN = "My setup";
    $("pn").textContent = PN;
  }
  store.set("mine5", { ...K });
});
function setSpot(i) {
  S.spot = i;
  const s = world.spots[i];
  Object.assign(SP, { x: s.x, z: s.z, yaw: s.yaw, sp: s.sp, n: s.n, sw: false });
}
let boot = 1;
async function loadPlace(id) {
  DM.on = false;
  $("load").style.backgroundImage = `linear-gradient(#0b142499,#0b1424e6),url(img/${id}.jpg)`;
  S.state = "load";
  S.place = id;
  store.set("park", id);
  show("load");
  $("ln").textContent = PARKS[id].n;
  const bar = (f) => {
    $("lb").style.transform = `scaleX(${f})`;
  };
  bar(0.05);
  await new Promise((r) => setTimeout(r, 30));
  world.placed = store.get("ob." + id, []);
  try {
    await world.load(id, structuredClone(PARKS[id]), bar);
  } catch (e) {
    $("ln").textContent = "Could not load this park. Check the connection, then reload.";
    console.error(e);
    return;
  }
  bakeInit();
  bar(0.8);
  await new Promise((r) => setTimeout(r, 20));
  if (id == "nightshift") DC.h = 21.5;
  else if (DC.h > 19.5) DC.h = 8.5;
  applySky(qp.get("sky") || PARKS[id].time);
  setSpot(0);
  if (!window.__lock || window.__warm) {
    bar(0.88);
    pose0();
    RP.copy(P.pos);
    warm();
    S.state = "warm";
    await prewarm(R, scene, cam, () => {
      for (let i = 0; i < 4; i++) spray.emit(P.pos.x, P.pos.y + 1, P.pos.z, 0, 1, 0, 0.5, 0.05);
      tick(1 / 60, 0);
      comp.render(1 / 60);
    });
    bar(1);
  } else splitDepth(scene);
  toMenu(boot ? "main" : "park");
  boot = 0;
  sendMap();
}
function pose0() {
  spawn();
  P.vel.set(0, 0, 0);
  const g = world.grad(P.pos.x, P.pos.z, 4);
  P.yaw = Math.atan2(-g[0], -g[1]) + 1.45;
  P.rot.copy(yawQ(V(-g[0] * 0.12, 1, -g[1] * 0.12).normalize(), P.yaw));
}
function toMenu(pg = "main") {
  S.state = "menu";
  DM.on = false;
  S.page = "";
  rag.on = false;
  pose0();
  RP.copy(P.pos);
  warm();
  menuUI();
  show("menu");
  page(pg);
}
function start() {
  DM.on = false;
  rp.clear();
  $("fade").className = "";
  hat(0);
  spawn();
  warm();
  S.state = "play";
  G.time = 0;
  G.maxv = 0;
  show("hud");
  note(PARKS[S.place].n, SP.n);
  snd.music(true);
  sendMap();
}
function pause() {
  if (S.state == "play" || S.state == "drone") {
    S.state = "pause";
    spdUI();
    show("pause");
  } else if (S.state == "tweak" && S.tm) {
    S.tm = 0;
    toMenu();
  } else if (/pause|tweak/.test(S.state)) {
    S.state = "play";
    show("hud");
    cs.init = 1;
  }
}
function spdUI() {
  $("pspd").textContent = SP.sp + " km/h";
  $("pstn").textContent = SP.sw ? "Switch" : "Regular";
}
function tweak() {
  if (S.state == "tweak") return pause();
  if (!/play|pause/.test(S.state)) return;
  S.state = "tweak";
  tweakUI();
  show("tweak");
}
function nextCam() {
  S.cam = (S.cam + 1) % 4;
  store.set("cam", S.cam);
  cs.init = 1;
  note(CAMS[S.cam]);
}
function nextSky() {
  const k = ["cycle", ...Object.keys(SKY)];
  applySky(k[(k.indexOf(S.sky) + 1) % k.length]);
  note(S.sky == "cycle" ? "Full day" : SKY[S.sky].n);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || b.dataset.k) return;
  snd.init();
  const d = b.dataset,
    re = (q) => {
      menuUI();
      document.querySelector(q)?.focus();
    };
  if (d.p && d.p != S.place) loadPlace(d.p);
  else if (d.r != null) {
    setSpot(+d.r);
    re(`[data-r="${d.r}"]`);
  } else if (d.s) {
    applySky(d.s);
    re(`[data-s=${d.s}]`);
  } else if (d.f) {
    Object.assign(S.look, FITS[+d.f], { gear: S.look.gear });
    store.set("look", S.look);
    sk.setFit(S.look);
    custUI();
    document.querySelector(`[data-f="${d.f}"]`)?.focus();
  } else if (d.c) look(d.c, +(e.target.dataset.step || 1));
  else if (d.o) {
    TO = TO == d.o ? "" : d.o;
    tweakUI();
    document.querySelector(`[data-o="${d.o}"]`)?.focus();
  } else if (d.go) page(d.go);
  else if (d.q) {
    store.set("q", d.q);
    location.reload();
  } else if (d.w) {
    repDo[d.w]();
    if (S.state == "replay") repUI();
  } else if (d.g) {
    const ev = { a: d.g == "a", x: d.g == "x", y: d.g == "y", rt: d.g == "rt", b: d.g == "b", up: d.g == "up" };
    droneTick(0, { rx: 0, ry: 0, lx: 0, ly: 0, e: ev });
  } else
    ({
      go: start,
      resume: pause,
      pause,
      tweak,
      menu() {
        toMenu();
      },
      reset() {
        spawn();
        pause();
      },
      cam: nextCam,
      sky: nextSky,
      drone() {
        if (S.state == "pause") pause();
        if (S.state == "play") drone(true);
      },
      slow() {
        SP.sp = cl(SP.sp - 4, 0, 110);
        spdUI();
      },
      fast() {
        SP.sp = cl(SP.sp + 4, 0, 110);
        spdUI();
      },
      stance() {
        SP.sw = !SP.sw;
        spdUI();
      },
      replay: replayOpen,
      mark() {
        mark(P.pos.x, P.pos.z, Math.atan2(P.vel.x, P.vel.z));
        if (S.state == "pause") pause();
      },
      twreset() {
        PN = "Realistic";
        preset(0);
      },
      pprev() {
        preset(-1);
      },
      pnext() {
        preset(1);
      },
      tweakm() {
        DM.on = false;
        $("fade").className = "";
        spawn();
        P.vel.set(0, 0, 0);
        pose0();
        RP.copy(P.pos);
        warm();
        S.state = "tweak";
        S.tm = 1;
        tweakUI();
        show("tweak");
      },
      ride() {
        const n = world.nearLift(P.pos);
      },
      ov() {
        S.ov = !S.ov;
        store.set("ov2", S.ov);
      },
      mus() {
        S.mus = snd.mus = !S.mus;
        store.set("mus", S.mus);
        if (!S.mus) snd.music(false);
        b.textContent = S.mus ? "Music on" : "Music off";
      },
      snd() {
        S.snd = snd.on = !snd.on;
        store.set("snd", S.snd);
        b.textContent = S.snd ? "Sound on" : "Sound off";
      },
      deck() {
        if (Native && Native.toggleDeck) Native.toggleDeck();
        else window.open("deck.html", "falldeck", "width=720,height=620");
      },
      help() {
        $("help").hidden = !$("help").hidden;
      },
      full() {
        const x = document.documentElement;
        document.fullscreenElement
          ? document.exitFullscreen()
          : x
              .requestFullscreen?.({ navigationUI: "hide" })
              .then(() => screen.orientation?.lock?.("landscape").catch(() => {}))
              .catch(() => {});
      },
    })[d.a]?.();
});
$("lift").addEventListener("pointerdown", () => {
  input.kind = "touch";
  input.t.x = 1;
});
let lastF = null;
document.addEventListener("focusin", (e) => {
  if (e.target != lastF && /BUTTON|INPUT/.test(e.target.tagName)) {
    lastF = e.target;
    snd.ui(0);
  }
});
document.addEventListener("click", (e) => {
  if (e.target.closest("button:not([data-k])")) snd.ui(1);
});
if (Native) setTimeout(() => snd.init(), 300);
document.addEventListener("visibilitychange", () => {
  if (document.hidden && S.state == "play") pause();
});
if (matchMedia("(display-mode: standalone)").matches || navigator.standalone || Native) $("inst").hidden = true;
if (!document.documentElement.requestFullscreen || Native) $("fullb").hidden = true;
$("sndb").textContent = S.snd ? "Sound on" : "Sound off";
$("musb").textContent = S.mus ? "Music on" : "Music off";
// ---------- loop ----------
let spT = 0,
  tsc = 1,
  lch = 0,
  lnr = null,
  acc = 0,
  clock = 0,
  auT = 0,
  hud = 0,
  rh = 0;
const H = 1 / 120,
  late = { hold: 0, lt: 0, rt: 0, a: 0 }, // presses that came in a frame without a physics step
  tA = V(),
  tB = V(),
  tC = V();
// quality: starts from what this machine settled on last time, see pace.js
const GPU = gpuName(R.getContext()),
  gt = new GpuTimer(R.getContext()),
  LAD = ladder(Math.min(Q.hp, Math.max(480, Math.min(R.domElement.width, R.domElement.height))), 720, !!lp, !!Q.bloom),
  PK = ["v9", GPU, S.q].join("|"),
  old = store.get("perf", null),
  mem = old && old.k == PK ? old : null,
  Q0 = { lod: Q.lod, near: Q.near },
  pace = new Pacer(Native?.refresh?.() || 60),
  gov = new Governor(LAD.length, {
    lv: qp.get("safe") ? 9 : mem ? mem.lv : mob ? guess(GPU) : 0,
    cpu: mem?.cpu || 0,
    ban: mem && Date.now() - mem.at < 4 * 864e5 ? mem.ban : 99,
    fast: mem ? mem.fast : true,
  });
function setLevel(first) {
  const l = LAD[gov.lv],
    k = [1, 0.82, 0.68][gov.cpu],
    was = dyn;
  dyn = l.s;
  if (lp) lp.enabled = l.L;
  bloom.enabled = l.B;
  Q.lod = world.q.lod = Q0.lod * k;
  Q.near = world.q.near = Math.round(Q0.near * k);
  if (was != dyn) resize();
  if (!first) store.set("perf", { k: PK, at: Date.now(), ...gov.save() });
}
setLevel(1);
window.flHz = (v) => (pace.hz = v);
window.flHeat = (v) => (gov.heat = v);
window.flTrim = () => R.renderLists.dispose();
window.flPause = () => {
  if (S.state == "play" || S.state == "drone") pause();
  snd.c?.suspend();
};
window.flResume = () => snd.c?.resume();
window.flBack = () => {
  if (/load|warm|boot/.test(S.state) || (S.state == "menu" && S.page == "main")) return "exit";
  if (S.state == "play") pause();
  else if (__g.back) __g.back();
  else if (/pause|tweak/.test(S.state)) pause();
  else if (S.state == "menu") page("main");
  else if (S.state == "drone") drone(false);
  else if (S.state == "replay") repDo.close?.();
  return "";
};
document.addEventListener("visibilitychange", () => (document.hidden ? flPause() : flResume()));
const FS = { n: 0, t: 0, fps: 0, a: new Float64Array(90), i: 0, cpu: 0, calls: 0, tri: 0 };
let begun = false;
function frame(ms) {
  requestAnimationFrame(frame);
  const dt = pace.tick(ms);
  if (!dt || S.state == "load" || S.state == "warm") return;
  const a = performance.now();
  clock += dt;
  if (facts.on) {
    R.info.autoReset = false;
    R.info.reset();
  }
  tick(dt, clock);
  // the far shadow map renews now and then: the near one sits that frame out, so no frame pays for both
  sun.shadow.autoUpdate = !(sun2.shadow.needsUpdate && sun.shadow.map);
  gt.begin();
  comp.render(dt);
  const g = gt.end(),
    cpu = performance.now() - a;
  if (!begun) {
    begun = true;
    Native?.ready?.();
  }
  FS.cpu = lerp(FS.cpu, cpu, 0.1);
  FS.a[FS.i++ % 90] = pace.gap;
  FS.n++;
  if (ms - FS.t > 1000) {
    FS.fps = (FS.n * 1000) / (ms - FS.t);
    FS.n = 0;
    FS.t = ms;
  }
  facts.tick(dt, input.bits | 0, report);
  if (window.__lock || !/play|menu|drone/.test(S.state)) return;
  const e = gov.frame(pace.gap, pace.step * 1000, g, cpu);
  if (e == "level" || e == "cpu") setLevel();
  else if (e) {
    // 120 only where the GPU has shown it can hold it; otherwise an even 60 on a 60 Hz panel
    const f = e == "rate120" ? 120 : 60;
    pace.aim(f);
    Native?.setHz?.(f);
    store.set("perf", { k: PK, at: Date.now(), ...gov.save() });
  }
}
function report() {
  const s = Float64Array.from(FS.a).sort(),
    b = comp.renderTarget2,
    q = R.domElement,
    m = gov.stat || {};
  FS.calls = R.info.render.calls;
  FS.tri = R.info.render.triangles;
  return (
    `${FS.fps.toFixed(1)} fps  frame ${s[45].toFixed(1)} ms, worst ${s[89].toFixed(0)}  script ${FS.cpu.toFixed(1)}  GPU ${gt.x ? gt.ms.toFixed(1) : "no timer"}  late ${((m.miss || 0) * 100) | 0}%\n` +
    `3D ${b.width}x${b.height} x${b.samples} on ${q.width}x${q.height}, page ${innerWidth}x${innerHeight} @${devicePixelRatio}  ${S.q} step ${gov.lv + 1}/${LAD.length} cpu ${gov.cpu} floor ${gov.top}  display ${pace.hz} Hz, every ${pace.div}\n` +
    `${GPU}  draws ${FS.calls} triangles ${FS.tri} programs ${R.info.programs?.length} textures ${R.info.memory.textures}  ${S.state} ${S.place} ${P.st}\n` +
    `sticks ${[inp.lx, inp.ly, inp.rx, inp.ry, inp.lt, inp.rt].map((v) => (+v || 0).toFixed(2)).join(" ")}  sound ${snd.c?.state || "off"}\n`
  );
}
const Z = { lx: 0, ly: 0, rx: 0, ry: 0, lt: 0, rt: 0, lb: 0, rb: 0, hold: 0 };
function tick(dt, t) {
  U.uTime.value = t;
  cycleTick(dt);
  inp = input.read();
  if (window.__inp) inp = { ...inp, ...Z, ...window.__inp, e: { ...inp.e, ...window.__inp.e } };
  const e = inp.e;
  if (e.f1) {
    S.ov = !S.ov;
    store.set("ov2", S.ov);
  }
  if (e.f4) tweak();
  if (S.state == "play") {
    if (e.start) pause();
    else if (e.up) drone(true);
    if (e.r3) nextCam();
    if ((lch = (lch || 0) - dt) < 0) {
      lch = 0.25;
      lnr = P.st == "ground" && P.vel.length() < 9 ? world.nearLift(P.pos) : null;
      $("lift").hidden = !lnr;
      $("lift").textContent =
        input.kind == "key"
          ? "Press 2 to ride the lift"
          : input.kind == "touch"
            ? "Tap here to ride the lift"
            : "Press X to ride the lift";
    }
    if (input.t.x) {
      e.x = 1;
      input.t.x = 0;
    }
    if (e.x && lnr && P.st == "ground") {
      P.st = "lift";
      P.lift = lnr;
      P.lt = 0;
      $("lift").hidden = true;
      lnr = null;
      G.butT = 0;
      note(P.lift.tb ? "On the T-bar" : "On the chairlift", "Pop to get off");
    }
    if (e.left || e.right) {
      SP.sp = cl(SP.sp + (e.right ? 2 : -2), 0, 110);
      spT = 3;
    }
    if (e.down) {
      SP.sw = !SP.sw;
      spT = 3;
      note(SP.sw ? "Switch" : "Regular");
    }
    // hold to respawn at the session marker
    if (inp.resp) {
      rh += dt;
      if (rh > 0.28 && rh < 9) {
        rh = 9;
        spawn();
        world.update(cam.position, 20);
      }
    } else rh = 0;
    {
      const tg = P.st == "crash" && P.slo > 0 && P.slo < 1.5 ? 0.34 : 1;
      if (P.slo) P.slo += dt;
      tsc = lerp(tsc, tg, damp(tg < 1 ? 30 : 4, dt));
    }
    // Physics runs up to or just past this moment and is drawn exactly at it, so what is seen is never a step old.
    // At 60 and 120 Hz frames are whole steps and nothing is left over.
    acc += dt * K.slow * tsc;
    for (const k in late) if (late[k]) inp.e[k] ||= late[k];
    const some = acc > H * 1e-3;
    for (const k in late) late[k] = some ? 0 : inp.e[k];
    while (acc > H * 1e-3 && S.state == "play") {
      step(H);
      e.hold = e.lt = e.rt = e.a = 0;
      if (inp.e != e) inp.e.hold = inp.e.lt = inp.e.rt = inp.e.a = 0;
      acc -= H;
    }
    RP.lerpVectors(P.prev, P.pos, cl(1 + acc / H));
    if (P.pos.distanceTo(P.prev) > 3) RP.copy(P.pos);
    const sp = P.vel.length(),
      d2 = dt * K.slow * tsc;
    G.time += dt;
    G.maxv = Math.max(G.maxv, sp);
    if (P.st == "air" && G.air > 0.4) {
      lbT = 0;
      label(airName());
    } else if (P.st == "rail") {
      lbT = 0;
      label(railName());
    } else if (lbT > 0 && (lbT -= dt) <= 0) label("");
    animate(d2, t);
    effects(d2);
    camera(dt, t);
    rp.rec(d2, {
      p: RP.toArray(),
      v: P.vel.toArray(),
      st: P.st,
      sl: P.slip + (P.stop || 0) * 8,
      tr: $("trick").className ? $("trick").textContent : "",
    });
    if ((auT ^= 1)) snd.upd(sp, P.st == "ground", P.slip * 0.12 + (P.stop || 0) * 0.8, P.st == "rail");
    snd.flow = 0.35 + cl(sp / 30) * 0.5;
    if ((hud -= dt) < 0) {
      hud = 0.05;
      hudUpd(sp);
    }
  } else if (S.state == "replay") replayTick(dt, t);
  else if (S.state == "drone") {
    droneTick(dt, inp);
    snd.upd(0, 0, 0, 0);
    animate(dt, t);
    if ((hud -= dt) < 0) {
      hud = 0.1;
      hudUpd(0);
    }
  } else {
    if (S.state != "load" && S.state != "boot") {
      if (/pause|tweak/.test(S.state) && (e.start || e.b)) pause();
      else if (S.state == "menu" && e.b && S.page != "main") page("main");
      else nav(e);
    }
    snd.upd(0, 0, 0, 0);
    if (S.state == "menu") {
      if (DM.on) demoTick(dt, t);
      else {
        P.wy = 0;
        animate(dt, t);
        menuCam(t, dt);
        spray.update(dt);
      }
      if (snd.c && !snd.play && S.mus) snd.music(true);
      snd.flow = 0.12;
    }
  }
  if (S.state != "menu" && cam.view) cam.clearViewOffset();
  if (world.H) {
    lights();
    const foc = S.state == "menu" ? RP : S.state == "drone" ? DR.t || P.pos : RP;
    world.update(cam.position);
    U.uNear.value = Q.nr;
    U.uRid.value.copy(foc);
    const L = U.uSun.value,
      q = (SR * 2) / Q.sh,
      yw = S.state == "drone" ? DR.yaw : S.state == "menu" && DM.on ? 0 : cs.yaw,
      c = tA.copy(foc).addScaledVector(tC.set(Math.sin(yw), 0, Math.cos(yw)), S.state == "drone" ? 0 : 14);
    sun.target.position.set(Math.round(c.x / q / 4) * q * 4, Math.round(c.y / q / 4) * q * 4, Math.round(c.z / q / 4) * q * 4);
    sun.position.copy(sun.target.position).addScaledVector(L, 200);
    const cc = tB.copy(foc).addScaledVector(tC, 95);
    if (s2at.distanceTo(cc) > 16) {
      s2at.copy(cc);
      sun2.target.position.copy(cc);
      sun2.position.copy(cc).addScaledVector(L, 550);
      sun2.shadow.needsUpdate = true;
    }
  }
  snowp.material.uniforms.uC.value.copy(cam.position);
  cam.updateMatrixWorld();
  const sv = cam.position.clone().addScaledVector(U.uSun.value, 1e4).project(cam),
    fc2 = V(0, 0, -1).applyQuaternion(cam.quaternion).dot(U.uSun.value);
  fin.uniforms.uSunP.value.set(sv.x * 0.5 + 0.5, sv.y * 0.5 + 0.5, fc2 > 0 ? cl(fc2 * 2) : 0);
  fin.uniforms.uT.value = t % 10;
  fin.uniforms.uSp.value = S.state == "play" ? cl((P.vel.length() - 13) / 22) : 0;
  if (nT > 0 && (nT -= dt) <= 0) $("note").className = "";
}
// handhelds with built-in controls never show touch buttons
let pdT = 0,
  pdV = false;
function PADDED() {
  const n = performance.now();
  if (n - pdT > 1500 || !pdT) {
    pdT = n;
    try {
      pdV =
        !!(Native && Native.hasPad && Native.hasPad()) || [...(navigator.getGamepads?.() || [])].some((g) => g && g.connected);
    } catch {}
  }
  return pdV;
}
function hudUpd(sp) {
  $("sp").className = G.time < 5 || S.state == "drone" || (spT -= 0.05) > 0 ? "" : "dim";
  $("kmh").textContent = Math.round(sp * 3.6);
  $("sn").textContent = SP.n;
  $("sst").textContent = SP.sw ? "Switch" : "Regular";
  $("ssp").textContent = SP.sp + " km/h";
  const I = inp,
    ov = $("ov");
  ov.hidden = !S.ov;
  if (S.ov) {
    $("ol").style.transform = `translate(${I.lx * 13}px,${-I.ly * 13}px)`;
    $("or").style.transform = `translate(${I.rx * 13}px,${-I.ry * 13}px)`;
    $("olt").className = I.lt > 0.1 || I.tl || I.hold ? "on" : "";
    $("ort").className = I.rt > 0.1 || I.tr || I.hold ? "on" : "";
    $("olg").className = I.lb ? "on" : "";
    $("org").className = I.rb ? "on" : "";
  }
  $("touch").hidden = !((input.kind == "touch" && !PADDED()) || (mob && input.kind == "key" && !PADDED()));
  $("dbt").hidden = (input.kind != "touch" || PADDED()) && !(mob && input.kind == "key" && !PADDED());
  link.send({
    t: "s",
    x: P.pos.x,
    z: P.pos.z,
    y: Math.atan2(P.vel.x, P.vel.z),
    al: P.pos.y,
    sp: sp * 3.6,
    st: P.st,
    tm: G.time,
    mx: G.maxv * 3.6,
    mk: [SP.x, SP.z],
    sw: SP.sw,
    ss: SP.sp,
    ti: +(P.tilt || 0).toFixed(2),
    bf: +(P.bf || 0).toFixed(2),
    bx: +(P.bx || 0).toFixed(2),
    n: +((P.st == "air" ? 0 : P.N || 0) / 9.8).toFixed(1),
    im: +(P.imb || 0).toFixed(2),
    air: P.st == "air" ? +G.air.toFixed(1) : 0,
    ht: P.st == "air" ? +(P.pos.y - world.height(P.pos.x, P.pos.z)).toFixed(1) : 0,
    rot: P.st == "air" ? Math.round(Math.abs(G.nf && Math.abs(G.spin) > 1.4 ? G.tot : G.spin) * 57.3) : 0,
    lo: +(P.low || 0).toFixed(2),
    gr: Math.round(Math.atan(Math.hypot(...world.grad(P.pos.x, P.pos.z, 6))) * 57.3),
  });
}
window.__g = {
  ttl: () => ttl,
  RS,
  get rp() {
    return rp;
  },
  replayOpen,
  repDo,
  DC,
  mixSky,
  DM,
  demo,
  hat,
  rag,
  crash,
  getUp,
  look,
  page,
  TW,
  P,
  G,
  S,
  Q,
  K,
  SP,
  DR,
  world,
  cam,
  cs,
  step,
  tick,
  comp,
  start,
  spawn,
  setSpot,
  applySky,
  R,
  loadPlace,
  resize,
  snd,
  scene,
  warm,
  drone,
  airName,
};
if ("serviceWorker" in navigator && location.protocol == "https:" && !Native)
  navigator.serviceWorker.register("sw.js").catch(() => {});
Promise.all([loadTex(), loadRider(), document.fonts?.load?.("850 40px Fam")])
  .catch((e) => console.error(e))
  .then(() => {
    sk = new Skier(S.look);
    rp = new Replay(sk);
    scene.add(sk.root);
    window.__g.sk = sk;
    return loadPlace(qp.get("place") && PARKS[qp.get("place")] ? qp.get("place") : S.place);
  })
  .then(() => requestAnimationFrame(frame));
