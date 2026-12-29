import { Link } from "./io.js";
// The lower screen: a printed piste map you can tap, and a row of things to do.
const $ = (i) => document.getElementById(i),
  INK = "#111214",
  RED = "#dc1f12";
let M = null, // terrain and features from the game
  V = null, // what the game is doing
  s = null, // where the rider is
  Rp = null,
  A = null, // the drawn terrain
  Z = null, // which spot on the mountain each pixel shows
  W = 0,
  H = 0,
  drag = 0;
const cmd = (a, o = {}) => L.send({ t: "cmd", a, ...o });
const L = new Link("deck", (m) => {
  if (m.t == "map") {
    M = m;
    A = null;
    $("pl").textContent = m.place;
    draw();
  } else if (m.t == "obj" && M) {
    M.kick = m.kick;
    M.rails = m.rails;
    draw();
  } else if (m.t == "v") {
    const o = V;
    V = m;
    if (o?.v != m.v) acts();
    if (JSON.stringify(o?.spots) != JSON.stringify(m.spots)) spots();
    flag(m.mk);
  } else if (m.t == "s") {
    s = m;
    me();
  } else if (m.t == "rep") {
    Rp = m;
    rep();
  }
  $("wait").hidden = !!(V && M);
});
// ---------- the drawing ----------
// Like the painted maps at the lift: seen from the valley, the park stretched, everything around it squeezed in.
const PX = 150, // half width of the park that is drawn to scale
  Z0 = -455,
  Z1 = 480,
  bend = (v, a, b, k) => (v < a ? a + (v - a) * k : v > b ? b + (v - b) * k : v),
  back = (v, a, b, k) => (v < a ? a + (v - a) / k : v > b ? b + (v - b) / k : v),
  C = { x: 0, y: 0, k: 1, q: 1, u: 1 };
function hgt(x, z, a = M.h) {
  const n = M.n,
    f = (v) => Math.max(0, Math.min(n - 1.001, (v / (M.S * 0.995) + 0.5) * (n - 1))),
    i = f(x),
    j = f(z),
    I = i | 0,
    J = j | 0,
    u = i - I,
    v = j - J,
    o = J * n + I;
  return (a[o] * (1 - u) + a[o + 1] * u) * (1 - v) + (a[o + n] * (1 - u) + a[o + n + 1] * u) * v;
}
function lay() {
  W = $("map").clientWidth;
  H = $("map").clientHeight;
  C.k = W / (PX * 2 + 2 * 0.24 * 260);
  C.x = W / 2 - 2 * C.k;
  // the slope from the top station to the bottom fills the sheet under the labels
  const a = hgt(0, Z0),
    b = hgt(0, Z1),
    t = H * 0.29,
    e = H * 0.97;
  C.q = (e - t) / (Z1 - Z0 + 0.9 * (a - b));
  C.u = C.q * 0.9;
  C.y = t - C.q * Z0 + C.u * a;
}
// the further up the valley, the more of it is drawn into the sheet
const wide = (z) => (z < Z0 ? 1 + ((Z0 - z) / 500) * 1.27 : 1),
  X = (x, z) => C.x + bend(x / wide(z), -PX, PX, 0.24) * C.k,
  unX = (px, z) => back((px - C.x) / C.k, -PX, PX, 0.24) * wide(z),
  Y = (z, h) => C.y + bend(z, Z0, Z1, 0.22) * C.q - h * C.u * (z < Z0 ? 0.62 + 0.38 * Math.exp((z - Z0) / 120) : 1) - (z < Z0 ? hgt(0, Z0) * C.u * 0.38 * (1 - Math.exp((z - Z0) / 120)) : 0),
  at = (x, z) => [X(x, z), Y(z, hgt(x, z))];
function terrain() {
  const d = Math.min(devicePixelRatio || 1, 2.25),
    w = Math.round(W * d),
    h = Math.round(H * d),
    c = document.createElement("canvas"),
    lim = M.S / 2 - 30,
    N = 760,
    zs = [];
  for (let i = 0; i <= N; i++) zs.push(back(bend(lim, Z0, Z1, 0.22) + ((bend(-lim, Z0, Z1, 0.22) - bend(lim, Z0, Z1, 0.22)) * i) / N, Z0, Z1, 0.22));
  c.width = w;
  c.height = h;
  const g = c.getContext("2d"),
    I = g.createImageData(w, h),
    D = new Uint32Array(I.data.buffer).fill(0xffffffff);
  Z = new Float32Array(W * H).fill(NaN);
  // paper, two greys, and ink for the steepest rock
  const T = [0xffffffff, 0xfff1ebe6, 0xffdfd5cd, 0xffc3b6ab, 0xff5b5450];
  for (let i = 0; i < w; i++) {
    let top = h;
    for (const z of zs) {
      const x = unX(i / d, z);
      if (Math.abs(x) > lim + 25) continue;
      const e = hgt(x, z),
        y = Math.round(Y(z, e) * d);
      if (y >= top) continue;
      const gx = (hgt(x + 9, z) - hgt(x - 9, z)) / 18,
        gz = (hgt(x, z + 9) - hgt(x, z - 9)) / 18,
        st = Math.hypot(gx, gz),
        l = (0.55 * gx + 0.18 * gz + 0.8) / Math.hypot(gx, 1, gz),
        lk = M.lake && Math.hypot(x - M.lake[0], z - M.lake[1]) < M.lake[2],
        // a rough edge between tones, as if cut by hand
        r = Math.sin(x * 0.11 + z * 0.07) * 0.012 + Math.sin(x * 0.043 - z * 0.09) * 0.014,
        v = lk ? 2 : st > 1.02 + r * 6 ? (l < 0.75 ? 4 : 3) : l + r > 0.66 ? 0 : l + r > 0.54 ? 1 : l + r > 0.4 ? 2 : 3;
      for (let q = Math.max(0, y); q < top; q++) D[q * w + i] = T[v];
      if (i % Math.ceil(d) == 0) {
        const cx = Math.min(W - 1, Math.round(i / d));
        for (let q = Math.max(0, (y / d) | 0); q < top / d && q < H; q++) Z[q * W + cx] = z;
      }
      top = Math.max(0, y);
      if (!top) break;
    }
  }
  g.putImageData(I, 0, 0);
  g.scale(d, d);
  // spruce, back to front
  g.fillStyle = INK;
  for (let y = 4; y < H; y += 5)
    for (let x = (y % 10) * 0.5; x < W; x += 6.5) {
      const a = Math.sin(x * 12.99 + y * 78.23) * 43758.5,
        r = a - Math.floor(a),
        px = x + (r - 0.5) * 5,
        z = Z[Math.min(H - 1, y) * W + Math.max(0, Math.min(W - 1, px | 0))];
      if (z != z) continue;
      const wx = unX(px, z);
      if (hgt(wx, z, M.f) * 1.25 < 0.25 + r * 0.6) continue;
      const k = 5.5 + r * 3.5;
      g.beginPath();
      g.moveTo(px, y - k);
      g.lineTo(px + k * 0.3, y);
      g.lineTo(px - k * 0.3, y);
      g.fill();
    }
  A = c;
}
function draw() {
  if (!M || !$("map").clientHeight) return;
  lay();
  if (!A || A.W != W || A.H != H) {
    terrain();
    A.W = W;
    A.H = H;
  }
  const c = $("c"),
    g = c.getContext("2d");
  c.width = A.width;
  c.height = A.height;
  g.drawImage(A, 0, 0);
  g.scale(A.width / W, A.height / H);
  g.lineCap = "butt";
  const path = (P) => {
    g.beginPath();
    P.forEach((p, i) => g[i ? "lineTo" : "moveTo"](...p));
  };
  for (const l of M.lifts || []) {
    const a = l[0],
      b = l[l.length - 1],
      P = [at(a[0], a[1]), at(b[0], b[1])],
      n = 9;
    g.strokeStyle = INK;
    g.lineWidth = 1.5;
    path(P);
    g.stroke();
    for (let i = 0; i <= n; i++) {
      const x = P[0][0] + ((P[1][0] - P[0][0]) * i) / n,
        y = P[0][1] + ((P[1][1] - P[0][1]) * i) / n;
      g.fillStyle = INK;
      g.fillRect(x - 3.5, y - 1.5, 7, 3);
    }
  }
  // each line is a pair of tracks
  g.strokeStyle = RED;
  g.lineWidth = 1.2;
  for (const [, x, z] of V?.spots || [])
    for (const o of [-2.2, 2.2]) {
      const P = [];
      for (let q = z; q < Z1 - 30; q += 12) {
        const p = at(x, q);
        P.push([p[0] + o, p[1]]);
      }
      path(P);
      g.stroke();
    }
  // a bar for a jump, as thick as it is big. A stick for a rail
  const ink = (P, w) => {
    path(P);
    g.lineWidth = w + 3;
    g.strokeStyle = "#fff";
    g.stroke();
    g.lineWidth = w;
    g.strokeStyle = INK;
    g.stroke();
  };
  for (const [x, z, sn, cs, l, w] of M.kick) {
    const q = (b) => at(x + sn * l + cs * b, z + cs * l - sn * b);
    ink([q(-w * 0.8), q(w * 0.8)], Math.max(2.5, (w - 4) * 0.95));
  }
  for (const r of M.rails) {
    const a = at(...r[0]),
      b = at(...r[r.length - 1]),
      k = Math.max(1, 10 / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1)),
      c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    ink([a, b].map((p) => [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]), 2.5);
  }
  spots();
  flag(V?.mk);
  me();
}
// ---------- on top of it ----------
function spots() {
  if (!M || !V || !W) return;
  $("spots").innerHTML = V.spots
    .map(([n, x, z], i) => {
      const p = at(x, z);
      return `<button data-s="${i}" style="left:${p[0].toFixed(1)}px;top:${(p[1] + 6).toFixed(1)}px">${n.replace(/ line$/, "")}</button>`;
    })
    .join("");
}
const put = (e, x, z, r = "") => {
  const p = at(x, z);
  e.hidden = false;
  e.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)${r}`;
};
function flag(m) {
  if (m && M && W) put($("mk"), m[0], m[1]);
}
function me() {
  if (!s || !M || !W) return;
  const e = $("me");
  e.className = s.d ? "down" : "";
  put(e, s.x, s.z, s.d ? "" : ` rotate(${(Math.PI - s.y).toFixed(2)}rad)`);
  flag(s.mk);
}
const ROW = {
  menu: [["Ride", "reset"]],
  play: [["Respawn", "reset"], ["Marker", "mark"], ["Camera", "cam"], ["Replay", "open"], ["", "pause"]],
  replay: [["Pause", "play"], ["Camera", "rcam"], ["Speed", "speed"], ["Save", "save"], ["Close", "close"]],
  rest: [["Resume", "pause"], ["Respawn", "reset"], ["Replay", "open"]],
};
function acts() {
  const v = V.v == "load" ? "menu" : V.v;
  $("act").innerHTML = (ROW[v] || ROW.rest)
    .map(([n, a]) => `<button data-a="${a}"${n ? "" : ' class="p" aria-label="Pause"'}>${n}</button>`)
    .join("");
  $("scrub").hidden = v != "replay";
  if (W && $("map").clientHeight != H) draw();
}
function rep() {
  if (V?.v != "replay") return;
  if (!drag) $("tl").firstElementChild.style.left = (Rp.tm / Rp.len) * 100 + "%";
  const b = (a, t) => {
    const e = document.querySelector(`[data-a=${a}]`);
    if (e && e.textContent != t) e.textContent = t;
  };
  b("play", Rp.play ? "Pause" : "Play");
  b("rcam", Rp.cam);
  b("speed", Rp.sp);
  b("save", Rp.msg == "Saved" ? "Saved" : "Save");
}
{
  const t = $("tl"),
    go = (e) => {
      const r = t.getBoundingClientRect(),
        f = Math.max(0, Math.min(1, (e.clientX - r.x) / r.width));
      t.firstElementChild.style.left = f * 100 + "%";
      if (Rp) cmd("rep", { k: "seek", v: f * Rp.len });
    };
  t.addEventListener("pointerdown", (e) => {
    drag = 1;
    t.setPointerCapture(e.pointerId);
    go(e);
  });
  t.addEventListener("pointermove", (e) => drag && go(e));
  for (const n of ["pointerup", "pointercancel"]) t.addEventListener(n, () => (drag = 0));
}
// a quick, still tap. A palm resting on the glass does nothing
{
  let d = null;
  const c = $("c");
  c.addEventListener("pointerdown", (e) => (d = d || !e.isPrimary ? null : [e.clientX, e.clientY, e.timeStamp]));
  c.addEventListener("pointercancel", () => (d = null));
  c.addEventListener("pointerup", (e) => {
    const o = d;
    d = null;
    if (!o || !Z || e.timeStamp - o[2] > 500 || Math.hypot(e.clientX - o[0], e.clientY - o[1]) > 14) return;
    const z = Z[Math.min(H - 1, Math.round(e.clientY)) * W + Math.min(W - 1, Math.round(e.clientX))],
      x = unX(e.clientX, z);
    if (z == z && Math.max(Math.abs(x), Math.abs(z)) < M.S * 0.46) cmd("tp", { x, z });
  });
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.s) return cmd("spot", { i: +b.dataset.s });
  const a = b.dataset.a;
  if (V?.v == "replay") cmd("rep", { k: a == "rcam" ? "cam" : a });
  else if (a == "open") cmd("rep", { k: "open" });
  else cmd(a);
});
addEventListener("resize", draw);
const hi = () => {
  if (!V || !M) {
    L.send({ t: "hello" });
    setTimeout(hi, 1000);
  }
};
hi();
document.fonts?.ready.then(() => spots());
