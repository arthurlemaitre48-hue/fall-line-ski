// Input: gamepad, native Android pad, keyboard, touch. Link: second screen. Audio: synthesized.
export const Native = window.FallNative;
// Small hall-effect sticks: they rest within about 2% of centre, but the throw is short, so the middle has to be fine.
// Round dead zone of 7%, full output at 95% (worn or square gates never reach 100%), and a gentle curve that gives
// 0.8 of the slope at the centre and 1.2 at the edge.
export function stick(x, y) {
  const m = Math.hypot(x, y);
  if (m < 0.07) return [0, 0];
  const r = Math.min(1, (m - 0.07) / 0.88),
    k = (r * (0.8 + 0.2 * r)) / m,
    o = [x * k, y * k];
  // a push to the side is never perfectly level: ignore the other axis up to 10% of this one
  const c = (a, b) => Math.sign(a) * Math.max(0, Math.abs(a) - 0.1 * Math.abs(b)) * (1 + 0.1 * Math.abs(b));
  return [c(o[0], o[1]), c(o[1], o[0])];
}
// Triggers: 4% slack at the top, full at 94%, straight in between, so depth in the hand is depth of the crouch
export const trig = (v) => Math.min(1, Math.max(0, (v - 0.04) / 0.9));
export class Input {
  constructor() {
    this.k = {};
    this.t = {};
    this.prev = {};
    this.kind = "key";
    addEventListener("keydown", (e) => {
      if (e.target.tagName == "INPUT") return;
      this.k[e.code] = 1;
      this.kind = "key";
      if (/Arrow|Space|Tab|F1$|F4|Alt/.test(e.code) || (e.ctrlKey && /Key[ADSRFGEC]/.test(e.code))) e.preventDefault();
    });
    addEventListener("keyup", (e) => {
      this.k[e.code] = 0;
    });
    addEventListener("blur", () => {
      this.k = {};
    });
    this.touch();
  }
  pad() {
    if (Native && Native.pad) {
      const s = Native.pad();
      if (s) {
        // same objects every frame, this runs before anything else does
        const o = (this.np ??= { axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) }),
          a = s.split(","),
          B = o.buttons,
          b = (this.bits = +a[6]);
        for (let i = 0; i < 4; i++) o.axes[i] = +a[i];
        for (let i = 0; i < 17; i++) B[i].pressed = !!(B[i].value = (b >> i) & 1);
        for (let i = 6; i < 8; i++) B[i].pressed = (B[i].value = +a[i - 2]) > 0.2;
        return o;
      }
    }
    let best = null;
    for (const g of navigator.getGamepads?.() || [])
      if (g && g.connected) {
        if (!best || (g.mapping == "standard" && best.mapping != "standard") || g.buttons.some((b) => b.pressed)) best = g;
      }
    this.bits = best ? best.buttons.reduce((s, b, i) => s | (b.pressed << i), 0) : 0;
    return best;
  }
  // left stick = legs and skis, right stick = shoulders and hips
  read() {
    const k = this.k,
      g = this.pad(),
      t = this.t,
      K = (...c) => (c.some((q) => k[q]) ? 1 : 0),
      alt = K("AltLeft", "AltRight"),
      o = {
        lx: 0,
        ly: 0,
        rx: 0,
        ry: 0,
        lt: 0,
        rt: 0,
        lb: 0,
        rb: 0,
        hold: 0,
        a: 0,
        b: 0,
        x: 0,
        y: 0,
        up: 0,
        down: 0,
        left: 0,
        right: 0,
        r3: 0,
        start: 0,
        resp: 0,
        f1: 0,
        f4: 0,
      };
    if (!alt) {
      o.lx = K("KeyD") - K("KeyA", "KeyQ");
      o.ly = K("KeyW", "KeyZ") - K("KeyS");
      o.rx = K("ArrowRight", "KeyL") - K("ArrowLeft", "KeyJ");
      o.ry = K("ArrowUp", "KeyI") - K("ArrowDown", "KeyK");
    } else {
      o.up = K("ArrowUp");
      o.down = K("ArrowDown");
      o.left = K("ArrowLeft");
      o.right = K("ArrowRight");
    }
    o.hold = K("ControlLeft", "ControlRight", "Space");
    o.lb = K("KeyF", "Digit1");
    o.rb = K("KeyG", "Digit3");
    o.resp = K("KeyR");
    o.start = K("Escape");
    o.f1 = K("F1");
    o.f4 = K("F4");
    o.r3 = K("KeyC");
    o.a = K("Digit0", "Enter");
    o.x = K("Digit2");
    o.b = K("Backspace");
    o.y = K("KeyT");
    o.kup = K("KeyE");
    o.kdn = K("KeyV");
    if (g) {
      const a = g.axes,
        b = (i) => (g.buttons[i]?.pressed ? 1 : 0),
        v = (i) => g.buttons[i]?.value || 0,
        [lx, ly] = stick(a[0] || 0, -(a[1] || 0)),
        [rx, ry] = stick(a[2] || 0, -(a[3] || 0));
      if (Math.abs(lx) + Math.abs(ly) + Math.abs(rx) + Math.abs(ry) > 0.1 || g.buttons.some((q) => q.pressed)) this.kind = "pad";
      if (lx || ly) {
        o.lx = lx;
        o.ly = ly;
      }
      if (rx || ry) {
        o.rx = rx;
        o.ry = ry;
      }
      o.lt = Math.max(o.lt, trig(v(6)));
      o.rt = Math.max(o.rt, trig(v(7)));
      o.lb |= b(4);
      o.rb |= b(5);
      o.a |= b(0);
      o.b |= b(1);
      o.x |= b(2);
      o.y |= b(3);
      o.resp |= b(3);
      o.start |= b(9);
      o.f4 |= b(8);
      o.r3 |= b(11) & !b(10); // both sticks pressed is the facts page
      o.up |= b(12);
      o.down |= b(13);
      o.left |= b(14);
      o.right |= b(15);
    }
    for (const q of ["lx", "ly", "rx", "ry"]) if (t[q]) o[q] = t[q];
    o.hold |= t.popl | t.popr;
    o.tl = t.popl | 0;
    o.tr = t.popr | 0;
    o.lb |= t.lb | 0;
    o.rb |= t.rb | 0;
    o.resp |= t.resp | 0;
    o.nx = o.right - o.left || (Math.abs(o.lx) > 0.6 ? Math.sign(o.lx) : 0);
    o.ny = o.down - o.up || (Math.abs(o.ly) > 0.6 ? -Math.sign(o.ly) : 0);
    const e = {};
    for (const q of [
      "a",
      "b",
      "x",
      "y",
      "up",
      "down",
      "left",
      "right",
      "r3",
      "start",
      "resp",
      "f1",
      "f4",
      "nx",
      "ny",
      "lt",
      "rt",
      "hold",
    ]) {
      const v = q == "lt" || q == "rt" ? +(o[q] > 0.5) : o[q];
      e[q] = v && this.prev[q] !== v ? v : 0;
      this.prev[q] = v;
    }
    o.e = e;
    return o;
  }
  touch() {
    const z = document.getElementById("touch");
    if (!z) return;
    const t = this.t;
    for (const s of ["l", "r"]) {
      const pad = document.getElementById("tz" + s),
        st = document.getElementById("ts" + s),
        nub = st.firstElementChild;
      let id = null,
        ox = 0,
        oy = 0;
      pad.addEventListener("pointerdown", (e) => {
        if (id != null) return;
        this.kind = "touch";
        id = e.pointerId;
        pad.setPointerCapture(id);
        ox = e.clientX;
        oy = e.clientY;
        st.style.left = ox + "px";
        st.style.top = oy + "px";
        st.style.opacity = 1;
      });
      pad.addEventListener("pointermove", (e) => {
        if (e.pointerId != id) return;
        let x = (e.clientX - ox) / 54,
          y = (e.clientY - oy) / 54;
        const l = Math.hypot(x, y);
        if (l > 1) {
          x /= l;
          y /= l;
        }
        t[s + "x"] = Math.abs(x) < 0.12 ? 0 : x;
        t[s + "y"] = Math.abs(y) < 0.16 ? 0 : -y;
        nub.style.transform = `translate(${x * 38}px,${y * 38}px)`;
      });
      const up = (e) => {
        if (e.pointerId != id) return;
        id = null;
        t[s + "x"] = t[s + "y"] = 0;
        nub.style.transform = "";
        st.style.opacity = 0.4;
      };
      pad.addEventListener("pointerup", up);
      pad.addEventListener("pointercancel", up);
    }
    for (const b of z.querySelectorAll("button[data-k]")) {
      const k = b.dataset.k;
      b.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        this.kind = "touch";
        b.setPointerCapture(e.pointerId);
        t[k] = 1;
        b.classList.add("on");
      });
      const u = () => {
        t[k] = 0;
        b.classList.remove("on");
      };
      b.addEventListener("pointerup", u);
      b.addEventListener("pointercancel", u);
    }
  }
}
export class Link {
  constructor(role, cb) {
    this.role = role;
    const f = (m) => {
      if (m && m.to == role) cb(m);
    };
    if (Native && Native.send) window.onNative = (s) => f(JSON.parse(s));
    else
      try {
        this.b = new BroadcastChannel("fall-line");
        this.b.onmessage = (e) => f(e.data);
      } catch {}
  }
  send(m) {
    m.to = this.role == "game" ? "deck" : "game";
    if (Native && Native.send) Native.send(this.role, JSON.stringify(m));
    else this.b?.postMessage(m);
  }
}
export class Sound {
  constructor() {
    this.on = true;
  }
  init() {
    if (this.c) {
      this.c.resume();
      return;
    }
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    const c = (this.c = new A()),
      n = c.createBuffer(1, c.sampleRate * 3, c.sampleRate),
      d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.n = n;
    this.m = c.createGain();
    this.m.gain.value = 0.8;
    const cp = c.createDynamicsCompressor();
    this.m.connect(cp).connect(c.destination);
    const v = (type, f, q) => {
      const s = c.createBufferSource();
      s.buffer = n;
      s.loop = true;
      s.start(0, Math.random() * 2);
      const b = c.createBiquadFilter();
      b.type = type;
      b.frequency.value = f;
      b.Q.value = q;
      const g = c.createGain();
      g.gain.value = 0;
      s.connect(b).connect(g).connect(this.m);
      return { f: b.frequency, g: g.gain };
    };
    this.wind = v("bandpass", 400, 0.7);
    this.gl = v("lowpass", 900, 0.4);
    this.edge = v("bandpass", 3200, 0.6);
    this.rail = v("bandpass", 2100, 9);
    this.rum = v("lowpass", 95, 0.8);
    const g = (this.mg = c.createGain());
    g.gain.value = 0;
    g.connect(this.m);
  }
  upd(sp, gr, sl, rail, av = 0) {
    if (!this.c) return;
    const t = this.c.currentTime,
      s = (p, v) => p.setTargetAtTime(v, t, 0.06),
      k = this.on ? 1 : 0,
      w = Math.min(sp / 32, 1);
    s(this.wind.f, 260 + w * 900);
    s(this.wind.g, k * (0.02 + w * w * 0.42));
    s(this.gl.f, 300 + w * 1500);
    s(this.gl.g, k * (gr ? w * 0.32 : 0));
    s(this.edge.f, 1700 + w * 2200);
    s(this.edge.g, k * (gr ? Math.min(sl, 1) * 0.42 : 0));
    s(this.rail.g, k * (rail ? 0.7 : 0));
    s(this.rum.g, k * av * av * 2.2);
    this.seq();
  }
  // a small generative track: layers come in as the flow meter fills
  music(on) {
    this.play = on;
    if (!this.c) return;
    this.mg.gain.setTargetAtTime(on && this.on && this.mus ? 0.42 : 0, this.c.currentTime, 0.4);
    if (on && !this.nx) {
      this.nx = this.c.currentTime + 0.1;
      this.b = 0;
    }
    if (!on) this.nx = 0;
  }
  seq() {
    const c = this.c;
    if (!this.play || !this.nx || !this.mus || !this.on) return;
    if (this.nx < c.currentTime - 0.5) this.nx = c.currentTime + 0.05;
    const f = this.flow || 0,
      Hz = (n) => 55 * Math.pow(2, n / 12),
      st = 60 / 124 / 4;
    while (this.nx < c.currentTime + 0.18) {
      const t = this.nx + (this.b % 2 ? st * 0.12 : 0),
        i = this.b % 16,
        bar = (this.b / 16) | 0,
        ch = [
          [0, 3, 7, 10],
          [8, 12, 15, 19],
          [3, 7, 10, 14],
          [10, 14, 17, 21],
        ][bar % 4];
      const n = (ty, F, g, d, cut, o = 0) => {
          const s = c.createOscillator(),
            q = c.createBiquadFilter(),
            a = c.createGain();
          s.type = ty;
          s.frequency.value = F;
          s.detune.value = o;
          q.type = "lowpass";
          q.frequency.setValueAtTime(cut, t);
          q.frequency.exponentialRampToValueAtTime(Math.max(90, cut * 0.3), t + d);
          a.gain.setValueAtTime(0, t);
          a.gain.linearRampToValueAtTime(g, t + 0.008);
          a.gain.exponentialRampToValueAtTime(0.0008, t + d);
          s.connect(q).connect(a).connect(this.mg);
          s.start(t);
          s.stop(t + d + 0.02);
        },
        nz = (ty, F, g, d) => {
          const s = c.createBufferSource(),
            q = c.createBiquadFilter(),
            a = c.createGain();
          s.buffer = this.n;
          q.type = ty;
          q.frequency.value = F;
          a.gain.setValueAtTime(g, t);
          a.gain.exponentialRampToValueAtTime(0.0008, t + d);
          s.connect(q).connect(a).connect(this.mg);
          s.start(t, Math.random() * 2);
          s.stop(t + d + 0.02);
        };
      if (i % 4 == 0 || (f > 0.6 && i == 14)) {
        const s = c.createOscillator(),
          a = c.createGain();
        s.frequency.setValueAtTime(140, t);
        s.frequency.exponentialRampToValueAtTime(42, t + 0.11);
        a.gain.setValueAtTime(0.95, t);
        a.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
        s.connect(a).connect(this.mg);
        s.start(t);
        s.stop(t + 0.28);
      }
      if (i == 4 || i == 12) nz("bandpass", 1900, 0.42, 0.17);
      if (i % 2 == 0 || f > 0.45) nz("highpass", 8500, i % 4 == 2 ? 0.17 : 0.075, i % 4 == 2 ? 0.1 : 0.035);
      if ([0, 3, 6, 8, 11, 14].includes(i)) n("sawtooth", Hz(ch[0] - (ch[0] > 7 ? 12 : 0)), 0.34, 0.19, 500 + f * 1500);
      if (i == 0) for (const k of ch) for (const o of [-7, 7]) n("sawtooth", Hz(k + 24), 0.034, 1.85, 700 + f * 1600, o);
      if (f > 0.22) {
        const k = ch[[0, 2, 1, 3, 2, 0, 3, 1][(i >> 1) % 8]];
        if (i % 2 == 0 || f > 0.75) n("square", Hz(k + 36 + (i % 8 == 6 ? 12 : 0)), 0.045 + f * 0.04, 0.16, 1400 + f * 3600);
      }
      this.b++;
      this.nx += st;
    }
  }
  ui(k) {
    if (!this.c || !this.on) return;
    const c = this.c,
      t = c.currentTime;
    for (const [f, d, g] of k
      ? [
          [520, 0.09, 0.1],
          [780, 0.14, 0.08],
        ]
      : [[1250, 0.035, 0.035]]) {
      const o = c.createOscillator(),
        a = c.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * (k ? 1.5 : 0.8), t + d);
      a.gain.setValueAtTime(g, t);
      a.gain.exponentialRampToValueAtTime(0.0008, t + d);
      o.connect(a).connect(this.m);
      o.start(t);
      o.stop(t + d + 0.02);
    }
  }
  hit(v = 1, f = 260) {
    if (!this.c || !this.on || document.body.dataset.v == "menu") return;
    const c = this.c,
      t = c.currentTime,
      s = c.createBufferSource();
    s.buffer = this.n;
    const b = c.createBiquadFilter();
    b.type = "lowpass";
    b.frequency.setValueAtTime(f * 4, t);
    b.frequency.exponentialRampToValueAtTime(f * 0.4, t + 0.3);
    const g = c.createGain();
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    s.connect(b).connect(g).connect(this.m);
    s.start(t, Math.random());
    s.stop(t + 0.45);
  }
  ping(n = 0) {
    if (!this.c || !this.on) return;
    const c = this.c,
      t = c.currentTime;
    [0, 4, 7].forEach((a, i) => {
      const o = c.createOscillator(),
        g = c.createGain();
      o.type = "triangle";
      o.frequency.value = 392 * Math.pow(2, (a + Math.min(n, 8) * 2) / 12);
      g.gain.setValueAtTime(0, t + i * 0.05);
      g.gain.linearRampToValueAtTime(0.09, t + i * 0.05 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.05 + 0.5);
      o.connect(g).connect(this.m);
      o.start(t + i * 0.05);
      o.stop(t + i * 0.05 + 0.55);
    });
  }
}
