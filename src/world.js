import * as T from "three";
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
export const snowMat = (def) => {
  const m = new T.MeshStandardMaterial({ roughness: 0.65, metalness: 0 });
  m.defines = { STANDARD: "", ...def };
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
    this.clear();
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
    this.buildVillage();
    this.buildLifts();
    this.buildExtras();
    this.cells = new Map();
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
    if (v > f.w / 2 + 0.7) return 0;
    return f.h * Math.pow(u / f.L, 1.9) * (1 - ss(f.w / 2, f.w / 2 + 0.7, v));
  }
  height(x, z) {
    let h = this.base(x, z);
    for (const f of this.features) {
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
    let h = 0;
    for (const e of L) {
      const u = z - e.z,
        v = Math.abs(x - e.x);
      if (e.k == "jump") {
        if (u <= 0 || u > e.T + e.Ld) continue;
        rw ??= this.raw(x, z);
        const d = e.h * 0.9,
          hk = d + e.dr * 0.74;
        let a = u < e.T ? Math.max(0, e.B0 + d - (e.dr * 0.26 * u) / e.T - rw) : hk * (1 - ss(0, e.Ld, u - e.T));
        a *= ss(0, 0.5, u);
        h += a * (1 - ss(e.w / 2 + 0.6, e.w / 2 + 0.8 + hk * 1.5, v));
      } else if (e.k == "pipe") {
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
        if (u < 0 || u > e.len) continue;
        const a = Math.sin((u / e.len) * Math.PI);
        h += e.h * a * a * (1 - ss(e.w / 2, e.w / 2 + 3, v));
      } else if (e.k == "cliff") {
        if (u < -e.run || u > 1.3) continue;
        h += e.h * (u < 0 ? ss(-e.run, -2, u) : 1 - u / 1.3) * (1 - ss(e.w / 2 - 3, e.w / 2 + 3, v + vn(z * 0.2, x * 0.2) * 2));
      } else if (e.k == "stairs") {
        if (u < -e.run || u > e.len) continue;
        h += e.h * (u < 0 ? (u + e.run) / e.run : 1 - u / e.len) * (1 - ss(e.w / 2, e.w / 2 + 1.2, v));
      }
    }
    return h;
  }
  setupPark(pk) {
    this.park = pk;
    const S0 = new Map();
    this.sg = S0;
    for (const e of pk.sc) {
      e.z ??= (e.z0 + e.z1) / 2;
      const g = this.grad(e.x, e.z, 20);
      e.sl = Math.max(0.05, -g[1]);
      if (e.k == "jump") {
        let B = 0,
          D = 0;
        for (const q of [-3, 0, 3]) {
          B += this.raw(e.x + q, e.z) / 3;
          D += this.raw(e.x + q, e.z + e.T) / 3;
        }
        e.B0 = B;
        e.dr = Math.max(e.T * 0.05, B - D);
      }
    }
    for (const e of pk.sc) {
      const R = e.k == "pipe" ? 33 : e.r || e.w / 2 + (e.h || 0) * 3.5 + 4,
        z0 = e.k == "pipe" ? e.z0 - 25 : e.z - (e.run || e.r || 0) - 1,
        z1 = e.k == "pipe" ? e.z1 + 25 : e.z + (e.k == "jump" ? e.T + e.Ld : e.len || e.r || 2) + 1;
      for (let i = (e.x - R + 1024) >> 5; i <= (e.x + R + 1024) >> 5; i++)
        for (let j = (z0 + 1024) >> 5; j <= (z1 + 1024) >> 5; j++) {
          const k = i * 4096 + j;
          S0.has(k) || S0.set(k, []);
          S0.get(k).push(e);
        }
      this.each(
        [
          [e.x, z0 - 20],
          [e.x, z1 + 25],
        ],
        5,
        (x, z) => this.mark(x, z, (e.w || e.r || 30) * 0.6 + 4),
      );
    }
    this.pipes = pk.sc.filter((e) => e.k == "pipe");
    for (const l of pk.lifts) this.lifts.push({ n: null, c: l[0], p: l[1] });
    for (const b of pk.b || []) {
      this.b.push([...b]);
      this.mark(b[0], b[1], Math.max(b[2], b[3]) * 0.6 + 3);
    }
    for (const l of this.lifts) this.each(l.p, 4, (x, z) => this.mark(x, z, 8));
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
    if (o.t == "kink")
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
      if (e.k == "jump") this.features.push({ x: e.x, z: e.z - e.R, s: 0, c: 1, L: e.R, w: e.w, h: e.h, big: e.h > 3 });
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
      const nu = Math.ceil(f.L / 0.35),
        nv = Math.ceil((f.w + 1.4) / 0.35),
        o = pos.length / 3;
      const P = (u, v) => {
        const x = f.x + f.s * u + f.c * v,
          z = f.z + f.c * u - f.s * v;
        return [x, this.base(x, z) + this.kick(f, x, z) + 0.03, z];
      };
      for (let i = 0; i <= nu; i++)
        for (let j = 0; j <= nv; j++) {
          const u = (i / nu) * f.L * 0.9999,
            v = (j / nv - 0.5) * (f.w + 1.4),
            p = P(u, v),
            a = P(Math.max(0, u - 0.2), v),
            b = P(u, v + 0.1),
            c = P(u, v - 0.1),
            t = new T.Vector3(p[0] - a[0], p[1] - a[1], p[2] - a[2]);
          if (u < 0.2) t.set(f.s, 0, f.c);
          const s = new T.Vector3(b[0] - c[0], b[1] - c[1], b[2] - c[2]),
            n = t.cross(s).normalize();
          if (n.y < 0) n.negate();
          if (j == 0 || j == nv || i == 0) p[1] -= 0.25;
          pos.push(...p);
          nor.push(n.x, n.y, n.z);
          const e = f.w / 2 - Math.abs(v);
          dye.push(f.L > 5 && ((u > f.L - 0.35 && e > -0.1) || (e > 0.1 && e < 0.32 && u > f.L * 0.55)) ? 0.75 : 0);
        }
      for (let i = 0; i < nu; i++)
        for (let j = 0; j < nv; j++) {
          const a = o + i * (nv + 1) + j,
            b = a + 1,
            c = a + nv + 1,
            d = c + 1;
          idx.push(a, c, b, b, c, d);
        }
      const w = pos.length / 3;
      for (let j = 0; j <= nv; j++) {
        const v = (j / nv - 0.5) * (f.w + 1.4),
          p = P(f.L * 0.9999, v),
          q = [p[0] + f.s * 0.2, this.base(p[0] + f.s * 0.2, p[2] + f.c * 0.2) - 0.4, p[2] + f.c * 0.2];
        pos.push(...p, ...q);
        nor.push(f.s, 0.2, f.c, f.s, 0.2, f.c);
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
    const M =
      this.rm ||
      (this.rm = {
        steel: fx(new T.MeshStandardMaterial({ color: 0x17191d, metalness: 0.75, roughness: 0.26, side: T.DoubleSide })),
        box: fx(new T.MeshStandardMaterial({ color: 0x20242b, roughness: 0.35, metalness: 0.2, side: T.DoubleSide })),
        top: fx(new T.MeshStandardMaterial({ color: 0xe9e4d6, roughness: 0.22, side: T.DoubleSide })),
        skirt: fx(new T.MeshStandardMaterial({ color: 0x0c1230, roughness: 0.38, metalness: 0.1, side: T.DoubleSide })),
        log: fx(new T.MeshStandardMaterial({ color: 0x5a3c26, roughness: 0.9, side: T.DoubleSide })),
        con: fx(new T.MeshStandardMaterial({ color: 0x8d8f92, roughness: 0.85, side: T.DoubleSide }), (s) => {
          s.vertexShader = s.vertexShader
            .replace("#include <common>", "#include <common>\nvarying vec3 vC;")
            .replace("#include <begin_vertex>", "#include <begin_vertex>\nvC=position;");
          s.fragmentShader = s.fragmentShader
            .replace("#include <common>", "#include <common>\nvarying vec3 vC;uniform sampler2D uNoise;")
            .replace("#include <normal_fragment_maps>", "diffuseColor.rgb*=.72+.5*texture2D(uNoise,vC.xz*.35+vC.yy*.4).x;");
        }),
      });
    const A = {};
    const put = (k, pts, pf, caps) => {
      const q = A[k] || (A[k] = { p: [], n: [], i: [] });
      const fr = pts.map((p, i) => {
        const a = pts[Math.max(0, i - 1)],
          b = pts[Math.min(pts.length - 1, i + 1)],
          d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(),
          s = new T.Vector3(0, 1, 0).cross(d).normalize();
        return [p, s, d.clone().cross(s)];
      });
      const at = (f, c) => [0, 1, 2].map((e) => f[0][e] + f[1].getComponent(e) * c[0] + f[2].getComponent(e) * c[1]);
      for (let e = 0; e < pf.length; e++) {
        const a = pf[e],
          b = pf[(e + 1) % pf.length],
          l = Math.hypot(b[0] - a[0], b[1] - a[1]),
          nx = -(b[1] - a[1]) / l,
          ny = (b[0] - a[0]) / l,
          o = q.p.length / 3;
        for (const f of fr)
          for (const c of [a, b]) {
            q.p.push(...at(f, c));
            const n = pf.length > 6 ? [c[0], c[1] - pf.cy] : [nx, ny],
              k = Math.hypot(...n) || 1;
            for (let g = 0; g < 3; g++) q.n.push((f[1].getComponent(g) * n[0] + f[2].getComponent(g) * n[1]) / k);
          }
        for (let i = 0; i < fr.length - 1; i++) {
          const v = o + i * 2;
          q.i.push(v, v + 2, v + 1, v + 1, v + 2, v + 3);
        }
      }
      if (caps)
        for (const f of [fr[0], fr[fr.length - 1]]) {
          const o = q.p.length / 3,
            z = f[1].clone().cross(f[2]);
          if (f == fr[0]) z.negate();
          for (const c of pf) {
            q.p.push(...at(f, c));
            q.n.push(z.x, z.y, z.z);
          }
          for (let i = 1; i < pf.length - 1; i++) q.i.push(o, o + i, o + i + 1);
        }
    };
    const circ = (r, cy, n = 12) => {
        const a = Array.from({ length: n }, (_, i) => [Math.sin((-i / n) * 6.283) * r, Math.cos((i / n) * 6.283) * r + cy]);
        a.cy = cy;
        return a;
      },
      rect = (w, h, t = 0) => [
        [-w / 2, t],
        [w / 2, t],
        [w / 2, t - h],
        [-w / 2, t - h],
      ];
    for (const r of this.rails) {
      const y = r.pts;
      if (r.type == "box") {
        put("box", y, rect(0.62, 0.2, -0.012), 1);
        put("top", y, rect(0.52, 0.012, 0));
      } else if (r.type == "log") put("log", y, circ(0.2, -0.2), 1);
      else if (r.type == "ledge") put("con", y, rect(0.85, 1.6), 1);
      else {
        put("steel", y, circ(0.095, -0.095, 16), 1);
        if (/rail|kink|flatdown|up/.test(r.type)) {
          const w = [
            [-0.045, -0.12],
            [0.045, -0.12],
            [0.13, -1.35],
            [-0.13, -1.35],
          ];
          put("skirt", y, w, 1);
        }
      }
      if (r.type != "ledge") {
        const n = Math.max(2, Math.round(r.len / 4.5));
        for (let i = 0; i <= n; i++) {
          const q = this.railAt(r, cl(i / n, 0.03, 0.97) * r.len).p,
            g2 = this.base(q.x, q.z);
          if (q.y - g2 > 0.15)
            put(
              r.type == "log" ? "log" : "steel",
              [
                [q.x, q.y - 0.08, q.z],
                [q.x + 0.001, g2 - 0.4, q.z + 0.0005],
              ],
              circ(0.055, 0, 9),
            );
        }
      }
    }
    if (this.park.stairRails)
      for (const e of this.park.sc)
        if (e.k == "stairs") {
          const n = Math.round(e.h / 0.17);
          for (let i = 0; i < n; i++) {
            const u = ((i + 0.5) / n) * e.len,
              z = e.z + u,
              y = this.base(e.x, e.z) + ((this.base(e.x, e.z + e.len) - this.base(e.x, e.z)) * (i + 1)) / n + 0.1;
            put(
              "con",
              [
                [e.x, y, z - e.len / n / 2],
                [e.x, y, z + e.len / n / 2],
              ],
              rect(e.w - 1, 0.5),
              1,
            );
          }
        }
    for (const k in A) {
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(A[k].p, 3));
      g.setAttribute("normal", new T.Float32BufferAttribute(A[k].n, 3));
      g.setIndex(A[k].i);
      const o = new T.Mesh(g, M[k]);
      o.castShadow = o.receiveShadow = true;
      o.frustumCulled = false;
      FG.add(o);
    }
  }
  // bamboo flags at every jump lip and along the park edge
  buildFlags() {
    const F = [];
    for (const e of this.park.sc)
      if (e.k == "jump") {
        for (const s of [-1, 1]) {
          F.push([e.x + s * (e.w / 2 + 0.5), e.z - 0.3, 0]);
          F.push([e.x + s * (e.w / 2 + 1.6), e.z + e.T, 1]);
        }
      }
    for (let z = -this.L + 20; z < this.L; z += 34)
      for (const s of [-1, 1]) {
        const x = s * (this.hw - 9);
        if (this.samp(this.mf, x, z) < 0.4) F.push([x, z, 2]);
      }
    for (const r of this.rails) {
      const a = r.pts[0];
      F.push([a[0] + 1.5, a[2] - 1, 1]);
    }
    if (!F.length || (this.mp.every((v) => v < 9) && this.park.sc.length > 25)) return;
    const M = new T.Matrix4(),
      C = [0xff4a1c, 0x1c7be0, 0xf0b400].map((c) => new T.Color(c)),
      p = new T.InstancedMesh(
        new T.CylinderGeometry(0.018, 0.026, 2.1, 6).translate(0, 0.95, 0),
        fx(new T.MeshStandardMaterial({ color: 0xcaa66a, roughness: 0.7 })),
        F.length,
      ),
      f = new T.InstancedMesh(
        new T.PlaneGeometry(0.55, 0.34, 4, 1).translate(0.29, 1.8, 0),
        fx(new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, side: T.DoubleSide }), (s) => {
          s.vertexShader = s.vertexShader
            .replace("#include <common>", "#include <common>\nuniform float uTime;")
            .replace(
              "#include <begin_vertex>",
              "#include <begin_vertex>\ntransformed.z+=sin(position.x*9.-uTime*8.+instanceMatrix[3].z)*.07*position.x*2.;",
            );
        }),
        F.length,
      );
    F.forEach(([x, z, c], i) => {
      M.makeTranslation(x, this.base(x, z), z);
      p.setMatrixAt(i, M);
      f.setMatrixAt(i, M);
      f.setColorAt(i, C[c]);
    });
    for (const o of [p, f]) {
      o.castShadow = true;
      o.frustumCulled = false;
      this.g.add(o);
    }
  }
  // floodlights and the lake
  // granite boulders with snow caps, scattered off the groomers
  buildBoulders() {
    this.bl = new Map();
    const V = 5,
      geos = [];
    for (let q = 0; q < V; q++) {
      const g = new T.IcosahedronGeometry(1, 3),
        p = g.attributes.position,
        v = new T.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const o = q * 9.7,
          n =
            vn(v.x * 1.3 + o + 7, v.z * 1.3 + v.y * 1.1 + o + 7) * 0.75 +
            vn(v.x * 3.1 + o + v.y * 2.3 + 20, v.z * 3.1 - v.y * 1.7 + 20) * 0.3 +
            vn(v.x * 7 + o + v.y * 5 + 40, v.z * 7 + 40) * 0.1;
        const f = 0.58 + n * 0.62;
        let y = v.y * f * 0.78;
        v.multiplyScalar(f);
        p.setXYZ(i, (Math.round(v.x * 4 + 0.2) / 4) * 0.35 + v.x * 0.65, y, (Math.round(v.z * 4) / 4) * 0.35 + v.z * 0.65);
      }
      g.computeVertexNormals();
      geos.push(g);
    }
    const L = geos.map(() => []),
      wild = this.id == "ridge" || this.id == "dropside",
      st = wild ? 17 : 15,
      R = this.hw + (wild ? 70 : 46),
      M = new T.Matrix4(),
      Q = new T.Quaternion();
    for (let z = -this.L + 40; z < this.L + 60; z += st)
      for (let x = -R; x < R; x += st) {
        const i = Math.round(x / st) + 300,
          j = Math.round(z / st) + 300;
        if (rnd(i, j, 21) > (wild ? 0.3 : 0.42)) continue;
        const u = x + (rnd(i, j, 22) - 0.5) * st,
          w = z + (rnd(i, j, 23) - 0.5) * st;
        if (this.samp(this.mp, u, w) > 0.12 || vn(u / 40 + 9, w / 40) < 0.38) continue;
        const N = this.N,
          a = cl((((u + this.hd) / this.S) * N) | 0, 2, N - 3),
          b = cl((((w + this.hd) / this.S) * N) | 0, 2, N - 3);
        let bad = 0;
        for (const [da, db] of [
          [0, 0],
          [2, 0],
          [-2, 0],
          [0, 2],
          [0, -2],
        ])
          bad |= this.clr[(b + db) * N + a + da];
        if (bad || (this.gy && Math.abs(u - this.gy(w)) < 24)) continue;
        const r0 = 0.7 + rnd(i, j, 24) ** 2.2 * 3.0,
          k = (rnd(i, j, 25) * V) | 0,
          y = this.base(u, w) + r0 * 0.02;
        Q.setFromEuler(new T.Euler((rnd(i, j, 26) - 0.5) * 0.5, rnd(i, j, 27) * 6.28, (rnd(i, j, 28) - 0.5) * 0.5));
        L[k].push(M.compose(new T.Vector3(u, y, w), Q, new T.Vector3(r0 * (1 + rnd(i, j, 29) * 0.5), r0, r0)).clone());
        const c = ((u + 1024) >> 5) * 4096 + ((w + 1024) >> 5);
        this.bl.has(c) || this.bl.set(c, []);
        this.bl.get(c).push([u, y, w, r0 * 0.86]);
      }
    L.forEach((l, k) => {
      if (!l.length) return;
      const m = new T.InstancedMesh(geos[k], this.bmat, l.length);
      l.forEach((x, i) => m.setMatrixAt(i, x));
      m.castShadow = m.receiveShadow = true;
      m.frustumCulled = false;
      this.g.add(m);
    });
  }
  hitRock(x, y, z) {
    if (!this.bl) return null;
    for (let i = -1; i < 2; i++)
      for (let j = -1; j < 2; j++) {
        const L = this.bl.get((((x + 1024) >> 5) + i) * 4096 + ((z + 1024) >> 5) + j);
        if (L)
          for (const b of L) {
            const dx = b[0] - x,
              dz = b[2] - z;
            if (dx * dx + dz * dz < b[3] * b[3] && y < b[1] + b[3] * 0.62) return [dx, dz];
          }
      }
    return null;
  }
  // red crash pads on every pole, orange netting along the park edge
  buildPads() {
    const P = [];
    for (const t of this.towers || [])
      for (const e of t[5] ? [-2.55, 2.55] : [0])
        P.push([t[0] + Math.cos(t[4]) * e, t[2] - Math.sin(t[4]) * e, t[5] ? 0.3 : 0.52]);
    for (const [x, z] of this.park.lamps || []) P.push([x, z, 0.24]);
    if (P.length) {
      const g = new T.CylinderGeometry(1, 1, 2.1, 14).translate(0, 1.05, 0),
        m = new T.InstancedMesh(g, fx(new T.MeshStandardMaterial({ color: 0xd01a14, roughness: 0.55 })), P.length),
        M = new T.Matrix4();
      P.forEach(([x, z, r], i) => {
        M.makeScale(r, 1, r).setPosition(x, this.base(x, z) - 0.15, z);
        m.setMatrixAt(i, M);
      });
      m.castShadow = m.receiveShadow = true;
      m.frustumCulled = false;
      this.g.add(m);
    }
    if (this.mp.every((v) => v < 9) || (this.park.sc.length && this.id == "dropside") || this.id == "ridge") return;
    const pos = [],
      uv = [],
      idx = [];
    for (const s of [-1, 1]) {
      let d = 0,
        on = false;
      for (let z = -this.L + 30; z < this.L * 0.8; z += 3) {
        const x = s * (this.hw - 4 + Math.sin(z * 0.05) * 2),
          y = this.base(x, z),
          gap = Math.floor((z + this.L) / 90) % 3 == 2,
          o = pos.length / 3;
        if (gap || this.samp(this.mf, x, z) > 0.5) {
          on = false;
          continue;
        }
        pos.push(x, y - 0.1, z, x, y + 1.25, z);
        uv.push(d, 0, d, 1);
        d += 3;
        if (on) idx.push(o - 2, o - 1, o, o, o - 1, o + 1);
        on = true;
      }
    }
    if (!idx.length) return;
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new T.Mesh(
      g,
      fx(new T.MeshStandardMaterial({ color: 0xe8481c, roughness: 0.8, side: T.DoubleSide, defines: { USE_UV: "" } }), (s) => {
        s.fragmentShader = s.fragmentShader.replace(
          "#include <clipping_planes_fragment>",
          "{vec2 q=fract(vec2(vUv.x*9.,vUv.y*11.)),w=fwidth(vec2(vUv.x*9.,vUv.y*11.));float a=max(step(q.x,.24),step(q.y,.24));a=max(a,step(.95,vUv.y));float f=clamp(max(w.x,w.y),0.,1.);if(f<.55?a<.5:fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)))<.5)discard;}",
        );
      }),
    );
    m.frustumCulled = false;
    this.g.add(m);
  }
  buildExtras() {
    this.gy = this.id == "ridge" ? (z) => 34 * Math.sin(z / 95) + 11 * Math.sin(z / 41 + 1) : null;
    this.buildFlags();
    this.buildPads();
    this.buildBoulders();
    this.lampP = [];
    const L = this.park.lamps || [];
    if (L.length) {
      const pole = [],
        head = [];
      for (const [x, z] of L) {
        const y = this.base(x, z),
          h = this.park.stairRails ? 5.4 : 9;
        this.lampP.push(new T.Vector3(x - Math.sign(x) * 0.9, y + h - 0.35, z));
        const sx = -Math.sign(x) || 1,
          big = !this.park.stairRails;
        pole.push(new T.CylinderGeometry(big ? 0.09 : 0.06, big ? 0.16 : 0.1, h + 1, 10).translate(x, y + h / 2 - 0.5, z));
        if (big) {
          pole.push(
            new T.BoxGeometry(0.1, 0.1, 2.7).translate(x + sx * 0.12, y + h, z),
            new T.BoxGeometry(0.1, 0.1, 2.7).translate(x + sx * 0.12, y + h - 0.62, z),
          );
          for (const e of [0, 1])
            for (let i = 0; i < 4; i++) {
              const q = new T.BoxGeometry(0.16, 0.44, 0.52)
                .rotateZ(-sx * 0.45)
                .translate(x + sx * 0.3, y + h - e * 0.62, z - 0.99 + i * 0.66);
              head.push(q);
            }
          pole.push(new T.BoxGeometry(0.5, 0.8, 0.4).translate(x, y + 1.1, z));
        } else {
          pole.push(new T.BoxGeometry(1.3, 0.08, 0.08).translate(x + sx * 0.55, y + h, z));
          head.push(new T.BoxGeometry(0.7, 0.12, 0.4).translate(x + sx * 0.9, y + h - 0.08, z));
        }
      }
      const mg = (G) => {
        const p = [],
          n = [],
          i = [];
        for (const g of G) {
          const o = p.length / 3;
          p.push(...g.attributes.position.array);
          n.push(...g.attributes.normal.array);
          for (const k of g.index.array) i.push(k + o);
        }
        const g = new T.BufferGeometry();
        g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
        g.setAttribute("normal", new T.Float32BufferAttribute(n, 3));
        g.setIndex(i);
        return g;
      };
      const a = new T.Mesh(mg(pole), fx(new T.MeshStandardMaterial({ color: 0x2a2d31, metalness: 0.6, roughness: 0.5 })));
      a.castShadow = true;
      const b = (this.lampH = new T.Mesh(
        mg(head),
        fx(new T.MeshStandardMaterial({ color: 0x888888, emissive: 0xffd9a0, emissiveIntensity: 0 })),
      ));
      for (const o of [a, b]) {
        o.frustumCulled = false;
        this.g.add(o);
      }
    } else this.lampH = null;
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
        P[k + 1] = h[a] - y0;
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
  // ---------- forest ----------
  initTrees(renderer) {
    const mk = () => {
        const c = document.createElement("canvas");
        c.width = c.height = 256;
        return c;
      },
      c = mk(),
      x = c.getContext("2d");
    x.lineCap = "round";
    const rr = (() => {
      let s = 77;
      return () => (s = (s * 16807) % 2147483647) / 2147483647;
    })();
    const needle = (px, py, a, l, g) => {
      x.strokeStyle = `rgb(${18 + g * 26},${34 + g * 38},${26 + g * 22})`;
      x.lineWidth = 1.7;
      x.beginPath();
      x.moveTo(px, py);
      x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l);
      x.stroke();
    };
    const twig = (px, py, a, l) => {
      x.strokeStyle = "#2b2118";
      x.lineWidth = 2;
      x.beginPath();
      x.moveTo(px, py);
      x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l);
      x.stroke();
      for (let t = 0; t < l; t += 1.5) {
        const u = px + Math.cos(a) * t,
          v = py + Math.sin(a) * t;
        for (const s of [-1, 1]) needle(u, v, a + s * (0.75 + rr() * 0.4), 7 + rr() * 6, rr());
      }
    };
    x.strokeStyle = "#33261a";
    x.lineWidth = 5;
    x.beginPath();
    x.moveTo(128, 254);
    x.lineTo(128, 16);
    x.stroke();
    for (let y = 246; y > 14; y -= 11)
      for (const s of [-1, 1]) {
        const l = Math.min(112, (y + 8) * 0.62) * (0.75 + rr() * 0.3) * (y > 215 ? 0.6 : 1);
        twig(128, y, -Math.PI / 2 + s * (0.95 + rr() * 0.15), l);
      }
    x.globalCompositeOperation = "source-atop";
    for (let i = 0; i < 420; i++) {
      const u = rr() * 256,
        v = rr() * 256,
        r = 4 + rr() * 13,
        g = x.createRadialGradient(u, v, 0, u, v, r);
      g.addColorStop(0, `rgba(236,243,250,${0.55 + rr() * 0.4})`);
      g.addColorStop(1, "rgba(236,243,250,0)");
      x.fillStyle = g;
      x.fillRect(u - r, v - r, 2 * r, 2 * r);
    }
    const tx = new T.CanvasTexture(c);
    tx.colorSpace = T.SRGBColorSpace;
    tx.anisotropy = 8;
    const P = [],
      Nn = [],
      UV = [],
      C = [],
      I = [];
    const quad = (a, b, c, d, n, uv, col) => {
      const o = P.length / 3;
      for (const p of [a, b, c, d]) P.push(p.x, p.y, p.z);
      for (let i = 0; i < 4; i++) {
        Nn.push(n[i].x, n[i].y, n[i].z);
        C.push(...col);
      }
      UV.push(...uv);
      I.push(o, o + 1, o + 2, o + 2, o + 1, o + 3);
    };
    const V = (x, y, z) => new T.Vector3(x, y, z); // unit tree, 1 tall
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * 6.283,
        b = ((i + 1) / 6) * 6.283,
        r = 0.0135;
      quad(
        V(Math.cos(a) * r, -0.08, Math.sin(a) * r),
        V(Math.cos(b) * r, -0.08, Math.sin(b) * r),
        V(Math.cos(a) * 0.003, 0.96, Math.sin(a) * 0.003),
        V(Math.cos(b) * 0.003, 0.96, Math.sin(b) * 0.003),
        [
          V(Math.cos(a), 0, Math.sin(a)),
          V(Math.cos(b), 0, Math.sin(b)),
          V(Math.cos(a), 0, Math.sin(a)),
          V(Math.cos(b), 0, Math.sin(b)),
        ],
        [0.49, 0.02, 0.51, 0.02, 0.49, 0.5, 0.51, 0.5],
        [0.45, 0.33, 0.25],
      );
    }
    const lv = 19;
    for (let k = 0; k < lv; k++) {
      const t = k / (lv - 1),
        y = 0.11 + t * 0.845 + (rr() - 0.5) * 0.02,
        len = (0.185 * Math.pow(1 - t, 0.72) * (t < 0.12 ? 0.72 : 1) + 0.02) * (0.62 + rr() * 0.62),
        nb = Math.round(6.4 - t * 2 + rr() * 1.4);
      for (let b = 0; b < nb; b++) {
        const a = ((b + rr() * 0.5) / nb) * 6.283 + k * 2.4,
          dx = Math.cos(a),
          dz = Math.sin(a),
          w = len * 0.5,
          dr = len * (0.55 - t * 0.62 + rr() * 0.12),
          l = len * (0.62 + rr() * 0.72),
          sx = -dz * w,
          sz = dx * w,
          rl = (rr() - 0.5) * 0.03;
        const A = V(dx * 0.004, y, dz * 0.004),
          m = V(dx * l * 0.55, y - dr * 0.35, dz * l * 0.55),
          e = V(dx * l, y - dr, dz * l),
          s = V(sx, rl, sz),
          n0 = V(dx * 0.4, 0.8, dz * 0.4).normalize(),
          n1 = V(dx * 0.75, 0.6, dz * 0.75).normalize(),
          sh = 0.5 + 0.5 * t,
          c0 = [sh * 0.55, sh * 0.55, sh * 0.55],
          hang = V(0, -w * 0.38, 0);
        const row = (p, f) => [
          p.clone().addScaledVector(s, f).add(hang.clone().multiplyScalar(f)),
          p.clone(),
          p.clone().addScaledVector(s, -f).add(hang.clone().multiplyScalar(f)),
        ];
        const r0 = row(A, 0.8),
          r1 = row(m, 1),
          r2 = row(e, 0.9);
        const o = P.length / 3;
        [
          [r0, 0, n0, c0],
          [r1, 0.5, n1, [0.85 * sh + 0.15, 0.85 * sh + 0.15, 0.85 * sh + 0.15]],
          [r2, 1, n1, [1.15, 1.15, 1.15]],
        ].forEach(([r, v, n, cc]) =>
          r.forEach((p, q) => {
            P.push(p.x, p.y, p.z);
            Nn.push(n.x, n.y, n.z);
            UV.push(q / 2, v);
            C.push(...cc);
          }),
        );
        for (let i = 0; i < 2; i++)
          for (let j = 0; j < 2; j++) {
            const q = o + i * 3 + j;
            I.push(q, q + 3, q + 1, q + 1, q + 3, q + 4);
          }
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(Nn, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(UV, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(C, 3));
    g.setIndex(I);
    // impostor bake
    const W = 256,
      rt = new T.WebGLRenderTarget(W, W * 2, { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter });
    const sc = new T.Scene(),
      bm = new T.MeshBasicMaterial({ map: tx, vertexColors: true, alphaTest: 0.3, side: T.DoubleSide }),
      me = new T.Mesh(g, bm);
    sc.add(me);
    const cam = new T.OrthographicCamera(-0.26, 0.26, 1, -0.02, 0.1, 10);
    cam.position.z = 5;
    const oc = renderer.getClearColor(new T.Color()),
      oa = renderer.getClearAlpha();
    renderer.setClearColor(0x2a3a34, 0);
    renderer.setRenderTarget(rt);
    renderer.clear();
    renderer.render(sc, cam);
    renderer.setRenderTarget(null);
    renderer.setClearColor(oc, oa);
    this.nearMat = fx(
      new T.MeshStandardMaterial({
        alphaToCoverage: !this.q.L?.ssr,
        map: tx,
        vertexColors: true,
        alphaTest: 0.38,
        side: T.DoubleSide,
        roughness: 0.85,
      }),
      (s) => {
        s.vertexShader = s.vertexShader
          .replace("#include <common>", "#include <common>\nuniform float uTime,uWind;")
          .replace(
            "#include <begin_vertex>",
            "#include <begin_vertex>\n{vec3 ip=instanceMatrix[3].xyz;float w=sin(uTime*1.3+ip.x*.1+ip.z*.07)+.4*sin(uTime*3.1+position.y*9.+ip.x);transformed.x+=w*position.y*position.y*.012*uWind;}",
          )
          .replace("#include <project_vertex>", "#include <project_vertex>");
        s.fragmentShader = s.fragmentShader
          .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal=normalize(vNormal);")
          .replace(
            "#include <clipping_planes_fragment>",
            "{float ld=smoothstep(uNear-14.,uNear,length(vFogV.xz));if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))<ld)discard;}",
          )
          .replace("#include <common>", "#include <common>\nuniform float uNear;");
      },
    );
    this.near = new T.InstancedMesh(g, this.nearMat, this.q.near);
    this.near.castShadow = true;
    this.near.receiveShadow = true;
    this.near.frustumCulled = false;
    this.near.userData.keep = 1;
    this.near.customDepthMaterial = new T.MeshDepthMaterial({
      depthPacking: T.RGBADepthPacking,
      map: tx,
      alphaTest: 0.38,
      side: T.DoubleSide,
    });
    const pg = new T.PlaneGeometry(1, 1, 1, 1);
    this.pg = pg;
    this.bbMat = fx(
      new T.MeshStandardMaterial({
        alphaToCoverage: !this.q.L?.ssr,
        map: rt.texture,
        alphaTest: 0.33,
        roughness: 0.9,
        side: T.DoubleSide,
      }),
      (s) => {
        s.vertexShader = s.vertexShader
          .replace(
            "#include <common>",
            "#include <common>\nattribute vec4 ins;uniform float uNear;uniform sampler2D uMask;uniform float uS;varying float vB;",
          )
          .replace(
            "#include <beginnormal_vertex>",
            "vec3 toC=normalize(vec3(cameraPosition.x-ins.x,0.,cameraPosition.z-ins.z));vec3 rt=vec3(toC.z,0.,-toC.x);vec3 objectNormal=normalize(toC*.55+vec3(0.,.55,0.)+rt*position.x*1.7);",
          )
          .replace(
            "#include <begin_vertex>",
            "float td=distance(cameraPosition.xz,ins.xz);vec3 transformed=td<uNear-16.?vec3(0.,-1e5,0.):ins.xyz+(rt*position.x*.52+vec3(0.,position.y*1.02+.49,0.))*ins.w;vB=texture2D(uMask,ins.xz/uS+.5).a;",
          );
        s.fragmentShader = s.fragmentShader
          .replace("#include <common>", "#include <common>\nvarying float vB;uniform float uNear;")
          .replace(
            "#include <clipping_planes_fragment>",
            "{float ld=smoothstep(uNear-14.,uNear,length(vFogV.xz));if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>=ld)discard;}",
          )
          .replace(
            "#include <lights_fragment_end>",
            "#include <lights_fragment_end>\nreflectedLight.directDiffuse*=vB*(.45+.55*vMapUv.y);reflectedLight.indirectDiffuse*=.6+.4*vMapUv.y;reflectedLight.directSpecular*=0.;",
          );
      },
    );
    this.bbD = new T.MeshDepthMaterial({
      depthPacking: T.RGBADepthPacking,
      map: rt.texture,
      alphaTest: 0.33,
      side: T.DoubleSide,
    });
    this.bbD.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U);
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec4 ins;uniform vec3 uRid,uSun;uniform float uNear;")
        .replace(
          "#include <begin_vertex>",
          "vec3 toC=normalize(vec3(uSun.x,0.,uSun.z));vec3 rt=vec3(toC.z,0.,-toC.x);vec3 transformed=distance(uRid.xz,ins.xz)<36.?vec3(0.,-1e5,0.):ins.xyz+(rt*position.x*.52+vec3(0.,position.y*1.02+.49,0.))*ins.w;",
        );
    };
    this.nearPos = new T.Vector3(1e9, 0, 0);
  }
  cell(i, j) {
    const k = i * 64 + j;
    let c = this.cells.get(k);
    if (c) return c;
    const s = 128,
      x0 = -this.hd + i * s,
      z0 = -this.hd + j * s,
      st = this.q.tstep,
      n = Math.floor(s / st),
      a = [];
    let hi = -1e9,
      lo = 1e9;
    for (let q = 0; q < n; q++)
      for (let p = 0; p < n; p++) {
        const gi = i * n + p,
          gj = j * n + q,
          x = x0 + (p + 0.15 + rnd(gi, gj, 1) * 0.7) * st,
          z = z0 + (q + 0.15 + rnd(gi, gj, 2) * 0.7) * st,
          f = this.samp(this.mf, x, z);
        if (f < 0.1 || rnd(gi, gj, 3) > f * (0.35 + 0.75 * vn(x / 34, z / 34))) continue;
        const N = this.N,
          ci = cl((((x + this.hd) / this.S) * N) | 0, 0, N - 1),
          cj = cl((((z + this.hd) / this.S) * N) | 0, 0, N - 1);
        if (this.clr[cj * N + ci] || this.mp[cj * N + ci] > 60) continue;
        const g = this.grad(x, z);
        if (g[0] * g[0] + g[1] * g[1] > 1.3) continue;
        const h = this.base(x, z);
        const al = cl((U.uTreeY.value - h) / 220 + 0.35, 0.35, 1);
        a.push(x, h - 0.15, z, (6 + rnd(gi, gj, 4) ** 1.5 * 13) * al);
        hi = Math.max(hi, h);
        lo = Math.min(lo, h);
      }
    c = { a: new Float32Array(a), n: a.length / 4, mesh: null };
    if (c.n) {
      const g = new T.InstancedBufferGeometry();
      g.index = this.pg.index;
      g.setAttribute("position", this.pg.attributes.position);
      g.setAttribute("normal", this.pg.attributes.normal);
      g.setAttribute("uv", this.pg.attributes.uv);
      g.setAttribute("ins", new T.InstancedBufferAttribute(c.a, 4));
      g.instanceCount = c.n;
      g.boundingSphere = new T.Sphere(new T.Vector3(x0 + 64, (hi + lo) / 2 + 8, z0 + 64), 100 + (hi - lo) / 2);
      const m = new T.Mesh(g, this.bbMat);
      m.receiveShadow = false;
      m.castShadow = true;
      m.customDepthMaterial = this.bbD;
      m.matrixAutoUpdate = false;
      this.g.add(m);
      c.mesh = m;
    }
    this.cells.set(k, c);
    return c;
  }
  updateTrees(c) {
    if (!this.near) return;
    if (!this.near.parent) this.g.add(this.near);
    const R = this.q.far,
      s = 128,
      n = this.S / s,
      ci = (c.x + this.hd) / s,
      cj = (c.z + this.hd) / s,
      r = Math.ceil(R / s);
    let made = 0;
    const lim = this.boot ? 1e9 : 2;
    const cand = [];
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const d = Math.hypot(i + 0.5 - ci, j + 0.5 - cj) * s,
          k = i * 64 + j;
        let q = this.cells.get(k);
        if (d < R) {
          if (!q) cand.push([d, i, j]);
          else if (q.mesh) {
            q.mesh.visible = true;
            q.mesh.geometry.instanceCount = d > 700 ? Math.ceil(q.n * 0.6) : q.n;
          }
        } else if (q?.mesh) q.mesh.visible = false;
      }
    cand.sort((a, b) => a[0] - b[0]);
    for (const [, i, j] of cand) {
      if (made++ >= lim) break;
      this.cell(i, j);
    }
    if (this.nearPos.distanceTo(c) > 6 || made) {
      this.nearPos.copy(c);
      const L = [],
        NR = U.uNear.value + 7;
      for (let j = Math.floor(cj - 1); j <= cj + 1; j++)
        for (let i = Math.floor(ci - 1); i <= ci + 1; i++) {
          if (i < 0 || j < 0 || i >= n || j >= n) continue;
          const q = this.cells.get(i * 64 + j);
          if (!q) continue;
          for (let k = 0; k < q.n; k++) {
            const d = Math.hypot(q.a[k * 4] - c.x, q.a[k * 4 + 2] - c.z);
            if (d < NR) L.push([d, q.a, k * 4]);
          }
        }
      L.sort((a, b) => a[0] - b[0]);
      const m = new T.Matrix4(),
        q = new T.Quaternion(),
        Y = new T.Vector3(0, 1, 0),
        p = new T.Vector3(),
        sc = new T.Vector3();
      const N = Math.min(L.length, this.q.near);
      for (let k = 0; k < N; k++) {
        const [, a, o] = L[k],
          w = a[o + 3];
        q.setFromAxisAngle(Y, a[o] * 7.3);
        m.compose(p.set(a[o], a[o + 1], a[o + 2]), q, sc.set(w * 1.05, w, w * 1.05));
        this.near.setMatrixAt(k, m);
      }
      this.near.count = N;
      this.near.instanceMatrix.needsUpdate = true;
    }
  }
  hitTree(x, y, z, r) {
    const i = Math.floor((x + this.hd) / 128),
      j = Math.floor((z + this.hd) / 128);
    for (let a = i - 1; a <= i + 1; a++)
      for (let b = j - 1; b <= j + 1; b++) {
        const c = this.cells.get(a * 64 + b);
        if (!c || a < 0 || b < 0) continue;
        const q = c.a;
        for (let k = 0; k < q.length; k += 4) {
          const dx = q[k] - x,
            dz = q[k + 2] - z;
          if (dx * dx + dz * dz < r * r && y < q[k + 1] + q[k + 3] * 0.75) return [dx, dz];
        }
      }
    return null;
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
  // ---------- real building footprints ----------
  buildVillage() {
    const P = [],
      Nn = [],
      C = [],
      UV = [],
      I = [];
    const col = (h) => new T.Color(h).toArray(),
      wood = [0x6b4426, 0x7d5230, 0x4c3220, 0x8a6a4a, 0xcfc4b2, 0xb8aa98].map(col),
      snow = [0.93, 0.95, 0.98];
    const quad = (p, c, uw, uh) => {
      const o = P.length / 3,
        a = new T.Vector3(...p[1]).sub(new T.Vector3(...p[0])),
        b = new T.Vector3(...p[3]).sub(new T.Vector3(...p[0])),
        n = a.cross(b).normalize();
      for (const q of p) {
        P.push(...q);
        Nn.push(n.x, n.y, n.z);
        C.push(...c);
      }
      UV.push(0, 0, uw, 0, uw, uh, 0, uh);
      I.push(o, o + 1, o + 2, o, o + 2, o + 3);
    };
    this.b.forEach((b, i) => {
      let [x, z, w, d, a, h] = b;
      if (!h) h = Math.min(w, d) > 25 ? 10 : 6.5;
      const c = Math.cos(a),
        s = Math.sin(a),
        pt = (u, v, y) => [x + u * c - v * s, y, z + u * s + v * c];
      let lo = 1e9,
        hi = -1e9;
      for (const [u, v] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ]) {
        const q = pt((u * w) / 2, (v * d) / 2, 0),
          g = this.base(q[0], q[2]);
        lo = Math.min(lo, g);
        hi = Math.max(hi, g);
      }
      const y0 = lo - 1,
        y1 = Math.max(lo + h, hi + 2.6),
        k = wood[Math.floor(rnd(i, 3) * 6)],
        hw = w / 2,
        hd = d / 2,
        lng = w >= d,
        rh = Math.min((lng ? d : w) * 0.28, 6);
      b.top = y1 + rh;
      const H = y1 - y0;
      const A = pt(-hw, -hd, y0),
        B = pt(hw, -hd, y0),
        D = pt(hw, hd, y0),
        E = pt(-hw, hd, y0),
        up = (q) => [q[0], y1, q[2]];
      quad([B, A, up(A), up(B)], k, w, H);
      quad([D, B, up(B), up(D)], k, d, H);
      quad([E, D, up(D), up(E)], k, w, H);
      quad([A, E, up(E), up(A)], k, d, H);
      const o = 0.9,
        ye = y1 - 0.25,
        yt = y1 + rh,
        th = 0.45;
      const rf = (e, cc) => {
        const q = (u, v, y) => pt(u, v, y + e);
        if (lng) {
          const L = hw + o,
            W = hd + o;
          quad([q(L, -W, ye), q(-L, -W, ye), q(-L, 0, yt), q(L, 0, yt)], cc, 0, 0);
          quad([q(-L, W, ye), q(L, W, ye), q(L, 0, yt), q(-L, 0, yt)], cc, 0, 0);
        } else {
          const L = hd + o,
            W = hw + o;
          quad([q(-W, -L, ye), q(-W, L, ye), q(0, L, yt), q(0, -L, yt)], cc, 0, 0);
          quad([q(W, L, ye), q(W, -L, ye), q(0, -L, yt), q(0, L, yt)], cc, 0, 0);
        }
      };
      rf(0, [0.13, 0.1, 0.08]);
      rf(th, snow);
      const tri = (p, q, r, cc) => {
        quad([p, q, r, r], cc, 0, 0);
      };
      if (lng)
        for (const s2 of [-1, 1]) {
          const p = pt(s2 * hw, -hd, y1),
            q = pt(s2 * hw, hd, y1),
            r = pt(s2 * hw, 0, yt);
          s2 > 0 ? tri(q, p, r, k) : tri(p, q, r, k);
        }
      else
        for (const s2 of [-1, 1]) {
          const p = pt(-hw, s2 * hd, y1),
            q = pt(hw, s2 * hd, y1),
            r = pt(0, s2 * hd, yt);
          s2 > 0 ? tri(p, q, r, k) : tri(q, p, r, k);
        }
      // eave thickness of snow
      if (lng)
        for (const s2 of [-1, 1]) {
          const p = pt(-hw - o, s2 * (hd + o), ye),
            q = pt(hw + o, s2 * (hd + o), ye);
          const u = (v) => [v[0], v[1] + th, v[2]];
          s2 > 0 ? quad([p, q, u(q), u(p)], snow, 0, 0) : quad([q, p, u(p), u(q)], snow, 0, 0);
        }
      else
        for (const s2 of [-1, 1]) {
          const p = pt(s2 * (hw + o), -hd - o, ye),
            q = pt(s2 * (hw + o), hd + o, ye);
          const u = (v) => [v[0], v[1] + th, v[2]];
          s2 > 0 ? quad([q, p, u(p), u(q)], snow, 0, 0) : quad([p, q, u(q), u(p)], snow, 0, 0);
        }
    });
    if (!P.length) return;
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(Nn, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(C, 3));
    g.setAttribute("wuv", new T.Float32BufferAttribute(UV, 2));
    g.setIndex(I);
    const m = fx(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: T.DoubleSide }), (s) => {
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec2 wuv;varying vec2 vQ;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvQ=wuv;");
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vQ;uniform float uNight;")
        .replace(
          "#include <emissivemap_fragment>",
          "#include <emissivemap_fragment>\nif(vQ.x>0.){diffuseColor.rgb*=.78+.3*step(.12,fract(vQ.y*4.5));vec2 c=vec2(vQ.x/2.6,(vQ.y-1.3)/2.7),f=fract(c),id=floor(c);float w=step(.28,f.x)*step(f.x,.72)*step(.3,f.y)*step(f.y,.76)*step(0.,c.y);float fr=step(.22,f.x)*step(f.x,.78)*step(.25,f.y)*step(f.y,.81)*step(0.,c.y)-w;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8),fr);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.045,.06),w);roughnessFactor=mix(roughnessFactor,.08,w);totalEmissiveRadiance+=w*vec3(1.,.55,.2)*step(.45,fract(sin(dot(id,vec2(12.9,78.2)))*437.))*uNight*2.2;}",
        );
    });
    const o = new T.Mesh(g, m);
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
    this.g.add(o);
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
    const steel = fx(new T.MeshStandardMaterial({ color: 0x7d858c, metalness: 0.7, roughness: 0.45 })),
      pole = new T.InstancedMesh(new T.CylinderGeometry(0.28, 0.45, 1, 10), steel, tw.length * 2),
      arm = new T.InstancedMesh(new T.BoxGeometry(5.4, 0.35, 0.5), steel, tw.length),
      m = new T.Matrix4(),
      q = new T.Quaternion(),
      Y = new T.Vector3(0, 1, 0);
    tw.forEach((t, i) => {
      q.setFromAxisAngle(Y, t[4]);
      for (const e of [0, 1]) {
        const o = t[5] ? (e ? 2.55 : -2.55) : 0,
          k = t[5] ? 0.5 : 1;
        m.compose(
          new T.Vector3(t[0] + Math.cos(t[4]) * o, t[1] + t[3] / 2 - 1 + (e && !t[5] ? -500 : 0), t[2] - Math.sin(t[4]) * o),
          q,
          new T.Vector3(k, t[3] + 2.4, k),
        );
        pole.setMatrixAt(i * 2 + e, m);
      }
      m.compose(new T.Vector3(t[0], t[1] + t[3] + 0.2, t[2]), q, new T.Vector3(1, 1, 1));
      arm.setMatrixAt(i, m);
    });
    for (const o of [pole, arm]) {
      o.frustumCulled = false;
      o.castShadow = true;
      this.g.add(o);
    }
    this.towers = tw;
    const lg = new T.BufferGeometry();
    lg.setAttribute("position", new T.Float32BufferAttribute(line, 3));
    const lm = new T.LineSegments(lg, fx(new T.LineBasicMaterial({ color: 0x1a1d20 })));
    lm.frustumCulled = false;
    this.g.add(lm);
    const mg = (list) => {
        const P = [],
          N = [],
          C = [],
          I = [];
        for (const [g, c] of list) {
          const o = P.length / 3,
            k = new T.Color(c);
          P.push(...g.attributes.position.array);
          N.push(...g.attributes.normal.array);
          for (let i = 0; i < g.attributes.position.count; i++) C.push(k.r, k.g, k.b);
          for (const i of g.index.array) I.push(i + o);
        }
        const g = new T.BufferGeometry();
        g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
        g.setAttribute("normal", new T.Float32BufferAttribute(N, 3));
        g.setAttribute("color", new T.Float32BufferAttribute(C, 3));
        g.setIndex(I);
        return g;
      },
      bx = (w, h, d, x, y, z) => new T.BoxGeometry(w, h, d).translate(x, y, z);
    const cab = mg([
        [bx(0.08, 1.9, 0.08, 0, -0.95, 0), 0x333333],
        [bx(1.75, 0.75, 1.9, 0, -3.35, 0), 0xc4281c],
        [bx(1.7, 1.0, 1.85, 0, -2.5, 0), 0x0c1418],
        [bx(1.8, 0.14, 1.95, 0, -1.95, 0), 0xe9eef2],
      ]),
      ch = mg([
        [bx(0.09, 1.35, 0.09, 0, -0.7, 0), 0x8a9096],
        [bx(0.34, 0.3, 0.26, 0, -0.08, 0), 0x5d6368],
        [bx(2.5, 0.1, 0.1, 0, -1.38, -0.02), 0x8a9096],
        [bx(0.08, 1.35, 0.08, -1.22, -2.0, -0.05), 0x8a9096],
        [bx(0.08, 1.35, 0.08, 1.22, -2.0, -0.05), 0x8a9096],
        [bx(2.4, 0.1, 0.52, 0, -2.62, 0.1), 0x16181c],
        [bx(2.4, 0.62, 0.09, 0, -2.24, -0.17), 0x16181c],
        [bx(2.5, 0.06, 0.06, 0, -2.3, 0.42), 0x8a9096],
        [bx(0.06, 0.06, 0.62, -1.22, -2.3, 0.12), 0x8a9096],
        [bx(0.06, 0.06, 0.62, 1.22, -2.3, 0.12), 0x8a9096],
        [bx(0.05, 0.62, 0.05, 0, -2.66, 0.5), 0x8a9096],
        [bx(1.5, 0.05, 0.05, 0, -2.98, 0.52), 0x8a9096],
      ]);
    const cm = fx(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.2 }));
    if (this.tl.length) {
      this.tb = new T.InstancedMesh(
        mg([
          [bx(0.05, 3.6, 0.05, 0, -1.8, 0), 0xe8b400],
          [bx(0.26, 0.34, 0.26, 0, -0.25, 0), 0x202225],
          [bx(1.15, 0.07, 0.07, 0, -3.6, 0), 0x202225],
        ]),
        cm,
        this.tl.reduce((a, l) => a + l.n * 2, 0),
      );
      this.tb.frustumCulled = false;
      this.tb.castShadow = true;
      this.g.add(this.tb);
    }
    let nc = 0,
      nh = 0;
    for (const l of this.lf) {
      const n = Math.min(70, Math.max(1, Math.floor(l.len / l.gap)));
      l.n = n;
      l.cabin ? (nc += n * 2) : (nh += n * 2);
    }
    this.cab = new T.InstancedMesh(cab, cm, Math.max(1, nc));
    this.chr = new T.InstancedMesh(ch, cm, Math.max(1, nh));
    for (const o of [this.cab, this.chr]) {
      o.frustumCulled = false;
      o.castShadow = true;
      this.g.add(o);
    }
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
