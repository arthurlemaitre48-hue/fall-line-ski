// Low-res pass: ambient occlusion and contact shadows. Full-res resolve: four depth-aware taps.
import * as T from "three";
import { Pass, FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";
import { U } from "./world.js";
const VS = "out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";
const COM = `precision highp float;in vec2 u;uniform highp sampler2D tD;uniform mat4 P;uniform vec2 uR;
float vz(vec2 q){float d=textureLod(tD,q,0.).x*2.-1.;return -P[3][2]/(d+P[2][2]);}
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
    this.rt = new T.WebGLRenderTarget(4, 4, { depthBuffer: false });
    const un = () => ({ tD: { value: null }, P: { value: new T.Matrix4() }, uR: { value: new T.Vector2() } });
    this.a = new T.ShaderMaterial({
      glslVersion: T.GLSL3,
      depthTest: false,
      depthWrite: false,
      defines: { AO: o.ao },
      uniforms: { ...un(), sV: { value: new T.Vector3() } },
      vertexShader: VS,
      fragmentShader:
        COM +
        `
layout(location=0) out vec4 o0;uniform vec3 sV;
void main(){float z=vz(u);vec3 p=vp(u,z);float dist=length(p),j=ign(gl_FragCoord.xy),ao=1.,cs=1.;
 if(dist<140.){vec3 n=nr(u,p);float occ=0.;for(int i=0;i<AO;i++){float f=(float(i)+fract(j*7.3+.5))/float(AO),an=float(i)*2.39996+j*6.2832,r=mix(.08,1.7,f*f)*max(1.,dist*.03);vec2 q=u+vec2(cos(an),sin(an))*min(r*P[1][1]*.5/-z,.2)*vec2(uR.y/uR.x,1.);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)continue;vec3 v=vp(q)-p;float d2=dot(v,v);occ+=max(dot(v,n)/sqrt(d2+1e-5)-.12,0.)/(1.+d2/(r*r)*1.6);}
  ao=mix(1.,clamp(1.-occ/float(AO)*2.1,0.,1.),1.-smoothstep(70.,140.,dist));
  if(dist<26.){float st=.022*max(1.,dist*.09),t=st*(.4+j);for(int i=0;i<8;i++){vec3 q=p+n*(.015+dist*.004)+sV*t;vec2 s=pj(q);if(s.x<0.||s.y<0.||s.x>1.||s.y>1.)break;float dz=vz(s)-q.z;if(dz>.015+dist*.004&&dz<.05+t*.14){cs=0.;break;}t+=st*(1.+float(i)*.35);}cs=mix(cs,1.,smoothstep(8.,24.,dist));}}
 o0=vec4(ao,cs,0.,1.);}`,
    });
    this.b = new T.ShaderMaterial({
      glslVersion: T.GLSL3,
      depthTest: false,
      depthWrite: false,
      uniforms: { ...un(), tC: { value: null }, t0: { value: null }, hR: { value: new T.Vector2() }, uK: { value: 1 } },
      vertexShader: VS,
      fragmentShader:
        COM +
        `
layout(location=0) out vec4 o;uniform sampler2D tC,t0;uniform vec2 hR;uniform float uK;
void main(){vec3 c=texture(tC,u).rgb;float z=vz(u);if(z>-140.){vec2 e=1./hR;vec3 s=vec3(1e-4);for(int i=0;i<4;i++){vec2 q=u+(vec2(i&1,i>>1)*2.-1.)*e;float w=exp(-abs(vz(q)-z)/(.05-z*.025));s+=vec3(texture(t0,q).xy,1.)*w;}s/=s.z;
 float l=dot(c,vec3(.3,.6,.1));c*=mix(1.,s.y,.5*smoothstep(.12,.6,l)*uK)*mix(s.x,1.,.35*smoothstep(.4,1.2,l));}o=vec4(c,1.);}`,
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
      x.P.value.copy(c.projectionMatrix);
    }
    B.tC.value = rb.texture;
    A.uR.value.set(this.rt.width, this.rt.height);
    B.uR.value.set(this.w, this.h);
    B.hR.value.set(this.rt.width, this.rt.height);
    A.sV.value.copy(U.uSun.value).transformDirection(c.matrixWorldInverse);
    this.q.material = this.a;
    R.setRenderTarget(this.rt);
    this.q.render(R);
    B.t0.value = this.rt.texture;
    this.q.material = this.b;
    R.setRenderTarget(this.renderToScreen ? null : wb);
    this.q.render(R);
  }
}
