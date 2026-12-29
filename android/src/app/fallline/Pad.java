package app.fallline;

import java.util.Locale;
import java.util.TreeMap;

/**
 * Turns raw controller events into one clean state. No Android classes, so it runs in a plain JVM test.
 * Several devices may each carry a part of the pad (sticks on one, buttons on another): they are merged.
 */
final class Pad {
  static final int X = 0, Y = 1, Z = 2, RX = 3, RY = 4, RZ = 5, HX = 6, HY = 7, LT = 8, RT = 9, BRAKE = 10, GAS = 11, N = 12;
  static final String[] NAME = { "X", "Y", "Z", "RX", "RY", "RZ", "HX", "HY", "LT", "RT", "BRAKE", "GAS" };
  /** standard web gamepad numbers */
  static final int L2 = 6, R2 = 7;

  /** One trigger axis: finds its own rest point, whatever range the driver uses. */
  static final class Trig {
    float lo = 0, hi = 1, rest = 0, first = Float.NaN, raw, min = 9, peak = 0, still;
    long stillAt;
    boolean moved;

    void range(float a, float b) {
      if (b - a < .1f) return;
      lo = rest = a;
      hi = b;
    }

    void put(float v, long t) {
      if (Float.isNaN(first)) {
        first = v;
        // nothing rests near its far end: this one is being pressed already
        if (norm(v, lo) > .8f) moved = true;
      } else if (Math.abs(v - first) > .02f) moved = true;
      raw = v;
      if (!moved) return;
      if (v < rest) rest = v;
      if (v < min) min = v;
      if (v > peak) peak = v;
      if (Math.abs(v - still) > .012f) {
        still = v;
        stillAt = t;
      }
    }

    float norm(float v, float from) {
      return hi - from < .05f ? 0 : Math.max(0, Math.min(1, (v - from) / (hi - from)));
    }

    float get(long t) {
      if (!moved) return 0;
      // released but not back at zero: some triggers settle at half travel after the first press
      if (raw > rest + .03f * (hi - lo) && t - stillAt > 400 && raw <= min + .012f && raw < peak - .15f * (hi - lo) && norm(raw, lo) < .7f)
        rest = raw;
      float n = norm(raw, rest);
      return n < .02f ? 0 : n;
    }
  }

  /** One stick: removes a small constant offset, nothing else. Dead zone and curve belong to the game. */
  static final class Stick {
    float x, y, cx, cy, sx, sy;
    long stillAt;
    boolean moved;

    void put(float a, float b, long t) {
      x = a;
      y = b;
      if (Math.abs(a) + Math.abs(b) > .02f) moved = true;
      if (Math.abs(a - sx) + Math.abs(b - sy) > .015f) {
        sx = a;
        sy = b;
        stillAt = t;
      }
    }

    void settle(long t) {
      if (t - stillAt > 1500 && Math.abs(x) < .12f && Math.abs(y) < .12f) {
        cx = x;
        cy = y;
      }
    }

    static float off(float v, float c) {
      float o = (v - c) / (1 - Math.abs(c));
      return Math.max(-1, Math.min(1, o));
    }
  }

  static final class Dev {
    final int id;
    String name = "?";
    final boolean[] has = new boolean[N];
    final float[] raw = new float[N];
    final Trig[] trig = new Trig[N];
    final Stick l = new Stick(), a = new Stick(), b = new Stick(); // left, Z/RZ, RX/RY
    int keys, hat;
    boolean pairsSwapped, anyEvent;

    Dev(int id) {
      this.id = id;
      for (int i = 0; i < N; i++) trig[i] = new Trig();
    }

    boolean named() {
      return has[LT] || has[RT] || has[BRAKE] || has[GAS];
    }

    boolean zIsTrigger() {
      return !named() && has[Z] && has[RZ] && has[RX] && has[RY] && pairsSwapped;
    }

    boolean rxIsTrigger() {
      return !named() && has[Z] && has[RZ] && has[RX] && has[RY] && !pairsSwapped;
    }

    Stick right() {
      boolean za = has[Z] && has[RZ], rx = has[RX] && has[RY];
      if (za && rx) {
        if (!named()) return pairsSwapped ? b : a;
        return !a.moved && b.moved || pairsSwapped ? b : a;
      }
      return rx ? b : a;
    }

    float trigger(boolean left, long t) {
      Trig p = trig[left ? LT : RT], q = trig[left ? BRAKE : GAS];
      float v = Math.max(p.get(t), q.get(t));
      if (zIsTrigger()) v = Math.max(v, trig[left ? Z : RZ].get(t));
      if (rxIsTrigger()) v = Math.max(v, trig[left ? RX : RY].get(t));
      return v;
    }

    /** the axis has proven itself, so the click at the end of the pull must not override it */
    boolean analog(boolean left) {
      return trig[left ? LT : RT].moved || trig[left ? BRAKE : GAS].moved || zIsTrigger() && trig[left ? Z : RZ].moved
        || rxIsTrigger() && trig[left ? RX : RY].moved;
    }
  }

  private final TreeMap<Integer, Dev> devs = new TreeMap<Integer, Dev>();
  private int edge;
  private final float[] tap = new float[2], last = new float[2];
  boolean seen;
  long events, polls, lastPoll, lastEvent;

  synchronized Dev dev(int id) {
    Dev d = devs.get(id);
    if (d == null) devs.put(id, d = new Dev(id));
    return d;
  }

  synchronized void define(int id, String name, boolean[] has, float[] min, float[] max) {
    Dev d = dev(id);
    d.name = name;
    for (int i = 0; i < N; i++) {
      d.has[i] = has[i];
      if (has[i] && !d.trig[i].moved) d.trig[i].range(min[i], max[i]);
    }
  }

  synchronized boolean knows(int id) {
    return devs.containsKey(id);
  }

  synchronized void remove(int id) {
    devs.remove(id);
  }

  synchronized void motion(int id, long t, float[] v) {
    Dev d = dev(id);
    events++;
    lastEvent = t;
    d.anyEvent = true;
    System.arraycopy(v, 0, d.raw, 0, N);
    // a round stick cannot sit in the corner, two triggers at rest can
    if (d.has[Z] && d.has[RX] && v[Z] < -.9f && v[RZ] < -.9f) d.pairsSwapped = true;
    d.l.put(v[X], v[Y], t);
    d.a.put(v[Z], v[RZ], t);
    d.b.put(v[RX], v[RY], t);
    for (int i = 0; i < N; i++) if (i != X && i != Y && i != HX && i != HY) d.trig[i].put(v[i], t);
    for (int s = 0; s < 2; s++) tap[s] = Math.max(tap[s], d.trigger(s == 0, t));
    d.hat = (v[HY] < -.5f ? 1 << 12 : 0) | (v[HY] > .5f ? 1 << 13 : 0) | (v[HX] < -.5f ? 1 << 14 : 0) | (v[HX] > .5f ? 1 << 15 : 0);
    edge |= d.hat;
    Stick r = d.right();
    if (Math.abs(d.l.x) + Math.abs(d.l.y) + Math.abs(r.x) + Math.abs(r.y) > .3f || d.hat != 0 || tap[0] + tap[1] > .3f) seen = true;
  }

  synchronized void key(int id, int bit, boolean down, long t) {
    Dev d = dev(id);
    events++;
    lastEvent = t;
    if (down) {
      d.keys |= 1 << bit;
      edge |= 1 << bit;
    } else d.keys &= ~(1 << bit);
    seen = true;
  }

  /** the window lost the pad: nothing may stay pressed */
  synchronized void release() {
    edge = 0;
    tap[0] = tap[1] = last[0] = last[1] = 0;
    for (Dev d : devs.values()) {
      d.keys = d.hat = 0;
      d.l.x = d.l.cx;
      d.l.y = d.l.cy;
      for (Stick s : new Stick[] { d.a, d.b }) {
        s.x = s.cx;
        s.y = s.cy;
      }
      for (Trig q : d.trig) q.raw = q.rest;
    }
  }

  private int keys() {
    int k = 0;
    for (Dev d : devs.values()) k |= d.keys | d.hat;
    return k;
  }

  synchronized boolean both(int a, int b) {
    int k = keys();
    return (k >> a & 1) == 1 && (k >> b & 1) == 1;
  }

  private final float[] o = new float[6];

  private void merge(long t) {
    java.util.Arrays.fill(o, 0);
    for (Dev d : devs.values()) {
      Stick r = d.right();
      d.l.settle(t);
      r.settle(t);
      float x = Stick.off(d.l.x, d.l.cx), y = Stick.off(d.l.y, d.l.cy);
      if (x * x + y * y > o[0] * o[0] + o[1] * o[1]) {
        o[0] = x;
        o[1] = y;
      }
      x = Stick.off(r.x, r.cx);
      y = Stick.off(r.y, r.cy);
      if (x * x + y * y > o[2] * o[2] + o[3] * o[3]) {
        o[2] = x;
        o[3] = y;
      }
      for (int s = 0; s < 2; s++) {
        o[4 + s] = Math.max(o[4 + s], d.trigger(s == 0, t));
        if (!d.analog(s == 0) && (d.keys >> (s == 0 ? L2 : R2) & 1) == 1) o[4 + s] = 1;
      }
    }
  }

  /** lx,ly,rx,ry,lt,rt,buttons. A press shorter than one frame is still reported once. */
  synchronized String poll(long t) {
    polls++;
    lastPoll = t;
    if (!seen) return "";
    merge(t);
    int k = keys() | edge;
    edge = 0;
    for (int s = 0; s < 2; s++) {
      float v = o[4 + s];
      if (v < .1f && last[s] < .1f && tap[s] > .5f) v = tap[s];
      tap[s] = 0;
      last[s] = v;
      o[4 + s] = v;
    }
    StringBuilder b = new StringBuilder(48);
    for (int i = 0; i < 6; i++) {
      int q = Math.round(o[i] * 10000);
      if (q < 0) b.append('-');
      q = Math.abs(q);
      if (q >= 10000) b.append('1');
      else if (q == 0) b.append('0');
      else b.append("0.").append((char) ('0' + q / 1000)).append((char) ('0' + q / 100 % 10)).append((char) ('0' + q / 10 % 10)).append((char) ('0' + q % 10));
      b.append(',');
    }
    return b.append(k).toString();
  }

  synchronized String describe(long t) {
    StringBuilder b = new StringBuilder();
    merge(t);
    b.append(String.format(Locale.ROOT, "pad L %.2f %.2f  R %.2f %.2f  T %.2f %.2f  keys", o[0], o[1], o[2], o[3], o[4], o[5]));
    for (int i = 0, k = keys(); i < 17; i++) if ((k >> i & 1) == 1) b.append(' ').append(i);
    b.append(String.format(Locale.ROOT, "\nevents %d  polls %d  last event %d ms ago\n", events, polls, lastEvent == 0 ? -1 : t - lastEvent));
    for (Dev d : devs.values()) {
      b.append('#').append(d.id).append(' ').append(d.name);
      if (d.right() == d.b) b.append(" [right stick RX/RY]");
      for (int i = 0; i < N; i++)
        if (d.has[i] || d.raw[i] != 0) {
          b.append(String.format(Locale.ROOT, "  %s %.3f", NAME[i], d.raw[i]));
          if (i > HY && d.trig[i].rest != d.trig[i].lo) b.append(String.format(Locale.ROOT, " (rest %.2f)", d.trig[i].rest));
        }
      if (d.l.cx != 0 || d.l.cy != 0) b.append(String.format(Locale.ROOT, "  centre %.3f %.3f", d.l.cx, d.l.cy));
      b.append('\n');
    }
    return b.toString();
  }
}
