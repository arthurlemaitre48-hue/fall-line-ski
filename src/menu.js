// Every menu is the same thing: one list, one chosen line, and a pair of skis that run down to it.
const vis = (e) => e.getClientRects().length > 0;
const defs = {};
let box = null, // the open list
  cur = null, // the chosen line, kept even when the browser drops focus
  hold = 0,
  lx = 0,
  ly = 0,
  tick = () => {};
const last = new WeakMap();
const items = () => (box ? [...box.querySelectorAll(".it")].filter(vis) : []);
export const sound = (f) => (tick = f);
export const chosen = () => cur;

function skis(jump) {
  const s = box?.querySelector(".sk");
  if (!s || !cur) return;
  const a = s.getBoundingClientRect(),
    r = cur.getBoundingClientRect(),
    i = s.firstElementChild;
  if (jump) i.style.transition = "none";
  i.style.transform = `translateY(${Math.round(Math.min(r.bottom - r.height * 0.2, a.bottom) - a.top - a.height)}px)`;
  if (jump) {
    i.offsetHeight;
    i.style.transition = "";
  }
}
export function pick(it, jump) {
  if (!it) return;
  const same = it == cur;
  if (!same) {
    cur?.classList.remove("on");
    cur = it;
    if (!jump) tick(0);
  }
  it.classList.add("on");
  last.set(box, it);
  if (document.activeElement != it) it.focus({ preventScroll: true });
  const s = it.closest(".sc");
  if (s) {
    const a = s.getBoundingClientRect(),
      r = it.getBoundingClientRect(),
      m = r.height * 0.6;
    if (r.top < a.top + m) s.scrollTop -= a.top + m - r.top;
    else if (r.bottom > a.bottom - m) s.scrollTop += r.bottom - a.bottom + m;
  }
  skis(jump);
  more();
}
const more = () => {
  const s = box?.querySelector(".sc");
  s?.classList.toggle("more", s.scrollHeight - s.scrollTop - s.clientHeight > 6);
};
// open a list. fresh = start at the top instead of where you left it
export function open(el, fresh) {
  document.querySelectorAll(".it.on").forEach((e) => e.classList.remove("on"));
  box = el;
  if (!el) {
    cur = null;
    document.activeElement?.blur?.();
    return;
  }
  cur = null;
  const L = items(),
    w = last.get(el);
  pick(!fresh && L.includes(w) ? w : L[0], 1);
}
// ---------- lines that hold a value ----------
export function rows(el, o) {
  Object.assign(defs, o);
  el.insertAdjacentHTML(
    "beforeend",
    Object.entries(o)
      .map(([k, d]) => {
        const v = d.num
          ? `<span class="sl"><i></i></span><b></b>`
          : d.all
            ? d.all.map((n, i) => `<u data-v="${i}">${n}</u>`).join("")
            : d.col
              ? d.col.map((c, i) => `<u class="sw" data-v="${i}" style="background:${c}"></u>`).join("")
              : `<u data-d="-1">‹</u><b></b><u data-d="1">›</u>`;
        return `<div class="it row ${d.num ? "num" : d.all ? "all" : d.col ? "col" : "step"}${d.gap ? " gap" : ""}" tabindex="-1" role="button" data-row="${k}"><span>${d.n}</span><span class="v">${v}</span></div>`;
      })
      .join(""),
  );
  for (const k in o) show(k);
}
export function show(k) {
  const d = defs[k],
    e = document.querySelector(`[data-row="${k}"]`);
  if (!e) return;
  const v = d.get();
  let t;
  if (d.num) {
    const [a, b] = d.num;
    e.querySelector("i").style.left = ((v - a) / (b - a)) * 100 + "%";
    t = e.querySelector("b").textContent = d.fmt ? d.fmt(v) : v;
  } else if (d.all || d.col) {
    e.querySelectorAll("u").forEach((u, i) => u.classList.toggle("c", i == v));
    t = d.all ? d.all[v] || "" : v + 1;
  } else t = e.querySelector("b").textContent = d.of()[v] ?? d.none ?? "";
  e.setAttribute("aria-label", d.n + ", " + t);
}
export const showAll = () => Object.keys(defs).forEach(show);
function put(k, v) {
  defs[k].set(v);
  show(k);
}
function turn(it, s, wrap) {
  const k = it.dataset.row,
    d = defs[k];
  if (!d) return;
  const v = d.get();
  if (d.num) {
    const [a, b, st] = d.num,
      n = Math.max(a, Math.min(b, Math.round((v + s * st) / st) * st));
    if (n != v) put(k, +n.toFixed(3));
    return;
  }
  const N = (d.all || d.col || d.of()).length;
  let n = v + s;
  if (d.all && !wrap) n = v < 0 ? 0 : Math.max(0, Math.min(N - 1, n));
  else n = (n + N) % N;
  if (n != v) {
    put(k, n);
    tick(0);
  }
}
document.addEventListener("click", (e) => {
  const it = e.target.closest(".it");
  if (!it || !box?.contains(it)) return;
  pick(it);
  if (!it.dataset.row) return;
  const u = e.target.closest("u");
  if (u?.dataset.v != null) put(it.dataset.row, +u.dataset.v);
  else if (u) turn(it, +u.dataset.d, 1);
  else if (!it.classList.contains("num")) turn(it, 1, 1);
});
{
  let s = null;
  const at = (e) => {
    const r = s.getBoundingClientRect(),
      k = s.closest(".it").dataset.row,
      [a, b, st] = defs[k].num,
      f = Math.max(0, Math.min(1, (e.clientX - r.x) / r.width));
    put(k, +(Math.round((a + f * (b - a)) / st) * st).toFixed(3));
  };
  document.addEventListener("pointerdown", (e) => {
    s = e.target.closest?.(".sl");
    if (!s) return;
    pick(s.closest(".it"));
    s.setPointerCapture(e.pointerId);
    at(e);
  });
  document.addEventListener("pointermove", (e) => s && at(e));
  for (const n of ["pointerup", "pointercancel"]) document.addEventListener(n, () => (s = null));
}
document.addEventListener("pointerover", (e) => {
  if (e.pointerType != "mouse") return;
  const it = e.target.closest?.(".it");
  if (it && it != cur && box?.contains(it)) pick(it);
});
document.addEventListener("keydown", (e) => {
  if (e.key != "Enter" || !cur?.dataset.row) return;
  e.preventDefault();
  turn(cur, 1, 1);
});
const again = () => (skis(1), more());
document.addEventListener("scroll", again, true);
addEventListener("resize", again);
// called every frame while a list is open
export function nav(dt, inp, kind) {
  if (!box) return;
  const L = items();
  if (!L.includes(cur)) {
    cur = null;
    pick(L[0], 1);
  }
  if (!cur) return;
  const sg = (v) => (Math.abs(v || 0) > 0.6 ? Math.sign(v) : 0);
  let nx = inp.nx || (kind == "key" ? sg(inp.rx) : 0),
    ny = inp.ny || (kind == "key" ? -sg(inp.ry) : 0);
  if (nx && ny) Math.abs(inp.lx) > Math.abs(inp.ly) ? (ny = 0) : (nx = 0);
  let go = 0;
  if (nx != lx || ny != ly) {
    hold = 0;
    go = 1;
  } else if (nx || ny) {
    hold += dt;
    if (hold > 0.36) {
      hold -= nx && cur.classList.contains("num") ? 0.035 : 0.1;
      go = 1;
    }
  }
  lx = nx;
  ly = ny;
  if (go && ny) {
    const i = L.indexOf(cur) + ny;
    // holding stops at the ends, a fresh press goes round
    if (L[i]) pick(L[i]);
    else if (!hold) pick(L[(i + L.length) % L.length]);
  } else if (go && nx) {
    if (cur.dataset.row) turn(cur, nx);
    else cur.dispatchEvent(new CustomEvent("side", { detail: nx, bubbles: true }));
  }
  if (inp.e.a && kind == "pad") cur.dataset.row ? turn(cur, 1, 1) : cur.click();
}
