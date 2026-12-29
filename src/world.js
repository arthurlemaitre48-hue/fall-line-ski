import * as T from "three";
import { NATURE } from "./nature.js";
import { BUILT } from "./built.js";
import { setupJump, setupBank, bankAt, jumpAt, hill } from "./shape.js";
// ---------- shared ----------
export const U = {
  uTime: { value: 0 },
  uSun: { value: new T.Vector3(0, 1, 0) },
  uSunCol: { value: new T.Color() },
  uFogSun: { value: new T.Color() },
  uMask: { value: null },
  uNrm: { value: null },
  uNrmF: { value: null },
  uNoise: { value: null },
  uBump: { value: null },
  uS: { value: 4096 },
  uFS: { value: 12288 },
  uTreeY: { value: 1500 },
  uNight: { value: 0 },
  uCloud: { value: 0.4 },
  uNear: { value: 70 },
  uRkD: { value: null },
  uRkN: { value: null },
  uSnN: { value: null },
  uRid: { value: new T.Vector3() },
  uWind: { value: 0.3 },
};
const SC = T.ShaderChunk;
SC.fog_pars_vertex = "#ifdef USE_FOG\nvarying vec3 vFogV;\n#endif";
SC.fog_vertex = "#ifdef USE_FOG\nvFogV=mvPosition.xyz*mat3(viewMatrix);\n#endif";
SC.fog_pars_fragment =
  "#ifdef USE_FOG\nuniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogV;uniform vec3 uSun;uniform vec3 uFogSun;\n#endif";
SC.fog_fragment = `#ifdef USE_FOG
{float fd=length(vFogV);vec3 fv=vFogV/fd;float hf=clamp(1.-fv.y*1.5,.35,1.4);
float ff=1.-exp(-pow(fd*fogDensity*hf,1.15));
gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,uFogSun,.75*pow(max(dot(fv,uSun),0.),6.)),ff);}
#endif`;
// two shadow cascades: crisp near the rider, wide for the forest around
SC.lights_fragment_begin = SC.lights_fragment_begin.replace(
  /directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \][^;]*;/,
  `
 #if UNROLLED_LOOP_INDEX == 0 && NUM_DIR_LIGHT_SHADOWS > 1
 if(receiveShadow){vec3 s0=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;vec2 e0=abs(s0.xy-.5);float k0=smoothstep(.42,.49,max(e0.x,e0.y));float a0=1.,a1=1.;
 if(k0<1.)a0=getShadow(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[0]);
 if(k0>0.)a1=getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,1.,directionalLightShadows[1].shadowBias,directionalLightShadows[1].shadowRadius,vDirectionalShadowCoord[1]);
 directLight.color*=mix(a0,a1,k0);}
 #endif
`,
);
// alpha of opaque surfaces carries reflectivity for the screen-space reflection pass
export function fx(m, fn) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    fn && fn(s);
    if (m.isMeshStandardMaterial && !m.alphaToCoverage)
      s.fragmentShader = s.fragmentShader.replace(
        "#include <dithering_fragment>",
        "#include <dithering_fragment>\n{float rs=1.-roughnessFactor;gl_FragColor.a=clamp(rs*rs*mix(.55,1.,metalnessFactor)*smoothstep(.55,.3,roughnessFactor),0.,1.);}",
      );
  };
  m.customProgramCacheKey = () => (fn ? fn.toString() : "") + JSON.stringify(m.defines || {});
  return m;
}
// ---------- noise ----------
const R = new Float32Array(65536);
{
  let s = 1234567;
  for (let i = 0; i < 65536; i++) {
    s = (s * 1664525 + 1013904223) >>> 0;
    R[i] = s / 4294967296;
  }
}
export const rnd = (i, j, k = 0) => R[((i * 73 + k * 151) & 255) | (((j * 37 + k * 29 + (i >> 8) * 17) & 255) << 8)];
export function vn(x, z) {
  const i = Math.floor(x),
    j = Math.floor(z);
  let u = x - i,
    v = z - j;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  const a = i & 255,
    b = (i + 1) & 255,
    c = (j & 255) << 8,
    d = ((j + 1) & 255) << 8;
  return (R[a | c] * (1 - u) + R[b | c] * u) * (1 - v) + (R[a | d] * (1 - u) + R[b | d] * u) * v;
}
const cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x),
  ss = (a, b, x) => {
    x = cl((x - a) / (b - a));
    return x * x * (3 - 2 * x);
  };
function tileFbm(n, cells, oct, seed) {
  const o = new Float32Array(n * n);
  let amp = 1,
    tot = 0;
  for (let k = 0; k < oct; k++) {
    const c = cells << k;
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const fx = (x / n) * c,
          fy = (y / n) * c;
        const i = fx | 0,
          j = fy | 0;
        let u = fx - i,
          v = fy - j;
        u = u * u * (3 - 2 * u);
        v = v * v * (3 - 2 * v);
        const q = (a, b) => rnd(a % c, b % c, seed + k * 7);
        o[y * n + x] +=
          amp * ((q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v);
      }
    tot += amp;
    amp *= 0.5;
  }
  for (let i = 0; i < o.length; i++) o[i] /= tot;
  return o;
}
function dtex(d, n, srgb) {
  const t = new T.DataTexture(d, n, n, T.RGBAFormat);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.magFilter = T.LinearFilter;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = T.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}
export async function loadTex() {
  const L = new T.TextureLoader(),
    g = async (n, srgb) => {
      const t = await L.loadAsync("tex/" + n);
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.anisotropy = 8;
      t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace;
      return t;
    };
  [U.uRkD.value, U.uRkN.value, U.uSnN.value] = await Promise.all([g("rock_d.webp", 1), g("rock_n.webp"), g("snow_n.webp")]);
}
// contact-hardening sun shadows: sharp at the boots, soft far from the caster
export function softShadows(n) {
  if (!n) return;
  SC.shadowmap_pars_fragment = SC.shadowmap_pars_fragment.replace(
    /#endif\s*$/,
    `
float pcss(sampler2D m,vec2 ms,float bias,vec4 c){vec3 s=c.xyz/c.w;s.z+=bias;if(s.z>1.||s.x<0.||s.y<0.||s.x>1.||s.y>1.)return 1.;float a0=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));float bs=0.,bn=0.;for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)/8.)*.011,a=float(i)*2.39996+a0;float d=unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r));if(d<s.z){bs+=d;bn+=1.;}}float w=bn<.5?1.1/ms.x:clamp((s.z-bs/bn)*419.*.022/68.,1.1/ms.x,.012),o=0.;for(int i=0;i<${n};i++){float r=sqrt((float(i)+.5)/float(${n}))*w,a=float(i)*2.39996+a0;o+=step(s.z,unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r)));}return o/float(${n});}
#endif`,
  );
  SC.lights_fragment_begin = SC.lights_fragment_begin.replace(
    /a0=getShadow\([^;]*;/,
    "a0=pcss(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowBias,vDirectionalShadowCoord[0]);",
  );
}
export let NA = null;
export function initTextures() {
  const n = 256,
    a = tileFbm(n, 4, 6, 1),
    b = tileFbm(n, 8, 5, 9),
    d = new Uint8Array(n * n * 4),
    e = new Uint8Array(n * n * 4);
  NA = [a.map((v) => cl((v - 0.5) * 1.9 + 0.5)), b.map((v) => cl((v - 0.5) * 1.8 + 0.5))];
  for (let i = 0; i < n * n; i++) {
    d[i * 4] = cl((a[i] - 0.5) * 1.9 + 0.5) * 255;
    d[i * 4 + 1] = cl((b[i] - 0.5) * 1.8 + 0.5) * 255;
    d[i * 4 + 2] = R[i % 65536] * 255;
    d[i * 4 + 3] = (1 - Math.abs(a[i] * 2 - 1) * 2.2 > 0 ? 1 - Math.abs(a[i] * 2 - 1) * 2.2 : 0) * 255;
    const x = i % n,
      y = (i / n) | 0,
      s = 9,
      gx = (b[y * n + ((x + 1) % n)] - b[y * n + ((x + n - 1) % n)]) * s,
      gy = (b[((y + 1) % n) * n + x] - b[((y + n - 1) % n) * n + x]) * s;
    e[i * 4] = cl(0.5 + gx * 0.5) * 255;
    e[i * 4 + 1] = cl(0.5 + gy * 0.5) * 255;
    e[i * 4 + 2] = b[i] * 255;
    e[i * 4 + 3] = 255;
  }
  U.uNoise.value = dtex(d, n);
  U.uBump.value = dtex(e, n);
}
// ---------- snow material ----------
const snowPatch = (s) => {
  s.vertexShader = s.vertexShader
    .replace(
      "#include <common>",
      "#include <common>\nvarying vec3 vW;\n#ifdef KICK\nattribute float dye;varying float vDye;\n#endif",
    )
    .replace(
      "#include <project_vertex>",
      "#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;\n#ifdef KICK\nvDye=dye;\n#endif",
    );
  s.fragmentShader = s.fragmentShader
    .replace(
      "#include <common>",
      `#include <common>
varying vec3 vW;uniform sampler2D uMask,uNrm,uNrmF,uNoise,uBump;uniform float uS,uTreeY,uTime,uNight;uniform vec3 uSunCol;
#ifdef KICK
varying float vDye;
#endif
float gSt=0.;float gBake,gGl,gSky,gBo,gAO;uniform sampler2D uRkD,uRkN,uSnN;uniform float uCloud,uFS;
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
`,
    )
    .replace(
      "#include <normal_fragment_maps>",
      `#include <normal_fragment_maps>
{
 gSky=1.;gBo=0.;gAO=1.;vec3 toC=cameraPosition-vW;float ds=length(toC);vec3 V=toC/ds;
 vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);vec4 m=vec4(0.,0.,0.,1.);
 #ifndef FAR
 vec2 uv=vW.xz/uS+.5;m=texture2D(uMask,uv);
 vec4 nq=texture2D(uNrm,uv);vec3 bn=vec3(nq.x*2.-1.,0.,nq.z*2.-1.);bn.y=sqrt(max(1.-dot(bn,bn),.02));gSky=nq.a;gBo=nq.y;
 #if !defined(KICK)&&!defined(BLD)
 wn=normalize(mix(wn,bn,smoothstep(90.,420.,ds)*.9));
 #endif
 #else
 wn=normalize(texture2D(uNrmF,vW.xz/uFS+.5).xyz*2.-1.);vec3 bn=wn;
 #endif
 float piste=smoothstep(.25,.6,m.r);
 #ifdef KICK
 piste=1.;m.g=0.;
 #endif
 #ifdef BLD
 piste=0.;m.g=0.;bn=wn;
 #endif
 vec4 n1=texture2D(uNoise,vW.xz*.013),n2=texture2D(uNoise,vW.xz*.11),n3=texture2D(uNoise,vW.xz*.0011);
 vec2 b1=texture2D(uBump,vW.xz*.045).xy-.5,b2=texture2D(uBump,vW.xz*.31+n1.xy).xy-.5,b3=(texture2D(uSnN,vW.xz*.83).xy-.5)*1.5+(texture2D(uSnN,vW.xz*.171).xy-.5)*.8;
 float nr=1.-smoothstep(10.,70.,ds),md=1.-smoothstep(60.,500.,ds);
 vec2 bump=(b1*.55*md+b2*.30*nr)*(1.-piste*.85)+b3*.34*nr*(1.-piste*.35);
 // groomed corduroy, laid in passes along the fall line
 float an=atan(bn.x,bn.z+1e-5);an=floor(an/.3927+.5)*.3927;vec2 ac=vec2(cos(an),-sin(an));
 float cx=dot(vW.xz,ac),fw=fwidth(cx)*82.;float cd=(1.-smoothstep(1.2,3.2,fw))*piste*(.55+.45*smoothstep(.3,.6,n2.x));
 bump+=ac*sin(cx*82.)*.17*clamp(uSun.y*1.7,.42,1.)*cd*(1.-smoothstep(6.,34.,ds)*.6);
 {float tk=0.;vec2 td=vec2(0.);for(int i=0;i<3;i++){float a=float(i)*.31-.31;vec2 d=vec2(cos(a),sin(a));float q=dot(vW.xz,d)+(texture2D(uNoise,vW.xz*.0042+float(i)*.31).x-.5)*13.;float f=abs(fract(q/(7.3+float(i)*2.9))-.5)*(7.3+float(i)*2.9);float g=smoothstep(.15,.02,abs(f-.11));tk+=g;td+=d*g*sign(f-.11);}bump+=td*.20*nr*piste;bump*=1.-min(tk,1.)*.35*piste*nr;}bump+=(texture2D(uBump,vec2(vW.x*.021+n1.x*.12,vW.z*.052)).xy-.5)*.55*md*(1.-piste*.72);bump+=(texture2D(uBump,vW.xz*.12).xy-.5)*.85*(1.-piste)*(1.-smoothstep(30.,140.,ds));
 float seam=smoothstep(.06,.0,abs(fract(cx/5.2)-.5)*5.2)*piste*(1.-smoothstep(30.,160.,ds));bump+=ac*seam*.25;
 // rock on steep faces
 float st=wn.y+(n1.x-.5)*.16+(n2.y-.5)*.08+(n3.x-.5)*.06;
 {vec2 sd=normalize(bn.xz+1e-4);float ca=dot(vW.xz,vec2(-sd.y,sd.x));float g1=texture2D(uNoise,vec2(ca*.0135,vW.y*.0021)).x,g2=texture2D(uNoise,vec2(ca*.047,vW.y*.0060)).y;gSt=(g1-.5)*.34+(g2-.5)*.20;}
 #ifdef FAR
 st=wn.y-.035+(texture2D(uNoise,vW.xz*.0031).x-.5)*.16+(n1.y-.5)*.10;
 #endif
 #ifdef BLD
 st=wn.y*.92-.13+(n2.x-.5)*.25;gSt=0.;
 #endif
 st+=gSt*smoothstep(.93,.74,bn.y);float rock=(1.-smoothstep(.61,.66,st))*(1.-piste);
 #ifdef KICK
 rock=0.;
 #endif
 vec3 an3=abs(wn);vec2 ruv=an3.x>an3.z?vW.zy:vW.xy;
 #ifdef FAR
 ruv=ruv*.034+texture2D(uNoise,vW.xz*.00023).xy*1.5;
 #endif
 vec4 r1=texture2D(uNoise,ruv*vec2(.02,.045)),r2=texture2D(uNoise,ruv*vec2(.16,.3));
 vec2 tuv=(an3.y>max(an3.x,an3.z)?vW.xz:an3.x>an3.z?vW.zy:vW.xy);
 #ifdef FAR
 tuv*=.38;
 #endif
 vec3 kA=texture2D(uRkD,tuv*.115).rgb,kB=texture2D(uRkD,tuv*.0137+.3).rgb;vec3 tA=texture2D(uRkN,tuv*.115).xyz,tB=texture2D(uRkN,tuv*.0137+.3).xyz;
 float kn=1.-smoothstep(40.,260.,ds);vec3 kC=texture2D(uRkD,tuv*.041+.6).rgb;vec3 rc=mix(mix(kB*1.0,kC*kB*3.2,smoothstep(1400.,300.,ds)),kA*kB*3.4,kn)*(.62+.55*r1.x);rc=mix(vec3(dot(rc,vec3(.33))),rc,.6)*1.45;
 rock*=smoothstep(.25,.5,r1.y*.6+r2.x*.5+(.66-st)*1.2);
 vec3 sc=mix(vec3(.90,.925,.96),vec3(.955,.965,.98),n1.y);
 sc*=1.-.05*seam;sc=mix(sc,vec3(.80,.90,.97),m.b*.25*smoothstep(.45,.7,n1.x));
 float fo=m.g;
 #ifdef FAR
 fo=smoothstep(uTreeY+130.,uTreeY-160.,vW.y+(n3.x-.5)*420.+(n1.x-.5)*160.)*smoothstep(.25,.55,n1.y*.5+n3.y*.6)*smoothstep(1.0,.93,wn.y+.02);
 {vec2 tc=vW.xz*.045;float t1=texture2D(uNoise,tc).z,t2=texture2D(uBump,tc*2.3).z;float dt=smoothstep(.30,.62,t2*.75+t1*.35);fo*=mix(dt,.62,smoothstep(2500.,5000.,ds));}
 #endif
 float ff=fo*smoothstep(350.,1100.,ds);
 #ifndef FAR
 ff=fo*smoothstep(1100.,1900.,ds)*smoothstep(.30,.6,texture2D(uBump,vW.xz*.1).z*.75+n2.z*.35);
 #endif
 sc=mix(sc,mix(vec3(.035,.06,.05),vec3(.25,.31,.33),smoothstep(.45,.8,n2.x)*.7),ff*.88);
 sc*=1.-fo*.16*(1.-smoothstep(350.,1100.,ds));
 #ifdef KICK
 sc=mix(sc,vec3(.04,.22,.75),vDye*.8);
 #endif
 diffuseColor.rgb=mix(sc,rc,rock);float ice=(1.-rock)*smoothstep(.60,.74,n1.y*.55+n1.x*.30+n2.x*.18+m.b*.10)*max(piste*.85,m.b)*(1.-smoothstep(120.,300.,ds));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.78,.88),ice*.55);bump*=1.-ice*.8;
 roughnessFactor=mix(mix(.62,.17,ice),mix(tB.z,tA.z,kn),rock);
 vec3 bw=vec3(bump.x,0.,bump.y);vec2 rb=-(tA.xy-.5)*1.9*kn-(tB.xy-.5)*2.3-(texture2D(uRkN,tuv*.041+.6).xy-.5)*1.7*smoothstep(1400.,300.,ds);rb+=(texture2D(uBump,vec2(tuv.x*.021,tuv.y*.009)).xy-.5)*1.1;vec3 rw=an3.y>max(an3.x,an3.z)?vec3(rb.x,0.,rb.y):an3.x>an3.z?vec3(0.,rb.y,rb.x):vec3(rb,0.);bw=mix(bw,rw,rock);
 wn=normalize(wn-bw*(1.-.5*ff));
 normal=normalize((viewMatrix*vec4(wn,0.)).xyz);
 gBake=m.a;{vec2 cq=(vW.xz-uSun.xz/max(uSun.y,.25)*vW.y)*.00023+uTime*vec2(.0011,.0005);float cn=texture2D(uNoise,cq).x*.7+texture2D(uNoise,cq*3.1).y*.3;gBake*=1.-uCloud*smoothstep(.53,.66,cn);}
 // ice-crystal glints
 float lod=max(ds*.0021,.008);float lv=exp2(floor(log2(lod)));vec3 cell=floor(vW/lv);vec3 h=h33(cell);vec3 gn=normalize(wn*.75+(h-.5)*1.7);
 vec3 H=normalize(V+uSun);gGl=pow(max(dot(gn,H),0.),260.)*step(.80,h.x)*(1.-rock)*(1.-ff)*(1.-smoothstep(25.,110.,ds));
}`,
    )
    .replace(
      "#include <lights_fragment_end>",
      `#include <lights_fragment_end>
 reflectedLight.directDiffuse*=gBake;reflectedLight.directSpecular*=gBake;
 {float lit=dot(reflectedLight.directDiffuse,vec3(.33));reflectedLight.directSpecular+=uSunCol*gGl*lit*2.4;
 reflectedLight.indirectDiffuse*=gSky*.80;reflectedLight.indirectSpecular*=gSky;reflectedLight.indirectDiffuse+=diffuseColor.rgb*uSunCol*gBo*.42;
 reflectedLight.indirectDiffuse*=mix(vec3(.84,.96,1.12),vec3(1.),clamp(lit*1.3,0.,1.));
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.12,.15,.20)*uSunCol*.12*(1.-clamp(lit*2.,0.,1.))*(1.-uNight);}`,
    );
  s.fragmentShader = s.fragmentShader
    .replace("uniform vec3 uSun;uniform vec3 uFogSun;", "")
    .replace("#include <fog_pars_fragment>", SC.fog_pars_fragment.replace("uniform vec3 uSun;", ""))
    .replace("varying vec3 vW;uniform", "varying vec3 vW;uniform vec3 uSun;uniform");
};
export const snowMat = (def, more) => {
  const m = new T.MeshStandardMaterial({ roughness: 0.65, metalness: 0 });
  m.defines = { STANDARD: "", ...def };
  if (more)
    return fx(m, (s) => {
      snowPatch(s);
      more(s);
    });
  return fx(m, snowPatch);
};
// ---------- world ----------
export class World {
  constructor(scene, q) {
    this.scene = scene;
    this.q = q;
    this.g = new T.Group();
    scene.add(this.g);
    this.mat = snowMat({});
    this.kmat = snowMat({ KICK: 1 });
    this.kmat.side = T.DoubleSide;
    this.fmat = snowMat({ FAR: 1 });
    this.bmat = snowMat({ BLD: 1 });
    this.nodes = new Map();
    this.queue = [];
    this.makeIndex();
  }
  makeIndex() {
    const n = 33,
      I = [];
    for (let j = 0; j < 32; j++)
      for (let i = 0; i < 32; i++) {
        const a = j * n + i,
          b = a + 1,
          c = a + n,
          d = c + 1;
        I.push(a, c, b, b, c, d);
      }
    const ring = [];
    for (let i = 0; i < 32; i++) ring.push(i);
    for (let j = 0; j < 32; j++) ring.push(j * n + 32);
    for (let i = 32; i > 0; i--) ring.push(32 * n + i);
    for (let j = 32; j > 0; j--) ring.push(j * n);
    this.ring = ring;
    const o = n * n;
    for (let k = 0; k < 128; k++) {
      const a = ring[k],
        b = ring[(k + 1) % 128],
        c = o + k,
        d = o + ((k + 1) % 128);
      I.push(a, b, c, b, d, c);
    }
    this.index = new T.BufferAttribute(new Uint16Array(I), 1);
  }
  async load(id, pk, prog) {
    const [j, buf] = await Promise.all([
      fetch(`data/${id}.json`).then((r) => r.json()),
      fetch(`data/${id}.bin`).then((r) => r.arrayBuffer()),
    ]);
    prog && prog(0.35);
    const b = new Uint8Array(
      await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),
    );
    prog && prog(0.5);
    await this.treeP;
    this.clear();
    this.cells = new Map();
    this.sg = null;
    this.fg = null;
    Object.assign(this, j);
    U.uFS.value = this.FS;
    this.id = id;
    for (const r of this.routes) {
      const q = [];
      this.each(r.p, 8, (x, z) => {
        const l = q[q.length - 1];
        if (!l || Math.hypot(x - l[0], z - l[1]) > 3) q.push([x, z]);
      });
      q.push(r.p[r.p.length - 1]);
      r.p = q;
    }
    const N = this.N,
      n2 = N * N,
      f2 = this.FN ** 2;
    const dec = (o, n, lo, hi) => {
      const H = new Float32Array(n * n),
        k = (hi - lo) / 65535;
      for (let y = 0; y < n; y++) {
        let a = 0;
        for (let x = 0; x < n; x++) {
          const i = y * n + x;
          a = (a + (b[o + i] | (b[o + n * n + i] << 8))) & 65535;
          H[i] = lo + a * k;
        }
      }
      return H;
    };
    this.H = dec(0, N, this.lo, this.hi);
    this.F = dec(2 * n2, this.FN, this.flo, this.fhi);
    const mo = 2 * n2 + 2 * f2;
    this.mp = b.slice(mo, mo + n2);
    this.mf = b.slice(mo + n2, mo + 2 * n2);
    this.mg = b.slice(mo + 2 * n2, mo + 3 * n2);
    this.noise = NA;
    this.k = (N - 1) / this.S;
    this.hd = this.S / 2;
    this.clr = new Uint8Array(n2);
    for (const r of this.routes) this.each(r.p, 3, (x, z) => this.mark(x, z, 7));
    for (const q of this.b) this.mark(q[0], q[1], Math.max(q[2], q[3]) * 0.6 + 3);
    for (const l of this.lifts) this.each(l.p, 4, (x, z) => this.mark(x, z, 7));
    this.setupPark(pk);
    const H = (this.HS = this.H.slice());
    {
      const c = this.S / (N - 1);
      for (let y = 0; y < N; y++)
        for (let x = 0; x < N; x++) {
          const d = this.sculpt(x * c - this.hd, y * c - this.hd);
          if (d) H[y * N + x] += d;
        }
    }
    const M = new Uint8Array(n2 * 4),
      Q = new Uint8Array(n2 * 4),
      cw = (2 * this.S) / N;
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const i = y * N + x,
          xa = x ? i - 1 : i,
          xb = x < N - 1 ? i + 1 : i,
          ya = y ? i - N : i,
          yb = y < N - 1 ? i + N : i,
          nx = (H[xa] - H[xb]) / cw,
          nz = (H[ya] - H[yb]) / cw,
          l = 1 / Math.hypot(nx, 1, nz);
        Q[i * 4] = (nx * l * 0.5 + 0.5) * 255;
        Q[i * 4 + 1] = (l * 0.5 + 0.5) * 255;
        Q[i * 4 + 2] = (nz * l * 0.5 + 0.5) * 255;
        Q[i * 4 + 3] = 255;
        M[i * 4] = this.mp[i];
        M[i * 4 + 1] = this.clr[i] ? this.mf[i] * 0.25 : this.mf[i];
        M[i * 4 + 2] = this.mg[i];
        M[i * 4 + 3] = 255;
      }
    this.M = M;
    this.Qd = Q;
    const mt = dtex(M, N),
      nt = dtex(Q, N);
    mt.wrapS = mt.wrapT = nt.wrapS = nt.wrapT = T.ClampToEdgeWrapping;
    U.uMask.value?.dispose();
    U.uNrm.value?.dispose();
    U.uMask.value = mt;
    U.uNrm.value = nt;
    U.uS.value = this.S;
    // tree line from the real forest mask
    const hs = [];
    for (let i = 0; i < n2; i += 37) if (this.mf[i] > 128) hs.push(H[i]);
    hs.sort((a, b) => a - b);
    U.uTreeY.value = hs.length > 50 ? hs[(hs.length * 0.97) | 0] : this.lo - 500;
    prog && prog(0.6);
    this.features = [];
    this.rails = [];
    this.placeFeatures();
    for (const o of this.placed || []) this.addObj(o);
    this.buildFeatures();
    this.buildFar();
    this.buildExtras();
    prog && prog(0.7);
  }
  clear() {
    for (const n of this.nodes.values()) n.mesh?.geometry.dispose();
    this.nodes.clear();
    this.queue = [];
    const kids = [...this.g.children];
    for (const o of kids) {
      this.g.remove(o);
      o.traverse?.((c) => {
        if (c.geometry && !c.userData.keep) c.geometry.dispose();
      });
    }
  }
  each(p, st, f) {
    for (let i = 0; i < p.length - 1; i++) {
      const [a, b] = p[i],
        [c, d] = p[i + 1],
        l = Math.hypot(c - a, d - b),
        n = Math.ceil(l / st);
      for (let k = 0; k < n; k++) f(a + ((c - a) * k) / n, b + ((d - b) * k) / n);
    }
  }
  mark(x, z, r) {
    const N = this.N,
      c = this.S / N,
      a = Math.floor((x - r + this.hd) / c),
      b = Math.floor((x + r + this.hd) / c),
      d = Math.floor((z - r + this.hd) / c),
      e = Math.floor((z + r + this.hd) / c);
    for (let j = Math.max(0, d); j <= Math.min(N - 1, e); j++)
      for (let i = Math.max(0, a); i <= Math.min(N - 1, b); i++) this.clr[j * N + i] = 1;
  }
  samp(A, x, z) {
    const N = this.N,
      u = cl((x / this.S + 0.5) * N - 0.5, 0, N - 1.001),
      v = cl((z / this.S + 0.5) * N - 0.5, 0, N - 1.001),
      i = u | 0,
      j = v | 0,
      a = u - i,
      b = v - j,
      k = j * N + i;
    return ((A[k] * (1 - a) + A[k + 1] * a) * (1 - b) + (A[k + N] * (1 - a) + A[k + N + 1] * a) * b) / 255;
  }
  piste(x, z) {
    return ss(0.25, 0.6, this.samp(this.mp, x, z));
  }
  spl(H, N, u, v) {
    u = cl(u, 1, N - 2.001);
    v = cl(v, 1, N - 2.001);
    const i = u | 0,
      j = v | 0,
      a = u - i,
      b = v - j,
      a1 = 1 - a,
      b1 = 1 - b;
    const w0 = (a1 * a1 * a1) / 6,
      w1 = (3 * a * a * a - 6 * a * a + 4) / 6,
      w3 = (a * a * a) / 6,
      w2 = 1 - w0 - w1 - w3,
      y0 = (b1 * b1 * b1) / 6,
      y1 = (3 * b * b * b - 6 * b * b + 4) / 6,
      y3 = (b * b * b) / 6,
      y2 = 1 - y0 - y1 - y3;
    let k = (j - 1) * N + i - 1;
    const r = (k) => H[k] * w0 + H[k + 1] * w1 + H[k + 2] * w2 + H[Math.min(k + 3, H.length - 1)] * w3;
    return r(k) * y0 + r(k + N) * y1 + r(k + 2 * N) * y2 + r(Math.min(k + 3 * N, H.length - 4)) * y3;
  }
  raw(x, z) {
    const p = this.piste(x, z);
    let d = p * (vn(x / 9, z / 9) - 0.5) * 0.1;
    if (p < 1)
      d += (1 - p) * ((vn(x / 23, z / 23) - 0.5) * 1.5 + (vn(x / 7, z / 7) - 0.5) * 0.42 + (vn(x / 2.7, z / 2.7) - 0.5) * 0.09);
    return this.spl(this.H, this.N, (x + this.hd) * this.k, (z + this.hd) * this.k) + d;
  }
  base(x, z) {
    const r = this.raw(x, z);
    return this.sg ? r + this.sculpt(x, z, r) : r;
  }
  kick(f, x, z) {
    const dx = x - f.x,
      dz = z - f.z,
      u = dx * f.s + dz * f.c;
    if (u < 0 || u > f.L) return 0;
    const v = Math.abs(dx * f.c - dz * f.s);
    if (v > f.w / 2 + 0.95) return 0;
    return f.h * Math.pow(u / f.L, 1.7) * (1 - ss(f.w / 2 - 0.15, f.w / 2 + 0.95, v));
  }
  height(x, z) {
    let h = this.base(x, z);
    for (const f of this.features) {
      if (!f.h) continue;
      const dx = x - f.x,
        dz = z - f.z;
      if (dx * dx + dz * dz < 400) h += this.kick(f, x, z);
    }
    return h;
  }
  grad(x, z, e = 3) {
    return [(this.base(x + e, z) - this.base(x - e, z)) / (2 * e), (this.base(x, z + e) - this.base(x, z - e)) / (2 * e)];
  }
  // ---------- park building ----------
  sculpt(x, z, rw) {
    const L = this.sg?.get(((x + 1024) >> 5) * 4096 + ((z + 1024) >> 5));
    if (!L) return 0;
    let h = 0,
      J = 0;
    for (const e of L) {
      if (e.k == "jump") {
        if (e.H) h += hill(e, (x - e.x) * e.s + (z - e.z) * e.c, (x - e.x) * e.c - (z - e.z) * e.s);
        J = 1;
        continue;
      }
      if (e.k == "bank") {
        h += bankAt(e, x, z);
        continue;
      }
      let u = z - e.z,
        v = Math.abs(x - e.x);
      if (e.k == "pipe") {
        if (z < e.z0 - 24 || z > e.z1 + 24 || v > 32) continue;
        const k = ss(e.z0 - 24, e.z0, z) * (1 - ss(e.z1, e.z1 + 24, z));
        const a =
          v < 3.5
            ? 0
            : v < 10
              ? 6.62 - Math.sqrt(Math.max(0, 43.8 - (v - 3.5) ** 2))
              : v < 14.5
                ? 5.75
                : 5.75 * (1 - ss(14.5, 32, v));
        h += a * k;
      } else if (e.k == "dome") {
        const q = (u * u + v * v) / (e.r * e.r);
        if (q < 1) h += e.h * (1 - q) * (1 - q);
      } else if (e.k == "cone") {
        const q = Math.sqrt(u * u + v * v) / e.r;
        if (q < 1) h += e.h * Math.pow(1 - q, 1.55);
      } else if (e.k == "roller") {
        if (e.a) {
          const c = Math.cos(e.a),
            s = Math.sin(e.a),
            dx = x - e.x,
            dz = z - e.z;
          u = dx * s + dz * c;
          v = Math.abs(dx * c - dz * s);
        }
        if (u < 0 || u > e.len) continue;
        const a = Math.sin((u / e.len) * Math.PI);
        h += e.h * a * a * (1 - ss(e.w / 2, e.w / 2 + 3 + e.h, v));
      } else if (e.k == "cliff") {
        if (u < -e.run || u > 1.3) continue;
        h += e.h * (u < 0 ? ss(-e.run, -2, u) : 1 - u / 1.3) * (1 - ss(e.w / 2 - 3, e.w / 2 + 3, v + vn(z * 0.2, x * 0.2) * 2));
      } else if (e.k == "stairs") {
        if (u < -e.run || u > e.len) continue;
        h += e.h * (u < 0 ? (u + e.run) / e.run : 1 - u / e.len) * (1 - ss(e.w / 2, e.w / 2 + 1.2, v));
      }
    }
    if (J && !this.noJ) {
      rw ??= this.raw(x, z);
      const g0 = rw + h;
      let g = g0;
      for (const e of L)
        if (e.ok)
          g = jumpAt(e, (x - e.x) * e.s + (z - e.z) * e.c, (x - e.x) * e.c - (z - e.z) * e.s, g);
      h += g - g0;
    }
    return h;
  }
  // the takeoff of a jump gets its own fine mesh; the terrain grid ducks under it
  duck(x, z) {
    const L = this.sg?.get(((x + 1024) >> 5) * 4096 + ((z + 1024) >> 5));
    if (L)
      for (const e of L)
        if (e.ok && !e.step) {
          const u = (x - e.x) * e.s + (z - e.z) * e.c;
          if (u < 1.9 && u > 1.2 - Math.min(e.L, 12) && Math.abs((x - e.x) * e.c - (z - e.z) * e.s) < e.w / 2 + 1.3) return 0.32;
        }
    return 0;
  }
  setupPark(pk) {
    this.park = pk;
    const S0 = new Map();
    this.sg = S0;
    const put = (e, x0, z0, x1, z1) => {
      for (let i = (x0 + 1024) >> 5; i <= (x1 + 1024) >> 5; i++)
        for (let j = (z0 + 1024) >> 5; j <= (z1 + 1024) >> 5; j++) {
          const k = i * 4096 + j;
          S0.has(k) || S0.set(k, []);
          S0.get(k).push(e);
        }
    };
    for (const e of pk.sc) {
      if (e.k == "bank") {
        setupBank(e);
        const X = e.p.map((q) => q[0]),
          Z = e.p.map((q) => q[1]),
          r = e.w * 1.5;
        put(e, Math.min(...X) - r, Math.min(...Z) - r, Math.max(...X) + r, Math.max(...Z) + r);
        this.each(e.p, 4, (x, z) => this.mark(x, z, e.w));
        continue;
      }
      if (e.k == "jump") {
        const a = (e.a ??= 0),
          s = (e.s = Math.sin(a)),
          c = (e.c = Math.cos(a)),
          u0 = -46 - e.T,
          u1 = e.T + e.Ld * 1.75 + 7,
          w = Math.max(e.w / 2 + 19, e.H ? (e.w * 1.5 + 5) * 2.1 : 0),
          X = [],
          Z = [];
        for (const u of [u0, u1])
          for (const v of [-w, w]) {
            X.push(e.x + s * u + c * v);
            Z.push(e.z + c * u - s * v);
          }
        put(e, Math.min(...X), Math.min(...Z), Math.max(...X), Math.max(...Z));
        this.each(
          [
            [e.x - s * 45, e.z - c * 45],
            [e.x + s * (e.T + e.Ld + 22), e.z + c * (e.T + e.Ld + 22)],
          ],
          4,
          (x, z) => this.mark(x, z, e.w * 0.5 + 5),
        );
        continue;
      }
      e.z ??= (e.z0 + e.z1) / 2;
      const R = e.k == "pipe" ? 33 : e.r || e.w / 2 + (e.h || 0) * 3.5 + 4 + (e.a ? e.len : 0),
        z0 = e.k == "pipe" ? e.z0 - 25 : e.z - (e.run || e.r || (e.a ? e.w : 0)) - 1,
        z1 = e.k == "pipe" ? e.z1 + 25 : e.z + (e.len || e.r || 2) + (e.a ? e.w : 0) + 1;
      put(e, e.x - R, z0, e.x + R, z1);
      this.each(
        [
          [e.x, z0 - 20],
          [e.x, z1 + 25],
        ],
        5,
        (x, z) => this.mark(x, z, (e.w || e.r || 30) * 0.6 + 4),
      );
    }
    // jumps are fitted to the hill from the top down, so each run-in already knows the landing above it
    const js = pk.sc.filter((e) => e.k == "jump").sort((a, b) => a.z - b.z);
    for (const e of js) setupJump(e, (x, z) => this.base(x, z));
    for (const e of pk.sc) if (e.k != "bank") e.sl = Math.max(0.05, -this.grad(e.x, e.z, 20)[1]);
    this.pipes = pk.sc.filter((e) => e.k == "pipe");
    for (const l of pk.lifts) this.lifts.push({ n: null, c: l[0], p: l[1] });
    for (const b of pk.b || []) {
      this.b.push([...b]);
      this.mark(b[0], b[1], Math.max(b[2], b[3]) * 0.6 + 3);
    }
    for (const l of this.lifts) this.each(l.p, 4, (x, z) => this.mark(x, z, 7));
    this.spots = pk.spots.map((q) => ({ n: q[0], x: q[1], z: q[2], sp: q[3], yaw: 0 }));
    for (const q of this.spots)
      this.each(
        [
          [q.x, q.z],
          [q.x, q.z + 60],
        ],
        5,
        (x, z) => this.mark(x, z, 9),
      );
  }
  // one rideable object: rail, box, ledge, log or kicker, in any direction
  addObj(o) {
    const a = o.a || 0,
      s = Math.sin(a),
      c = Math.cos(a),
      W = (u, v) => [o.x + s * u + c * v, o.z + c * u - s * v],
      G = (u, v = 0) => this.base(...W(u, v));
    if (o.t == "kicker") {
      this.features.push({ x: o.x, z: o.z, s, c, L: o.L || 8, w: 5, h: o.h || 1.9 });
      return;
    }
    const h = o.h ?? (o.t == "ledge" ? 0.5 : 0.62),
      L = o.L,
      y0 = G(0) + h,
      y1 = G(L) + h,
      D = y1 - y0;
    let P = [];
    const n = (t) => P.push(t);
    if (o.fit) for (const u of o.fit) n([u / L, G(u) + h]);
    else if (o.t == "kink")
      for (const [t, q] of [
        [0, 0],
        [0.35, 0.47],
        [0.65, 0.53],
        [1, 1],
      ])
        n([t, y0 + D * q]);
    else if (o.t == "flatdown")
      for (const [t, q] of [
        [0, 0],
        [0.45, 0.06],
        [1, 1],
      ])
        n([t, y0 + D * q]);
    else if (o.t == "up")
      for (const [t, q] of [
        [0, 0],
        [0.38, 1.0],
        [0.62, 1.0],
        [1, 0],
      ])
        n([t, y0 + D * t + q]);
    else if (o.t == "rainbow")
      for (let i = 0; i <= 20; i++) n([i / 20, y0 + (D * i) / 20 + Math.sin((i / 20) * Math.PI) * (o.A || 1.6)]);
    else {
      const k = o.t == "s" ? 20 : 6;
      for (let i = 0; i <= k; i++) n([i / k, y0 + (D * i) / k]);
    }
    const pts = P.map(([t, y]) => {
        const v = o.t == "s" ? Math.sin(t * 6.283) * 0.5 : 0,
          q = W(t * L, v);
        return [q[0], Math.max(y, this.base(...q) + h * 0.6), q[1]];
      }),
      cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(...[0, 1, 2].map((k) => pts[i][k] - pts[i - 1][k])));
    const R = { type: o.t, pts, cum, len: cum[cum.length - 1], w: o.t == "box" ? 0.42 : o.t == "ledge" ? 0.5 : 0.12 };
    this.rails.push(R);
    if (!o.flush) this.features.push({ x: o.x - s * (3.9 + 0.55), z: o.z - c * (3.9 + 0.55), s, c, L: 3.9, w: 2.5, h: h * 0.95 });
    const m = W(L / 2, 0);
    this.mark(m[0], m[1], L * 0.5 + 5);
    return R;
  }
  placeFeatures() {
    const pk = this.park;
    for (const e of pk.sc)
      if (e.k == "jump") this.features.push({ x: e.x - e.s * e.L, z: e.z - e.c * e.L, s: e.s, c: e.c, L: e.L, w: e.w, h: 0, big: e.v > 15, j: e });
    for (const o of pk.rails) this.addObj(o);
    if (pk.stairRails)
      for (const e of pk.sc)
        if (e.k == "stairs")
          for (const [x, t] of [
            [-3.2, "rail"],
            [3.2, e.h > 2.4 ? "kink" : "rail"],
          ])
            this.addObj({ t, x: e.x + x, z: e.z - 1.2, L: e.len + 2.6, h: 0.8 });
  }
  railAt(r, s) {
    let i = 1;
    while (i < r.cum.length - 1 && r.cum[i] < s) i++;
    const a = r.pts[i - 1],
      b = r.pts[i],
      l = r.cum[i] - r.cum[i - 1],
      t = (s - r.cum[i - 1]) / l;
    return {
      p: new T.Vector3(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t),
      d: new T.Vector3((b[0] - a[0]) / l, (b[1] - a[1]) / l, (b[2] - a[2]) / l),
    };
  }
  buildFeatures() {
    if (this.fg) {
      this.g.remove(this.fg);
      this.fg.traverse((o) => o.geometry?.dispose());
    }
    const FG = (this.fg = new T.Group());
    this.g.add(FG);
    const pos = [],
      nor = [],
      dye = [],
      idx = [];
    for (const f of this.features) {
      const o = pos.length / 3,
        e = f.j;
      if (e?.step) continue;
      // jumps: the last metres of the transition, the lip and the first of the table. rails: the whole ramp
      const u0 = e ? -Math.min(e.L, 13) : 0,
        u1 = e ? 3 : f.L * 0.9999,
        X = e || f,
        hw = e ? e.w / 2 + 2.6 : f.w / 2 + 0.95,
        U_ = [],
        nv = Math.ceil((hw * 2) / 0.34);
      for (let u = u0; u < (e ? -0.6 : u1); u += 0.34) U_.push(u);
      if (e) U_.push(-0.6, -0.3, -0.12, -0.02, 0.05, 0.16, 0.3, 0.45, 0.62, 0.9, 1.3, 1.8, 2.4, u1);
      else U_.push(u1);
      const P = (u, v) => {
          const x = X.x + f.s * u + f.c * v,
            z = X.z + f.c * u - f.s * v;
          return [x, this.base(x, z) + (e ? 0 : this.kick(f, x, z)), z];
        },
        nu = U_.length - 1;
      for (let i = 0; i <= nu; i++)
        for (let j = 0; j <= nv; j++) {
          const u = U_[i],
            v = (j / nv - 0.5) * hw * 2,
            p = P(u, v),
            q = e ? 0.09 : 0.2,
            a = P(e ? u - q : Math.max(0, u - q), v),
            d = e ? P(u + q, v) : p,
            b = P(u, v + 0.1),
            c = P(u, v - 0.1),
            t = new T.Vector3(d[0] - a[0], d[1] - a[1], d[2] - a[2]);
          if (!e && u < 0.2) t.set(f.s, 0, f.c);
          const s = new T.Vector3(b[0] - c[0], b[1] - c[1], b[2] - c[2]),
            n = t.cross(s).normalize();
          if (n.y < 0) n.negate();
          p[1] += 0.02;
          if (j == 0 || j == nv || i == 0 || (e && i == nu)) p[1] -= 0.16;
          pos.push(...p);
          nor.push(n.x, n.y, n.z);
          // one thin line of dye so the lip can be read in flat light
          dye.push(e && e.v > 12 && u > -0.4 && u < 0 && Math.abs(v) < e.w / 2 - 0.1 ? 0.6 : 0);
        }
      for (let i = 0; i < nu; i++)
        for (let j = 0; j < nv; j++) {
          const a = o + i * (nv + 1) + j,
            b = a + 1,
            c = a + nv + 1,
            d = c + 1;
          idx.push(a, c, b, b, c, d);
        }
      if (e) continue;
      const w = pos.length / 3;
      for (let j = 0; j <= nv; j++) {
        const v = (j / nv - 0.5) * hw * 2,
          p = P(f.L * 0.9999, v),
          q = [p[0] + f.s * 0.25, this.base(p[0] + f.s * 0.25, p[2] + f.c * 0.25) - 0.4, p[2] + f.c * 0.25];
        pos.push(...p, ...q);
        nor.push(f.s, 0.35, f.c, f.s, 0.35, f.c);
        dye.push(0, 0);
      }
      for (let j = 0; j < nv; j++) {
        const a = w + j * 2;
        idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
    g.setAttribute("dye", new T.Float32BufferAttribute(dye, 1));
    g.setIndex(idx);
    const m = new T.Mesh(g, this.kmat);
    m.castShadow = m.receiveShadow = true;
    m.frustumCulled = false;
    FG.add(m);
    const old = this.slabs;
    this.slabs = {};
    for (const r of this.rails) this.railMesh(r);
    if (this.park.stairRails) for (const e of this.park.sc) if (e.k == "stairs") this.stairMesh(e);
    const bm = this.builtMat();
    for (const k in this.slabs) {
      const o = this.slabs[k].mesh(bm);
      o.castShadow = o.receiveShadow = true;
      FG.add(o);
    }
    this.slabs = old;
  }
  buildExtras() {
    this.gy = this.id == "ridge" ? (z) => 34 * Math.sin(z / 95) + 11 * Math.sin(z / 41 + 1) : null;
    this.slabs = {};
    this.buildVillage();
    this.buildLifts();
    this.buildMasts();
    this.buildNets();
    this.placeRocks();
    this.buildRocks();
    this.buildSlabs();
    if (this.lake) {
      const [x, z, r, , y] = [this.lake[0], this.lake[1], this.lake[2], 0, this.lake[3]];
      const m = new T.Mesh(
        new T.CircleGeometry(r * 1.5, 64).rotateX(-Math.PI / 2),
        fx(new T.MeshStandardMaterial({ color: 0x06203a, roughness: 0.07, metalness: 0, envMapIntensity: 1.5 }), (s) => {
          s.vertexShader = s.vertexShader
            .replace("#include <common>", "#include <common>\nvarying vec3 vL;")
            .replace("#include <begin_vertex>", "#include <begin_vertex>\nvL=(modelMatrix*vec4(position,1.)).xyz;");
          s.fragmentShader = s.fragmentShader
            .replace("#include <common>", "#include <common>\nvarying vec3 vL;uniform sampler2D uBump;uniform float uTime;")
            .replace(
              "#include <normal_fragment_maps>",
              "{vec2 b=texture2D(uBump,vL.xz*.09+uTime*.012).xy+texture2D(uBump,vL.xz*.031-uTime*.008).xy-1.;normal=normalize((viewMatrix*vec4(normalize(vec3(b.x*.22,1.,b.y*.22)),0.)).xyz);}",
            );
        }),
      );
      m.position.set(x, y, z);
      this.g.add(m);
    }
  }
  // ---------- 48 km of surrounding real peaks ----------
  farH(x, z) {
    const S = this.FS,
      N = this.FN,
      u = (x / S + 0.5) * N - 0.5,
      v = (z / S + 0.5) * N - 0.5,
      i = cl(Math.floor(u), 0, N - 2),
      j = cl(Math.floor(v), 0, N - 2),
      a = cl(u - i),
      b = cl(v - j),
      F = this.F,
      k = j * N + i,
      h0 = F[k],
      h1 = F[k + 1],
      h2 = F[k + N],
      h3 = F[k + N + 1];
    const bl = (h0 * (1 - a) + h1 * a) * (1 - b) + (h2 * (1 - a) + h3 * a) * b,
      h = this.spl(F, N, u, v) * 0.45 + bl * 0.55;
    const sl = Math.min(1, (Math.hypot(h1 - h0, h2 - h0) / (S / N)) * 1.15),
      q = S / 49152;
    const rd = (f, o) => 1 - Math.abs(vn(x / f + o, z / f - o) * 2 - 1);
    return (
      h + sl * sl * q * ((rd(310 * q, 3) - 0.5) * 70 + (rd(140 * q, 9) - 0.5) * 40 * rd(310 * q, 3) + (rd(63 * q, 1) - 0.5) * 16)
    );
  }
  buildFar() {
    const S = this.FS,
      n = this.q.farn,
      g = new T.PlaneGeometry(S, S, n, n);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position,
      c = S / n,
      hd = this.hd;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        z = p.getZ(i),
        r = Math.max(Math.abs(x), Math.abs(z));
      let h;
      if (r < hd - 10) h = this.spl(this.H, this.N, (x + hd) * this.k, (z + hd) * this.k) - 40 - c * 0.6;
      else {
        h = this.farH(x, z);
        if (r < hd + c * 1.3) h = Math.min(h, this.base(cl(x, 5 - hd, hd - 5), cl(z, 5 - hd, hd - 5))) - 10;
      }
      p.setY(i, h);
    }
    g.computeVertexNormals();
    const m = new T.Mesh(g, this.fmat);
    m.frustumCulled = false;
    this.g.add(m);
    const M = 1024,
      H = new Float32Array(M * M),
      D = new Uint8Array(M * M * 4),
      q = S / M;
    for (let j = 0; j < M; j++)
      for (let i = 0; i < M; i++) H[j * M + i] = this.farH((i + 0.5) * q - S / 2, (j + 0.5) * q - S / 2);
    for (let j = 0; j < M; j++)
      for (let i = 0; i < M; i++) {
        const k = j * M + i,
          a = H[i ? k - 1 : k],
          b = H[i < M - 1 ? k + 1 : k],
          e = H[j ? k - M : k],
          f = H[j < M - 1 ? k + M : k],
          nx = ((a - b) / (2 * q)) * 1.15,
          nz = ((e - f) / (2 * q)) * 1.15,
          l = 1 / Math.hypot(nx, 1, nz);
        D[k * 4] = (nx * l * 0.5 + 0.5) * 255;
        D[k * 4 + 1] = (l * 0.5 + 0.5) * 255;
        D[k * 4 + 2] = (nz * l * 0.5 + 0.5) * 255;
        D[k * 4 + 3] = 255;
      }
    U.uNrmF.value?.dispose();
    U.uNrmF.value = dtex(D, M);
  }
  // ---------- quadtree ----------
  build(nd) {
    const n = 33,
      c = nd.size / 32,
      P = new Float32Array((n * n + 128) * 3),
      Nn = new Float32Array(P.length),
      w = 35,
      h = new Float32Array(w * w);
    for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) h[j * w + i] = this.base(nd.x + (i - 1) * c, nd.z + (j - 1) * c);
    const y0 = h[w + 1];
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const k = (j * n + i) * 3,
          a = (j + 1) * w + i + 1;
        P[k] = i * c;
        P[k + 1] = h[a] - y0 - (c < 5 ? this.duck(nd.x + i * c, nd.z + j * c) : 0);
        P[k + 2] = j * c;
        const nx = h[a - 1] - h[a + 1],
          nz = h[a - w] - h[a + w],
          l = 1 / Math.hypot(nx, 2 * c, nz);
        Nn[k] = nx * l;
        Nn[k + 1] = 2 * c * l;
        Nn[k + 2] = nz * l;
      }
    const dr = nd.size * 0.05 + 1;
    this.ring.forEach((r, q) => {
      const k = (n * n + q) * 3;
      for (let e = 0; e < 3; e++) {
        P[k + e] = P[r * 3 + e];
        Nn[k + e] = Nn[r * 3 + e];
      }
      P[k + 1] -= dr;
    });
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(P, 3));
    g.setAttribute("normal", new T.BufferAttribute(Nn, 3));
    g.setIndex(this.index);
    g.computeBoundingSphere();
    const m = new T.Mesh(g, this.mat);
    m.position.set(nd.x, y0, nd.z);
    m.receiveShadow = true;
    m.castShadow = nd.size <= 64;
    m.updateMatrixWorld();
    m.matrixAutoUpdate = false;
    m.visible = false;
    nd.mesh = m;
    this.g.add(m);
  }
  node(l, i, j) {
    const k = l * 1048576 + i * 1024 + j;
    let n = this.nodes.get(k);
    if (!n) {
      const s = this.S / (1 << l);
      n = { k, l, i, j, size: s, x: -this.hd + i * s, z: -this.hd + j * s, mesh: null, t: 0, q: false };
      this.nodes.set(k, n);
    }
    n.t = this.tick;
    return n;
  }
  update(c, budget = 2.5) {
    this.tick = (this.tick || 0) + 1;
    const ml = this.q.lod;
    for (const n of this.nodes.values()) if (n.mesh) n.mesh.visible = false;
    const need = [];
    const go = (n) => {
      const d = Math.max(0, Math.hypot(n.x + n.size / 2 - c.x, n.z + n.size / 2 - c.z) - n.size * 0.7);
      const want = n.l < 7 && d < n.size * ml;
      if (want) {
        const ch = [
          this.node(n.l + 1, n.i * 2, n.j * 2),
          this.node(n.l + 1, n.i * 2 + 1, n.j * 2),
          this.node(n.l + 1, n.i * 2, n.j * 2 + 1),
          this.node(n.l + 1, n.i * 2 + 1, n.j * 2 + 1),
        ];
        let ok = true;
        for (const q of ch)
          if (!q.mesh) {
            ok = false;
            need.push([d, q]);
          }
        if (ok || budget > 1e3) {
          for (const q of ch) go(q);
          return;
        }
      }
      if (!n.mesh) this.build(n);
      n.mesh.visible = true;
    };
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) go(this.node(2, i, j));
    if (need.length) {
      need.sort((a, b) => a[0] - b[0]);
      const t = performance.now();
      for (const [, n] of need) {
        if (!n.mesh) this.build(n);
        if (performance.now() - t > budget) break;
      }
    }
    if (this.nodes.size > 900)
      for (const [k, n] of this.nodes)
        if (this.tick - n.t > 240) {
          if (n.mesh) {
            n.mesh.geometry.dispose();
            this.g.remove(n.mesh);
          }
          this.nodes.delete(k);
        }
    this.updateTrees(c);
    this.updateLifts();
  }
  warm(c) {
    for (let i = 0; i < 8; i++) this.update(c, 1e9);
  }
  bakeSun(sun) {
    const N = this.N,
      H = this.HS,
      M = this.M,
      sx = sun.x,
      sz = sun.z,
      l = Math.hypot(sx, sz) || 1e-3,
      ty = sun.y / l,
      dx = sx / l,
      dz = sz / l,
      c = this.S / N;
    const o = new Float32Array(512 * 512);
    for (let j = 0; j < 512; j++)
      for (let i = 0; i < 512; i++) {
        const x = i * 2 + 0.5,
          y = j * 2 + 0.5,
          h = H[(y | 0) * N + (x | 0)] + 1.5;
        let s = 1,
          d = 3;
        while (d < 420) {
          const u = x + dx * d,
            v = y + dz * d;
          if (u < 0 || v < 0 || u >= N || v >= N) break;
          const e = h + d * c * ty - H[(v | 0) * N + (u | 0)];
          if (e < 0) {
            s = Math.min(s, cl(1 + e / (d * c * 0.035 + 2)));
            if (s <= 0) break;
          }
          d *= 1.13;
        }
        o[j * 512 + i] = s;
      }
    this.sh = o;
    this.traceGI();
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const u = cl(i / 2 - 0.25, 0, 510.9),
          v = cl(j / 2 - 0.25, 0, 510.9),
          a = u | 0,
          b = v | 0,
          p = u - a,
          q = v - b,
          k = b * 512 + a;
        M[(j * N + i) * 4 + 3] = 255 * ((o[k] * (1 - p) + o[k + 1] * p) * (1 - q) + (o[k + 512] * (1 - p) + o[k + 513] * p) * q);
      }
    U.uMask.value.needsUpdate = true;
  }
  // ray traced against the height field: sky visibility (large-scale AO) and one bounce off sunlit snow
  traceGI() {
    const n = this.q.gi,
      N = this.N,
      H = this.HS,
      o = this.sh,
      Q = this.Qd,
      st = N / n,
      c = this.S / N,
      sk = new Float32Array(n * n),
      bo = new Float32Array(n * n);
    const D = [];
    for (let a = 0; a < 8; a++) D.push([Math.cos(a * 0.7854 + 0.2), Math.sin(a * 0.7854 + 0.2)]);
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const x = (i + 0.5) * st,
          y = (j + 0.5) * st,
          h = H[(y | 0) * N + (x | 0)] + 1;
        let v = 0,
          b = 0;
        for (const [dx, dy] of D) {
          let m = 0,
            mu = 0,
            mv = 0;
          for (let d = 2.5; d < 170; d *= 1.55) {
            const u = x + dx * d,
              w = y + dy * d;
            if (u < 0 || w < 0 || u >= N || w >= N) break;
            const s = (H[(w | 0) * N + (u | 0)] - h) / (d * c);
            if (s > m) {
              m = s;
              mu = u;
              mv = w;
            }
          }
          const s2 = (m * m) / (1 + m * m);
          v += 1 - s2;
          if (s2 > 0) b += s2 * o[(mv >> 1) * 512 + (mu >> 1)];
        }
        sk[j * n + i] = v / 8;
        bo[j * n + i] = b / 8;
      }
    const L = (A, x, y) => {
      const a = cl(x / st - 0.5, 0, n - 1.001),
        b = cl(y / st - 0.5, 0, n - 1.001),
        i = a | 0,
        j = b | 0,
        p = a - i,
        q = b - j,
        k = j * n + i;
      return (A[k] * (1 - p) + A[k + 1] * p) * (1 - q) + (A[k + n] * (1 - p) + A[k + n + 1] * p) * q;
    };
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const k = (j * N + i) * 4;
        Q[k + 1] = Math.min(255, L(bo, i, j) * 255 * 1.6);
        Q[k + 3] = L(sk, i, j) * 255;
      }
    U.uNrm.value.needsUpdate = true;
  }
  hitHouse(x, y, z) {
    for (const b of this.b) {
      const dx = x - b[0],
        dz = z - b[1];
      if (dx * dx + dz * dz > 3600) continue;
      const c = Math.cos(b[4]),
        s = Math.sin(b[4]),
        u = dx * c + dz * s,
        v = -dx * s + dz * c;
      if (Math.abs(u) < b[2] / 2 + 0.3 && Math.abs(v) < b[3] / 2 + 0.3 && y < b.top) return [-dx, -dz];
    }
    return null;
  }
  // ---------- real lift lines ----------
  buildLifts() {
    this.lf = [];
    this.tl = [];
    this.tb = null;
    this.cab = null;
    const tw = [],
      line = [];
    for (const l of this.lifts) {
      const cc = l.c || "",
        big = cc == "cable_car",
        drag = /drag|t-bar|j-bar|platter|rope|magic|zip/.test(cc);
      if (/magic|rope|zip|goods/.test(cc)) continue;
      const pts = [];
      this.each(l.p, 8, (x, z) => pts.push([x, z]));
      if (pts.length < 8) continue;
      const step = big ? 60 : drag ? 8 : 12,
        hh = big ? 22 : drag ? 6 : 11,
        T0 = [];
      for (let i = 0; i < pts.length; i += step) T0.push(i);
      if (T0[T0.length - 1] != pts.length - 1) T0.push(pts.length - 1);
      const Y = T0.map((i) => this.base(...pts[i]) + hh);
      const path = [];
      for (let k = 0; k < T0.length - 1; k++) {
        const a = T0[k],
          b = T0[k + 1];
        let up = 0;
        for (let i = a; i <= b; i++) {
          const t = (i - a) / (b - a);
          up = Math.max(up, this.base(...pts[i]) + 5 - (Y[k] * (1 - t) + Y[k + 1] * t - t * (1 - t) * (b - a) * 0.35));
        }
        Y[k] += up * 0.5;
        Y[k + 1] += up * 0.6;
      }
      for (let k = 0; k < T0.length - 1; k++) {
        const a = T0[k],
          b = T0[k + 1];
        for (let i = a; i < b; i++) {
          const t = (i - a) / (b - a);
          path.push(new T.Vector3(pts[i][0], Y[k] * (1 - t) + Y[k + 1] * t - t * (1 - t) * (b - a) * 0.35, pts[i][1]));
        }
      }
      if (!big) {
        const n = path.length,
          eh = drag ? 3.7 : 3.0;
        for (let i = 0; i < 6; i++) {
          const t = ss(0, 6, i);
          for (const j of [i, n - 1 - i]) {
            const q = path[j],
              b = this.base(q.x, q.z) + eh;
            q.y = b + (q.y - b) * t;
          }
        }
        Y[0] = this.base(...pts[0]) + eh + 0.3;
        Y[Y.length - 1] = this.base(...pts[pts.length - 1]) + eh + 0.3;
      }
      T0.forEach((i, k) => {
        const j = Math.min(i, pts.length - 2),
          a = Math.atan2(pts[j + 1][0] - pts[j][0], pts[j + 1][1] - pts[j][1]);
        const g = this.base(...pts[i]);
        tw.push([pts[i][0], g, pts[i][1], Y[k] - g, a, drag]);
      });
      const wd = big ? 4 : 2.2;
      for (const s of [-1, 1])
        for (let i = 0; i < path.length - 1; i++) {
          const a = path[i],
            b = path[i + 1],
            dx = b.x - a.x,
            dz = b.z - a.z,
            l = Math.hypot(dx, dz) || 1;
          line.push(a.x + (dz / l) * wd * s, a.y, a.z - (dx / l) * wd * s, b.x + (dz / l) * wd * s, b.y, b.z - (dx / l) * wd * s);
        }
      if (drag) this.tl.push({ path, wd, len: path.length, n: Math.floor(path.length / 2.2) });
      else this.lf.push({ path, wd, gap: big ? 1e4 : /chair/.test(cc) ? 3 : 8, cabin: !/chair/.test(cc), len: path.length });
    }
    if (!tw.length) return;
    this.towers = tw;
    this.buildLiftMeshes(tw, line);
  }
  liftPos(l, i, s, tb) {
    const t = U.uTime.value * (tb ? 0.42 : 0.5);
    let u = ((((i / l.n) * (l.len - 2) + t * s) % (l.len - 2)) + l.len - 2) % (l.len - 2);
    const j = u | 0,
      A = l.path[j],
      B = l.path[j + 1],
      dx = B.x - A.x,
      dz = B.z - A.z,
      d = Math.hypot(dx, dz) || 1,
      p = new T.Vector3().lerpVectors(A, B, u - j);
    p.x += (dz / d) * l.wd * s;
    p.z -= (dx / d) * l.wd * s;
    return { p, yaw: Math.atan2(dx * s, dz * s), left: s > 0 ? l.len - 2 - u : u };
  }
  nearLift(p) {
    let b = null,
      bd = 3.4;
    for (const [L, tb] of [
      [this.lf || [], 0],
      [this.tl || [], 1],
    ])
      for (const l of L) {
        if (!tb && l.cabin) continue;
        const s = Math.sign(l.path[l.len - 1].y - l.path[0].y) || 1;
        for (let i = 0; i < l.n; i++) {
          const q = this.liftPos(l, i, s, tb),
            h = q.p.y - (tb ? 3.6 : 2.55) - p.y;
          if (q.left < 8 || h > 2.2 || h < -2) continue;
          const d = Math.hypot(q.p.x - p.x, q.p.z - p.z);
          if (d < bd) {
            bd = d;
            b = { l, i, s, tb };
          }
        }
      }
    return b;
  }
  updateLifts() {
    if (!this.cab) return;
    let a = 0,
      b = 0;
    if (this.tb) {
      let k = 0;
      const m = new T.Matrix4(),
        q = new T.Quaternion(),
        Y = new T.Vector3(0, 1, 0),
        e = new T.Vector3(1, 1, 1),
        t = U.uTime.value * 0.42;
      for (const l of this.tl)
        for (let i = 0; i < l.n; i++)
          for (const s of [-1, 1]) {
            let u = ((((i / l.n) * (l.len - 2) + t * s) % (l.len - 2)) + l.len - 2) % (l.len - 2);
            const j = u | 0,
              A = l.path[j],
              B = l.path[j + 1],
              dx = B.x - A.x,
              dz = B.z - A.z,
              d = Math.hypot(dx, dz) || 1,
              p = new T.Vector3().lerpVectors(A, B, u - j);
            p.x += (dz / d) * l.wd * s;
            p.z -= (dx / d) * l.wd * s;
            q.setFromAxisAngle(Y, Math.atan2(dx * s, dz * s));
            m.compose(p, q, e);
            this.tb.setMatrixAt(k++, m);
          }
      this.tb.instanceMatrix.needsUpdate = true;
    }
    const m = new T.Matrix4(),
      q = new T.Quaternion(),
      Y = new T.Vector3(0, 1, 0),
      one = new T.Vector3(1, 1, 1),
      p = new T.Vector3(),
      t = U.uTime.value * 0.5;
    for (const l of this.lf)
      for (let i = 0; i < l.n; i++)
        for (const s of [-1, 1]) {
          let u = ((((i / l.n) * (l.len - 2) + t * s) % (l.len - 2)) + l.len - 2) % (l.len - 2);
          const k = u | 0,
            A = l.path[k],
            B = l.path[k + 1],
            dx = B.x - A.x,
            dz = B.z - A.z,
            d = Math.hypot(dx, dz) || 1;
          p.lerpVectors(A, B, u - k);
          p.x += (dz / d) * l.wd * s;
          p.z -= (dx / d) * l.wd * s;
          q.setFromAxisAngle(Y, Math.atan2(dx * s, dz * s));
          m.compose(p, q, one);
          l.cabin ? this.cab.setMatrixAt(a++, m) : this.chr.setMatrixAt(b++, m);
        }
    this.cab.instanceMatrix.needsUpdate = this.chr.instanceMatrix.needsUpdate = true;
  }
}
Object.assign(World.prototype, NATURE, BUILT);
