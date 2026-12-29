package app.fallline;

import static app.fallline.Pad.*;

public class PadTest {
  static int bad, n;

  static void is(String what, String got, String want) {
    n++;
    if (!got.equals(want)) {
      bad++;
      System.out.println("FAIL " + what + ": got " + got + ", want " + want);
    }
  }

  static void ok(String what, boolean c) {
    n++;
    if (!c) {
      bad++;
      System.out.println("FAIL " + what);
    }
  }

  static float f(String s, int i) {
    return Float.parseFloat(s.split(",")[i]);
  }

  static int keys(String s) {
    return Integer.parseInt(s.split(",")[6]);
  }

  static Pad pad(int id, float lo, int... axes) {
    Pad p = new Pad();
    def(p, id, lo, axes);
    return p;
  }

  static void def(Pad p, int id, float lo, int... axes) {
    boolean[] h = new boolean[N];
    float[] a = new float[N], b = new float[N];
    for (int i : axes) {
      h[i] = true;
      a[i] = i == LT || i == RT || i == BRAKE || i == GAS ? lo : -1;
      b[i] = 1;
    }
    p.define(id, "test", h, a, b);
  }

  static float[] v(float... kv) {
    float[] r = new float[N];
    for (int i = 0; i < kv.length; i += 2) r[(int) kv[i]] = kv[i + 1];
    return r;
  }

  public static void main(String[] x) {
    // nothing touched yet: the game keeps listening to other inputs
    Pad p = pad(1, 0, X, Y, Z, RZ, LT, RT, HX, HY);
    is("silent before use", p.poll(0), "");
    p.motion(1, 10, v(X, .5f, Y, -1, Z, .25f, RZ, .125f));
    is("sticks", p.poll(11), "0.5000,-1,0.2500,0.1250,0,0,0");

    // plain 0..1 trigger that also sends L2 as a key half way down
    p.motion(1, 20, v(LT, .1f));
    p.motion(1, 30, v(LT, .3f));
    p.key(1, L2, true, 31);
    is("L2 key does not override the analog trigger", p.poll(32), "0,0,0,0,0.3000,0,64");
    p.motion(1, 40, v(LT, 0));
    p.key(1, L2, false, 41);
    is("release", p.poll(42), "0,0,0,0,0,0,0");
    // half pull held for a long time must stay a half pull
    p.motion(1, 50, v(LT, .5f));
    p.poll(51);
    ok("held half pull stays", Math.abs(f(p.poll(5000), 4) - .5f) < .01);
    // easing off to a steady lower pull after a full one, on a trigger known to return to zero
    p.motion(1, 5100, v(LT, 1));
    p.motion(1, 5200, v(LT, .4f));
    ok("eased pull stays", Math.abs(f(p.poll(9000), 4) - .4f) < .01);

    // digital only: no axes at all
    p = pad(2, 0, X, Y);
    p.key(2, R2, true, 1);
    is("digital trigger", p.poll(2), "0,0,0,0,0,1,128");
    p.key(2, R2, false, 3);
    is("digital release", p.poll(4), "0,0,0,0,0,0,0");

    // -1..1 triggers resting at -1, reported as 0 until first touched
    p = pad(3, -1, X, Y, Z, RZ, BRAKE, GAS);
    p.motion(3, 1, v(X, .9f));
    is("-1..1 trigger untouched at 0", p.poll(2), "0.9000,0,0,0,0,0,0");
    p.motion(3, 3, v(X, .9f, BRAKE, -1, GAS, -1));
    is("-1..1 trigger at rest", p.poll(4), "0.9000,0,0,0,0,0,0");
    p.motion(3, 5, v(BRAKE, 0, GAS, -1));
    is("-1..1 trigger half", p.poll(6), "0,0,0,0,0.5000,0,0");
    p.motion(3, 7, v(BRAKE, 1, GAS, -1));
    is("-1..1 trigger full", p.poll(8), "0,0,0,0,1,0,0");

    // trigger that comes back to 0.5, as reported for the first AYN Odin
    p = pad(4, 0, X, Y, Z, RZ, LT, RT);
    p.motion(4, 1, v(X, .9f));
    p.poll(2);
    for (int i = 0; i <= 5; i++) p.motion(4, 10 + i, v(LT, .5f + i * .1f, RT, 0));
    ok("odd trigger pressed", f(p.poll(20), 4) > .9);
    for (int i = 5; i >= 0; i--) p.motion(4, 30 + i, v(LT, .5f + i * .1f, RT, 0));
    p.poll(40);
    is("odd trigger released", p.poll(700), "0,0,0,0,0,0,0");
    p.motion(4, 800, v(LT, .75f));
    is("odd trigger half", p.poll(801), "0,0,0,0,0.5000,0,0");

    // generic driver: triggers on RX/RY, no named trigger axes
    p = pad(5, 0, X, Y, Z, RZ, RX, RY);
    p.motion(5, 1, v(Z, .4f, RX, -1, RY, -1));
    is("RX/RY triggers rest", p.poll(2), "0,0,0.4000,0,0,0,0");
    p.motion(5, 3, v(Z, .4f, RX, 1, RY, -1));
    is("RX trigger full", p.poll(4), "0,0,0.4000,0,1,0,0");
    // generic driver: triggers on Z/RZ, right stick on RX/RY
    p = pad(6, 0, X, Y, Z, RZ, RX, RY);
    p.motion(6, 1, v(Z, -1, RZ, -1, RX, .6f));
    is("Z/RZ triggers rest", p.poll(2), "0,0,0.6000,0,0,0,0");
    p.motion(6, 3, v(Z, 1, RZ, -1, RX, .6f));
    is("Z trigger full", p.poll(4), "0,0,0.6000,0,1,0,0");
    // only RX/RY
    p = pad(7, 0, X, Y, RX, RY, LT, RT);
    p.motion(7, 1, v(RY, -.7f));
    is("RX/RY right stick", p.poll(2), "0,0,0,-0.7000,0,0,0");
    // corner of the right stick on a normal pad is still a stick
    p = pad(8, 0, X, Y, Z, RZ, LT, RT);
    p.motion(8, 1, v(Z, -.95f, RZ, -.95f));
    is("square gate corner", p.poll(2), "0,0,-0.9500,-0.9500,0,0,0");

    // d-pad as hat and as keys, one of them shorter than a frame
    p = pad(9, 0, X, Y, HX, HY);
    p.motion(9, 1, v(HY, -1));
    p.motion(9, 2, v());
    is("hat tap between polls", p.poll(3), "0,0,0,0,0,0," + (1 << 12));
    is("hat tap reported once", p.poll(4), "0,0,0,0,0,0,0");
    p.key(9, 14, true, 5);
    is("d-pad key", p.poll(6), "0,0,0,0,0,0," + (1 << 14));
    p.key(9, 14, false, 7);
    p.key(9, 0, true, 8);
    p.key(9, 0, false, 9);
    is("button tap between polls", p.poll(10), "0,0,0,0,0,0,1");
    is("button tap reported once", p.poll(11), "0,0,0,0,0,0,0");

    // trigger tap that starts and ends during a hitch
    p = pad(10, 0, X, Y, LT, RT);
    p.motion(10, 1, v(LT, .2f));
    p.motion(10, 2, v(LT, 0));
    p.poll(3);
    p.poll(4);
    p.motion(10, 5, v(LT, .9f));
    p.motion(10, 6, v(LT, 0));
    ok("trigger tap in a hitch", f(p.poll(7), 4) > .85);
    is("then released", p.poll(8), "0,0,0,0,0,0,0");
    // but a normal release is never late
    p.motion(10, 9, v(LT, 1));
    p.poll(10);
    p.motion(10, 11, v(LT, .6f));
    p.motion(10, 12, v(LT, 0));
    is("release is not delayed", p.poll(13), "0,0,0,0,0,0,0");

    // buttons and sticks on two devices
    p = pad(11, 0, X, Y, Z, RZ);
    def(p, 12, 0);
    p.motion(11, 1, v(X, .8f));
    p.key(12, 0, true, 2);
    is("two devices merge", p.poll(3), "0.8000,0,0,0,0,0,1");
    p.remove(12);
    is("unplugged device lets go", p.poll(4), "0.8000,0,0,0,0,0,0");

    // drift: a small steady offset disappears, a small steady lean does not reach that far
    p = pad(13, 0, X, Y, Z, RZ);
    p.motion(13, 1, v(X, 1));
    p.motion(13, 10, v(X, .06f, Y, -.04f));
    p.poll(20);
    is("drift removed", p.poll(2000), "0,0,0,0,0,0,0");
    p.motion(13, 2100, v(X, 1, Y, -.04f));
    is("full range kept", p.poll(2101), "1,0,0,0,0,0,0");
    p.motion(13, 2200, v(X, .3f, Y, -.04f));
    ok("real lean stays", f(p.poll(9000), 0) > .25);

    // focus lost while everything is held
    p = pad(14, 0, X, Y, LT, RT);
    p.motion(14, 1, v(LT, .5f, X, 1));
    p.motion(14, 2, v(LT, 1, X, 1));
    p.key(14, 3, true, 3);
    p.poll(4);
    p.release();
    is("release all", p.poll(5), "0,0,0,0,0,0,0");
    ok("describe works", p.describe(6).contains("test"));
    System.out.println(bad == 0 ? "Pad: " + n + " checks passed" : bad + " of " + n + " checks failed");
    if (bad > 0) System.exit(1);
  }
}
