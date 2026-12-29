#!/usr/bin/env python3
"""Step 3 of the rider build: textures. usage: python3 -I tools/human_tex.py texdir prefix outname
Takes the logo off the chest, turns the jeans into plain snow pants and the bare hands into gloves
(both stored as neutral grey detail that the game tints), and writes WebP."""
import os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt, gaussian_filter as G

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

# stray white patches at the sleeve heads
sl = (yy > 0.425) & (yy < 0.50) & ((xx < 0.165) | (xx > 0.835))
wh = G(((c.min(-1) > 0.3) & sl).astype(float), 3) > 0.05
ok = sl & ~wh & (c[..., 2] > 0.25)
f_ = np.stack([G(c[..., k] * ok, 30) / np.maximum(G(ok.astype(float), 30), 1e-4) for k in range(3)], -1)
c = np.where(wh[..., None], f_, c)
gain = np.where((yy < 0.80)[..., None], 1.10, 1.0)  # the scan is a little dark for open snow light

pos = np.load(f"{D}/trousers_pos.npy").astype(float)
on = pos[..., 3] > 0
near = distance_transform_edt(~on, return_distances=False, return_indices=True)
pos = pos[near[0], near[1]]
jeans = ((yy < 0.445) & ((xx < 0.300) | (xx > 0.695))).astype(float)
hand = ((yy > 0.838) & ((xx < 0.222) | (xx > 0.778))).astype(float)
tile = lambda s: (lambda a: a / np.abs(a).max())(G(rng.standard_normal((N, N)), s, mode="wrap"))
J, H = jeans[..., None], hand[..., None]


def detail(l, a, b, p, q):
    lo = G(l, b)
    return (G(l, a) / np.maximum(lo, 0.02)).clip(0.35, 1.9) ** p * (l / np.maximum(G(l, a), 0.02)).clip(0.6, 1.6) ** q


# ---------- trousers: snow pants drawn over the photographed folds ----------
X, Yp, Zp = pos[..., 0], pos[..., 1], pos[..., 2]
side = np.sign(X)
axx = np.interp(Yp, [0.10, 0.50, 0.90], [0.117, 0.109, 0.088])
axz = np.interp(Yp, [0.10, 0.50, 0.90], [-0.020, 0.010, 0.0])
phi = np.arctan2((np.abs(X) - axx), Zp - axz)  # 0 front, +90 outside, -90 inside
Rr = 0.125  # rough radius of the finished leg in metres
arc = lambda deg: np.angle(np.exp(1j * (phi - np.radians(deg)))) * Rr
h = np.zeros((N, N))  # height in metres
al = np.ones((N, N))  # albedo
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
line = lambda d, w: np.exp(-((d / w) ** 2))


def seam(d, m, stitch=(0.007,), depth=0.0016):
    global h, al
    h -= depth * line(d, 0.0022) * m
    h += depth * 0.55 * (line(d - 0.0045, 0.004) + line(d + 0.0045, 0.004)) * m
    al *= 1 - 0.42 * line(d, 0.0020) * m
    for q in stitch:
        for sg in (1, -1):
            al *= 1 + 0.16 * line(d - sg * q, 0.0011) * m
            h -= 0.0006 * line(d - sg * q, 0.0016) * m


low = sst(0.86, 0.83, Yp)
seam(arc(97), low)
seam(arc(-88), low, ())
front = sst(-86, -80, np.degrees(phi)) * sst(95, 89, np.degrees(phi))
# articulated knee: two curved seams with a tougher panel between them
bow = 0.022 * np.cos(np.clip(phi, -1.55, 1.55)) ** 2
ku, kl_ = Yp - (0.605 + bow), Yp - (0.375 - bow)
seam(ku, front), seam(kl_, front)
knee = sst(0.001, -0.001, ku) * sst(-0.001, 0.001, kl_) * front
al *= 1 - 0.20 * knee
# back of the leg: one dart above the calf
back_ = 1 - sst(100, 94, np.abs(np.degrees(phi)))
seam(Yp - 0.47 - 0.02 * np.cos(phi) ** 2, back_ * 0.9)
# kick patch at the inner hem and a stitched hem
dg = np.degrees(phi)
kp = sst(-172, -166, dg) * sst(-28, -34, dg)
kick = kp * sst(0.176, 0.172, Yp)
al *= 1 - 0.38 * kick
seam(Yp - 0.175, kp, (0.005,)), seam(arc(-30), sst(0.176, 0.172, Yp), (0.005,), 0.001), seam(arc(-170), sst(0.176, 0.172, Yp), (0.005,), 0.001)
seam(Yp - 0.058, np.ones((N, N)), (), 0.0012)
# waistband
seam(Yp - 0.885, np.ones((N, N)))
# cargo pocket on the outside of the thigh, sitting a little to the back
px, py = arc(112), Yp - 0.605
hw, hh = 0.086, 0.086
bx = np.maximum(np.abs(px) - hw, np.abs(py) - hh)
bag = sst(0.003, -0.006, bx)
h += 0.0075 * bag + 0.004 * sst(0.0, -0.05, bx)
al *= 1 - 0.40 * line(bx, 0.0028)
al *= 1 - 0.30 * sst(0.030, 0.0, bx) * (bx > 0) * (py < 0.03)
al *= 1 + 0.14 * line(bx + 0.007, 0.0012)
fl = np.maximum(np.abs(px) - hw - 0.004, np.abs(py - hh + 0.016) - 0.026 - 0.006 * np.cos(px / hw * 1.5))
flap = sst(0.0015, -0.003, fl)
h += 0.005 * flap
al *= 1 - 0.45 * line(fl, 0.0024) * (py < hh - 0.01)
al *= 1 - 0.32 * sst(0.022, 0.0, fl) * (fl > 0) * (bx < 0)
al *= 1 + 0.14 * line(fl + 0.006, 0.0012)
seam(px, bag * (1 - flap), (0.004,), 0.0012)

lum = lum * 1.0
fold = detail(np.maximum(lum, 0.03), 5, 110, 0.50, 0.04)
hs = G(h, 0.7)
gy, gx = np.gradient(hs)
sx, sy = 2 * np.pi * Rr / 530, 0.80 / 790  # metres per texel around and along the leg
g1, g2 = np.gradient(tile(1.1))
shade = (1 + 0.05 * tile(0.9)) * (1 + 0.05 * tile(9))
c = c * (1 - J) + (np.clip(0.66 * np.clip(fold, 0.5, 1.35) * al**0.75 * shade, 0, 1))[..., None] * J
# ---------- gloves ----------
d = detail(lum, 9, 60, 0.35, 0.0) * (1 + 0.10 * tile(2.2))
c = c * (1 - H) + (np.clip(0.735 * d, 0, 1))[..., None] * H


def soft(s, a):
    o = np.stack([G(nm[..., i], s) for i in range(3)], -1)
    o[..., :2] *= a
    return o


t = soft(3.2, 1.45)
wv = (np.sin(xx * N * 1.55) * np.sin(yy * N * 1.55)) * 0.05
t[..., 0] += -np.clip(gx / sx, -1.2, 1.2) + g2 * 0.9 + wv
t[..., 1] += np.clip(gy / sy, -1.2, 1.2) + g1 * 0.9 + wv
nm = nm * (1 - J) + t * J
g1, g2 = np.gradient(tile(3.5) * 9)
t = soft(7, 0.7)
t[..., 0] += g2 * 0.5
t[..., 1] += g1 * 0.5
nm = nm * (1 - H) + t * H
# jacket folds a little deeper, and their valleys a little darker, so that they still read from behind under a flat sky
K = 1 - np.maximum(J, H)
nm[..., :2] *= 1 + 0.30 * K
nm /= np.linalg.norm(nm, axis=-1, keepdims=True)
gx, gy = -nm[..., 0] / np.maximum(nm[..., 2], 0.25), nm[..., 1] / np.maximum(nm[..., 2], 0.25)
kx, ky = np.meshgrid(np.fft.fftfreq(N) * 2 * np.pi, np.fft.fftfreq(N) * 2 * np.pi)
k2 = kx * kx + ky * ky
k2[0, 0] = 1
ht = np.real(np.fft.ifft2((-1j * kx * np.fft.fft2(gx) - 1j * ky * np.fft.fft2(gy)) / k2))
cav = sum(w * (ht - G(ht, s)) / s for s, w in ((10, 1.0), (30, 1.0)))
cav = np.clip(1 + 1.0 * np.clip(cav, -0.4, 0.2), 0.6, 1.2)
print("cavity", np.percentile(cav, [2, 25, 50, 75, 98]))
c = np.clip(c * gain, 0, 1) * (cav ** (0.75 - 0.35 * np.maximum(jeans, hand)))[..., None]
# no black bleeding in at the island edges
use = np.zeros((N, N), bool)
use |= (c.max(-1) > 0.02) | on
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
