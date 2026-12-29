# included by human.py: helmet, goggles, straps, occlusion, export
from scipy.interpolate import PchipInterpolator as PC

fv, ff = take(["face"])
FT = vP[fv][ff]


def ray(o, d):
    """furthest hit of the face mesh from o along d"""
    e1, e2 = FT[:, 1] - FT[:, 0], FT[:, 2] - FT[:, 0]
    h = np.cross(d, e2)
    a = (e1 * h).sum(1)
    a = np.where(np.abs(a) < 1e-12, 1e-12, a)
    s = o - FT[:, 0]
    u = (s * h).sum(1) / a
    q = np.cross(s, e1)
    v, t = q @ d / a, (e2 * q).sum(1) / a
    ok = (u >= -1e-6) & (v >= -1e-6) & (u + v <= 1 + 1e-6) & (t > 0)
    return t[ok].max() if ok.any() else None


for y in (1.75, 1.735, 1.72, 1.70, 1.68, 1.66, 1.64, 1.62, 1.60, 1.585):
    print("face", y, [ray(V(0, y, 0.0), nrm(V(np.sin(a), 0, np.cos(a)))) for a in (0, 0.5, 1.0, 1.4)])

HC = V(0, 1.712, 0.016)
AX, AY, AZF, AZB, M_ = 0.1030, 0.117, 0.121, 0.113, 2.35
EDGE = PC(np.radians([0, 38, 58, 74, 90, 112, 142, 180]), [1.7440, 1.7410, 1.7280, 1.7010, 1.6880, 1.6760, 1.6540, 1.6420])


def plan(th):
    sn, c = np.abs(np.sin(th)), np.cos(th)
    return ((sn / AX) ** M_ + (np.abs(c) / np.where(c > 0, AZF, AZB)) ** M_) ** (-1 / M_)


def helm(th, y, off=0.0):
    h = (y - HC[1]) / AY
    rho = np.where(h > 0, np.maximum(1 - np.clip(h, 0, 1) ** M_, 0) ** (1 / M_), 1 - 0.42 * (np.clip(-h, 0, 1)) ** 2)
    r = plan(th) * rho
    p = np.stack([HC[0] + np.sin(th) * r, y * np.ones_like(th), HC[2] + np.cos(th) * r], -1)
    if np.any(off):
        k = np.stack([np.sin(th) * rho, np.where(h > 0, np.clip(h, 0, 1) ** 1.3, 0.0), np.cos(th) * rho], -1)
        p = p + nrm(k) * np.asarray(off)[..., None]
    return p


def grid(rows, close=True):
    """rows: list of (cols,3) rings -> verts, faces, uv"""
    m, k = len(rows), len(rows[0])
    p = np.concatenate(rows)
    f = []
    for i in range(m - 1):
        for j in range(k if close else k - 1):
            a, b = i * k + j, i * k + (j + 1) % k
            f += [(a, a + k, b), (b, a + k, b + k)]
    uv = np.stack(np.meshgrid(np.arange(k) / k, np.arange(m) / max(m - 1, 1)), -1).reshape(-1, 2)
    return p, np.array(f), uv


GEAR = {}


def gear(name, p, f, uv, flip=False):
    a = fnormal(p, f)
    f = f[np.linalg.norm(a, axis=1) > 1e-10]
    if flip:
        f = f[:, ::-1]
    GEAR.setdefault(name, []).append((p, vnormal(p, f, weld(p)), uv, f))


# shell: rings from the crown down to the edge, a rounded rim, then the liner
TH_ = np.linspace(0, 2 * np.pi, 72, endpoint=False)
tm = np.where(TH_ > np.pi, 2 * np.pi - TH_, TH_)
ye = EDGE(tm)
front = ss(np.radians(56), np.radians(24), tm)
rows = []
for k in np.r_[np.linspace(0.02, 0.86, 17), np.linspace(0.90, 1, 5)]:
    a = np.clip(k * 1.0, 0, 1) * np.pi / 2
    y0 = HC[1] + AY * np.cos(a) ** (2 / M_)
    # map the quarter arc to crown..edge, equal steps along the profile
    cap_ = HC[1] + AY
    yy = np.where(k < 0.55, HC[1] + AY * np.cos(k / 0.55 * np.pi / 2 * 0.80) ** (2 / M_), 0)
    yk = HC[1] + AY * np.cos(np.pi / 2 * 0.80) ** (2 / M_)
    t = np.clip((k - 0.55) / 0.45, 0, 1)
    yy = np.where(k < 0.55, yy, yk + (ye - yk) * t)
    lip = front * ss(0.88, 1.0, k) * 0.009
    rows.append(helm(TH_, yy, lip))
p, f, uv = grid(rows)
gear("helmet", p, f, uv)
lip = front * 0.009
rim = [helm(TH_, ye, lip), helm(TH_, ye - 0.0035, lip - 0.0015), helm(TH_, ye - 0.0042, lip - 0.006), helm(TH_, ye - 0.002, lip - 0.012), helm(TH_, ye + 0.010, -0.018), helm(TH_, ye + 0.014, -0.040), helm(TH_, ye + 0.030, -0.085)]
p, f, uv = grid(rim)
gear("pads", p, f, uv)
# vents: dark slots following the shell, normals bent inwards so they read as holes
for x0_, z0, z1, w0 in ((0.027, -0.055, 0.010, 0.0058), (0.060, -0.045, 0.018, 0.0056), (0.034, 0.040, 0.076, 0.0050)):
    for sg in (1, -1):
        t = np.linspace(0, 2 * np.pi, 20, endpoint=False)
        cz, hz = (z0 + z1) / 2, (z1 - z0) / 2
        ring = lambda k: np.stack([sg * x0_ * (1 + 0.10 * (cz + hz * np.sign(np.cos(t)) * np.abs(np.cos(t)) ** 0.6) / 0.06) + np.sin(t) * w0 * k, cz + np.sign(np.cos(t)) * (hz - w0) * (np.abs(np.cos(t)) ** 0.5) * 1.0 + np.cos(t) * w0 * k], -1)
        def on(q, off):
            th = np.arctan2(q[:, 0], q[:, 1])
            r = np.hypot(q[:, 0], q[:, 1]) / plan(th)
            y = HC[1] + AY * np.maximum(1 - np.clip(r, 0, 1) ** M_, 0) ** (1 / M_)
            return helm(th, y, off * np.ones(len(q)))
        rr = [on(ring(1.0), 0.0004), on(ring(0.72), 0.0009), on(ring(0.02), 0.0010)]
        p, f, uv = grid(rr)
        f = f if fnormal(p, f)[:, 1].mean() > 0 else f[:, ::-1]
        nv_ = vnormal(p, f, weld(p))
        mid_ = p.mean(0)
        tilt = nrm(mid_ - p) * np.repeat([0.9, 0.35, 0.0], 20)[:, None]
        GEAR["pads"].append((p, nrm(nv_ + tilt), uv, f))
# ear pads
for sg in (1, -1):
    a, b = np.meshgrid(np.linspace(0, 2 * np.pi, 20, endpoint=False), np.linspace(0, np.pi, 10))
    q = np.stack([np.sin(b) * np.cos(a), np.sin(b) * np.sin(a), np.cos(b)], -1)
    y, z = q[..., 1], q[..., 0]
    y = np.sign(y) * np.abs(y) ** 0.8
    z = np.sign(z) * np.abs(z) ** 0.85
    tap = 1 - 0.38 * ss(0.2, -1, y)
    px = sg * (0.0845 + 0.0135 * np.sign(q[..., 2]) * np.abs(q[..., 2]) ** 0.7 - 0.012 * ss(0, -1, y))
    p = np.stack([px, 1.678 + y * 0.050, 0.004 + z * 0.042 * tap + 0.014 * ss(0, -1, y)], -1)
    p, f, uv = grid(list(p))
    gear("pads", p, f, uv, flip=(fnormal(p, f) * (p[f].mean(1) - p.mean(0))).sum() < 0)
# chin strap, shrink-wrapped to the jaw
path = []
o_ = V(0, 1.63, 0.035)
for t in np.linspace(0, 1, 25):
    a = (t - 0.5) * np.radians(196)
    d = nrm(V(np.sin(a), -0.62 * np.cos(a) - 0.05, 0.60 * np.cos(a) - 0.05))
    r = ray(o_, d) or 0.06
    path.append(o_ + d * (r + 0.0035))
path = np.array(path)
path[1:-1] = path[1:-1] * 0.5 + (path[2:] + path[:-2]) * 0.25
path[0], path[-1] = V(-0.086, 1.640, 0.014), V(0.086, 1.640, 0.014)
tg = nrm(np.gradient(path, axis=0))
nr_ = nrm(path - V(0, 1.66, 0.02))
bi = nrm(np.cross(tg, nr_))
rows = [path + bi * a + nr_ * b for a, b in ((-0.0075, -0.002), (-0.0075, 0.001), (0.0075, 0.001), (0.0075, -0.002))]
p, f, uv = grid(rows, False)
gear("pads", p, f, uv, flip=(fnormal(p, f) * (p[f].mean(1) - V(0, 1.66, 0.02))).sum() < 0)

# goggles: cylindrical lens, deep frame with foam against the face
GY, GX, GZ = 1.6965, 0.0915, 0.092
zf = max(ray(V(0, y, 0), V(0, 0, 1)) for y in (1.69, 1.70, 1.71, 1.72, 1.73)) + 0.024
print("goggle front", zf)
PH = np.radians(76)
T_ = np.linspace(0, 2 * np.pi, 72, endpoint=False)
sq = lambda x, e: np.sign(x) * np.abs(x) ** e
ophi = sq(np.cos(T_), 0.62) * PH
oy = sq(np.sin(T_), 0.62)
ob = np.where(oy > 0, oy * 0.0475, oy * 0.0470 + 0.024 * np.exp(-((ophi / np.radians(15)) ** 2)) * (oy < 0))
ob = ob - 0.004 * np.sin(np.abs(ophi)) * (oy < 0)


def gog(phi, dy, off):
    r = off - 0.9 * dy * dy * 1.6
    return np.stack([np.sin(phi) * (GX + r), GY + dy, zf - GZ + np.cos(phi) * (GZ + r)], -1)


p, f, uv = grid([gog(ophi * k, ob * k, 0.0) for k in (0.02, 0.2, 0.4, 0.58, 0.74, 0.87, 0.93)])
gear("lens", p, f, uv, flip=(fnormal(p, f) * (p[f].mean(1) - V(0, GY, 0.03))).sum() < 0)
prof = ((0.90, -0.002), (0.915, 0.0030), (0.95, 0.0042), (0.99, 0.0030), (1.015, -0.002), (1.02, -0.012), (1.0, -0.022), (0.96, -0.034), (0.93, -0.046))
p, f, uv = grid([gog(ophi * k, ob * k, b) for k, b in prof])
gear("frame", p, f, uv, flip=(fnormal(p, f)[: 72 * 4] * (p[f[: 72 * 4]].mean(1) - V(0, GY, 0.03))).sum() < 0)
# strap round the helmet
tt = np.linspace(0, 1, 49)
th = np.radians(66) + tt * np.radians(360 - 132)
tc = np.where(th > np.pi, 2 * np.pi - th, th)
yc = np.interp(tc, np.radians([66, 82, 105, 140, 180]), [1.699, 1.7125, 1.7235, 1.7230, 1.7180])
hw = 0.0215 - 0.002 * ss(np.radians(90), np.radians(66), tc)
en = ss(np.radians(84), np.radians(66), tc)
side = np.sign(np.sin(th))
att = np.stack([side * 0.0935, GY * np.ones_like(th), np.full_like(th, zf - GZ + 0.018)], -1)
rows = []
for a, b in ((-1, 0.0005), (-0.94, 0.0032), (0, 0.0036), (0.94, 0.0032), (1, 0.0005)):
    q = helm(th, yc + a * hw, b * np.ones_like(th))
    q = q * (1 - en)[:, None] + (att + np.stack([side * b, a * hw, 0 * th], -1)) * en[:, None]
    rows.append(q)
p, f, uv = grid(rows, False)
gear("strap", p, f, uv, flip=(fnormal(p, f) * (p[f].mean(1) - HC)).sum() < 0)


def merge(l):
    P_, N_, U_, F_, k = [], [], [], [], 0
    for p, q, u, f in l:
        P_.append(p), N_.append(q), U_.append(u), F_.append(f + k)
        k += len(p)
    return [np.concatenate(a) for a in (P_, N_, U_, F_)]


GEAR = {k: merge(v) for k, v in GEAR.items()}
print({k: len(v[3]) for k, v in GEAR.items()})
import pickle

if os.environ.get("STAGE"):
    pickle.dump((OUT + [[k, p, q, u, None, {}, f, f] for k, (p, q, u, f) in GEAR.items()], J0, GRIP, R), open(os.environ["STAGE"], "wb"))

if os.environ.get("DRAPE_ONLY"):
    sys.exit()

# ---------- occlusion: every coarse triangle is a disc that hides part of the sky ----------
eP, eA, eN = [], [], []
for k, p, q, u, w, a, f, fl in OUT:
    if k in ("eye", "mouth", "lace") or not len(fl):
        continue
    fn = fnormal(p, fl)
    eP.append(p[fl].mean(1)), eA.append(np.linalg.norm(fn, axis=1) / 2), eN.append(nrm(fn))
p, q, u, f = GEAR["helmet"]
fn = fnormal(p, f)
eP.append(p[f].mean(1)), eA.append(np.linalg.norm(fn, axis=1) / 2), eN.append(nrm(fn))
eP, eA, eN = map(np.concatenate, (eP, eA, eN))


def occ(p, q, own=0.028):
    o = np.zeros(len(p))
    for i in range(0, len(p), 1500):
        d = eP[None] - p[i : i + 1500, None]
        r2 = (d * d).sum(-1)
        c = (d * q[i : i + 1500, None]).sum(-1) / np.sqrt(r2 + 1e-9)
        fc = np.abs((d * eN[None]).sum(-1)) / np.sqrt(r2 + 1e-9)
        t = eA * np.maximum(c - 0.12, 0) * (0.25 + 0.75 * fc) / (np.pi * r2 + eA) * (r2 > own * own)
        o[i : i + 1500] = t.sum(-1)
    return np.clip(1 - 1.05 * o, 0.12, 1)


def cavity(p, q, f):
    pi = weld(p)
    L_, x = lap(pi, f), pull(p, pi)
    nn, c, y = pull(q, pi), 0, x
    for k, g in ((2, 1.3), (8, 1.1)):
        for _ in range(k):
            y = L_ @ y
        c = c + g * ((y - x) * nn).sum(1) / 0.006
    for _ in range(2):
        c = L_ @ c
    return np.clip(1 - np.clip(c, -0.15, 1) * 0.55, 0.3, 1.05)[pi]


# ---------- export ----------
def top4(w):
    i = np.argsort(-w, 1)[:, :4]
    x = np.take_along_axis(w, i, 1)
    x /= x.sum(1, keepdims=True)
    b = np.floor(x * 255).astype(int)
    b[:, 0] += 255 - b.sum(1)
    return i.astype("u1"), b.astype("u1")


def bern(w, p):
    """turn hard two-bone joints into three-bone ones: each joint gets a helper that turns half way"""
    w = w.copy()
    for s in "LR":
        for a, h, b in ((None, "h0", "th"), ("th", "kn", "sh"), (None, "u0", "ua"), ("ua", "el", "la")):
            ib, ih = RI[s + b], RI[s + h]
            if a:
                ia = RI[s + a]
                t = w[:, ia] + w[:, ib]
                r = np.where(t > 1e-6, w[:, ib] / np.maximum(t, 1e-6), 0)
                w[:, ia], w[:, ih], w[:, ib] = t * (1 - r) ** 2, t * 2 * r * (1 - r), t * r * r
            else:
                r = np.clip(w[:, ib] + (w[:, RI[s + "sh"]] + w[:, RI[s + "kn"]] if b == "th" else w[:, RI[s + "la"]] + w[:, RI[s + "el"]] + w[:, RI[s + "ha"]]), 0, 1)
                k = w[:, ib] * (1 - r) * 1.0
                w[:, ih] += k
                w[:, ib] -= k
        # forearm twist towards the glove
        S_, W_ = J0[s + "la"], J0[s + "ha"]
        t = np.clip((p - S_) @ (W_ - S_) / ((W_ - S_) @ (W_ - S_)), 0, 1)
        m = w[:, RI[s + "la"]] * ss(0.25, 0.95, t)
        w[:, RI[s + "la"]] -= m
        w[:, RI[s + "l2"]] += m
        # trouser hem rides on the boot
        k = w[:, RI[s + "sh"]] * ss(0.30, 0.13, p[:, 1])
        w[:, RI[s + "sh"]] -= k
        w[:, RI[s + "ft"]] += k
    return w


def cluster(p, f, *xs, h=0.012):
    _, i = np.unique(np.floor(p / h).astype(int), axis=0, return_inverse=True)
    i = i.ravel()
    k = i.max() + 1
    c = np.bincount(i, minlength=k)
    q = np.stack([np.bincount(i, p[:, a], k) / c for a in range(3)], 1)
    g = i[f]
    g = g[(g[:, 0] != g[:, 1]) & (g[:, 1] != g[:, 2]) & (g[:, 0] != g[:, 2])]
    rep = np.zeros(k, int)
    rep[i[::-1]] = np.arange(len(p))[::-1]
    return q, g, [x[rep] for x in xs]


BODY = ("jacket", "jeans", "hand", "lace")
for lo in (0, 1):
    blob, meshes, off = [], {}, 0

    def put(a):
        global off
        b = a.tobytes()
        b += b"\0" * (-len(b) % 4)
        blob.append(b)
        off += len(b)
        return off - len(b)

    def mesh(name, p, q, u, w, aux, f, org=np.zeros(3)):
        k = np.unique(f)
        r = np.full(len(p), -1)
        r[k] = np.arange(len(k))
        p, q, u, f = p[k] - org, q[k], u[k], r[f]
        e = dict(nv=len(p), ni=int(f.size))
        e["p"] = put(np.round(p * 16000).astype("<i2"))
        e["n"] = put(np.round(q * 32767).astype("<i2"))
        e["u"] = put(np.round(np.clip(u, 0, 1) * 65535).astype("<u2"))
        if w is not None:
            si, sw_ = top4(w[k])
            e["s"], e["w"] = put(si), put(sw_)
        e["a"] = put(np.round(np.clip(aux[k], 0, 1) * 255).astype("u1"))
        e["i"] = put(f.astype("<u2").ravel())
        assert len(p) < 65536
        meshes[name] = e
        print(" lo" if lo else " hi", name, len(p), "verts", f.shape[0], "tris")

    acc = {"body": [], "face": []}
    for k, p, q, u, w, a, f, fl in OUT:
        if k in ("eye", "mouth"):
            continue
        g = fl if lo else f
        if not len(g):
            continue
        ao = occ(p, q) * (cavity(p, q, f) if k in ("jacket", "jeans") else 1)
        b = lambda x: np.broadcast_to(np.asarray(x, float), (len(p),))
        aux = np.stack([ao, b(a["sway"]), b(a["cls"]) / 255 * 32, b(a["push"])], 1)
        w = bern(w, p)
        if lo:
            m = np.unique(g)
            r = np.full(len(p), -1)
            r[m] = np.arange(len(m))
            p, u, w, aux, g = p[m], u[m], w[m], aux[m], r[g]
            if k in ("hand", "face"):
                p, g, (u, w, aux) = cluster(p, g, u, w, aux, h=0.016)
            q = vnormal(p, g, weld(p))
        acc["face" if k == "face" else "body"].append((p, q, u, w, aux, g))
    for nme, l in acc.items():
        k, P_ = 0, [[] for _ in range(6)]
        for t in l:
            for a, x in zip(P_, t[:5]):
                a.append(x)
            P_[5].append(t[5] + k)
            k += len(t[0])
        mesh(nme, *[np.concatenate(a) for a in P_])
    for k, (p, q, u, f) in GEAR.items():
        aux = np.ones((len(p), 4))
        aux[:, 0] = occ(p, q, 0.05) if k in ("pads", "frame") else 1
        aux[:, 1] = u[:, 1]
        if lo:
            p, f, (u, aux) = cluster(p, f, u, aux, h=0.016)
            q = vnormal(p, f, weld(p))
        mesh(k, p, q, u, None, aux, f, J0["hd"])
    head = json.dumps(dict(R=R, J={k: [round(float(x), 5) for x in v] for k, v in J0.items()}, grip=GRIP, m=meshes)).encode()
    head += b" " * (-len(head) % 4)
    fn = os.path.join(WEB, "data", sys.argv[2] + ("_lo" if lo else "") + ".bin")
    open(fn, "wb").write(struct.pack("<I", len(head)) + head + b"".join(blob))
    print(fn, (off + len(head)) // 1024, "KB")
