// The rider's body: a real human mesh in draped ski clothes. The game keeps posing its thirteen simple bones (Skier in
// skier.js); before every draw this file spreads that pose over a full skeleton: curved spine, moving shoulder blades,
// half-turned joints, twisting forearms and fists that hold the poles.
import * as T from "three";
import { fx, U } from "./world.js";
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  Q = () => new T.Quaternion(),
  cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x),
  ss = (a, b, x) => {
    x = cl((x - a) / (b - a));
    return x * x * (3 - 2 * x);
  },
  Y = V(0, 1, 0),
  Z = V(0, 0, 1);
let D = null;
const TX = {};
export async function loadHuman(name = "hero") {
  const L = new T.TextureLoader(),
    t = async (k, srgb) => {
      const x = await L.loadAsync("tex/" + name + "_" + k + ".webp");
      x.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace;
      x.anisotropy = 8;
      return (TX[k] = x);
    },
    g = async (f) => {
      const b = await (await fetch("data/" + f + ".bin")).arrayBuffer(),
        n = new DataView(b).getUint32(0, true),
        H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))),
        o = 4 + n,
        G = {};
      for (const k in H.m) {
        const m = H.m[k],
          q = new T.BufferGeometry(),
          A = (id, X, at, c, u) => q.setAttribute(id, new T.BufferAttribute(new X(b, o + at, m.nv * c), c, u)),
          i16 = new Int16Array(b, o + m.p, m.nv * 3),
          P = new Float32Array(i16.length);
        for (let i = 0; i < P.length; i++) P[i] = i16[i] / 16000;
        q.setAttribute("position", new T.BufferAttribute(P, 3));
        A("normal", Int16Array, m.n, 3, true);
        A("uv", Uint16Array, m.u, 2, true);
        A("aux", Uint8Array, m.a, 4, true);
        if (m.s != null) {
          A("skinIndex", Uint8Array, m.s, 4, false);
          A("skinWeight", Uint8Array, m.w, 4, true);
        }
        q.setIndex(new T.BufferAttribute(new Uint16Array(b, o + m.i, m.ni), 1));
        G[k] = q;
      }
      return { ...H, G };
    };
  const [hi, lo] = await Promise.all([g(name), g(name + "_lo"), t("d", 1), t("n"), t("hd", 1), t("hn")]);
  D = { hi, lo };
}
const VS_HEAD =
    "\nattribute vec4 aux;varying vec4 vA;uniform vec3 uSw,uHd,uJ[4];uniform float uFl,uTime;",
  // cloth lags behind the body, flutters at the hems, and stays outside the thighs and the helmet
  VS_BODY = `#include <skinning_vertex>
{vA=aux;vec3 q=transformed;float s=aux.y;q+=uSw*s*s;q.y+=dot(uSw,uSw)*s*s*.35;
float f=uTime*19.+position.y*21.+position.x*15.;q+=vec3(sin(f),0.,cos(f*.83+position.z*17.))*.0032*uFl*s;
if(aux.w>.49){vec3 d=q-uHd;float l=length(d*vec3(1.,.95,1.));q+=d/l*max(.152-l,0.);}
else if(aux.w>.01){float k=smoothstep(0.,.25,aux.w);for(int i=0;i<2;i++){vec3 a=uJ[i*2],b=uJ[i*2+1]-a;float t=clamp(dot(q-a,b)/dot(b,b),0.,1.);vec3 d=q-a-b*t;float l=length(d);q+=d/max(l,.001)*max(.143-l,0.)*k*smoothstep(0.,.18,t+.02);}}
transformed=q;}`,
  AO = (sheen) => `#include <lights_fragment_end>
{float ao=vA.x;reflectedLight.indirectDiffuse*=ao*ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.55,1.,ao);reflectedLight.directSpecular*=ao;
float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);reflectedLight.indirectDiffuse+=(diffuseColor.rgb*.8+.02)*fr*${sheen}*ao*reflectedLight.indirectDiffuse/(diffuseColor.rgb+.02)*3.;}`;
export class Human {
  constructor(sk, lo) {
    const S = (this.D = lo ? D.lo : D.hi);
    this.sk = sk;
    this.J = {};
    for (const k in S.J) this.J[k] = V(...S.J[k]);
    this.ix = {};
    this.b = S.R.map((n, i) => {
      const b = new T.Bone();
      b.matrixAutoUpdate = false;
      this.ix[n] = i;
      sk.root.add(b);
      return b;
    });
    this.p = S.R.map(() => V());
    this.q = S.R.map(() => Q());
    const inv = S.R.map((n) => new T.Matrix4().makeTranslation(-this.J[n].x, -this.J[n].y, -this.J[n].z)),
      skel = new T.Skeleton(this.b, inv);
    const u = (this.u = {
      uSw: { value: V() },
      uHd: { value: V() },
      uJ: { value: [V(), V(), V(), V()] },
      uFl: { value: 0 },
      cJ: { value: new T.Vector4(0, 0, 0, 0) },
      cP: { value: new T.Color(0.2, 0.2, 0.2) },
      cS: { value: new T.Color(0x1d4fa8) },
    });
    const vs = (s) => {
      Object.assign(s.uniforms, u, { uTime: U.uTime });
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>" + VS_HEAD)
        .replace("#include <skinning_vertex>", VS_BODY);
    };
    const body = fx(
      new T.MeshStandardMaterial({ map: TX.d, normalMap: TX.n, roughness: 0.9, side: T.DoubleSide, envMapIntensity: 1.2 }),
      (s) => {
        vs(s);
        s.fragmentShader = s.fragmentShader
          .replace("#include <common>", "#include <common>\nvarying vec4 vA;uniform vec4 cJ;uniform vec3 cP;")
          .replace(
            "#include <map_fragment>",
            `#include <map_fragment>
float cls=floor(vA.z*7.97+.5);{vec3 c=diffuseColor.rgb;
if(cls<.5){float m=smoothstep(.30,.62,(c.b-c.r)/(c.b+.012));c=mix(c,cJ.rgb*c.b*4.2,m*cJ.a);}
else if(cls<1.5)c=cP*c*2.7;else if(cls<2.5)c=vec3(.022,.023,.025)*c*2.;diffuseColor.rgb=c;}`,
          )
          .replace(
            "#include <roughnessmap_fragment>",
            "#include <roughnessmap_fragment>\nroughnessFactor=cls<.5?.93:cls<1.5?.80:cls<2.5?.58:.7;",
          )
          .replace("#include <lights_fragment_end>", AO(".5"));
      },
    );
    const face = fx(new T.MeshStandardMaterial({ map: TX.hd, normalMap: TX.hn, roughness: 0.56, envMapIntensity: 0.8 }), (s) => {
      vs(s);
      s.uniforms.uSunV = { value: null };
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 vA;").replace(
        "#include <lights_fragment_end>",
        AO(".35") +
          "\n{float w=dot(reflectedLight.directDiffuse,vec3(.33));reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.20,.045,.02)*smoothstep(.0,.05,w)*(1.-smoothstep(.05,.35,w));}",
      );
    });
    this.dep = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking });
    this.dep.onBeforeCompile = vs;
    const sm = (g, m, par) => {
      const o = new T.SkinnedMesh(g, m);
      o.frustumCulled = false;
      o.castShadow = o.receiveShadow = true;
      o.customDepthMaterial = this.dep;
      par.add(o);
      o.bind(skel, new T.Matrix4());
      return o;
    };
    this.body = sm(S.G.body, body, sk.root);
    // the face hangs under the head group, so hiding the head for the first person camera hides it too
    this.face = sm(S.G.face, face, sk.head);
    const gm = (o, sheen = ".3", ex) =>
        fx(new T.MeshStandardMaterial(o), (s) => {
          s.vertexShader = s.vertexShader
            .replace("#include <common>", "#include <common>\nattribute vec4 aux;varying vec4 vA;")
            .replace("#include <begin_vertex>", "#include <begin_vertex>\nvA=aux;");
          s.fragmentShader = s.fragmentShader
            .replace("#include <common>", "#include <common>\nvarying vec4 vA;")
            .replace("#include <lights_fragment_end>", AO(sheen));
          ex && ex(s);
        }),
      gear = (this.gear = new T.Group());
    sk.head.add(gear);
    this.mat = {
      helmet: gm({ color: 0x0e0f11, roughness: 0.52 }),
      pads: gm({ color: 0x0b0b0c, roughness: 0.86 }),
      frame: gm({ color: 0x0c0c0e, roughness: 0.42 }),
      strap: gm({ color: 0xdfdcd4, roughness: 0.85 }, ".3", (s) => {
        s.uniforms.cS = u.cS;
        s.fragmentShader = s.fragmentShader
          .replace("#include <common>", "#include <common>\nuniform vec3 cS;")
          .replace(
            "#include <map_fragment>",
            "diffuseColor.rgb=mix(diffuseColor.rgb,cS,smoothstep(.30,.33,vA.y)*smoothstep(.70,.67,vA.y));diffuseColor.rgb*=1.-.5*smoothstep(.06,.0,min(vA.y,1.-vA.y));",
          );
      }),
      // mirrored lens: the lit sky and snow of the scene, a ridge line on the horizon, and the sun
      lens: gm({ color: 0xb8622a, roughness: 0.05, metalness: 1, envMapIntensity: 1.5 }, "0.", (s) => {
        s.fragmentShader = s.fragmentShader
          .replace("#include <common>", "#include <common>\nuniform vec3 uSun,uSunCol;uniform sampler2D uNoise;")
          .replace(
            "#include <opaque_fragment>",
            `{vec3 v=normalize(vViewPosition),r=inverseTransformDirection(reflect(-v,normal),viewMatrix);float nv=clamp(dot(normal,v),0.,1.);
float az=atan(r.z,r.x),n=texture2D(uNoise,vec2(az*.42,.31)).x,n2=texture2D(uNoise,vec2(az*2.1,r.y*2.+.7)).y,rg=.02+.26*max(n-.33,0.)+.035*n2;
vec3 e=outgoingLight/max(diffuseColor.rgb,vec3(.02));float m=smoothstep(rg+.012,rg-.012,r.y)*smoothstep(-.05,.0,r.y);
e*=mix(1.,.30+.55*smoothstep(.45,.62,n2),m);e*=1.+.35*smoothstep(.0,.8,r.y);
vec3 t=mix(diffuseColor.rgb,vec3(.62,.16,.34),smoothstep(.75,.15,nv));outgoingLight=e*(t*1.05+.10);
float sd=max(dot(r,uSun),0.);outgoingLight+=uSunCol*(pow(sd,900.)*5.+pow(sd,24.)*.10*t);}
#include <opaque_fragment>`,
          );
      }),
    };
    for (const k in this.mat) {
      const o = new T.Mesh(S.G[k], this.mat[k]);
      o.castShadow = o.receiveShadow = true;
      gear.add(o);
      sk.hm[k] = o;
    }
    // rest frames of the limbs
    this.lim = [1, -1].map((s) => {
      const k = s > 0 ? "L" : "R",
        g = this.D.grip[k],
        j = (n) => this.J[k + n];
      const fr = (a, b, c) => {
        const d = b.clone().sub(a).normalize(),
          n = c.clone().sub(a);
        const e = b.clone().sub(a).addScaledVector(n, -b.clone().sub(a).dot(n) / n.lengthSq());
        return e.addScaledVector(d, -e.dot(d)).normalize();
      };
      const S0 = j("ua"),
        E0 = j("la"),
        W0 = j("ha"),
        eo = fr(S0, E0, W0),
        ua = E0.clone().sub(S0),
        la = W0.clone().sub(E0),
        th = j("sh").clone().sub(j("th")),
        sh = j("ft").clone().sub(j("sh"));
      const inv = (d, h) => new T.Quaternion().setFromRotationMatrix(this.basis(new T.Matrix4(), d, h)).invert();
      return {
        s,
        k,
        lu: ua.length(),
        ll: la.length(),
        du: ua.clone().normalize(),
        dl: la.clone().normalize(),
        iu: inv(ua, eo),
        il: inv(la, eo),
        it: inv(th, Z),
        is: inv(sh, Z),
        dt: th.clone().normalize(),
        dc: S0.clone().sub(j("cl")).normalize(),
        lc: S0.clone().sub(j("cl")).length(),
        gp: V(...g.p).sub(W0),
        ga: V(...g.a),
        tw: 0,
      };
    });
    this.v = V();
    this.sw = V();
    this.lp = V();
    this.lv = V();
    this.t = -1;
    this.t1 = V();
    this.t2 = V();
    this.t3 = V();
    this.m = new T.Matrix4();
    for (const g of sk.poles) {
      const i = new T.Group();
      while (g.children.length) i.add(g.children[0]);
      g.add(i);
      g.userData.in = i;
    }
    const up = T.Object3D.prototype.updateMatrixWorld;
    sk.root.updateMatrixWorld = (f) => {
      this.solve();
      up.call(sk.root, f);
    };
  }
  // y along d, z as close to h as possible
  basis(m, d, h) {
    const y = _a.copy(d).normalize(),
      x = _b.copy(y).cross(h).normalize(),
      z = _c.copy(x).cross(y);
    return m.makeBasis(x, y, z);
  }
  frame(q, d, h, inv) {
    return q.setFromRotationMatrix(this.basis(this.m, d, h)).multiply(inv);
  }
  solve() {
    const { sk, p, q, J, ix } = this,
      B = sk.bones,
      { t1, t2, t3 } = this;
    const set = (n, pos, rot) => {
      p[ix[n]].copy(pos);
      q[ix[n]].copy(rot);
    };
    // spine: the bend is shared out over the vertebrae, then closed on the neck joint
    const hq = B[0].quaternion,
      tq = B[1].quaternion,
      wq = B[2].quaternion,
      N = N_.set(0, 0.021, -0.012).applyQuaternion(tq).add(B[2].position);
    set("pel", t1.set(0, J.pel.y - 0.9, 0).applyQuaternion(hq).add(B[0].position), hq);
    const ch = ["pel", "s0", "s1", "s2", "nk"],
      kq = [0, 0.3, 0.68, 1];
    for (let i = 1; i < 5; i++) {
      const a = ix[ch[i - 1]],
        b = ix[ch[i]];
      p[b].copy(J[ch[i]]).sub(J[ch[i - 1]]).applyQuaternion(q[a]).add(p[a]);
      if (i < 4) q[b].copy(hq).slerp(tq, kq[i]);
    }
    t1.copy(N).sub(p[ix.nk]);
    p[ix.s0].addScaledVector(t1, 0.15);
    p[ix.s1].addScaledVector(t1, 0.45);
    p[ix.s2].addScaledVector(t1, 0.8);
    p[ix.nk].copy(N);
    q[ix.nk].copy(tq).slerp(wq, 0.5);
    q[ix.hd].copy(wq);
    p[ix.hd].copy(J.hd).sub(J.nk).applyQuaternion(q[ix.nk]).add(N);
    const s2 = ix.s2,
      iq = _q1.copy(tq).invert();
    for (let i = 0; i < 2; i++) {
      const L = this.lim[i],
        s = L.s,
        k = L.k,
        o = 3 + i * 5,
        E = B[o + 1].position,
        W = B[o + 2].position,
        cp = p[ix[k + "cl"]].copy(J[k + "cl"]).sub(J.s2).applyQuaternion(tq).add(p[s2]);
      // shoulder: lifts and reaches with the arm
      const S = S_.copy(B[o].position);
      t1.copy(W).sub(S).normalize().applyQuaternion(iq);
      const lift = ss(-0.25, 0.95, t1.y),
        fwd = cl(t1.z, -0.5, 1),
        ins = ss(0.1, -0.9, t1.x * s);
      t2.set((0.021 - lift * 0.022 - ins * 0.02) * s, 0.004 + lift * 0.058, -0.012 + fwd * 0.035).applyQuaternion(tq);
      const S1 = t3.copy(S).add(t2);
      const cd = _d.copy(S1).sub(cp).normalize().applyQuaternion(iq);
      q[ix[k + "cl"]].copy(tq).multiply(_q2.setFromUnitVectors(L.dc, cd));
      // elbow side: from the solved arm, or the natural side when it is straight
      const ln = _e.copy(W).sub(S1),
        l = Math.max(ln.length(), 0.05);
      ln.multiplyScalar(1 / l);
      const el = _f.copy(E).sub(S1);
      el.addScaledVector(ln, -el.dot(ln));
      const fb = _g.set(0.75 * s, -0.6, -0.55).applyQuaternion(tq);
      fb.addScaledVector(ln, -fb.dot(ln));
      el.addScaledVector(fb, 0.05).normalize();
      const sc = Math.max(1, l / ((L.lu + L.ll) * 0.998)),
        a = L.lu * sc,
        b = L.ll * sc,
        x = (a * a - b * b + l * l) / (2 * l),
        E1 = _h.copy(S1).addScaledVector(ln, x).addScaledVector(el, Math.sqrt(Math.max(0, a * a - x * x)));
      const du = _i.copy(E1).sub(S1).normalize(),
        dl = _j.copy(W).sub(E1).normalize();
      const qu = q[ix[k + "ua"]],
        ql = q[ix[k + "la"]];
      this.frame(qu, du, el, L.iu);
      this.frame(ql, dl, el, L.il);
      p[ix[k + "ua"]].copy(S1);
      p[ix[k + "u0"]].copy(S1);
      p[ix[k + "la"]].copy(E1);
      p[ix[k + "el"]].copy(E1);
      // half joints keep the volume
      const qc = q[ix[k + "cl"]],
        sw = _q2.setFromUnitVectors(_k.copy(L.du).applyQuaternion(qc), du).multiply(qc);
      q[ix[k + "u0"]].copy(qc).slerp(sw.slerp(qu, 0.5), 0.5);
      q[ix[k + "el"]].copy(qu).slerp(ql, 0.5);
      // hand: turn the forearm until the fist lines up with the pole, then bend the wrist, the rest is play in the grip
      const pg = sk.poles[i],
        up = _k.set(0, 1, 0).applyQuaternion(pg.quaternion),
        qh = q[ix[k + "ha"]].copy(ql),
        ga = _l.copy(L.ga).applyQuaternion(qh),
        a1 = _m.copy(ga).addScaledVector(dl, -ga.dot(dl)).normalize(),
        a2 = _n.copy(up).addScaledVector(dl, -up.dot(dl)),
        s2l = a2.length();
      let tw = 0;
      if (s2l > 0.02) {
        a2.multiplyScalar(1 / s2l);
        tw = Math.atan2(_o.copy(a1).cross(a2).dot(dl), a1.dot(a2));
        if (tw * L.tw < 0 && Math.abs(tw) > 2.2) tw = -Math.sign(tw) * Math.PI + 0;
        tw = cl(tw, -1.65, 1.65) * ss(0.02, 0.35, s2l);
      }
      L.tw += (tw - L.tw) * (this.dt > 0 ? 1 - Math.exp(-14 * this.dt) : 1);
      qh.premultiply(_q2.setFromAxisAngle(dl, L.tw));
      q[ix[k + "l2"]].copy(qh);
      p[ix[k + "l2"]].copy(E1).addScaledVector(dl, L.ll * sc).lerp(W, 0.5);
      p[ix[k + "l2"]].copy(W);
      ga.copy(L.ga).applyQuaternion(qh);
      const an = ga.angleTo(up),
        lim = Math.min(an, 0.62);
      if (an > 0.01) {
        const axs = _m.copy(ga).cross(up).normalize();
        qh.premultiply(_q2.setFromAxisAngle(axs, lim));
      }
      p[ix[k + "ha"]].copy(W);
      // the pole passes through the fist
      const inn = pg.userData.in;
      ga.copy(L.ga).applyQuaternion(qh);
      const rest = ga.angleTo(up),
        iqp = _q3.copy(pg.quaternion).invert();
      inn.quaternion.identity();
      if (rest > 0.6) inn.quaternion.setFromAxisAngle(_m.copy(up).cross(ga).normalize().applyQuaternion(iqp), rest - 0.6);
      inn.position.copy(L.gp).applyQuaternion(qh).add(W).sub(pg.position).applyQuaternion(iqp);
      // leg
      const H = B[o + 3].position,
        K = B[o + 4].position,
        bt = sk.boots[i],
        A = _o.set(0, 0.17, -0.05).applyQuaternion(bt.quaternion).add(bt.position);
      const lg = _e.copy(A).sub(H).normalize(),
        kn = _f.copy(K).sub(H);
      kn.addScaledVector(lg, -kn.dot(lg));
      const kf = _g.set(0.12 * s, 0.1, 1).applyQuaternion(hq);
      kf.addScaledVector(_h.set(0, 0, 0.7).applyQuaternion(bt.quaternion), 1);
      kf.addScaledVector(lg, -kf.dot(lg));
      kn.addScaledVector(kf, 0.06).normalize();
      const dt = _i.copy(K).sub(H).normalize(),
        ds = _j.copy(A).sub(K).normalize(),
        qt = q[ix[k + "th"]],
        qs = q[ix[k + "sh"]];
      this.frame(qt, dt, kn, L.it);
      this.frame(qs, ds, kn, L.is);
      p[ix[k + "th"]].copy(H);
      p[ix[k + "h0"]].copy(H);
      p[ix[k + "sh"]].copy(K);
      p[ix[k + "kn"]].copy(K);
      p[ix[k + "ft"]].copy(A);
      const st = _q2.setFromUnitVectors(_k.copy(L.dt).applyQuaternion(hq), dt).multiply(hq);
      q[ix[k + "h0"]].copy(hq).slerp(st.slerp(qt, 0.5), 0.5);
      q[ix[k + "kn"]].copy(qt).slerp(qs, 0.5);
      q[ix[k + "ft"]].copy(qs).slerp(bt.quaternion, 0.75);
      this.u.uJ.value[i * 2].copy(H);
      this.u.uJ.value[i * 2 + 1].copy(K);
    }
    this.b.forEach((b, i) => {
      b.matrix.makeRotationFromQuaternion(q[i]).setPosition(p[i]);
      b.matrixWorldNeedsUpdate = true;
    });
    // helmet and goggles sit on the skull, wherever the head group is
    const h = sk.head,
      hi = _q3.copy(h.quaternion).invert();
    this.gear.position.copy(p[ix.hd]).sub(h.position).applyQuaternion(hi);
    this.gear.quaternion.copy(hi).multiply(q[ix.hd]);
    this.u.uHd.value.set(0, 0.118, 0.012).applyQuaternion(q[ix.hd]).add(p[ix.hd]);
    this.cloth();
  }
  // one soft spring for all loose cloth: it wants to keep its speed when the body changes direction
  cloth() {
    const t = U.uTime.value;
    let dt = t - this.t;
    this.dt = dt > 0 && dt < 0.2 ? dt : 0;
    if (dt === 0) return;
    this.t = t;
    const { sk, lp, lv, sw, v } = this,
      c = _a.copy(sk.bones[1].position).applyQuaternion(sk.root.quaternion).add(sk.root.position);
    if (dt < 0 || dt > 0.2 || c.distanceToSquared(lp) > 25) {
      lp.copy(c);
      lv.set(0, 0, 0);
      sw.set(0, 0, 0);
      v.set(0, 0, 0);
      return;
    }
    const nv = _b.copy(c).sub(lp).multiplyScalar(1 / dt),
      ac = _c.copy(nv).sub(lv).multiplyScalar(1 / dt).clampLength(0, 45);
    lp.copy(c);
    lv.copy(nv);
    const n = Math.max(1, Math.ceil(dt * 120)),
      h = dt / n;
    for (let i = 0; i < n; i++) {
      v.addScaledVector(ac, -0.55 * h).addScaledVector(sw, -210 * h).addScaledVector(nv, -0.16 * h * Math.min(12, nv.length()) * 0.4);
      v.multiplyScalar(Math.exp(-9 * h));
      sw.addScaledVector(v, h);
    }
    sw.clampLength(0, 0.085);
    this.u.uSw.value.copy(sw).applyQuaternion(_q3.copy(sk.root.quaternion).invert());
  }
}
const _a = V(),
  _b = V(),
  _c = V(),
  _d = V(),
  _e = V(),
  _f = V(),
  _g = V(),
  _h = V(),
  _i = V(),
  _j = V(),
  _k = V(),
  _l = V(),
  _m = V(),
  _n = V(),
  _o = V(),
  S_ = V(),
  N_ = V(),
  _q1 = Q(),
  _q2 = Q(),
  _q3 = Q();
