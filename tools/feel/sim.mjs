// Runs the real physics section of src/main.js in Node, without a browser or a renderer.
// load(ref) takes a git ref ("" = working copy), cuts the sections between two markers, wraps them in stubs and returns the live objects.
import { execSync } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.."),
  TMP = process.env.TMPDIR || "/tmp/claude-0/s/506415956732/scratchpad";
const esbuild = (await import(pathToFileURL(ROOT + "/build/node_modules/esbuild/lib/main.js"))).default;
export async function load(ref = "", place = "cloudline") {
  const get = (f) =>
    ref ? execSync(`git show ${ref}:${f}`, { cwd: ROOT, maxBuffer: 1e8 }).toString() : readFileSync(`${ROOT}/${f}`, "utf8");
  const src = get("src/main.js"),
    a = src.indexOf("// ---------- tweak menu ----------"),
    b = src.indexOf("// ---------- animation ----------");
  const dir = `${TMP}/feel-${(ref || "work").replace(/\W/g, "_")}`;
  mkdirSync(dir, { recursive: true });
  for (const f of ref ? ["world.js", "parks.js", "io.js"] : readdirSync(ROOT + "/src")) if (f != "main.js") writeFileSync(`${dir}/${f}`, get("src/" + f));
  writeFileSync(
    `${dir}/entry.js`,
    `import * as T from "three";import {World,vn} from "./world.js";import {PARKS} from "./parks.js";import * as IO from "./io.js";
const cl=(x,a=0,b=1)=>(x<a?a:x>b?b:x),lerp=(a,b,t)=>a+(b-a)*t,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),wrap=(a)=>{a=(a+Math.PI)%(2*Math.PI);return a<0?a+Math.PI:a-Math.PI},damp=(k,dt)=>1-Math.exp(-k*dt);
const EL={},$=(i)=>(EL[i]??={className:"",textContent:"",style:{},lastChild:{},classList:{add(){},remove(){},toggle(){}}});
const store={get:(k,d)=>d,set(){}},nop=()=>{},Native=null,U={},S={state:"play",look:{gear:0,head:1}},PARKS_=PARKS;
const input={read:()=>({lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0,e:{}})},link={send(m){LOG.push(m)}},LOG=[];
const snd={hit:nop,upd:nop},spray={emit:nop},trL={reset:nop,add:nop},trR=trL,scene={add:nop,remove:nop},cs={yaw:0,shake:0},RP=V(),navigator={};
const sk={bd:false,points:()=>[],kick:nop,fv:V(),snap:nop,hm:{beanie:{}}};
class Ragdoll{constructor(){this.p=[V()];this.vel=V();this.hits=[];this.rest=0;this.touch=0}start(){this.on=true}step(){}}
const world=Object.create(World.prototype);
export async function boot(id,j,b){Object.assign(world,{g:{add:nop,remove:nop},cells:new Map(),nodes:new Map(),queue:[],q:{},lifts:[],b:[]},j);world.id=id;const N=world.N,n2=N*N;
 const H=new Float32Array(n2),k=(world.hi-world.lo)/65535;for(let y=0;y<N;y++){let a=0;for(let x=0;x<N;x++){const i=y*N+x;a=(a+(b[i]|(b[n2+i]<<8)))&65535;H[i]=world.lo+a*k}}
 world.H=H;const mo=2*n2+2*world.FN**2;world.mp=b.slice(mo,mo+n2);world.mf=b.slice(mo+n2,mo+2*n2);world.k=(N-1)/world.S;world.hd=world.S/2;world.clr=new Uint8Array(n2);
 world.setupPark(structuredClone(PARKS_[id]));world.features=[];world.rails=[];world.placeFeatures();world.warm=nop}
${src.slice(a, b)}
export const g={P,G,K,SP,world,step,spawn,crash,V,T,IO,LOG,wrap,cl,lerp,label:()=>EL.trick?.textContent||"",TW,PRE,setSpin(w){P.wy=w;P.wx=P.wz=0;setL()},get ttl(){return ttl},get inp(){return inp},set inp(v){inp=v}};
`,
  );
  const out = `${dir}/out-${place}.mjs`;
  await esbuild.build({
    entryPoints: [`${dir}/entry.js`],
    bundle: true,
    format: "esm",
    platform: "node",
    outfile: out,
    alias: { three: ROOT + "/build/node_modules/three" },
    logLevel: "error",
    define: { window: "globalThis" },
  });
  globalThis.document ??= { getElementById: () => null, createElement: () => ({ getContext: () => null }) };
  globalThis.addEventListener ??= () => {};
  const m = await import(pathToFileURL(out) + "?" + Date.now()),
    bin = gunzipSync(readFileSync(`${ROOT}/web/data/${place}.bin`));
  await m.boot(place, JSON.parse(readFileSync(`${ROOT}/web/data/${place}.json`)), new Uint8Array(bin));
  return m.g;
}
const Z = { lx: 0, ly: 0, rx: 0, ry: 0, lt: 0, rt: 0, lb: 0, rb: 0, hold: 0 };
// one run at 60 fps with two 120 Hz physics steps a frame, like the game loop. f(t,g) returns stick input, w(t,g) watches.
export function run(g, s, f, w, dur = 6) {
  Object.assign(g.SP, { yaw: 0, sw: false, ...s });
  g.LOG.length = 0;
  g.P.st = "ground";
  g.spawn();
  g.G.rep = null;
  let prev = {};
  for (let k = 0; k < dur * 60; k++) {
    const t = k / 60,
      i = { ...Z, ...f(t, g) },
      e = {};
    for (const q of ["hold", "lt", "rt", "a", "x"]) if (i[q] > 0.5 && !(prev[q] > 0.5)) e[q] = 1;
    prev = i;
    g.inp = { ...i, e };
    g.step(1 / 120);
    g.inp = { ...g.inp, e: {} };
    if (g.P.st != "crash") g.step(1 / 120);
    if (w && w(t, g) === false) break;
    if (g.P.st == "crash") return { crash: 1, t, why: g.label() };
  }
  return { crash: 0, t: dur, why: g.label() };
}
// repeatable random numbers
export const rng = (s) => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
export const gauss = (r) => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.283 * r());
