// Step 1 of the rider build: read a Rocketbox FBX and dump plain arrays (metres, y up, facing +z) for tools/human.py.
// usage: node tools/human_fbx.mjs in.fbx out.bin
import fs from "fs";
import { createRequire } from "module";
import path from "path";
import { pathToFileURL } from "url";
const dir = path.join(path.dirname(new URL(import.meta.url).pathname), "../build/node_modules/three/");
globalThis.window = globalThis.self = globalThis;
globalThis.document = { createElementNS: () => ({ addEventListener() {}, removeEventListener() {}, set src(v) {}, style: {} }) };
console.warn = () => {};
const T = await import(pathToFileURL(dir + "build/three.module.js")),
  { FBXLoader } = await import(pathToFileURL(dir + "examples/jsm/loaders/FBXLoader.js"));
const [, , src, dst] = process.argv,
  b = fs.readFileSync(src),
  g = new FBXLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), "");
g.scale.multiplyScalar(0.01);
g.updateMatrixWorld(true);
let m;
g.traverse((o) => o.isSkinnedMesh && (m = o));
m.skeleton.update();
const a = m.geometry.attributes,
  n = a.position.count,
  P = new Float32Array(n * 3),
  mt = new Uint8Array(n),
  v = new T.Vector3(),
  mats = [].concat(m.material).map((q) => q.name);
for (let i = 0; i < n; i++) {
  v.fromBufferAttribute(a.position, i);
  m.applyBoneTransform(i, v);
  v.applyMatrix4(m.matrixWorld).toArray(P, i * 3);
}
for (const q of m.geometry.groups) mt.fill(q.materialIndex, q.start, q.start + q.count);
const bones = m.skeleton.bones.map((o) => ({
  n: o.name,
  p: m.skeleton.bones.indexOf(o.parent),
  m: o.matrixWorld.toArray(),
}));
const head = Buffer.from(JSON.stringify({ n, mats, bones })),
  pad = Buffer.alloc((4 - (head.length % 4)) % 4, 32),
  L = Buffer.alloc(4);
L.writeUInt32LE(head.length + pad.length);
const buf = (x) => Buffer.from(x.buffer, x.byteOffset, x.byteLength);
fs.writeFileSync(
  dst,
  Buffer.concat([
    L,
    head,
    pad,
    buf(P),
    buf(Float32Array.from(a.uv.array)),
    buf(Float32Array.from(a.skinWeight.array)),
    buf(Uint8Array.from(a.skinIndex.array)),
    buf(mt),
  ]),
);
console.log(dst, n, mats.join(), bones.length);
