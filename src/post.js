// Half-res lighting pass: ambient occlusion, one-bounce screen GI, contact shadows, volumetric light.
// Full-res resolve: edge-aware upsample plus ray-marched screen-space reflections.
import * as T from "three";
import { Pass, FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";
import { U } from "./world.js";
const VS = "out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";
const COM = `precision highp float;in vec2 u;uniform highp sampler2D tD;uniform sampler2D tC;uniform mat4 P;uniform vec2 uR;
float vz(vec2 q){float d=texture(tD,q).x*2.-1.;return -P[3][2]/(d+P[2][2]);}
vec3 vp(vec2 q,float z){vec2 n=q*2.-1.;return vec3(-z*(n.x+P[2][0])/P[0][0],-z*(n.y+P[2][1])/P[1][1],z);}
vec3 vp(vec2 q){return vp(q,vz(q));}
vec2 pj(vec3 p){vec4 c=P*vec4(p,1.);return c.xy/c.w*.5+.5;}
vec3 nr(vec2 q,vec3 p){vec2 e=1./uR;vec3 a=vp(q+vec2(e.x,0.))-p,b=p-vp(q-vec2(e.x,0.)),c=vp(q+vec2(0.,e.y))-p,d=p-vp(q-vec2(0.,e.y));vec3 x=abs(a.z)<abs(b.z)?a:b,y=abs(c.z)<abs(d.z)?c:d;return normalize(cross(x,y));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`;
export class LightPass extends Pass {
  constructor(cam, o) {
    super();
    this.cam = cam;
    this.o = o;
    this.needsSwap = true;
    this.rt = new T.WebGLRenderTarget(4, 4, { count: 2, type: T.HalfFloatType, depthBuffer: false });
    this.black = new T.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
    this.black.needsUpdate = true;
    const un = () => ({
      tD: { value: null },
      tC: { value: null },
      P: { value: new T.Matrix4() },
      uR: { value: new T.Vector2() },
    });
    this.a = new T.ShaderMaterial({
      glslVersion: T.GLSL3,
      depthTest: false,
      depthWrite: false,
      defines: { AO: o.ao, VOL: o.vol },
      uniforms: {
        ...un(),
        ...U,
        VI: { value: new T.Matrix4() },
        sV: { value: new T.Vector3() },
        cam: { value: new T.Vector3() },
        S0: { value: null },
        S1: { value: null },
        M0: { value: new T.Matrix4() },
        M1: { value: new T.Matrix4() },
        uDen: { value: 0.001 },
        uVC: { value: new T.Color() },
      },
      vertexShader: VS,
      fragmentShader:
        COM +
        `
#include <packing>
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform mat4 VI,M0,M1;uniform vec3 sV,cam,uSun,uVC;uniform sampler2D S0,S1,uNoise,uMask;uniform float uDen,uTime,uS;
float sh(sampler2D s,vec3 c){return step(c.z,unpackRGBAToDepth(texture(s,c.xy)));}
float lit(vec3 w){vec3 a=(M0*vec4(w,1.)).xyz;if(all(greaterThan(a,vec3(.01)))&&all(lessThan(a,vec3(.99))))return sh(S0,a);a=(M1*vec4(w,1.)).xyz;if(all(greaterThan(a,vec3(.01)))&&all(lessThan(a,vec3(.99))))return sh(S1,a);return texture(uMask,w.xz/uS+.5).a;}
void main(){float z=vz(u);vec3 p=vp(u,z);float dist=length(p);vec2 px=gl_FragCoord.xy;float j=ign(px);vec3 gi=vec3(0.);float ao=1.,cs=1.;
 if(dist<220.){vec3 n=nr(u,p);float occ=0.;for(int i=0;i<AO;i++){float f=(float(i)+fract(j*7.3+.5))/float(AO),an=(float(i)*2.39996)+j*6.2832;float r=mix(.10,2.6,f*f)*max(1.,dist*.035);vec2 q=u+vec2(cos(an),sin(an))*min(r*P[1][1]*.5/-z,.22)*vec2(uR.y/uR.x,1.);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)continue;vec3 s=vp(q),v=s-p;float d2=dot(v,v),c=max(dot(v,n)/sqrt(d2+1e-5)-.09,0.),fo=1./(1.+d2/(r*r)*1.6);occ+=c*fo;gi+=min(textureLod(tC,q,0.).rgb,vec3(2.5))*c*fo;}
  float k=1.-smoothstep(120.,220.,dist);ao=mix(1.,clamp(1.-occ/float(AO)*2.3,0.,1.),k);gi*=k*2.2/float(AO);
  if(dist<45.){float st=.028*max(1.,dist*.09),t=st*(.4+j);for(int i=0;i<9;i++){vec3 q=p+n*(.02+dist*.004)+sV*t;vec2 s=pj(q);if(s.x<0.||s.y<0.||s.x>1.||s.y>1.)break;float dz=vz(s)-q.z;if(dz>.02+dist*.004&&dz<.05+t*.14){cs=0.;break;}t+=st*(1.+float(i)*.35);}cs=mix(cs,1.,smoothstep(8.,30.,dist));}}
 // volumetric light: march the view ray through the sun's shadow maps
 vec3 rd=(VI*vec4(p/dist,0.)).xyz;float mx=min(dist,620.),g=.62,mu=dot(rd,uSun),ph=(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.28+.10,T0=0.,L=0.;for(int i=0;i<VOL;i++){float a=(float(i)+j)/float(VOL),t1=mx*a*a,dt=mx*2.*a/float(VOL);vec3 w=cam+rd*t1;float dn=.45+1.1*texture(uNoise,w.xz*.006+vec2(uTime*.004,w.y*.01)).x;dn*=uDen*dt;L+=lit(w)*dn*exp(-T0);T0+=dn;}
 o0=vec4(gi,ao);o1=vec4(uVC*L*ph,cs);}`,
    });
    this.b = new T.ShaderMaterial({
      glslVersion: T.GLSL3,
      depthTest: false,
      depthWrite: false,
      defines: { SSR: o.ssr },
      uniforms: { ...un(), t0: { value: null }, t1: { value: null }, hR: { value: new T.Vector2() }, uK: { value: 1 } },
      vertexShader: VS,
      fragmentShader:
        COM +
        `
layout(location=0) out vec4 o;uniform sampler2D t0,t1;uniform vec2 hR;uniform float uK;
void main(){vec4 c=texture(tC,u);float d=texture(tD,u).x,z=vz(u);vec4 a=vec4(0.),b=vec4(0.);float W=0.;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 q=u+(vec2(x,y)-.5)/hR;float w=exp(-abs(vz(q)-z)/(.04-z*.022))+1e-4;a+=texture(t0,q)*w;b+=texture(t1,q)*w;W+=w;}a/=W;b/=W;
 if(d<1.){float l=dot(c.rgb,vec3(.3,.6,.1));c.rgb*=mix(1.,b.a,.55*smoothstep(.10,.5,l)*uK);c.rgb*=mix(a.a,1.,.45*smoothstep(.25,1.1,l));c.rgb+=a.rgb*min(c.rgb*1.4+.02,vec3(1.));
#if SSR>0
  if(c.a>.05&&-z<260.){vec3 p=vp(u,z),n=nr(u,p),v=normalize(p),r=reflect(v,n);float F=c.a*(.30+.70*pow(1.-max(dot(-v,n),0.),4.)),t=.05,s=.05+-z*.006,pt=0.;vec3 hit=vec3(0.);float cf=0.;float j=ign(gl_FragCoord.xy);t+=s*j;for(int i=0;i<SSR;i++){vec3 q=p+r*t;if(q.z>-.1)break;vec2 e=pj(q);if(e.x<0.||e.y<0.||e.x>1.||e.y>1.)break;float D=vz(e),dz=D-q.z;if(dz>0.&&dz<s*2.2+.1){float lo=pt,hi=t;for(int k=0;k<4;k++){float m=(lo+hi)*.5;vec3 h=p+r*m;if(vz(pj(h))>h.z)hi=m;else lo=m;}e=pj(p+r*hi);vec2 g=smoothstep(vec2(0.),vec2(.12),e)*smoothstep(vec2(0.),vec2(.12),1.-e);cf=g.x*g.y;hit=min(textureLod(tC,e,0.).rgb,vec3(6.));break;}pt=t;t+=s;s*=1.22;}c.rgb=mix(c.rgb,hit,clamp(F*cf,0.,.85));}
#endif
 }c.rgb+=b.rgb;o=vec4(max(c.rgb,0.),1.);}`,
    });
    this.q = new FullScreenQuad(this.a);
  }
  setSize(w, h) {
    this.w = w;
    this.h = h;
    const k = this.o.hq ? 0.5 : 0.4;
    this.rt.setSize(Math.max(2, (w * k) | 0), Math.max(2, (h * k) | 0));
  }
  render(R, wb, rb) {
    const c = this.cam,
      A = this.a.uniforms,
      B = this.b.uniforms;
    for (const x of [A, B]) {
      x.tD.value = rb.depthTexture;
      x.tC.value = rb.texture;
      x.P.value.copy(c.projectionMatrix);
    }
    A.uR.value.set(this.rt.width, this.rt.height);
    B.uR.value.set(this.w, this.h);
    B.hR.value.set(this.rt.width, this.rt.height);
    A.VI.value.copy(c.matrixWorld);
    A.cam.value.copy(c.position);
    A.sV.value.copy(U.uSun.value).transformDirection(c.matrixWorldInverse);
    const s = this.lights;
    A.S0.value = s[0].shadow.map?.texture || this.black;
    A.S1.value = s[1].shadow.map?.texture || this.black;
    A.M0.value.copy(s[0].shadow.matrix);
    A.M1.value.copy(s[1].shadow.matrix);
    this.q.material = this.a;
    R.setRenderTarget(this.rt);
    this.q.render(R);
    B.t0.value = this.rt.textures[0];
    B.t1.value = this.rt.textures[1];
    this.q.material = this.b;
    R.setRenderTarget(this.renderToScreen ? null : wb);
    this.q.render(R);
  }
}
