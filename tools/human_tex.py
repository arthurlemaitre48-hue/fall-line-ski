#!/usr/bin/env python3
"""Step 3 of the rider build: textures. usage: python3 -I tools/human_tex.py texdir prefix outname
Takes the logo off the chest, turns the jeans into plain snow pants and the bare hands into gloves
(both stored as neutral grey detail that the game tints), and writes WebP."""
import os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G

D, PRE, NAME = sys.argv[1:4]
WEB = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "web", "tex")
N = 2048
rd = lambda k: np.asarray(Image.open(f"{D}/{PRE}_{k}.tga").convert("RGB"), float) / 255
rng = np.random.default_rng(3)
yy, xx = np.mgrid[0:N, 0:N] / N
c, nm = rd("body_color"), rd("body_normal") * 2 - 1
lum = c @ np.array([0.3, 0.55, 0.15])

# chest logo: fill from the same black cloth just below it
x0, x1, y0, y1 = (int(v * N) for v in (0.518, 0.572, 0.492, 0.5225))
sh = int(0.040 * N)
m = np.zeros((N, N))
m[y0:y1, x0:x1] = 1
print("logo box", x0, x1, y0, y1)
bright = G(((c.min(-1) > 0.15) & (m > 0)).astype(float), 4) > 0.02
black = (c.max(-1) < 0.17) & ~bright & (m > 0)
fill = np.stack([G(c[..., k] * black, 10) / np.maximum(G(black.astype(float), 10), 1e-4) for k in range(3)], -1)
grain = np.roll(lum - G(lum, 4), -sh, 0)
k = (G(bright.astype(float), 2.0) * 1.6).clip(0, 1)[..., None]
c = c * (1 - k) + (fill + grain[..., None] * 0.6) * k
kn = k * m[..., None]
nm = nm * (1 - kn) + np.stack([G(nm[..., i], 12) for i in range(3)], -1) * kn

jeans = ((yy < 0.445) & ((xx < 0.300) | (xx > 0.695))).astype(float)
hand = ((yy > 0.838) & ((xx < 0.222) | (xx > 0.778))).astype(float)
tile = lambda s: (lambda a: a / np.abs(a).max())(G(rng.standard_normal((N, N)), s, mode="wrap"))


def detail(l, a, b, p, q):
    lo = G(l, b)
    return (G(l, a) / np.maximum(lo, 0.02)).clip(0.4, 1.8) ** p * (l / np.maximum(G(l, a), 0.02)).clip(0.6, 1.6) ** q


# trousers: keep the photographed shading of the folds, lose the denim wash, stitching and whiskers
d = detail(np.maximum(lum, 0.03), 7, 70, 0.55, 0.05) * (1 + 0.035 * tile(1.0))
c = c * (1 - jeans[..., None]) + (np.clip(0.735 * d, 0, 1) * jeans)[..., None]
# gloves
d = detail(lum, 9, 60, 0.35, 0.0) * (1 + 0.10 * tile(2.2))
c = c * (1 - hand[..., None]) + (np.clip(0.735 * d, 0, 1) * hand)[..., None]


def soft(s, a):
    o = np.stack([G(nm[..., i], s) for i in range(3)], -1)
    o[..., :2] *= a
    return o


gr = tile(1.6)
gy, gx = np.gradient(gr * 5)
t = soft(5, 1.15)
t[..., 0] += (0.10 * np.sin(xx * N * 0.9) + gx * 0.25) * 0.5
t[..., 1] += (0.10 * np.sin(yy * N * 0.9) + gy * 0.25) * 0.5
nm = nm * (1 - jeans[..., None]) + t * jeans[..., None]
gr = tile(3.5)
gy, gx = np.gradient(gr * 9)
t = soft(7, 0.7)
t[..., 0] += gx * 0.5
t[..., 1] += gy * 0.5
nm = nm * (1 - hand[..., None]) + t * hand[..., None]
nm /= np.linalg.norm(nm, axis=-1, keepdims=True)

img = lambda a: Image.fromarray(np.uint8(np.clip(a, 0, 1) * 255 + 0.5))
h, hn = rd("head_color"), rd("head_normal")
g = h.mean(-1, keepdims=True)
h = np.clip((g + (h - g) * 0.90) * 1.06, 0, 1)
os.makedirs(WEB, exist_ok=True)
for k, a, s, q in (("d", c, 2048, 86), ("n", nm * 0.5 + 0.5, 2048, 86), ("hd", h, 1024, 88), ("hn", hn, 1024, 88)):
    im = img(a)
    if s != N:
        im = im.resize((s, s), Image.LANCZOS)
    f = f"{WEB}/{NAME}_{k}.webp"
    im.save(f, quality=q, method=5)
    print(f, os.path.getsize(f) // 1024, "KB")
im = img(c).resize((512, 512), Image.LANCZOS)
im.save(f"{WEB}/{NAME}_lo.webp", quality=82, method=5)
