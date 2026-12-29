#!/usr/bin/env python3
"""Step 2 of the rider build: dress a Rocketbox avatar for skiing and bake it for the game.
usage: python3 -I tools/human.py dump.bin outname
Reads the dump of tools/human_fbx.mjs. Drops shoes and cap, curls the hands round the poles and turns them into gloves,
re-cuts jacket and trousers bigger and drapes them with a small cloth simulation, adds helmet and goggles,
and writes web/data/<outname>.bin (hero) and <outname>_lo.bin (other riders)."""
import json, os, struct, sys
import numpy as np
from scipy.sparse import coo_matrix, diags
from scipy.sparse.csgraph import connected_components

HERE = os.path.dirname(os.path.abspath(__file__))
WEB = os.path.join(HERE, "..", "web")
rng = np.random.default_rng(4)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
nrm = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
V = lambda *a: np.array(a, float)


# ---------- read ----------
def load(fn):
    b = open(fn, "rb").read()
    n = struct.unpack("<I", b[:4])[0]
    M = json.loads(b[4 : 4 + n])
    o, N = 4 + n, M["n"]
    r = []
    for t, c in (("<f4", 3), ("<f4", 2), ("<f4", 4), ("u1", 4), ("u1", 1)):
        a = np.frombuffer(b, t, N * c, o)
        o += a.nbytes
        r.append(a.reshape(N, c) if c > 1 else a)
    return (M, *r)


M, P, UV, SW, SJ, MT = load(sys.argv[1])
P = P.astype(float)
BN = [b["n"] for b in M["bones"]]
BM = {b["n"]: np.array(b["m"]).reshape(4, 4).T for b in M["bones"]}
jp = lambda n: BM["Bip01_" + n][:3, 3].copy()

# ---------- runtime skeleton ----------
R = ["pel", "s0", "s1", "s2", "nk", "hd"]
for s in "LR":
    R += [s + k for k in ("cl", "u0", "ua", "el", "la", "l2", "ha", "h0", "th", "kn", "sh", "ft")]
RI = {k: i for i, k in enumerate(R)}
J0 = {"pel": jp("Pelvis"), "s0": jp("Spine"), "s1": jp("Spine1"), "s2": jp("Spine2"), "nk": jp("Neck"), "hd": jp("Head")}
for s in "LR":
    g = lambda n: jp(s + "_" + n)
    for k, b in dict(cl="Clavicle", u0="UpperArm", ua="UpperArm", el="Forearm", la="Forearm", l2="Hand", ha="Hand", h0="Thigh", th="Thigh", kn="Calf", sh="Calf").items():
        J0[s + k] = g(b)
    k, a = g("Calf"), g("Foot")
    J0[s + "ft"] = k + nrm(a - k) * 0.36  # where the boot holds the ankle

# ---------- weld, classify ----------
_, first, uid = np.unique(np.c_[np.round(P, 4), np.round(UV, 4), MT], axis=0, return_index=True, return_inverse=True)
uid = uid.ravel()
vP, vU, vM = P[first], UV[first].astype(float), MT[first]
F = uid.reshape(-1, 3)
F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]
n = len(vP)
_, isl = connected_components(coo_matrix((np.ones(len(F) * 2), (np.r_[F[:, 0], F[:, 1]], np.r_[F[:, 1], F[:, 2]])), (n, n)), False)
CLS = ["torso", "sleeve", "hood", "lace", "jeans", "hand", "face", "eye", "mouth", "crown", "drop"]
C = {k: i for i, k in enumerate(CLS)}
vc = np.full(n, C["drop"])
for i in range(isl.max() + 1):
    m = isl == i
    u0, u1, p0, p1 = vU[m].min(0), vU[m].max(0), vP[m].min(0), vP[m].max(0)
    cu = (u0 + u1) / 2
    if vM[m][0] == 0:
        if cu[1] > 0.56 and not 0.3 < cu[0] < 0.7: k = "jeans"
        elif p1[1] < 0.2: k = "drop"
        elif u1[1] < 0.15 and p1[1] < 1.2: k = "hand"
        elif p1[1] > 1.55: k = "hood"
        elif u1[0] - u0[0] < 0.03: k = "lace"
        elif 0.3 < cu[0] < 0.7: k = "torso"
        else: k = "sleeve"
    elif p1[1] > 1.72 and p0[1] > 1.64: k = "drop" if p1[2] > 0.12 or m.sum() < 60 else "crown"
    elif m.sum() > 500: k = "face"
    elif p0[1] > 1.65: k = "eye"
    else: k = "mouth"
    vc[m] = C[k]
print({k: int((vc[F[:, 0]] == i).sum()) for i, k in enumerate(CLS)})

# ---------- weights on the runtime skeleton ----------
grp = []
for b in BN:
    k = b.replace("Bip01_", "")
    side = k[0] if k[:2] in ("L_", "R_") else ""
    q = k[2:] if side else k
    t = {"Pelvis": "pel", "Spine": "s0", "Spine1": "s1", "Spine2": "s2", "Neck": "nk"}.get(k)
    if side:
        t = side + {"Clavicle": "cl", "UpperArm": "ua", "Forearm": "la", "Thigh": "th", "Calf": "sh", "Foot": "sh", "Toe0": "sh"}.get(q, "ha")
    grp.append(RI[t or "hd"])
vW = np.zeros((n, len(R)))
np.add.at(vW, (np.arange(n)[:, None], np.array(grp)[SJ[first]]), SW[first].astype(float))
vW /= vW.sum(1, keepdims=True)


# ---------- mesh helpers ----------
def weld(p):
    _, i = np.unique(np.round(p, 5), axis=0, return_inverse=True)
    return i.ravel()


fnormal = lambda p, f: np.cross(p[f[:, 1]] - p[f[:, 0]], p[f[:, 2]] - p[f[:, 0]])


def vnormal(p, f, pid):
    fn, N = fnormal(p, f), np.zeros((pid.max() + 1, 3))
    for k in range(3):
        np.add.at(N, pid[f[:, k]], fn)
    return nrm(N)[pid]


def lap(pid, f):
    g = pid[f]
    e = np.r_[g[:, [0, 1]], g[:, [1, 2]], g[:, [2, 0]]]
    k = pid.max() + 1
    A = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (k, k)).tocsr()
    A.data[:] = 1
    return diags(1 / np.maximum(np.asarray(A.sum(1)).ravel(), 1)) @ A


def pull(x, pid):
    o = np.zeros((pid.max() + 1,) + x.shape[1:])
    o[pid] = x
    return o


def subdivide(f, *xs):
    """midpoint subdivision; the old vertices stay first, so the coarse mesh is a subset of the fine one"""
    e = np.sort(np.r_[f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]], axis=1)
    e, inv = np.unique(e, axis=0, return_inverse=True)
    ab, bc, ca = inv.ravel().reshape(3, -1) + len(xs[0])
    a, b, c = f.T
    f2 = np.concatenate([np.c_[a, ab, ca], np.c_[ab, b, bc], np.c_[ca, bc, c], np.c_[ab, bc, ca]])
    return (f2, *[np.concatenate([x, x[e[:, 0]] if x.dtype.kind in "iu" else (x[e[:, 0]] + x[e[:, 1]]) / 2]) for x in xs])


def take(classes):
    f = F[np.isin(vc[F[:, 0]], [C[c] for c in classes])]
    v, i = np.unique(f, return_inverse=True)
    return v, i.reshape(-1, 3)


# ---------- cloth ----------
def springs(pid, f, rest, bend):
    """edge and bend springs on welded points, coloured so that each colour can be solved in one go"""
    g = pid[f]
    e = np.sort(np.r_[g[:, [0, 1]], g[:, [1, 2]], g[:, [2, 0]]], axis=1)
    opp = np.r_[g[:, 2], g[:, 0], g[:, 1]]
    o = np.lexsort((e[:, 1], e[:, 0]))
    e, opp = e[o], opp[o]
    same = (e[1:] == e[:-1]).all(1)
    bd = np.c_[opp[1:][same], opp[:-1][same]]
    e = np.unique(e, axis=0)
    c, k = np.concatenate([e, bd]), np.r_[np.ones(len(e)), np.full(len(bd), bend)]
    ok = c[:, 0] != c[:, 1]
    c, k = c[ok], k[ok]
    L = np.linalg.norm(rest[c[:, 0]] - rest[c[:, 1]], axis=1)
    used, col = [set() for _ in range(pid.max() + 1)], np.zeros(len(c), int)
    for i, (a, b) in enumerate(c.tolist()):
        j = 0
        while j in used[a] or j in used[b]:
            j += 1
        used[a].add(j), used[b].add(j)
        col[i] = j
    return [(c[col == j, 0], c[col == j, 1], L[col == j][:, None], k[col == j][:, None]) for j in range(col.max() + 1)]


def drape(x, cons, w, grav, collide, steps=150, it=10):
    """position based cloth; w is the inverse mass (0 = pinned)"""
    x, v, w1 = x.copy(), np.zeros_like(x), w[:, None]
    pre = [(a, b, L, k * w1[a] / np.maximum(w1[a] + w1[b], 1e-9), k * w1[b] / np.maximum(w1[a] + w1[b], 1e-9)) for a, b, L, k in cons]
    h = 1 / 90
    for s in range(steps):
        px = x.copy()
        v = (v + grav * h) * 0.96
        x = x + v * h * w1
        for _ in range(it):
            for a, b, L, ka, kb in pre:
                d = x[a] - x[b]
                l = np.sqrt((d * d).sum(1, keepdims=True)) + 1e-9
                d *= 1 - L / l
                x[a] -= d * ka
                x[b] += d * kb
            x = collide(x)
        v = np.clip((x - px) / h, -1.2, 1.2)
    return x


exec(compile(open(os.path.join(HERE, "human_wear.py")).read(), "human_wear.py", "exec"))
