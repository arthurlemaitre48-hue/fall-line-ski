// Snow, rock, sky, tracks and spray. Every surface comes from a scan (web/CREDITS.txt); light comes from the sky photograph.
import * as T from "three";
import { U, fx } from "./world.js";
import SKYD from "./skydata.js";
const cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x),
  ss = (a, b, x) => {
    x = cl((x - a) / (b - a));
    return x * x * (3 - 2 * x);
  };
const skyTex = {};
export async function loadSurfaces() {
  const L = new T.TextureLoader(),
    g = async (n) => {
      const t = await L.loadAsync("tex/" + n);
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.anisotropy = 8;
      t.colorSpace = T.NoColorSpace;
      return t;
    },
    s = async (n) => {
      const t = await L.loadAsync(`tex/sky_${n}.webp`);
      t.wrapS = T.RepeatWrapping;
      t.generateMipmaps = false;
      t.minFilter = T.LinearFilter;
      t.colorSpace = T.NoColorSpace;
      skyTex[n] = t;
    };
  [U.uRA.value, U.uRB.value, U.uSA.value, U.uSW.value, U.uSC.value, U.uCo.value] = await Promise.all([
    ...["rock_a.webp", "rock_b.webp", "snow_soft.webp", "snow_wind.webp", "snow_chop.webp", "snow_cord.webp"].map(g),
    s("day"),
    s("gold"),
    s("night"),
  ]);
}
// ---------- the surface ----------
const LIGHT = `
vec3 shE(vec3 w){vec3 n=vec3(dot(w,uSR),w.y,dot(w,uSF));return max(uSH[0]*.886227+uSH[1]*1.023328*n.y+uSH[2]*1.023328*n.z+uSH[3]*1.023328*n.x+uSH[4]*.858086*n.x*n.y+uSH[5]*.858086*n.y*n.z+uSH[6]*(.743125*n.z*n.z-.247708)+uSH[7]*.858086*n.x*n.z+uSH[8]*.429043*(n.x*n.x-n.y*n.y),vec3(0.));}
`;
const snowPatch = (s) => {
  s.vertexShader = s.vertexShader
    .replace(
      "#include <common>",
      "#include <common>\nvarying vec3 vW;\n#ifdef KICK\nattribute float dye;varying float vDye;\n#endif\n#ifdef TRACK\nattribute vec2 q;varying vec2 vQ;\n#endif",
    )
    .replace(
      "#include <project_vertex>",
      `#include <project_vertex>
#ifdef USE_INSTANCING
vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#else
vW=(modelMatrix*vec4(transformed,1.)).xyz;
#endif
#ifdef KICK
vDye=dye;
#endif
#ifdef TRACK
vQ=q;
#endif`,
    );
  s.fragmentShader =
    "#undef USE_ENVMAP\n#undef ENVMAP_TYPE_CUBE_UV\n" +
    s.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vW;uniform sampler2D uMask,uNrm,uNrmF,uNoise,uRA,uRB,uSA,uSW,uSC,uCo;uniform float uS,uFS,uNight;uniform vec3 uSun,uSunCol,uSR,uSF,uGnd,uSH[9];
#ifdef KICK
varying float vDye;
#endif
#ifdef TRACK
varying vec2 vQ;
#endif
float gBake=1.,gSky=1.,gBo=0.,gAO=1.,gRock=0.;vec3 gW,gB;
${LIGHT}`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
{
 vec3 toC=cameraPosition-vW;float ds=length(toC);vec2 p=vW.xz;
 vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);vec4 m=vec4(0.,0.,0.,1.);float conc=0.;
 #ifdef TRACK
 wn=normalize(cross(dFdx(vW),dFdy(vW)));if(wn.y<0.)wn=-wn;vec3 sx=normalize(dFdx(vW)*dFdx(vQ.x)+dFdy(vW)*dFdy(vQ.x)+vec3(1e-6));
 #endif
 #ifdef FAR
 vec4 nf=texture2D(uNrmF,p/uFS+.5);vec3 bn=vec3(nf.x*2.-1.,0.,nf.z*2.-1.);bn.y=sqrt(max(1.-dot(bn,bn),.02));wn=bn;gBake=nf.y;conc=nf.a*2.-1.;
 #else
 vec2 uv=p/uS+.5;m=texture2D(uMask,uv);vec4 nq=texture2D(uNrm,uv);vec3 bn=vec3(nq.x*2.-1.,0.,nq.z*2.-1.);bn.y=sqrt(max(1.-dot(bn,bn),.02));gSky=nq.a;gBo=nq.y;gBake=m.a;
 #if !defined(KICK)&&!defined(BLD)&&!defined(TRACK)
 wn=normalize(mix(wn,bn,smoothstep(30.,200.,ds)));
 #endif
 #endif
 float piste=smoothstep(.25,.6,m.r);
 #ifdef KICK
 piste=1.;m.b=0.;
 #endif
 #ifdef BLD
 piste=0.;m.b=0.;bn=wn;
 #endif
 #ifndef FAR
 conc=(m.b*2.-1.)*(1.-smoothstep(.02,.25,m.r));
 #endif
 vec4 n1=texture2D(uNoise,p*.0117);
 // settled and wind-packed snow
 vec3 sw=texture2D(uSW,p*.053+n1.xy*.02).xyz;vec3 d3=texture2D(uSW,vec2(p.y,-p.x)*.0061+.37).xyz;vec2 dr=vec2(.5-d3.y,d3.x-.5);vec2 b=(sw.xy-.5)*(.55+.75*n1.y);float cav=sw.z;
 #ifndef FAR
 vec2 q2=vec2(p.x*.7986-p.y*.6018,p.x*.6018+p.y*.7986)*.41;vec3 so=texture2D(uSA,q2).xyz;vec2 bs=so.xy-.5;bs=vec2(bs.x*.7986+bs.y*.6018,-bs.x*.6018+bs.y*.7986);float nr=1.-smoothstep(18.,90.,ds);b+=bs*.85*nr;cav=mix(cav,cav*.45+so.z*.55,nr);
 #endif
 #if !defined(FAR)&&!defined(BLD)
 // the groomer: 5.2 m passes along the hill, each one its own run of the machine
 float tone;float cx=(p.x+1.7*sin(p.y*.0171)+.6*sin(p.y*.049+1.3))/5.2,ci=floor(cx),hs=fract(sin(ci*91.7)*437.58);vec2 cu=vec2(cx,p.y*.0962);
 vec2 dX=dFdx(cu),dY=dFdy(cu);
 float wear=smoothstep(.42,.60,n1.y*.46+d3.z*.16+n1.x*.14+m.b*.7*piste+(hs-.5)*.22-.02);
 float chop=mix(smoothstep(.50,.72,n1.x*.7+n1.y*.35)*.85,wear,piste);
 #ifdef KICK
 wear=.12;chop=0.;
 #endif
 #ifdef TRACK
 wear=1.;chop=0.;
 #endif
 tone=1.;if(piste*(1.-wear)>.02){vec3 co=textureGrad(uCo,cu+vec2(0.,hs*7.31),dX,dY).xyz;float k=piste*(1.-wear*.95),fd=k*(1.-.55*smoothstep(30.,130.,ds));b=mix(b,b*.4,k)+dr*.5*k+(co.xy-.5)*fd*(.75+.5*n1.x);b+=vec2(hs-.5,step(.5,hs)-.5)*.13*k;cav=mix(cav,co.z,k*.75);}
 if(chop>.02){vec2 cq=vec2(p.x*.9903+p.y*.1392,-p.x*.1392+p.y*.9903)*.151;vec3 ch=textureGrad(uSC,cq,dFdx(cq),dFdy(cq)).xyz;b=mix(b,(ch.xy-.5)*1.05+b*.35,chop);cav=mix(cav,ch.z,chop*.8);tone=1.-.085*chop*piste;}
 #endif
 b+=dr*.62;vec3 sc=vec3(.92,.935,.955)*(.74+.44*cav)*(.90+.20*d3.z);float rough=.62,ice=0.;
 #if !defined(FAR)&&!defined(BLD)
 sc*=tone*(1.+(hs-.5)*.07*piste*(1.-wear));
 #endif
 #ifdef KICK
 ice=smoothstep(.35,.95,vDye>0.?0.:cav*0.+n1.y)*.0;
 #endif
 // rock breaks through where it is too steep to hold snow; ledges and couloirs keep it
 float rk=0.,st=mix(wn.y,bn.y,.5);
 #if !defined(KICK)&&!defined(TRACK)
 #ifdef FAR
 float lim=.86;
 #else
 float lim=.90;
 #endif
 if(st<lim&&piste<.9){
  vec3 aw=abs(wn);float wx=smoothstep(.38,.62,aw.x/(aw.x+aw.z+1e-4));
  #ifdef BLD
  vec2 s1=vec2(.31,.31),s2=vec2(1.3,1.3);
  #else
  vec2 s1=vec2(.0052,.0058),s2=vec2(.0219,.0243);
  #endif
  vec2 wp=(n1.xy-.5)*.12;float tl=(texture2D(uNoise,p*.0009).x-.5)*1.5;mat2 tR=mat2(cos(tl),sin(tl),-sin(tl),cos(tl));vec2 ua=vW.zy*s1+wp,ub=vW.xy*s1+wp,va=tR*(vW.zy*s2)+wp*1.7,vb=tR*(vW.xy*s2)+wp*1.7;vec2 ax=dFdx(ua),ay=dFdy(ua),bx=dFdx(ub),by=dFdy(ub),cx1=dFdx(va),cy1=dFdy(va),dx1=dFdx(vb),dy1=dFdy(vb);
  vec3 A,B;if(wx>.5){A=textureGrad(uRB,ua,ax,ay).xyz;B=textureGrad(uRA,va,cx1,cy1).xyz;}else{A=textureGrad(uRB,ub,bx,by).xyz;B=textureGrad(uRA,vb,dx1,dy1).xyz;}
  float fb=1.-smoothstep(900.,4000.,ds);B.xy=(B.xy-.5)*tR+.5;vec2 t1=(A.xy-.5)*2.9,t2=(B.xy-.5)*2.3*(.35+.65*fb);
  vec3 rn=wx>.5?vec3(0.,t1.y+t2.y,t1.x+t2.x):vec3(t1.x+t2.x,t1.y+t2.y,0.);vec3 rw=normalize(wn+rn*.95);
  float lum=A.z*.62+B.z*.38;
  float led=(A.y-.5)*.50+(B.y-.5)*.42+(.45-lum)*.16,hold=st+led+conc*.40+(n1.x-.5)*.20+.16;
  #ifdef FAR
  hold+=.03;
  #endif
  #ifdef BLD
  hold=wn.y*.95-.12+led*.5;
  #endif
  rk=1.-smoothstep(.655,.715,hold);rk*=1.-smoothstep(.2,.7,piste);
  vec3 rc=mix(vec3(.016,.020,.030),vec3(.285,.28,.285),smoothstep(.16,.80,lum));rc=mix(rc,rc*vec3(1.14,1.,.84),smoothstep(.5,.8,n1.y)*.5);
  // powder dusting on rough rock
  rc=mix(rc,vec3(.62,.65,.70),smoothstep(.55,.95,hold+.12)*.30);
  sc=mix(sc*(1.-.10*smoothstep(.80,.66,hold)),rc,rk);rough=mix(rough,.88,rk);gAO=mix(1.,.45+.75*A.z,rk);
  wn=normalize(mix(normalize(wn+vec3(b.x,0.,b.y)*.8),rw,rk));b=vec2(0.);
 }
 #endif
 gRock=rk;
 #ifdef TRACK
 {float x=vQ.x*2.-1.,e=abs(x),lump=n1.z*0.+(so.z-.5);float fl=1.-smoothstep(.34,.50,e),wall=smoothstep(.34,.46,e)*smoothstep(.64,.54,e),berm=smoothstep(.56,.66,e)*smoothstep(1.,.80,e+lump*.25);
  wn=normalize(wn+sx*sign(x)*(-wall*1.25+smoothstep(.70,.95,e)*berm*.95-smoothstep(.74,.60,e)*berm*.35)+vec3(bs.x,0.,bs.y)*(.25+1.6*berm));b=vec2(0.);gAO=1.-.30*fl-.16*wall;sc=vec3(.90,.92,.95);rough=mix(.62,.42,fl);
  diffuseColor.a=clamp(vQ.y,0.,1.)*smoothstep(1.,.84,e+lump*.18)*(1.-smoothstep(90.,170.,ds));}
 #endif
 #ifdef KICK
 sc=mix(sc,vec3(.05,.20,.62),vDye*.8);
 #endif
 #ifdef LAKE
 ice=smoothstep(.50,.62,d3.z*.6+n1.x*.45+sw.z*.12);sc=mix(sc,mix(vec3(.10,.17,.22),vec3(.30,.40,.46),n1.y),ice*.85);b*=1.-.85*ice;rough=mix(rough,.16,ice);
 #endif
 wn=normalize(wn+vec3(b.x,0.,b.y)*(1.-rk));
 diffuseColor.rgb=sc;roughnessFactor=rough;gW=wn;gB=bn;normal=normalize((viewMatrix*vec4(wn,0.)).xyz);
}`,
      )
      .replace(
        "#include <lights_fragment_end>",
        `#include <lights_fragment_end>
{
 reflectedLight.directSpecular*=1.-gRock*.7;
 vec3 alb=diffuseColor.rgb*.31831,Vd=normalize(vW-cameraPosition),sunE=uSunCol*4.;float wr=dot(gW,uSun),lit=clamp(dot(reflectedLight.directDiffuse,vec3(.4))/max(dot(alb*sunE,vec3(.4))*max(wr,.12),1e-4),0.,1.);
 // light that enters the snow leaves it again around the corner, and glows when the sun is behind it
 float sn=1.-gRock;vec3 sss=alb*sunE*gBake*sn*(vec3(1.,.80,.70)*.15*smoothstep(-.45,.25,wr)*(1.-smoothstep(.15,.6,wr))+lit*.40*pow(max(dot(Vd,uSun),0.),5.)*(1.-.6*max(wr,0.)));
 vec3 amb=shE(gW)*gSky*gAO+uGnd*(.5-.5*gW.y)*gAO+uSunCol*gBo*.9;
 reflectedLight.indirectDiffuse=alb*amb+sss;reflectedLight.indirectSpecular=vec3(0.);
}`,
      );
  s.fragmentShader = s.fragmentShader
    .replace("uniform vec3 uSun;uniform vec3 uFogSun;", "")
    .replace("#include <fog_pars_fragment>", T.ShaderChunk.fog_pars_fragment.replace("uniform vec3 uSun;", ""));
};
export const snowMat = (def, more) => {
  const m = new T.MeshStandardMaterial({ roughness: 0.65, metalness: 0 });
  m.defines = { STANDARD: "", SNOWBAKE: 1, ...def };
  return fx(
    m,
    more
      ? (s) => {
          snowPatch(s);
          more(s);
        }
      : snowPatch,
  );
};
// where people ride: run-ins get polished lanes, landings get chopped. On the walls the same channel holds the hollows
export function paintWear(w) {
  const { N, S, M, H, hd } = w,
    A = new Float32Array(N * N),
    B = new Float32Array(N * N),
    R = 5;
  const box = (I, O, s, t) => {
    for (let j = 0; j < N; j++) {
      let a = 0;
      for (let i = -R; i <= R; i++) a += I[j * t + cl(i, 0, N - 1) * s];
      for (let i = 0; i < N; i++) {
        O[j * t + i * s] = a / (2 * R + 1);
        a += I[j * t + Math.min(N - 1, i + R + 1) * s] - I[j * t + Math.max(0, i - R) * s];
      }
    }
  };
  box(H, A, 1, N);
  box(A, B, N, 1);
  for (let i = 0; i < N * N; i++) M[i * 4 + 2] = cl(0.5 + (B[i] - H[i]) * 0.11) * 255;
  for (let i = 0; i < N * N; i++) if (M[i * 4] > 20) M[i * 4 + 2] = 0;
  const c = S / N,
    lane = (x, z, s, c2, len, hw, v) => {
      for (let u = 0; u < len; u += c * 0.7)
        for (let q = -hw; q <= hw; q += c * 0.7) {
          const a = x + s * u + c2 * q,
            b = z + c2 * u - s * q,
            i = ((a + hd) / c) | 0,
            j = ((b + hd) / c) | 0;
          if (i < 1 || j < 1 || i > N - 2 || j > N - 2) continue;
          const k = (j * N + i) * 4;
          if (M[k] > 20)
            M[k + 2] = Math.max(M[k + 2], v * 255 * (1 - 0.5 * Math.abs(q / hw)) * Math.min(1, u / 8 + 0.2, (len - u) / 12));
        }
    };
  for (const f of w.features) {
    lane(f.x - f.s * 55, f.z - f.c * 55, f.s, f.c, 55, 2.4, 0.45);
    lane(f.x + f.s * (f.L + 1), f.z + f.c * (f.L + 1), f.s, f.c, f.big ? 46 : 26, f.w * 0.5 + 1, 0.85);
  }
}
// ---------- sky ----------
const flat = (n) => SKYD[n].sh.flat();
// what each photograph brings with it
export const skyOf = (n) => ({ t0: n, t1: n, tk: 0, sh: flat(n), hz: SKYD[n].hz, hs: SKYD[n].hs });
export const skyMat = () =>
  new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: {
      ...U,
      uT0: { value: null },
      uT1: { value: null },
      uTk: { value: 0 },
      uP0: { value: new T.Vector3() },
      uP1: { value: new T.Vector3() },
      fogColor: { value: new T.Color() },
      uDisc: { value: 1 },
      uDim: { value: 1 },
    },
    vertexShader:
      "varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",
    fragmentShader: `varying vec3 d;uniform sampler2D uT0,uT1;uniform float uTk,uDisc,uDim;uniform vec3 uP0,uP1,uSR,uSF,uSun,uSunCol,uFogSun,fogColor;
vec3 sk(sampler2D t,vec3 p,vec2 a){vec3 s=textureLod(t,vec2(a.x,clamp(1.-(1.5708-(p.y+a.y*(p.z+(1.-p.z-p.y/1.5708)*pow(max(a.y,0.)/1.5708,1.3))))/(1.5708-p.x),.003,.997)),0.).rgb;s*=s;return s/max(1.-s,.03);}
void main(){vec3 v=normalize(d);vec2 a=vec2(atan(dot(v,uSR),dot(v,uSF))/6.28318,asin(clamp(v.y,-1.,1.)));vec3 c=sk(uT0,uP0,a);if(uTk>.004)c=mix(c,sk(uT1,uP1,a),uTk);c*=uDim;
float s=max(dot(v,uSun),0.);c+=uSunCol*uDisc*(smoothstep(.99990,.99996,s)*14.+pow(s,1400.)*1.1);
vec3 f=mix(fogColor,uFogSun,.75*pow(s,6.));c=mix(c,f,smoothstep(.085,-.02,v.y));gl_FragColor=vec4(c,1.);}`,
  });
const rad = Math.PI / 180;
export function setDome(m, s, k = 1) {
  const u = m.uniforms;
  for (const [t, T0, P] of [
    [s.t0, u.uT0, u.uP0],
    [s.t1, u.uT1, u.uP1],
  ]) {
    T0.value = skyTex[t] || null;
    const q = Math.pow(s.el / 90, 1.3),
      lo = SKYD[t].lo * rad;
    // stretch the photograph so its sun stands where the game's sun stands; the night picture starts above its hills
    if (t == "night") P.value.set(lo, lo + 0.07, 1 - (lo + 0.07) / (Math.PI / 2));
    else P.value.set(lo, 0, Math.max(0.12, (SKYD[t].el / s.el - q) / (1 - q)));
  }
  u.uTk.value = s.tk;
  const a = U.uSun.value,
    l = Math.hypot(a.x, a.z) || 1;
  U.uSF.value.set(a.x / l, 0, a.z / l);
  U.uSR.value.set(-a.z / l, 0, a.x / l);
  for (let i = 0; i < 9; i++) U.uSH.value[i].fromArray(s.sh, i * 3).multiplyScalar(k);
}
// ---------- spray ----------
const BL = {
  blending: T.CustomBlending,
  blendEquation: T.AddEquation,
  blendSrc: T.SrcAlphaFactor,
  blendDst: T.OneMinusSrcAlphaFactor,
  blendSrcAlpha: T.ZeroFactor,
  blendDstAlpha: T.OneMinusSrcAlphaFactor,
};
// size picks the kind: under .012 a spark, under .08 a clod, above that a sheet of powder
export class Spray {
  constructor(sc, n) {
    this.n = n;
    this.i = 0;
    this.p = new Float32Array(n * 3);
    this.v = new Float32Array(n * 3);
    this.d = new Float32Array(n * 3);
    const g = (this.g = new T.InstancedBufferGeometry());
    g.setAttribute("position", new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    const at = (a) => new T.InstancedBufferAttribute(a, 3).setUsage(T.DynamicDrawUsage);
    g.setAttribute("ip", at(this.p));
    g.setAttribute("iv", at(this.v));
    g.setAttribute("dat", at(this.d));
    g.instanceCount = n;
    this.m = new T.Mesh(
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
        vertexShader: `attribute vec3 ip,iv,dat;varying vec2 u;varying vec4 k;varying vec3 c;varying vec2 r;uniform vec3 uSun,uSunCol,uAmb;uniform float uLit;
void main(){u=position.xy;float l=dat.x/max(dat.y,.01);if(dat.x<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
float s=dat.z,age=1.-l,pow_=step(.08,s);vec4 q=viewMatrix*vec4(ip+vec3(0.,pow_*s*.35,0.),1.);vec2 v=(viewMatrix*vec4(iv,0.)).xy;float sp=length(v);vec2 a=sp>.05?v/sp:vec2(1.,0.),b=vec2(-a.y,a.x);
float w=s<.012?.012:s<.08?s*.55:s*(.75+age*2.3);float len=s<.012?1.+sp*.9:s<.08?1.+sp*.05:1.+min(sp*.17,1.9)*(1.-age*.5);
q.xy+=(a*u.x*len+b*u.y)*w;gl_Position=projectionMatrix*q;
float h=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453);r=vec2(h*7.,fract(h*57.)*7.);
vec3 e=normalize(ip-cameraPosition);float fs=pow(max(dot(e,uSun),0.),4.);c=uAmb+uSunCol*uLit*(.20+.85*fs);
k=vec4(age,s,min(l*3.,1.)*min(1.,-q.z*.7),len);}`,
        fragmentShader: `varying vec2 u;varying vec4 k;varying vec3 c;varying vec2 r;uniform sampler2D uNoise;
void main(){if(k.y<.012){float a=(1.-abs(u.y))*smoothstep(1.,.2,abs(u.x))*k.z;gl_FragColor=vec4(vec3(9.,3.6,.9),a);return;}
if(k.y<.08){float d=length(u*vec2(1.,1.15))+(texture2D(uNoise,u*.21+r).x-.5)*.9;float a=smoothstep(.92,.55,d);if(a<.02)discard;gl_FragColor=vec4(c*(.80+.25*u.y),a*k.z);return;}
float d=length(u);if(d>1.)discard;vec2 g=u*vec2(.16*k.w,.16)+r;vec4 n=texture2D(uNoise,g);float f=n.x*.62+texture2D(uNoise,g*3.1+.3).y*.38;
float a=smoothstep(.30+.34*k.x,.86,f*.75+(1.-d)*.62-.10)*smoothstep(1.,.35,d);a*=(1.-k.x*k.x)*k.z*.62;if(a<.004)discard;gl_FragColor=vec4(c*(.90+.22*(f-.4)),a);}`,
      }),
    );
    this.m.frustumCulled = false;
    this.m.renderOrder = 6;
    sc.add(this.m);
  }
  emit(x, y, z, vx, vy, vz, l, s) {
    if (s > 0.012 && s < 0.08 && Math.random() < 0.72) s = 0.1 + s * 2.4;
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
    let live = 0;
    for (let k = 0; k < this.n * 3; k += 3) {
      if (this.d[k] <= 0) continue;
      live++;
      this.d[k] -= dt;
      const s = this.d[k + 2],
        big = s > 0.08,
        dr = Math.exp(-(big ? 2.6 : 0.5) * dt);
      this.v[k] *= dr;
      this.v[k + 2] *= dr;
      this.v[k + 1] = this.v[k + 1] * dr - (s > 1 ? -1.5 : big ? 2.1 : 9.2) * dt;
      if (big) this.v[k] += wind * 0.9 * dt;
      this.p[k] += this.v[k] * dt;
      this.p[k + 1] += this.v[k + 1] * dt;
      this.p[k + 2] += this.v[k + 2] * dt;
    }
    this.m.visible = live > 0;
    if (live) for (const a of ["ip", "iv", "dat"]) this.g.attributes[a].needsUpdate = true;
  }
  // the edge throws a curtain: low and wide when the ski slides, thin and high when it bites at speed
  sheet(P, f, s, sp, k, dir, dt) {
    let n = k * dt * 60;
    n = Math.min(10, Math.floor(n) + (Math.random() < n % 1 ? 1 : 0));
    const sl = cl(P.slip / 6 + (P.stop || 0));
    for (let i = 0; i < n; i++) {
      const b = 0.75 - Math.random() * 1.6,
        d = dir || (Math.random() < 0.5 ? 1 : -1),
        q = Math.random(),
        o = (0.35 + 0.65 * q) * sp * (0.1 + 0.2 * sl),
        cr = Math.random() < 0.05 + sl * 0.07;
      this.emit(
        P.pos.x + f.x * b + s.x * d * 0.16,
        P.pos.y + 0.02,
        P.pos.z + f.z * b + s.z * d * 0.16,
        P.vel.x * (0.62 - 0.3 * q) + s.x * d * o,
        P.vel.y * 0.5 + 0.25 + q * Math.min(sp * (0.07 + 0.12 * sl), 3.4),
        P.vel.z * (0.62 - 0.3 * q) + s.z * d * o,
        cr ? 0.5 + q * 0.4 : 0.35 + q * (0.45 + 0.5 * sl),
        cr ? 0.079 * (0.35 + 0.6 * Math.random()) : 0.13 + q * (0.12 + 0.2 * sl),
      );
    }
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
        "uniform vec3 uC,uV;uniform float uTime,uH;varying float a;void main(){vec3 b=vec3(44.,30.,44.);vec3 q=position*b+vec3(uTime*1.7+sin(uTime+position.z*40.)*.5,-uTime*(1.6+position.x*1.4),sin(uTime*.7+position.x*50.)*.6);q=mod(q-uC,b)-b*.5+uC;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uH*.022/-m.z,1.,9.);a=smoothstep(22.,9.,-m.z)*smoothstep(.6,2.2,-m.z);}",
      fragmentShader:
        "varying float a;uniform vec3 uCol;uniform float uA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(uCol,uA*a*.8*smoothstep(1.,.1,d));}",
    }),
  );
  m.frustumCulled = false;
  return m;
}
// ---------- tracks ----------
const tmat = () => {
  const m = snowMat({ TRACK: 1 });
  Object.assign(m, {
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3,
    ...BL,
  });
  m.forceSinglePass = true;
  return m;
};
export class Track {
  constructor(sc, n = 5200) {
    this.n = n;
    this.i = 0;
    this.p = new Float32Array(n * 6);
    this.a = new Float32Array(n * 4);
    const I = [],
      up = new Float32Array(n * 6);
    for (let i = 0; i < n - 1; i++) {
      const a = i * 2;
      I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    for (let i = 0; i < n * 2; i++) up[i * 3 + 1] = 1;
    const g = (this.g = new T.BufferGeometry()),
      P = (this.P = new T.BufferAttribute(this.p, 3).setUsage(T.DynamicDrawUsage)),
      A = (this.A = new T.BufferAttribute(this.a, 2).setUsage(T.DynamicDrawUsage));
    g.setAttribute("position", P);
    g.setAttribute("normal", new T.BufferAttribute(up, 3));
    g.setAttribute("q", A);
    g.setIndex(I);
    this.m = new T.Mesh(g, tmat());
    this.m.frustumCulled = false;
    this.m.receiveShadow = true;
    this.m.renderOrder = 1;
    sc.add(this.m);
  }
  up(i, n) {
    this.P.addUpdateRange(i * 6, n * 6);
    this.A.addUpdateRange(i * 4, n * 4);
    this.P.needsUpdate = this.A.needsUpdate = true;
  }
  push(x, y, z, sx, sy, sz, al) {
    const i = this.i,
      k = i * 6,
      j = (i + 1) % this.n,
      e = (i + 2) % this.n;
    this.p.set([x + sx, y + sy, z + sz, x - sx, y - sy, z - sz], k);
    this.a.set([0, al, 1, al], i * 4);
    // the pen always ends in two clear points, so it never joins up with its own oldest mark
    this.p.set(this.p.subarray(k, k + 6), j * 6);
    this.a.set([0, 0, 1, 0], j * 4);
    this.a[e * 4 + 1] = this.a[e * 4 + 3] = 0;
    this.up(i, 1);
    this.up(j, 1);
    this.up(e, 1);
    this.i = j == this.n - 1 ? 0 : j;
  }
  // w is half the groove; the ribbon is wider so the pushed-up edges fit on it
  add(x, y, z, sx, sy, sz, w, al) {
    if (this.map != U.uMask.value) {
      this.map = U.uMask.value;
      this.reset(1);
    }
    const l = this.l;
    w *= 2.1;
    if (l && Math.hypot(x - l[0], y - l[1], z - l[2]) > 2.5) {
      this.push(l[0], l[1], l[2], 0, 0, 0, 0);
      this.push(x, y, z, 0, 0, 0, 0);
    }
    this.push(x, y, z, sx * w, sy * w, sz * w, al);
    this.l = [x, y, z];
  }
  // a fresh start lifts the pen; what was carved stays carved until the map changes
  reset(all) {
    if (!all) return;
    this.a.fill(0);
    this.p.fill(0);
    this.A.clearUpdateRanges();
    this.P.clearUpdateRanges();
    this.A.needsUpdate = this.P.needsUpdate = true;
    this.i = 0;
    this.l = null;
  }
}
