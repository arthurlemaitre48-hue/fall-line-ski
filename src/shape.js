// Snow shapes: the ground a park crew would push up. Everything is a height added to the natural hill.
import { vn } from "./world.js";
const cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x),
  ss = (a, b, x) => {
    x = cl((x - a) / (b - a));
    return x * x * (3 - 2 * x);
  },
  // soft maximum: where a shape meets the hill it is raked in over a metre or two, never a crease
  smax = (a, b, k) => {
    const h = Math.max(k - Math.abs(a - b), 0) / k;
    return Math.max(a, b) + h * h * k * 0.25;
  };
const RAD = Math.PI / 180;
// ---------- jumps ----------
// along the jump u runs downhill from the lip. Transition (arc), table, rolled knuckle, landing at one pitch, run-out.
export function setupJump(e, g) {
  e.s = Math.sin((e.a ??= 0));
  e.c = Math.cos(e.a);
  const at = (u) => {
    let s = 0;
    for (const v of [-0.35, 0, 0.35]) s += g(e.x + e.s * u + e.c * v * e.w, e.z + e.c * u - e.s * v * e.w) / 3;
    return s;
  };
  const th = e.th * RAD,
    a0 = Math.atan(cl((at(-30) - at(-9)) / 21, 0.02, 0.45));
  e.a0 = a0;
  e.L = e.R * (Math.sin(th) + Math.sin(a0));
  e.y0 = at(-e.L);
  e.yl = e.y0 + e.R * (Math.cos(a0) - Math.cos(th));
  e.dk = e.dk ?? (e.step ? 0.03 : 0.06);
  e.lp = e.step ? 0 : 0.22;
  e.kn = Math.max(2.5, e.T * 0.26);
  e.tl = Math.tan(e.ld * RAD);
  e.h = Math.max(e.yl - at(0), 0.3);
  // the landing runs until it meets the hill
  let u = e.T + 4;
  while (u < e.T + e.Ld * 1.7 && profile(e, u) > at(u) - 0.4) u += 1.5;
  e.end = u + 6;
  e.ok = 1;
}
export function profile(e, u) {
  if (u <= 0) {
    const f = Math.asin(cl((u + e.L) / e.R - Math.sin(e.a0), -1, 1));
    return u < -e.L ? e.y0 - (u + e.L) * Math.tan(e.a0) : e.y0 + e.R * (Math.cos(e.a0) - Math.cos(f));
  }
  const k = e.T - e.kn * 0.45;
  let y = e.yl - e.lp * ss(0, 0.55, u) - e.dk * Math.min(u, k);
  if (u > k) {
    const q = Math.min(u - k, e.kn);
    y -= e.dk * q + ((e.tl - e.dk) * q * q) / (2 * e.kn);
    if (u > k + e.kn) y -= e.tl * (u - k - e.kn);
  }
  return y;
}
export const hill = (e, u, v) => {
  if (!e.H) return 0;
  const m = e.T * 0.55,
    q = u < m ? ss(-46 - e.T, m, u) : 1 - ss(m, e.T + e.Ld * 1.15, u);
  return e.H * q * Math.exp(-((v / (e.w * 1.5 + 5)) ** 2));
};
export function jumpAt(e, u, v, g) {
  if (u < -e.L || u > e.end) return g;
  const p = profile(e, u),
    a = Math.abs(v),
    sd = v < 0 ? 1 : 0,
    // funnel in, straight lip, table that opens out, landing half as wide again
    w =
      e.w / 2 +
      (u < 0 ? -u * 0.07 : e.step ? Math.min(u, e.T) * 0.05 : Math.min(u, e.T) * 0.07 + cl(u - e.T, 0, 26) * 0.14) +
      (u > 1 ? (vn(u / 6.5 + e.x, sd * 9 + e.z) - 0.5) * 1.5 * ss(1, 6, u) : 0),
    // shoulders: cut steep at the edge, then loose snow that runs out flat. No two sides alike
    o = Math.max(0, a - w) * (0.82 + 0.5 * vn(u / 13 + e.z, sd * 7 + e.x)),
    q = Math.sqrt(o * o + 0.3) - 0.548,
    f = 0.3 * q + 2.1 * (1 - Math.exp(-q / 3.6)),
    m = smax(g, p - f, u < 0 ? 0.4 : 2.2),
    inn = (1 - ss(w - 0.6, w + 0.4, a)) * ss(-e.L, -e.L + 5, u) * (1 - ss(e.T, e.T + 5, u));
  let h = m + (p - m) * inn;
  if (u < -e.L + 5) h = g + (h - g) * ss(-e.L, -e.L + 5, u);
  if (u > e.end - 8) h = g + (h - g) * (1 - ss(e.end - 8, e.end, u));
  return h;
}
// ---------- berms ----------
export function bankAt(e, x, z) {
  let bd = 1e9,
    bs = 0,
    bt = 0,
    acc = 0;
  for (let i = 0; i < e.p.length - 1; i++) {
    const [x0, z0] = e.p[i],
      [x1, z1] = e.p[i + 1],
      ex = x1 - x0,
      ez = z1 - z0,
      l = Math.hypot(ex, ez),
      t = cl(((x - x0) * ex + (z - z0) * ez) / (l * l)),
      dx = x - x0 - ex * t,
      dz = z - z0 - ez * t,
      d = Math.hypot(dx, dz);
    if (d < bd) {
      bd = d;
      bs = Math.sign(ex * dz - ez * dx) || 1;
      bt = acc + l * t;
    }
    acc += l;
  }
  if (bd > e.w * 1.5) return 0;
  const inside = bs == e.sd,
    k = ss(0, 16, bt) * (1 - ss(acc - 16, acc, bt)),
    q = inside ? 1 - bd / e.w : 1 - bd / (e.w * 0.85);
  if (q <= 0) return 0;
  // ridden side is a curve that steepens to the crest; the back falls away
  return e.h * k * (inside ? Math.pow(q, 1.9) * (1 - 0.12 * ss(0.8, 1, q)) + 0.06 * ss(0.8, 1, q) : ss(0, 1, q) * 0.94);
}
export function setupBank(e) {
  // the run is on the hollow side of the curve
  const a = e.p[0],
    b = e.p[(e.p.length / 2) | 0],
    c = e.p[e.p.length - 1],
    ex = c[0] - a[0],
    ez = c[1] - a[1];
  e.sd = -Math.sign(ex * (b[1] - a[1]) - ez * (b[0] - a[0])) || 1;
}
