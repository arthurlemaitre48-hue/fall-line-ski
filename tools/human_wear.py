# included by human.py: gloves, trousers, jacket, helmet, goggles, export
from scipy.ndimage import gaussian_filter, map_coordinates
from PIL import Image

OUT = []  # name, position, normal, uv, weights (or None), aux(ao,sway,class,push), faces, coarse faces


def rot(c, ax, a):
    ax = ax / np.linalg.norm(ax)
    K = np.array([[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]])
    m = np.eye(4)
    m[:3, :3] = np.eye(3) + np.sin(a) * K + (1 - np.cos(a)) * K @ K
    m[:3, 3] = c - m[:3, :3] @ c
    return m


# ---------- gloves: curl the fingers round the pole ----------
GRIP = {}
hp = vP.copy()
XF = [np.eye(4) for _ in BN]
for s, sg in (("L", 1), ("R", -1)):
    q = lambda n: jp(f"{s}_{n}")
    w, mid = q("Hand"), (q("Finger1") + q("Finger2") + q("Finger3") + q("Finger4")) / 4
    fwd = nrm(mid - w)
    across = nrm(q("Finger1") - q("Finger4"))
    pal = nrm(np.cross(fwd, across)) * sg
    # the palm is the side the resting fingers already bend to
    tip = (q("Finger22") + q("Finger32")) / 2 - (q("Finger21") + q("Finger31")) / 2
    if tip @ pal < fwd @ pal:
        pal = -pal
    for k, ang in ((1, (62, 78, 48)), (2, (66, 82, 50)), (3, (68, 84, 50)), (4, (66, 84, 48))):
        T = np.eye(4)
        for j, a in zip(("", "1", "2"), ang):
            p0 = q(f"Finger{k}{j}")
            d = nrm(q(f"Finger{k}1") - q(f"Finger{k}"))
            T = T @ rot(p0, np.cross(d, pal), np.radians(a))
            XF[BN.index(f"Bip01_{s}_Finger{k}{j}")] = T
    T = np.eye(4)
    d = nrm(q("Finger02") - q("Finger0"))
    for j, (ax, a) in zip(("", "1", "2"), ((np.cross(d, pal), 34), (np.cross(d, -across + 0.4 * pal), 34), (np.cross(d, -across + 0.4 * pal), 42))):
        T = T @ rot(q("Finger0" + j), ax, np.radians(a))
        XF[BN.index(f"Bip01_{s}_Finger0{j}")] = T
    c = np.mean([(XF[BN.index(f"Bip01_{s}_Finger{k}")] @ np.r_[q(f"Finger{k}1"), 1])[:3] for k in (1, 2, 3, 4)], 0)
    GRIP[s] = dict(p=(mid * 0.5 + c * 0.5 + pal * 0.012).tolist(), a=across.tolist(), f=fwd.tolist(), n=pal.tolist())
X4 = np.stack(XF)
h4 = np.c_[vP, np.ones(n)]
sj, sw = SJ[first], SW[first].astype(float)
hp = np.einsum("ij,ijk->ik", sw, np.einsum("ijkl,il->ijk", X4[sj], h4))[:, :3]
v, f = take(["hand"])
p, u, w = hp[v], vU[v], vW[v]
pid0 = weld(vP[v])
q = pull(p, pid0)
L_ = lap(pid0, f)
for _ in range(3):
    q = q * 0.5 + (L_ @ q) * 0.5
Ng = vnormal(q[pid0], f, pid0)
sd = np.where(p[:, 0] > 0, "L", "R")
wr = np.array([np.linalg.norm(vP[a] - J0[b + "ha"]) for a, b in zip(v, sd)])
q = q[pid0] + Ng * 0.0052
OUT.append(["hand", q, vnormal(q, f, pid0), u, w, dict(cls=2, sway=0.0, push=0.0), f, f])


# ---------- texture height, so the draped folds follow the photographed ones ----------
TEXD, PRE = sys.argv[3], sys.argv[4]
nm = np.asarray(Image.open(f"{TEXD}/{PRE}_body_normal.tga").convert("RGB").resize((1024, 1024), Image.LANCZOS), float) / 127.5 - 1
gx, gy = -nm[..., 0] / np.maximum(nm[..., 2], 0.25), nm[..., 1] / np.maximum(nm[..., 2], 0.25)
kx, ky = np.meshgrid(np.fft.fftfreq(1024) * 2 * np.pi, np.fft.fftfreq(1024) * 2 * np.pi)
k2 = kx * kx + ky * ky
k2[0, 0] = 1
HT = np.real(np.fft.ifft2((-1j * kx * np.fft.fft2(gx) - 1j * ky * np.fft.fft2(gy)) / k2))
HT -= gaussian_filter(HT, 40)
HT = gaussian_filter(HT, 2.2)
HT /= np.percentile(np.abs(HT), 98)
height = lambda uv: map_coordinates(HT, [(1 - uv[:, 1]) * 1023, uv[:, 0] * 1023], order=1, mode="nearest")


def capd(p, a, b, r0, r1):
    d = b - a
    t = np.clip((p - a) @ d / (d @ d), 0, 1)[:, None]
    return np.linalg.norm(p - a - d * t, axis=1) - (r0 + (r1 - r0) * t[:, 0])


def boot(p):  # p mirrored to the left side; the boot shell of the game in the rest pose
    q = p - (J0["Lft"] - V(0, 0.17, -0.05))
    b = np.abs(q - V(0, 0.076, 0.004)) - V(0.030, 0.018, 0.142)
    box = np.linalg.norm(np.maximum(b, 0), axis=1) + np.minimum(b.max(1), 0) - 0.024
    return np.minimum(np.minimum(box, capd(q, V(0, 0.12, 0.07), V(0, 0.16, 0.01), 0.042, 0.05)), capd(q, V(0, 0.12, -0.058), V(0, 0.33, -0.006), 0.074, 0.080))


def push(x, sdf, m=0.0):
    d = sdf(x)
    i = np.where(d < m)[0]
    if len(i):
        y, e = x[i], 0.002
        g = np.stack([sdf(y + V(*r)) - sdf(y - V(*r)) for r in ((e, 0, 0), (0, e, 0), (0, 0, e))], 1)
        x[i] = y + nrm(g) * (m - d[i])[:, None]
    return x


# ---------- trousers ----------
HIP, KNE, ANK = J0["Lth"], J0["Lsh"], jp("L_Foot")


def leg_axis(y):
    x = np.interp(y, [ANK[1], KNE[1], HIP[1]], [ANK[0] + 0.012, KNE[0] + 0.018, HIP[0] + 0.012])
    return x, np.interp(y, [ANK[1], KNE[1], HIP[1]], [ANK[2] + 0.012, KNE[2], 0.0])




def trim(v, f, y, cx=0.0):
    """drop the lining that turns inwards at a hem, so the edge can hang free"""
    fn, c = nrm(fnormal(vP[v], f)), vP[v][f].mean(1)
    d = np.c_[c[:, 0] - np.sign(c[:, 0]) * cx, c[:, 2]]
    bad = (c[:, 1] < y) & ((fn[:, [0, 2]] * nrm(d)).sum(1) < 0.35)
    k = np.unique(f[~bad])
    r = np.full(len(v), -1)
    r[k] = np.arange(len(k))
    return v[k], r[f[~bad]]


def cut(v, f):
    f = f[vU[v][f][:, :, 1].mean(1) > 0.5795]
    k = np.unique(f)
    r = np.full(len(v), -1)
    r[k] = np.arange(len(k))
    return v[k], r[f]


v, f = cut(*take(["jeans"]))
fl0 = f
p, u, w = vP[v], vU[v], vW[v]
for _ in range(2):
    f, p, u, w = subdivide(f, p, u, w)
pid = weld(p)
o = pull(p, pid)
uw = pull(u, pid)
sL, sR = set(pid[np.unique(f[u[f[:, 0], 0] > 0.5])]), set(pid[np.unique(f[u[f[:, 0], 0] < 0.5])])
crotch = o[list(sL & sR)][:, 1].min()
print("crotch", crotch, "hem", o[:, 1].min(), "top", o[:, 1].max(), len(o), len(f))
# level the hem: the photographed jeans ride up over the instep
lv = 0.030 + (uw[:, 1] - 0.585) * 2.75
kk = ss(0.36, 0.16, o[:, 1])
o[:, 1] = o[:, 1] * (1 - kk) + lv * kk
s = np.where(o[:, 0] < 0, -1.0, 1.0)
ax, az = leg_axis(o[:, 1])
leg = 1 - ss(crotch - 0.06, crotch + 0.07, o[:, 1])
mx = o[:, 0] * s
k = 1.66 + 0.16 * ss(0.62, 0.25, o[:, 1])
lx, lz = ax + (mx - ax) * k, az + (o[:, 2] - az) * k
wst = ss(0.93, 0.84, o[:, 1])
bx, bz = mx * (1.05 + 0.20 * wst), o[:, 2] * (1.05 + 0.22 * wst)
x0 = np.c_[bx * (1 - leg) + lx * leg, o[:, 1], bz * (1 - leg) + lz * leg]
# low crotch: the middle of the seat hangs down
low = np.exp(-((mx / 0.075) ** 2)) * ss(0.93, crotch, o[:, 1]) * ss(crotch - 0.25, crotch, o[:, 1])
pat = x0.copy()
ys = np.linspace(0, 1, 500)
st = (ys < crotch + 0.02) * (0.06 + 0.16 * np.exp(-(((ys - 0.50) / 0.07) ** 2)) + 0.62 * ss(0.34, 0.20, ys))
ex = np.cumsum(st[::-1])[::-1] * (ys[1] - ys[0])
print("spare trouser length", ex[0])
pat[:, 1] -= np.interp(o[:, 1], ys, ex) + low * 0.085
top, hem = crotch + 0.02, o[:, 1].min()
x0[:, 1] = np.where(o[:, 1] < top, top - (top - o[:, 1]) * (top - 0.085) / (top - hem), o[:, 1]) - low * 0.075
Nn = pull(vnormal((x0 * np.c_[s, s * 0 + 1, s * 0 + 1])[pid], f, pid), pid)
x0[:, 0] *= s
pat[:, 0] *= s
x0 += Nn * (height(uw) * 0.014 * leg)[:, None]
mir = np.c_[s, np.ones((len(o), 2))]


def leg_sdf(q):
    return np.minimum(capd(q, HIP + V(0.004, -0.02, 0), KNE, 0.100, 0.080), capd(q, KNE, ANK + V(0, 0.12, 0), 0.078, 0.060))


def hit_leg(x):
    y = x * mir
    y = push(y, leg_sdf, 0.004)
    y = push(y, boot, 0.004)
    m = o[:, 1] < crotch - 0.02
    y[m, 0] = np.maximum(y[m, 0], 0.006)
    y[:, 1] = np.maximum(y[:, 1], 0.045)
    return y * mir


im = np.where(o[:, 1] > 0.875, 0.0, 1.0)
cons = springs(pid, f, pat, 0.045)
print("springs", len(cons), sum(len(c[0]) for c in cons))
x = drape(x0, cons, im, V(0, -9.8, 0), hit_leg, 240, 10)
L_ = lap(pid, f)
x = x * 0.78 + (L_ @ x) * 0.22
TR = x.copy()
# weights: smooth them, let the hem ride on the boot
wv = pull(w, pid)
for _ in range(10):
    wv = wv * 0.4 + (L_ @ wv) * 0.6
PM = np.zeros((2048, 2048, 4), "f4")
fv_, ff_ = cut(*take(["jeans"]))
for t in ff_:
    a, q = vU[fv_][t] * V(2048, -2048) + V(0, 2048), vP[fv_][t]
    lo, hi = np.floor(a.min(0)).astype(int) - 2, np.ceil(a.max(0)).astype(int) + 3
    gx_, gy_ = np.meshgrid(np.arange(lo[0], hi[0]) + 0.5, np.arange(lo[1], hi[1]) + 0.5)
    e1, e2 = a[1] - a[0], a[2] - a[0]
    dt = e1[0] * e2[1] - e1[1] * e2[0]
    if abs(dt) < 1e-9:
        continue
    b1 = ((gx_ - a[0, 0]) * e2[1] - (gy_ - a[0, 1]) * e2[0]) / dt
    b2 = ((gy_ - a[0, 1]) * e1[0] - (gx_ - a[0, 0]) * e1[1]) / dt
    m = (b1 > -0.02) & (b2 > -0.02) & (b1 + b2 < 1.02)
    iy, ix = np.clip(gy_[m].astype(int), 0, 2047), np.clip(gx_[m].astype(int), 0, 2047)
    PM[iy, ix, :3] = q[0] * (1 - b1 - b2)[m][:, None] + q[1] * b1[m][:, None] + q[2] * b2[m][:, None]
    PM[iy, ix, 3] = 1
np.save(os.path.join(TEXD, "trousers_pos.npy"), PM)
OUT.append(["jeans", x[pid], vnormal(x[pid], f, pid), u, wv[pid], dict(cls=1, sway=(ss(0.75, 0.2, x[:, 1]) * 0.5)[pid], push=0.0), f, fl0])

# ---------- jacket ----------
v, f = trim(*take(["torso", "sleeve", "hood"]), 0.935)
fl0 = f
p, u, w, c = vP[v], vU[v], vW[v], vc[v]
for _ in range(2):
    f, p, u, w, c = subdivide(f, p, u, w, c)
pid = weld(p)
L_ = lap(pid, f)
o, uw, wv, cw = pull(p, pid), pull(u, pid), pull(w, pid), pull(c, pid)
s = np.where(o[:, 0] < 0, -1.0, 1.0)
arm = sum(wv[:, RI[a + b]] for a in "LR" for b in ("ua", "la", "ha"))
for _ in range(8):
    arm = arm * 0.4 + (L_ @ arm) * 0.6
arm = ss(0.12, 0.85, arm)
hood = (cw == C["hood"]).astype(float)
for _ in range(4):
    hood = hood * 0.5 + (L_ @ hood) * 0.5
# torso: longer below the chest, wider towards the hem
ys = np.linspace(0.86, 1.6, 400)
st = 1 + 0.30 * ss(1.33, 1.12, ys) - 0.10 * ss(0.945, 0.915, ys)
ym = 1.6 - (np.cumsum(st[::-1]) * (ys[1] - ys[0]))[::-1]
ym += 1.6 - ym[-1]
ty = np.interp(o[:, 1], ys, ym)
print("jacket hem", ty.min(), "from", o[:, 1].min())
dn = ss(1.40, 1.02, o[:, 1])
kx, kz = 1.05 + 0.27 * dn, 1.06 + 0.30 * dn
band = ss(0.935, 0.915, o[:, 1])
tor = np.c_[o[:, 0] * kx, ty, (o[:, 2] + 0.008) * kz - 0.008]
tpat = np.c_[o[:, 0] * (kx - 0.07 * band), ty - 0.05 * ss(1.2, 0.95, o[:, 1]), (o[:, 2] + 0.008) * (kz - 0.07 * band) - 0.008]
# sleeves: wide, longer than the arm so that they bunch at the glove
mp = o * np.c_[s, s * 0 + 1, s * 0 + 1]
S0, E0, W0 = J0["Lua"], J0["Lla"], J0["Lha"]
d1, d2 = nrm(E0 - S0), nrm(W0 - E0)
l1, l2 = np.linalg.norm(E0 - S0), np.linalg.norm(W0 - E0)
t1, t2 = (mp - S0) @ d1, (mp - E0) @ d2
on2 = ss(-0.05, 0.05, t2)
al = np.where(t2 > 0, l1 + t2, np.minimum(t1, l1))
c1, c2 = S0 + d1 * t1[:, None], E0 + d2 * t2[:, None]
cen = c1 * (1 - on2)[:, None] + c2 * on2[:, None]
dr = d1 * (1 - on2)[:, None] + d2 * on2[:, None]
cuff = ss(l1 + l2 - 0.085, l1 + l2 - 0.045, al)
kr = 1.03 + 0.55 * ss(0.03, 0.24, al) - 0.40 * cuff
slv = cen + (mp - cen) * kr[:, None] + V(0, -0.012, 0) * ss(0.0, 0.2, al)[:, None] + dr * (0.030 * ss(0.3, 0.55, al))[:, None]
spat = slv + dr * (np.maximum(al, 0) * 0.17)[:, None]
m3 = np.c_[s, s * 0 + 1, s * 0 + 1]
slv, spat = slv * m3, spat * m3
x0 = tor * (1 - arm)[:, None] + slv * arm[:, None]
pat = tpat * (1 - arm)[:, None] + spat * arm[:, None]
# hood: bigger, lower and further back, to sit behind the helmet
hc = V(0, 1.49, -0.03)
hx = hc + (o - hc) * V(1.24, 1.10, 1.30) + np.c_[o[:, 0] * 0, -0.036 * ss(1.50, 1.58, o[:, 1]) - 0.02 * ss(0.0, -0.12, o[:, 2]), -0.026 * ss(0.02, -0.10, o[:, 2])]
hx += pull(vnormal(o[pid], f, pid), pid) * (height(uw) * 0.007)[:, None]
x0 = x0 * (1 - hood)[:, None] + hx * hood[:, None]
pat = pat * (1 - hood)[:, None] + hx * hood[:, None]
Nn = pull(vnormal(x0[pid], f, pid), pid)
x0 += Nn * (height(uw) * 0.009 * (1 - hood) * ss(1.45, 1.35, o[:, 1]))[:, None]
# keep outside the body and the trousers
bd = np.c_[o[:, 0] * 1.03, ty, o[:, 2] * 1.03]
bn = pull(vnormal(o[pid], f, pid), pid)
TH, TY = 48, 40
tb = np.zeros((TH, TY))
ti = ((np.arctan2(TR[:, 0], TR[:, 2]) / (2 * np.pi) + 1) % 1 * TH).astype(int) % TH
yi = np.clip(((TR[:, 1] - 0.55) / 0.45 * TY).astype(int), 0, TY - 1)
np.maximum.at(tb, (ti, yi), np.hypot(TR[:, 0], TR[:, 2]) * (TR[:, 1] > 0.55))
for _ in range(2):
    tb = np.maximum(tb, (np.roll(tb, 1, 0) + np.roll(tb, -1, 0)) / 2)
    tb[:, 1:-1] = np.maximum(tb[:, 1:-1], (tb[:, 2:] + tb[:, :-2]) / 2)
tb = gaussian_filter(tb, 0.8, mode=("wrap", "nearest"))
tor_i = np.where((arm < 0.35) & (hood < 0.3))[0]
arm_i = np.where(arm > 0.5)[0]


def hit_body(x):
    i = tor_i
    d = ((x[i] - bd[i]) * bn[i]).sum(1)
    x[i] += bn[i] * np.maximum(-d, 0)[:, None]
    j = i[x[i, 1] < 0.93]
    r = np.hypot(x[j, 0], x[j, 2]) + 1e-9
    a = (np.arctan2(x[j, 0], x[j, 2]) / (2 * np.pi) + 1) % 1 * TH - 0.5
    lim = map_coordinates(tb, [a, (x[j, 1] - 0.55) / 0.45 * TY - 0.5], order=1, mode="grid-wrap") + 0.017
    k = np.maximum(lim / r, 1)
    x[j, 0] *= k
    x[j, 2] *= k
    y = x[arm_i] * m3[arm_i]
    y = push(y, lambda q: np.minimum(capd(q, S0, E0, 0.066, 0.054), capd(q, E0, W0, 0.054, 0.043)), 0.0)
    x[arm_i] = y * m3[arm_i]
    return x


im = np.ones(len(o))
im[(hood > 0.05) | ((o[:, 1] > 1.46) & (np.abs(o[:, 0]) < 0.12))] = 0
im[al > l1 + l2 - 0.035] = 0
gr = np.c_[o[:, 0] * 0, -9.8 * (1 - 0.6 * arm), o[:, 0] * 0]
cons = springs(pid, f, pat, 0.05)
print("jacket", len(o), len(f), "springs", len(cons), sum(len(c[0]) for c in cons))
x = drape(x0, cons, im, gr, hit_body, 200, 9)
x = x * 0.8 + (L_ @ x) * 0.2
JK = x.copy()
for _ in range(12):
    wv = wv * 0.4 + (L_ @ wv) * 0.6
# the skirt of the jacket follows the thighs a little
hm_ = ss(0.98, 0.72, x[:, 1]) * (1 - arm)
sidew = ss(-0.10, 0.10, x[:, 0])
legw = 0.42 * hm_ * ss(-0.10, 0.10, x[:, 2] + 0.05)
wv *= (1 - hm_)[:, None]
wv[:, RI["pel"]] += hm_ - legw
wv[:, RI["Lth"]] += legw * sidew
wv[:, RI["Rth"]] += legw * (1 - sidew)
sway = np.maximum(ss(1.15, 0.72, x[:, 1]) * (1 - arm), 0.35 * hood * ss(1.50, 1.56, x[:, 1]))
sway = np.maximum(sway, 0.35 * arm * ss(0.05, 0.3, al) * (1 - cuff))
OUT.append(["jacket", x[pid], vnormal(x[pid], f, pid), u, wv[pid], dict(cls=0, sway=sway[pid], push=np.where(hood > 0.3, 0.5 + 0.5 * hood, 0.45 * ss(1.02, 0.86, x[:, 1]) * (1 - arm))[pid]), f, fl0])
# laces follow the closest point of the jacket
v, f = take(["lace"])
from scipy.spatial import cKDTree
kd = cKDTree(o)
_, i = kd.query(vP[v])
OUT.append(["lace", vP[v] + (JK - o)[i] + Nn[i] * 0.004, vnormal(vP[v], f, weld(vP[v])), vU[v], wv[i], dict(cls=4, sway=sway[i], push=0.0), f, f[:0]])

# ---------- neck gaiter: a soft tube that falls into two rolls ----------
th = np.linspace(0, 2 * np.pi, 40, endpoint=False)
fr = 0.5 + 0.5 * np.cos(th)
rows, wr_ = [], []
jl = 0.012 * np.sin(th * 2 + 0.7) + 0.006 * np.sin(th * 3 + 2)
for t, r, ro in ((0.0, 0.092, 0), (0.16, 0.090, 0.002), (0.30, 0.080, 0.010), (0.40, 0.076, 0.000), (0.52, 0.078, 0.009), (0.64, 0.071, 0.010), (0.74, 0.069, 0.000), (0.86, 0.070, 0.006), (0.95, 0.068, 0.005), (1.0, 0.063, 0.001), (0.97, 0.058, 0.0)):
    y0 = 1.470 + 0.000 * fr
    y1 = 1.612 - 0.030 * fr
    y = y0 + (y1 - y0) * t + jl * np.sin(np.pi * t) * 0.8
    rx = r + ro * (0.7 + 0.3 * np.sin(th * 2 + t * 5)) - 0.006
    rz = rx * (1.06 + 0.12 * fr * t)
    cz = -0.018 + (0.012 + 0.020 * fr) * t
    rows.append(np.stack([np.sin(th) * rx, y, cz + np.cos(th) * rz], -1))
    wr_.append(np.full(40, t))
p = np.concatenate(rows)
t = np.concatenate(wr_)
f = np.array([q for i in range(len(rows) - 1) for j in range(40) for q in ((i * 40 + j, i * 40 + (j + 1) % 40, i * 40 + 40 + j), (i * 40 + (j + 1) % 40, i * 40 + 40 + (j + 1) % 40, i * 40 + 40 + j))])
w = np.zeros((len(p), len(R)))
w[:, RI["s2"]] = ss(0.45, 0.0, t)
w[:, RI["hd"]] = ss(0.25, 1.0, t) * 0.8
w[:, RI["nk"]] = 1 - w.sum(1)
u = np.stack([0.43 + 0.05 * np.abs(((np.tile(th, len(rows)) / np.pi + 1) % 2) - 1), 0.447 + 0.02 * t], -1)
OUT.append(["gaiter", p, vnormal(p, f, weld(p)), u, w, dict(cls=0, sway=0.0, push=0.0), f, f])

# ---------- face ----------
for k in ("face", "eye", "mouth"):
    v, f = take([k])
    p = vP[v]
    if k == "face":
        fm = p[f].mean(1)
        f = f[~((fm[:, 1] > 1.755))]  # under the helmet
    pi = weld(p)
    # soften the hard facets of the original skull a little
    OUT.append([k, p, vnormal(p, f, pi), vU[v], vW[v], dict(cls={"face": 3, "eye": 5, "mouth": 3}[k], sway=0.0, push=0.0), f, f if k == "face" else f[:0]])

exec(compile(open(os.path.join(HERE, "human_gear.py")).read(), "human_gear.py", "exec"))
