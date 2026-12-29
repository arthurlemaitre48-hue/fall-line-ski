// Worker: ray-traced terrain shadow, sky visibility and bounce light while the sun moves.
let H, N, S, n;
const cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
onmessage = (e) => {
  const d = e.data;
  if (d.H) {
    H = d.H;
    N = d.N;
    S = d.S;
    n = d.n;
    return;
  }
  const s = d.sun,
    l = Math.hypot(s[0], s[2]) || 1e-3,
    ty = s[1] / l,
    dx = s[0] / l,
    dz = s[2] / l,
    c = S / N,
    k = N / 512,
    o = new Float32Array(512 * 512);
  for (let j = 0; j < 512; j++)
    for (let i = 0; i < 512; i++) {
      const x = i * k + 0.5,
        y = j * k + 0.5,
        h = H[(y | 0) * N + (x | 0)] + 1.5;
      let v = 1,
        q = 3;
      while (q < 420) {
        const u = x + dx * q,
          w = y + dz * q;
        if (u < 0 || w < 0 || u >= N || w >= N) break;
        const f = h + q * c * ty - H[(w | 0) * N + (u | 0)];
        if (f < 0) {
          v = Math.min(v, cl(1 + f / (q * c * 0.035 + 2)));
          if (v <= 0) break;
        }
        q *= 1.13;
      }
      o[j * 512 + i] = v;
    }
  const st = N / n,
    bo = new Float32Array(n * n),
    D = [];
  for (let a = 0; a < 8; a++) D.push([Math.cos(a * 0.7854 + 0.2), Math.sin(a * 0.7854 + 0.2)]);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * st,
        y = (j + 0.5) * st,
        h = H[(y | 0) * N + (x | 0)] + 1;
      let b = 0;
      for (const [ex, ey] of D) {
        let m = 0,
          mu = 0,
          mv = 0;
        for (let q = 2.5; q < 170; q *= 1.55) {
          const u = x + ex * q,
            w = y + ey * q;
          if (u < 0 || w < 0 || u >= N || w >= N) break;
          const g = (H[(w | 0) * N + (u | 0)] - h) / (q * c);
          if (g > m) {
            m = g;
            mu = u;
            mv = w;
          }
        }
        const g = (m * m) / (1 + m * m);
        if (g > 0) b += g * o[((mv / k) | 0) * 512 + ((mu / k) | 0)];
      }
      bo[j * n + i] = b / 8;
    }
  const up = (A, m, g) => {
    const r = new Uint8Array(N * N),
      t = N / m;
    for (let j = 0; j < N; j++) {
      const v = cl((j + 0.5) / t - 0.5, 0, m - 1.001),
        b = v | 0,
        q = v - b;
      for (let i = 0; i < N; i++) {
        const u = cl((i + 0.5) / t - 0.5, 0, m - 1.001),
          a = u | 0,
          p = u - a,
          z = b * m + a;
        r[j * N + i] = Math.min(
          255,
          ((A[z] * (1 - p) + A[z + 1] * p) * (1 - q) + (A[z + m] * (1 - p) + A[z + m + 1] * p) * q) * g,
        );
      }
    }
    return r;
  };
  const a = up(o, 512, 255),
    b = up(bo, n, 408);
  postMessage({ a, b }, [a.buffer, b.buffer]);
};
