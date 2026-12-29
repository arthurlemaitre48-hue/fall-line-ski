// Frame pacing and automatic quality. Pure logic, no DOM: tools/pace.test.mjs plays recorded and made-up devices against it.
const NOM = [30, 48, 50, 60, 72, 75, 90, 120, 144, 165, 240];
const med = (a) => {
  const b = Float64Array.from(a).sort();
  return b[b.length >> 1] || 0;
};
// Turns display refreshes into evenly spaced game frames. 60 and 120 Hz give a whole number of physics steps every time.
export class Pacer {
  constructor(hz = 60) {
    this.d = new Float64Array(24);
    this.n = 0;
    this.last = 0;
    this.lastF = 0;
    this.want = 60;
    this.hz = hz;
    this.miss = 0;
  }
  set hz(v) {
    this._hz = NOM.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a), 60);
    this.plan();
  }
  get hz() {
    return this._hz;
  }
  plan() {
    this.div = Math.max(1, Math.floor(this._hz / (this.want * 0.97)));
    this.step = this.div / this._hz;
  }
  aim(fps) {
    this.want = fps;
    this.plan();
  }
  // returns 0 to skip this refresh, or the time the frame stands for in seconds
  tick(ms) {
    const d = ms - this.last;
    this.last = ms;
    if (d > 2 && d < 60) {
      this.d[this.n++ % 24] = d;
      // the display tells its own rate: the shortest gaps are single refreshes
      if (this.n % 24 == 0) {
        const s = Float64Array.from(this.d).sort(),
          q = 1000 / s[5];
        if (s[8] - s[3] < 1.2 && Math.abs(q - this._hz) > this._hz * 0.12) {
          // twice in a row, and never slower because the game itself is slow
          if (q > this._hz || this.idle > 6) this.sure = (this.sure || 0) + 1;
          if (this.sure > 1) {
            this.hz = q;
            this.sure = 0;
          }
        } else this.sure = 0;
        this.idle = 0;
      }
    }
    const e = ms - this.lastF,
      v = 1000 / this._hz;
    if (e < (this.div - 0.5) * v) {
      this.idle = (this.idle || 0) + 1;
      return 0;
    }
    this.lastF = ms;
    this.gap = e;
    const k = Math.round(e / v),
      r = Math.abs(e - k * v) < v * 0.22 ? (k * 1000) / this._hz : e;
    return Math.min(0.05, r / 1000);
  }
}
// Ladder of settings from best to lightest. Resolution never goes under `floor` lines: a soft but clean picture, never blocks.
export function ladder(hp, floor = 720, light = true, bloom = true) {
  const f = Math.min(1, floor / hp),
    mid = Math.max(f, 0.92),
    low = Math.max(f, 0.86),
    all = [
      { s: 1, L: light, B: bloom },
      { s: mid, L: light, B: bloom },
      { s: mid, L: false, B: bloom },
      { s: low, L: false, B: false },
      { s: f, L: false, B: false },
    ];
  return all.filter((a, i) => !i || JSON.stringify(a) != JSON.stringify(all[i - 1]));
}
const WIN = 36;
export class Governor {
  constructor(n, { lv = 0, cpu = 0, ban = 99, fast = true } = {}) {
    this.n = n;
    this.lv = Math.max(0, Math.min(n - 1, lv));
    this.cpu = cpu;
    this.top = 0; // best level still allowed
    if (ban < 99) this.top = Math.min(ban, this.lv);
    this.fast = fast;
    this.w = [];
    this.g = [];
    this.c = [];
    this.hold = 12;
    this.t = 0; // ms in this window
    this.good = 0;
    this.since = 0;
    this.heat = 0;
    this.slow = 0;
    this.rose = false;
  }
  reset(f = 12) {
    this.w.length = this.g.length = this.c.length = this.t = 0;
    this.hold = f;
  }
  // gap: ms since the previous frame, target: ms wanted, gpu: ms or 0 when the driver cannot tell, cpu: script ms
  // returns null, or what changed: "level", "cpu", "rate120", "rate60"
  frame(gap, target, gpu, cpu) {
    if (this.hold > 0) {
      this.hold--;
      return null;
    }
    // a pause or one long hitch says nothing about the load, a row of them does
    if (gap <= 120) this.slow = 0;
    else if (++this.slow < 5) return null;
    this.t += gap;
    this.w.push(gap);
    this.c.push(cpu);
    if (gpu > 0) this.g.push(gpu);
    this.since += gap;
    if (this.w.length < WIN && (this.t < 900 || this.w.length < 8)) return null;
    const miss = this.w.filter((x) => x > target * 1.35).length / this.w.length,
      span = this.t,
      G = this.g.length > 5 ? med(this.g) : 0,
      C = med(this.c);
    this.stat = { miss, G, C };
    this.w.length = this.g.length = this.c.length = this.t = 0;
    const cpuBound = C > target * 0.72 && (!G || G < target * 0.8);
    if (miss > 0.28 || G > target * 0.97) {
      this.good = 0;
      if (target < 10) {
        // 120 was too much: give it up for good before giving up any picture
        this.fast = false;
        return this.set("rate60");
      }
      if (cpuBound && this.cpu < 2) {
        this.cpu++;
        return this.set("cpu");
      }
      if (cpuBound && G) return null; // fewer pixels would not help
      if (this.lv >= this.n - 1) {
        if (this.cpu < 2) {
          this.cpu++;
          return this.set("cpu");
        }
        return null;
      }
      const jump = !this.rose && (G > target * 1.5 || (!G && miss > 0.9)) ? 2 : 1;
      // a level that was tried and failed is not tried again
      this.top = Math.max(this.top, Math.min(this.n - 1, this.lv + 1));
      this.rose = false;
      this.lv = Math.min(this.n - 1, this.lv + jump);
      return this.set("level");
    }
    if (miss > 0.06) {
      this.good = 0;
      return null;
    }
    this.good += span;
    if (this.good > 8000) this.rose = false;
    if (this.heat >= 3) return null; // hot: never ask for more
    if (this.lv > this.top && (G ? G < target * 0.6 && this.good > 4000 : this.good > 25000)) {
      this.good = 0;
      this.rose = true;
      this.lv--;
      return this.set("level");
    }
    if (this.fast && target > 15 && this.lv == 0 && this.cpu == 0 && G > 0 && G < 5.2 && C < 4.2 && this.good > 8000) {
      this.good = 0;
      return this.set("rate120");
    }
    return null;
  }
  set(k) {
    this.reset(24);
    this.since = 0;
    return k;
  }
  save() {
    return { lv: this.lv, cpu: this.cpu, ban: this.top, fast: this.fast };
  }
}
