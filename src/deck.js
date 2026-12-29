import { Link } from "./io.js";
// Second-screen touch console: balance and coaching, map, trick lessons, park builder, physics, replay controls.
const $ = (i) => document.getElementById(i),
  ls = {
    get(k, d) {
      try {
        return JSON.parse(localStorage.getItem("fd." + k)) ?? d;
      } catch {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem("fd." + k, JSON.stringify(v));
      } catch {}
    },
  };
let M = null,
  B = null,
  s = null,
  V = null,
  Rp = null,
  tab = "ride",
  mode = "go",
  z = 5,
  cx = null,
  cz = 0,
  obj = 0,
  ang = 0,
  ghost = null,
  open = null,
  clr = 0;
const cmd = (a, o = {}) => L.send({ t: "cmd", a, ...o });
// ---------- lessons and goals, ticked off from real landings ----------
const GO = [
  [
    "clean",
    "Clean straight air",
    "Land with skis flat and straight",
    [
      "Hold L2 to go down before the ramp",
      "Let go at the lip",
      "Push the left stick forward a little in the air",
      "Match your skis to the landing",
    ],
    (r) => r.ok && r.a > 0.8 && r.w == "Clean",
  ],
  [
    "180",
    "180",
    "Half a turn, land switch",
    [
      "Hold the right stick to one side, about halfway",
      "Keep it there until the lip, then pop",
      "Let the stick go and open up to land",
    ],
    (r) => r.ok && / 180/.test(r.n),
  ],
  [
    "grab",
    "Grab and land",
    "Hold a grab, let go before landing",
    ["Pop off the lip", "Hold L1 or R1 and point the left stick", "Let go early. Landing with a grab is a crash"],
    (r) => r.ok && /Safety|Mute|Japan|Nose|Tail|Blunt|Method|Melon|Indy|Stale|Roast|Rocket/.test(r.n),
  ],
  [
    "360",
    "360",
    "One full spin",
    [
      "Hold the right stick fully for a second before the lip",
      "Add the left stick the same way at the lip",
      "Hold a trigger to spin faster",
      "Let go of the triggers to slow the spin",
    ],
    (r) => r.ok && / 360/.test(r.n),
  ],
  [
    "rail",
    "Slide a whole rail",
    "Stay on to the end",
    ["Come in straight and slow", "Lean back to the middle with the right stick", "Small moves only"],
    (r, t) => t && /^(50-50|Rail Slide|Switch 50)/.test(t) && !/lost/.test(t),
  ],
  [
    "sw",
    "Switch-up",
    "Turn on the rail and stay on",
    ["Lock onto the rail", "Quick tap of the left stick to turn", "Balance with the right stick"],
    (r, t) => t && /Switch-up/.test(t) && !/lost/.test(t),
  ],
  [
    "back",
    "Backflip",
    "Use a big jump",
    ["Pull the right stick back at the lip", "Hold both triggers to tuck", "Open up when you see the landing"],
    (r) => r.ok && /Backflip/.test(r.n),
  ],
  [
    "front",
    "Frontflip",
    "Harder: you see the landing late",
    ["Push the right stick forward at the lip", "Hold both triggers to tuck", "Open up early"],
    (r) => r.ok && /Frontflip/.test(r.n),
  ],
  [
    "540",
    "540",
    "Needs a big jump and a tuck",
    ["Full wind-up for a second", "Pop hard", "Hold both triggers, then open to stop"],
    (r) => r.ok && / 540/.test(r.n) && !/Cork|Rodeo/.test(r.n),
  ],
  [
    "720",
    "720",
    "XL line only",
    ["Same as the 540", "Stay tucked longer", "Land with the skis pointing downhill"],
    (r) => r.ok && / 720/.test(r.n) && !/Cork|Rodeo/.test(r.n),
  ],
  [
    "cork",
    "Cork",
    "An off-axis spin",
    [
      "Wind up with the right stick",
      "At the lip, left stick to the lower corner, same side",
      "Tuck, then level out with the left stick",
    ],
    (r) => r.ok && /Cork|Rodeo/.test(r.n),
  ],
  [
    "air",
    "2 seconds of air",
    "Big speed, big jump",
    ["Start higher or raise the spawn speed", "Stay low on the trigger to go faster", "Pop at the lip"],
    (r) => r.ok && r.a >= 2,
  ],
];
let done = ls.get("goals", {});
function tricksUI() {
  const n = GO.filter((g) => done[g[0]]).length;
  $("tricks").innerHTML =
    `<h2>${n} of ${GO.length} landed. Tap one to learn it.</h2>` +
    GO.map(
      ([k, a, b, h]) =>
        `<button class="g ${done[k] ? "done" : ""}" data-g="${k}"><i></i><b>${a}</b><span class="d">${done[k] ? "Landed " + done[k] + (done[k] > 1 ? " times" : " time") : b}</span>${open == k ? `<ol>${h.map((x) => `<li>${x}</li>`).join("")}</ol>` : ""}</button>`,
    ).join("");
}
function score(r, t) {
  let c = 0;
  for (const g of GO) {
    let ok = false;
    try {
      ok = g[4](r || { n: "", a: 0 }, t);
    } catch {}
    if (ok) {
      done[g[0]] = (done[g[0]] || 0) + 1;
      c = 1;
    }
  }
  if (c) {
    ls.set("goals", done);
    if (tab == "tricks") tricksUI();
  }
}
// ---------- coach ----------
const FIX = {
  "Too far back": "Push the left stick forward in the air.",
  "Over the front": "Pull the left stick back a little in the air.",
  "Leaning sideways": "Take off with your shoulders straight, or open up sooner.",
  "Over-rotated": "Let go of the triggers earlier to slow the spin.",
  "Under-rotated": "Wind up longer, or hold the triggers to tuck.",
  "Skis sideways": "Point the skis downhill before you touch down.",
  "Landed too hard": "Too fast for this jump, or not enough. Aim for the steep part of the landing.",
  "Still spinning": "Open up before landing.",
  "Still holding the grab": "Let go of the grab sooner.",
  "Landed upside down": "Not enough rotation. Tuck with both triggers.",
  Backseat: "You saved it. A bit more left stick forward next time.",
  "Weight forward": "You saved it. Ease off the left stick.",
  Skidded: "You saved it. Straighten the skis earlier.",
  "Off balance": "You saved it, just.",
  Clean: "Skis flat, straight and balanced.",
};
function coach(r) {
  const e = $("coach"),
    d = [];
  if (Math.abs(r.p) > 7) d.push(Math.abs(r.p) + "° " + (r.p < 0 ? "back" : "forward"));
  if (Math.abs(r.y) > 8) d.push(Math.abs(r.y) + "° sideways");
  if (Math.abs(r.r) > 8) d.push(Math.abs(r.r) + "° tilted");
  d.push(r.a + " s air", r.h + " m drop", "hit " + r.i + " m/s");
  e.className = "p " + (r.ok ? "ok" : "bad");
  e.innerHTML = '<b></b><span></span><div class="d" style="margin-top:4px"></div>';
  e.children[0].textContent = (r.n ? r.n + ": " : "") + r.w.toLowerCase();
  e.children[1].textContent = FIX[r.w] || "";
  e.children[2].textContent = d.join(", ");
}
const L = new Link("deck", (m) => {
  $("wait").hidden = !!V;
  if (m.t == "map") {
    M = m;
    B = null;
    cx = null;
  } else if (m.t == "obj") {
    if (M) {
      M.kick = m.kick;
      M.rails = m.rails;
      ghost = null;
      draw();
    }
  } else if (m.t == "v") {
    const o = V;
    V = m;
    $("wait").hidden = true;
    $("pz").textContent = m.v == "menu" ? "Ride" : /pause|tweak|replay/.test(m.v) ? "Resume" : "Pause";
    if (o?.v != "replay" && m.v == "replay") go("rep");
    else ui();
  } else if (m.t == "s") {
    s = m;
    tick();
  } else if (m.t == "land") {
    if (m.a > 0.3 && m.w) coach(m);
    score(m);
  } else if (m.t == "trick") score(null, m.n);
  else if (m.t == "rep") {
    Rp = m;
    repTick();
  }
});
let lt = 0;
function tick() {
  if (tab == "ride") ride();
  else if (tab == "mapw") {
    const n = performance.now();
    if (n - lt > 90) {
      lt = n;
      draw();
    }
  }
}
function go(t, m) {
  tab = t;
  if (m) mode = m;
  for (const e of document.querySelectorAll("main>section")) e.hidden = e.id != t;
  for (const b of document.querySelectorAll("nav button"))
    b.setAttribute("aria-selected", b.dataset.tab == t && (t != "mapw" || b.dataset.m == mode));
  ui();
}
function ui() {
  if (!V) return;
  if (tab == "tricks") tricksUI();
  if (tab == "tune") tuneUI();
  if (tab == "rep") repUI();
  if (tab == "mapw") {
    mapUI();
    draw();
  }
  if (tab == "ride") ride();
}
// ---------- ride ----------
const N = [
  ["Force", "n", " g"],
  ["Lean", "_l", "°"],
  ["Air time", "air", " s"],
  ["Height", "ht", " m"],
  ["Rotation", "rot", "°"],
  ["Slope", "gr", "°"],
];
$("nums").innerHTML = N.map(([a, k]) => `<div><span>${a}</span><b id="n_${k}">0</b></div>`).join("");
function fit(c) {
  const d = Math.min(devicePixelRatio || 1, 2.5),
    w = c.clientWidth,
    h = c.clientHeight;
  if (c.width != ((w * d) | 0) || c.height != ((h * d) | 0)) {
    c.width = w * d;
    c.height = h * d;
  }
  const x = c.getContext("2d");
  x.setTransform(d, 0, 0, d, 0, 0);
  x.clearRect(0, 0, w, h);
  return [x, w, h];
}
function ride() {
  if (!s) return;
  s._l = Math.round(Math.abs(s.ti) * 57.3);
  $("sp").textContent = Math.round(s.sp);
  for (const [, k, u] of N) $("n_" + k).textContent = s[k] + u;
  const [x, w, h] = fit($("bal")),
    r = Math.min(w * 0.38, h * 0.29),
    X = w * 0.56,
    Y = h * 0.62,
    rail = s.st == "rail",
    bx = rail ? s.bx : Math.max(-1, Math.min(1, s.ti / 0.95)),
    by = rail ? 0 : -s.bf,
    dg = Math.max(rail ? Math.abs(s.bx) : 0, Math.abs(s.bf), s.im * 2);
  x.lineWidth = 2;
  x.strokeStyle = "#3a526b";
  for (const k of [1, 0.5]) {
    x.beginPath();
    x.arc(X, Y, r * k, 0, 7);
    x.stroke();
  }
  x.beginPath();
  x.moveTo(X - r, Y);
  x.lineTo(X + r, Y);
  x.moveTo(X, Y - r);
  x.lineTo(X, Y + r);
  x.stroke();
  x.fillStyle = "#9fb3c7";
  x.font = "600 13px Fam,sans-serif";
  x.textAlign = "center";
  x.fillText(rail ? "Rail balance" : "Forward", X, Y - r - 7);
  if (!rail) x.fillText("Back", X, Y + r + 17);
  if (s.lo > 0) {
    x.strokeStyle = "#f3f7fb";
    x.lineWidth = 6;
    x.beginPath();
    x.arc(X, Y, r + 1, Math.PI / 2 - s.lo * 1.5, Math.PI / 2 + s.lo * 1.5);
    x.stroke();
  }
  x.fillStyle = dg > 0.7 ? "#ff8272" : dg > 0.4 ? "#ffc36b" : "#5fd39a";
  x.beginPath();
  x.arc(X + bx * r * 0.92, Y + by * r * 0.92, Math.max(9, r * 0.14), 0, 7);
  x.fill();
}
// ---------- map and builder ----------
const chip = (k, v, on, t) => `<button data-${k}="${v}" aria-pressed="${!!on}">${t}</button>`;
function mapUI() {
  if (mode == "go") {
    $("mt").innerHTML = (V.parks || []).map(([k, n]) => chip("park", k, k == V.park, n)).join("");
    $("mm").innerHTML = (V.spots || []).map((n, i) => chip("spot", i, 0, n)).join("") + (cx == null ? "" : "");
  } else {
    $("mt").innerHTML = V.obj.map((n, i) => chip("obj", i, i == obj, n)).join("");
    $("mm").innerHTML =
      (ghost ? '<button data-b="put" aria-pressed="true">Place it</button>' : "<button disabled>Tap the map to aim</button>") +
      '<button data-b="l" aria-label="Turn left">⟲</button><button data-b="r" aria-label="Turn right">⟳</button>' +
      (ghost ? '<button data-b="ride">Ride from here</button>' : "") +
      (V.np
        ? `<button data-b="undo">Undo</button><button data-b="clear">${clr ? "Tap again to clear" : "Clear mine"}</button>`
        : "");
  }
}
function bake() {
  const K = 1400,
    o = document.createElement("canvas");
  o.width = o.height = K;
  const g = o.getContext("2d"),
    n = M.n,
    t = document.createElement("canvas");
  t.width = t.height = n;
  const q = t.getContext("2d"),
    I = q.createImageData(n, n),
    h = M.h,
    c = M.S / n;
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const k = j * n + i,
        a = (h[j * n + Math.max(0, i - 1)] - h[j * n + Math.min(n - 1, i + 1)]) / (2 * c),
        b = (h[Math.max(0, j - 1) * n + i] - h[Math.min(n - 1, j + 1) * n + i]) / (2 * c),
        l = Math.max(0, (a * -0.75 + 0.6 + b * -0.35) / Math.hypot(a, 1, b)),
        st = Math.hypot(a, b),
        v = Math.min(1, 0.34 + l * 0.86),
        f = M.f[k],
        rk = st > 1.0 ? 0.55 : 1,
        e =
          Math.floor(h[k] / 20) != Math.floor(h[Math.min(n * n - 1, k + 1)] / 20) ||
          Math.floor(h[k] / 20) != Math.floor(h[Math.min(n * n - 1, k + n)] / 20)
            ? 0.9
            : 1;
      const fo = Math.min(1, f * 1.3);
      I.data[k * 4] = (232 - 140 * fo) * v * e * rk;
      I.data[k * 4 + 1] = (240 - 118 * fo) * v * e * rk;
      I.data[k * 4 + 2] = (250 - 138 * fo) * v * e * rk;
      I.data[k * 4 + 3] = 255;
    }
  q.putImageData(I, 0, 0);
  g.imageSmoothingQuality = "high";
  g.drawImage(t, 0, 0, K, K);
  if (M.lake) {
    g.fillStyle = "#3f86c9";
    g.beginPath();
    g.arc((M.lake[0] / M.S + 0.5) * K, (M.lake[1] / M.S + 0.5) * K, (M.lake[2] / M.S) * K, 0, 7);
    g.fill();
  }
  B = o;
}
function view() {
  const c = $("c"),
    w = c.clientWidth,
    h = c.clientHeight,
    k = (Math.max(w, h) * z) / M.S,
    px = cx ?? (s ? s.x : 0),
    pz = cx == null ? (s ? s.z : 0) : cz;
  return { w, h, k, ox: w / 2 - px * k, oy: h / 2 - pz * k };
}
function draw() {
  if (tab != "mapw" || !M) return;
  if (!B) bake();
  const [x] = fit($("c")),
    v = view(),
    S = M.S * v.k,
    X = (a) => v.ox + a * v.k,
    Y = (a) => v.oy + a * v.k;
  x.fillStyle = "#8fa0b0";
  x.fillRect(0, 0, v.w, v.h);
  x.drawImage(B, v.ox - S / 2, v.oy - S / 2, S, S);
  x.lineCap = "round";
  x.strokeStyle = "#44566a";
  x.lineWidth = 2;
  x.setLineDash([7, 5]);
  for (const l of M.lifts || []) {
    x.beginPath();
    l.forEach((p, i) => (i ? x.lineTo(X(p[0]), Y(p[1])) : x.moveTo(X(p[0]), Y(p[1]))));
    x.stroke();
  }
  x.setLineDash([]);
  for (const q of M.kick) {
    const [a, b, sn, cs, len, wd] = q,
      P = (u, w) => [X(a + sn * u + cs * w), Y(b + cs * u - sn * w)];
    x.fillStyle = "#1f6fd6";
    x.beginPath();
    for (const [u, w] of [
      [0, -wd / 2],
      [len, -wd / 2],
      [len, wd / 2],
      [0, wd / 2],
    ])
      x.lineTo(...P(u, w));
    x.fill();
  }
  x.strokeStyle = "#c22d16";
  x.lineWidth = Math.max(2.5, v.k * 0.7);
  for (const r of M.rails) {
    x.beginPath();
    r.forEach((p, i) => (i ? x.lineTo(X(p[0]), Y(p[1])) : x.moveTo(X(p[0]), Y(p[1]))));
    x.stroke();
  }
  if (s?.mk) {
    x.beginPath();
    x.arc(X(s.mk[0]), Y(s.mk[1]), 8, 0, 7);
    x.lineWidth = 4;
    x.strokeStyle = "#0d1722";
    x.stroke();
  }
  if (ghost && mode == "build") {
    const len = [12, 10, 15, 14, 12, 7, 12][obj] || 12,
      e = [ghost[0] + Math.sin(ang) * len, ghost[1] + Math.cos(ang) * len];
    x.strokeStyle = "#ff6a2b";
    x.lineWidth = Math.max(6, v.k * 1.6);
    x.beginPath();
    x.moveTo(X(ghost[0]), Y(ghost[1]));
    x.lineTo(X(e[0]), Y(e[1]));
    x.stroke();
    x.fillStyle = "#fff";
    x.beginPath();
    x.arc(X(ghost[0]), Y(ghost[1]), 5, 0, 7);
    x.fill();
  }
  if (s) {
    x.save();
    x.translate(X(s.x), Y(s.z));
    x.rotate(Math.PI - s.y);
    x.beginPath();
    x.moveTo(0, -15);
    x.lineTo(10, 11);
    x.lineTo(0, 5);
    x.lineTo(-10, 11);
    x.closePath();
    x.fillStyle = "#ff6a2b";
    x.strokeStyle = "#fff";
    x.lineWidth = 3;
    x.stroke();
    x.fill();
    x.restore();
  }
}
{
  const c = $("c"),
    T = new Map();
  let mv = 0,
    d0 = 0;
  c.addEventListener("pointerdown", (e) => {
    T.set(e.pointerId, [e.clientX, e.clientY]);
    mv = 0;
    d0 = 0;
    try {
      c.setPointerCapture(e.pointerId);
    } catch {}
  });
  c.addEventListener("pointermove", (e) => {
    const p = T.get(e.pointerId);
    if (!p || !M) return;
    const v = view();
    if (cx == null) {
      cx = s ? s.x : 0;
      cz = s ? s.z : 0;
    }
    if (T.size == 1) {
      const dx = e.clientX - p[0],
        dy = e.clientY - p[1];
      mv += Math.hypot(dx, dy);
      if (mv > 8) {
        cx -= dx / v.k;
        cz -= dy / v.k;
      } else return;
    }
    T.set(e.pointerId, [e.clientX, e.clientY]);
    if (T.size == 2) {
      const [a, b] = [...T.values()],
        d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (d0) z = Math.max(1, Math.min(16, (z * d) / d0));
      d0 = d;
      mv = 99;
    }
    draw();
  });
  const up = (e) => {
    if (!T.delete(e.pointerId) || e.type == "pointercancel" || mv > 8 || !M || T.size) return;
    const v = view(),
      r = c.getBoundingClientRect(),
      x = (e.clientX - r.x - v.ox) / v.k,
      w = (e.clientY - r.y - v.oy) / v.k;
    if (Math.max(Math.abs(x), Math.abs(w)) > M.S * 0.46) return;
    if (mode == "go") (cmd("tp", { x, z: w }), (cx = null));
    else {
      ghost = [x, w];
      mapUI();
      draw();
    }
  };
  c.addEventListener("pointerup", up);
  c.addEventListener("pointercancel", up);
}
// ---------- tune ----------
function tuneUI() {
  if (document.activeElement?.type == "range" && $("tune").contains(document.activeElement) && $("tune").dataset.pn == V.pn)
    return;
  $("tune").dataset.pn = V.pn;
  $("tune").innerHTML =
    '<h2>How forgiving is it?</h2><div class="row">' +
    V.pre.map((k) => chip("pre", k, k == V.pn, k)).join("") +
    '</div><h2>Time and weather</h2><div class="row">' +
    V.skies.map(([k, n]) => chip("sky", k, k == V.sky, n)).join("") +
    `</div><h2>Start speed</h2><div class="row"><button data-sp="-4">Slower</button><button disabled>${V.sp} km/h</button><button data-sp="4">Faster</button><button data-c="stance">${V.sw ? "Switch" : "Regular"}</button></div><h2>Physics, changes live</h2>` +
    V.tw
      .map(
        ([k, n, a, b, st, v]) =>
          `<label><span>${n}</span><output>${(+v).toFixed(2)}</output><input type="range" data-tw="${k}" min="${a}" max="${b}" step="${st}" value="${v}" aria-label="${n}"></label>`,
      )
      .join("");
}
// ---------- replay ----------
function repUI() {
  if (V.v != "replay") {
    $("rep").innerHTML =
      '<h2>Your last 40 seconds are always recorded.</h2><button data-r="open" style="width:100%;min-height:64px" aria-pressed="true">Watch the replay</button><p class="d">Then scrub, change the camera and save a video from here.</p>';
    return;
  }
  $("rep").innerHTML =
    '<b id="rt" style="font-size:20px"></b><input type="range" id="rs" min="0" max="1" step=".02" aria-label="Replay time"><div class="d" id="ri"></div><div class="row" style="margin-top:10px"><button data-r="play" id="rpb">Pause</button><button data-r="speed" id="rsb">1x</button><button data-r="cam" id="rcb">Camera</button><button data-r="key" id="rkb">Add keyframe</button><button data-r="clear">Clear keyframes</button><button data-r="save">Save video</button><button data-r="close">Close</button></div>';
  repTick();
}
let sk = 0;
function repTick() {
  if (tab != "rep" || !$("rs") || !Rp) return;
  $("rs").max = Rp.len;
  if (!sk) $("rs").value = Rp.tm;
  $("rt").textContent = Rp.tr || "Riding";
  $("ri").textContent = `${Rp.tm.toFixed(1)} of ${Rp.len.toFixed(1)} s${Rp.msg ? ". " + Rp.msg : ""}`;
  $("rpb").textContent = Rp.play ? "Pause" : "Play";
  $("rsb").textContent = "Speed " + Rp.sp;
  $("rcb").textContent = Rp.cam;
  $("rkb").textContent = Rp.keys ? `Add keyframe (${Rp.keys})` : "Add keyframe";
}
document.addEventListener("input", (e) => {
  const d = e.target;
  if (d.dataset.tw) {
    d.previousElementSibling.textContent = (+d.value).toFixed(2);
    cmd("tw", { k: d.dataset.tw, v: +d.value });
  } else if (d.id == "rs") {
    sk = 1;
    cmd("rep", { k: "seek", v: +d.value });
    clearTimeout(repTick.t);
    repTick.t = setTimeout(() => (sk = 0), 250);
  }
});
document.addEventListener("change", (e) => e.target.type == "range" && e.target.blur());
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.b != "clear") clr = 0;
  if (d.tab) go(d.tab, d.m);
  else if (d.c) {
    if (d.c == "pause" && V?.v == "menu") cmd("reset");
    else if (d.c == "pause" && V?.v == "replay") cmd("rep", { k: "close" });
    else cmd(d.c);
  } else if (d.z != null) {
    if (+d.z) z = Math.max(1, Math.min(16, z * d.z));
    else cx = null;
    draw();
  } else if (d.park) cmd("park", { k: d.park });
  else if (d.spot != null) {
    cx = null;
    cmd("spot", { i: +d.spot });
  } else if (d.obj != null) {
    obj = +d.obj;
    mapUI();
    draw();
  } else if (d.g) {
    open = open == d.g ? null : d.g;
    tricksUI();
  } else if (d.pre) cmd("preset", { k: d.pre });
  else if (d.sky) cmd("sky", { k: d.sky });
  else if (d.sp) cmd("speed", { d: +d.sp });
  else if (d.r) {
    cmd("rep", { k: d.r });
  } else if (d.b == "l" || d.b == "r") {
    ang += ((d.b == "l" ? 1 : -1) * Math.PI) / 12;
    draw();
  } else if (d.b == "put" && ghost) cmd("put", { o: obj, x: ghost[0], z: ghost[1], r: ang });
  else if (d.b == "ride" && ghost) cmd("tp", { x: ghost[0] - Math.sin(ang) * 28, z: ghost[1] - Math.cos(ang) * 28 });
  else if (d.b == "undo") cmd("undo");
  else if (d.b == "clear") {
    if (clr) {
      clr = 0;
      cmd("clear");
    } else {
      clr = 1;
      mapUI();
    }
  }
});
addEventListener("resize", () => ui());
go("ride");
const hi = () => {
  if (!V || !M) {
    L.send({ t: "hello" });
    setTimeout(hi, 1000);
  }
};
hi();
