package app.fallline;

import android.app.Activity;
import android.app.ActivityOptions;
import android.app.Presentation;
import android.content.ContentValues;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ApplicationInfo;
import android.hardware.display.DisplayManager;
import android.hardware.input.InputManager;
import android.net.Uri;
import android.os.*;
import android.util.Log;
import android.view.*;
import android.webkit.*;
import android.widget.FrameLayout;
import android.widget.TextView;
import android.widget.Toast;
import java.io.*;
import java.util.*;
import org.json.JSONObject;

/** The game on the main panel, a touch console on the other one. */
public class Main extends Activity implements DisplayManager.DisplayListener, InputManager.InputDeviceListener {
  static final String TAG = "FallLine", HOST = "appassets.androidplatform.net";
  static Main live;
  FrameLayout root;
  WebView game, deck;
  TextView panel;
  Second pres;
  DeckAct act;
  DisplayManager dm;
  InputManager im;
  boolean deckOn = true, started, moved;
  volatile boolean ready, hasPad;
  volatile Vibrator buzz;
  volatile int thermal = -1;
  int hz = 60, wantDisplay = -1;
  final Set<Integer> refused = new HashSet<Integer>();
  final Pad pad = new Pad();
  final Handler ui = new Handler(Looper.getMainLooper());
  final ArrayDeque<String> log = new ArrayDeque<String>();
  final float[] ax = new float[Pad.N];
  static final int[] AXES = {
    MotionEvent.AXIS_X, MotionEvent.AXIS_Y, MotionEvent.AXIS_Z, MotionEvent.AXIS_RX, MotionEvent.AXIS_RY, MotionEvent.AXIS_RZ,
    MotionEvent.AXIS_HAT_X, MotionEvent.AXIS_HAT_Y, MotionEvent.AXIS_LTRIGGER, MotionEvent.AXIS_RTRIGGER, MotionEvent.AXIS_BRAKE,
    MotionEvent.AXIS_GAS
  };

  void note(String s, Throwable t) {
    Log.w(TAG, s, t);
    synchronized (log) {
      log.addLast(s + (t == null ? "" : ": " + t));
      while (log.size() > 8) log.removeFirst();
    }
  }

  // ---------- life ----------
  @Override
  public void onCreate(Bundle b) {
    super.onCreate(b);
    dm = (DisplayManager) getSystemService(DISPLAY_SERVICE);
    im = (InputManager) getSystemService(INPUT_SERVICE);
    if (onSmallPanel()) return;
    live = this;
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
    root = new FrameLayout(this);
    root.setBackgroundColor(0xff0b1424);
    setContentView(root);
    immersive(getWindow());
    setHz(60);
    dm.registerDisplayListener(this, ui);
    im.registerInputDeviceListener(this, ui);
    scan();
    if (Build.VERSION.SDK_INT >= 29) heat();
    openGame(crashes(false) >= 2);
    ui.postDelayed(new Runnable() {
      public void run() {
        openDeck();
      }
    }, 600);
  }

  /** Started from the lower panel while the main one is bigger: move there, once. */
  boolean onSmallPanel() {
    try {
      Display me = getWindowManager().getDefaultDisplay(), big = dm.getDisplay(Display.DEFAULT_DISPLAY);
      if (big == null || me.getDisplayId() == Display.DEFAULT_DISPLAY || area(big) < area(me) * 1.2 || getIntent().getBooleanExtra("moved", false)) return false;
      ActivityOptions o = ActivityOptions.makeBasic();
      o.setLaunchDisplayId(Display.DEFAULT_DISPLAY);
      Intent i = new Intent(this, Main.class).putExtra("moved", true).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
      finishAndRemoveTask(); // first, or the single task would only be handed the new intent
      moved = true;
      getApplicationContext().startActivity(i, o.toBundle());
      return true;
    } catch (RuntimeException e) {
      note("stay on this panel", e);
      return moved;
    }
  }

  static double area(Display d) {
    Display.Mode m = d.getMode();
    return (double) m.getPhysicalWidth() * m.getPhysicalHeight();
  }

  static boolean usable(Display d) {
    return d != null && d.isValid() && (d.getFlags() & Display.FLAG_PRIVATE) == 0;
  }

  void openGame(boolean safe) {
    ready = false;
    game = web(this);
    game.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, false);
    root.removeAllViews();
    root.addView(game);
    panel = null;
    game.loadUrl("https://" + HOST + "/index.html" + (safe ? "?safe=1" : ""));
    grab();
    ui.removeCallbacks(slow);
    ui.postDelayed(slow, 45000);
  }

  /** the pad always talks to the game, and its samples come as they happen instead of once per screen refresh */
  void grab() {
    if (game == null) return;
    game.requestFocus();
    if (Build.VERSION.SDK_INT >= 30) game.requestUnbufferedDispatch(InputDevice.SOURCE_CLASS_JOYSTICK);
  }

  final Runnable slow = new Runnable() {
    public void run() {
      if (!ready && started) panel("Fall Line did not start. Press A to try again.", true);
    }
  };

  @Override
  protected void onStart() {
    super.onStart();
    started = true;
    if (moved) return;
    if (game != null) game.resumeTimers();
    else if (root != null && panel == null) openGame(false);
    if (pres != null && !pres.isShowing())
      try {
        pres.show();
      } catch (RuntimeException e) {
        note("second screen gone", e);
        closeDeck();
      }
    if (deck != null) deck.onResume();
    else later(700);
  }

  @Override
  protected void onResume() {
    super.onResume();
    if (moved) return;
    if (game != null) game.onResume();
    immersive(getWindow());
    grab();
    js("window.flResume&&flResume()");
  }

  @Override
  protected void onPause() {
    super.onPause();
    if (moved) return;
    pad.release();
    js("window.flPause&&flPause()");
    if (game != null) game.onPause();
  }

  @Override
  protected void onStop() {
    super.onStop();
    started = false;
    if (moved) return;
    // a Presentation is not part of the activity's own windows: left alone it would cover the lower panel after Home
    if (pres != null) pres.hide();
    if (deck != null) deck.onPause();
    if (act != null) closeDeck();
    if (game != null) game.pauseTimers();
  }

  @Override
  protected void onDestroy() {
    if (!moved) {
      dm.unregisterDisplayListener(this);
      im.unregisterInputDeviceListener(this);
      ui.removeCallbacksAndMessages(null);
      closeDeck();
      if (game != null) {
        game.resumeTimers();
        root.removeAllViews();
        game.destroy();
      }
      if (live == this) live = null;
    }
    super.onDestroy();
  }

  @Override
  public void onWindowFocusChanged(boolean f) {
    super.onWindowFocusChanged(f);
    if (moved) return;
    if (f) {
      immersive(getWindow());
      grab();
    } else letGo();
  }

  /** the pad went to some other app, unless it only moved between our two windows */
  void letGo() {
    ui.postDelayed(new Runnable() {
      public void run() {
        if (!hasWindowFocus() && (act == null || !act.hasWindowFocus())) pad.release();
      }
    }, 120);
  }

  @Override
  public void onTrimMemory(int level) {
    super.onTrimMemory(level);
    if (level >= TRIM_MEMORY_RUNNING_LOW && !moved) js("window.flTrim&&flTrim(" + level + ")");
  }

  @SuppressWarnings("deprecation")
  static void immersive(Window w) {
    w.getDecorView().setSystemUiVisibility(
      View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }

  void js(String s) {
    if (game != null) game.evaluateJavascript(s, null);
  }

  // ---------- pages ----------
  WebView web(Context c) {
    WebView w = new WebView(c);
    WebSettings s = w.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setTextZoom(100);
    s.setSupportZoom(false);
    w.setBackgroundColor(0xff0b1424);
    w.setOverScrollMode(View.OVER_SCROLL_NEVER);
    w.setHapticFeedbackEnabled(false);
    w.setOnLongClickListener(new View.OnLongClickListener() {
      public boolean onLongClick(View v) {
        return true;
      }
    });
    w.addJavascriptInterface(new Bridge(), "FallNative");
    w.setWebChromeClient(new WebChromeClient() {
      @Override
      public boolean onConsoleMessage(ConsoleMessage m) {
        if (m.messageLevel() == ConsoleMessage.MessageLevel.ERROR) note("page: " + m.message() + " @" + m.lineNumber(), null);
        return false;
      }
    });
    w.setWebViewClient(new WebViewClient() {
      @Override
      public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
        return serve(r.getUrl());
      }

      @Override
      public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        return !HOST.equals(r.getUrl().getHost());
      }

      @Override
      public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
        gone(v, d.didCrash());
        return true;
      }
    });
    return w;
  }

  static WebResourceResponse reply(int code, String why) {
    return new WebResourceResponse("text/plain", "utf-8", code, why, new HashMap<String, String>(), new ByteArrayInputStream(new byte[0]));
  }

  WebResourceResponse serve(Uri u) {
    if (!HOST.equals(u.getHost())) return reply(403, "Blocked");
    String p = u.getPath() == null ? "" : u.getPath().replaceFirst("^/+", "");
    if (p.isEmpty()) p = "index.html";
    try {
      InputStream in = getAssets().open("web/" + p, android.content.res.AssetManager.ACCESS_STREAMING);
      Map<String, String> h = new HashMap<String, String>();
      h.put("Cache-Control", "no-cache");
      String m = mime(p);
      boolean text = m.startsWith("text") || m.endsWith("json");
      return new WebResourceResponse(m, text ? "utf-8" : null, 200, "OK", h, in);
    } catch (IOException e) {
      return reply(404, "Not found");
    }
  }

  static String mime(String p) {
    if (p.endsWith(".html")) return "text/html";
    if (p.endsWith(".js")) return "text/javascript";
    if (p.endsWith(".css")) return "text/css";
    if (p.endsWith(".txt")) return "text/plain";
    if (p.endsWith(".json") || p.endsWith(".webmanifest")) return "application/json";
    if (p.endsWith(".jpg")) return "image/jpeg";
    if (p.endsWith(".png")) return "image/png";
    if (p.endsWith(".webp")) return "image/webp";
    if (p.endsWith(".svg")) return "image/svg+xml";
    if (p.endsWith(".woff2")) return "font/woff2";
    if (p.endsWith(".mp3")) return "audio/mpeg";
    if (p.endsWith(".ogg")) return "audio/ogg";
    if (p.endsWith(".m4a")) return "audio/mp4";
    if (p.endsWith(".wasm")) return "application/wasm";
    return "application/octet-stream";
  }

  // Both pages live in one renderer process, so both report its death. Only the game's report restarts things.
  void gone(final WebView v, boolean crashed) {
    note("renderer " + (crashed ? "crashed" : "was killed by the system"), null);
    if (v != game) {
      if (v == deck) closeDeck();
      else v.destroy();
      later(2500);
      return;
    }
    game = null;
    ready = false;
    root.removeAllViews();
    v.destroy();
    closeDeck();
    int n = crashed ? crashes(true) : 0;
    if (!started) return; // killed while asleep: onStart brings it back
    if (n >= 4) panel("The game stopped several times in a row. Press A to try again in the light mode.", true);
    else {
      openGame(n >= 2);
      later(4000);
    }
  }

  /** crashes in the last two minutes, kept across restarts */
  int crashes(boolean add) {
    SharedPreferences p = getSharedPreferences("run", 0);
    long now = System.currentTimeMillis();
    StringBuilder s = new StringBuilder();
    int n = 0;
    for (String q : p.getString("crash", "").split(","))
      try {
        if (now - Long.parseLong(q) < 120000 && now >= Long.parseLong(q)) {
          s.append(q).append(',');
          n++;
        }
      } catch (NumberFormatException e) {}
    if (add) {
      s.append(now);
      n++;
    }
    p.edit().putString("crash", s.toString()).apply();
    return n;
  }

  // ---------- a plain text panel, for when the page itself is not there ----------
  boolean retry;

  void panel(String head, boolean ask) {
    retry = ask;
    if (panel == null) {
      panel = new TextView(this);
      panel.setTextColor(0xffffffff);
      panel.setBackgroundColor(0xe60b1424);
      panel.setTypeface(android.graphics.Typeface.MONOSPACE);
      panel.setTextSize(11);
      panel.setPadding(32, 24, 32, 24);
      panel.setOnClickListener(new View.OnClickListener() {
        public void onClick(View v) {
          if (retry) again();
        }
      });
      root.addView(panel);
    }
    panel.setText(head + "\n\n" + diag());
  }

  void again() {
    retry = false;
    if (panel != null) root.removeView(panel);
    panel = null;
    if (game != null) {
      root.removeView(game);
      game.destroy();
      game = null;
    }
    openGame(true);
    later(4000);
  }

  // ---------- refresh rate and heat ----------
  @SuppressWarnings("deprecation")
  Display.Mode mode() {
    return getWindowManager().getDefaultDisplay().getMode();
  }

  /** Asks for a refresh rate at the current size. The system may say no, so the page also measures what it gets. */
  @SuppressWarnings("deprecation")
  void setHz(int want) {
    hz = want;
    try {
      Display d = getWindowManager().getDefaultDisplay();
      Display.Mode now = d.getMode(), best = null;
      for (Display.Mode m : d.getSupportedModes())
        if (m.getPhysicalWidth() == now.getPhysicalWidth() && m.getPhysicalHeight() == now.getPhysicalHeight() && Math.abs(m.getRefreshRate() - want) < 3
          && (best == null || Math.abs(m.getRefreshRate() - want) < Math.abs(best.getRefreshRate() - want)))
          best = m;
      WindowManager.LayoutParams p = getWindow().getAttributes();
      p.preferredDisplayModeId = best == null ? 0 : best.getModeId();
      p.preferredRefreshRate = best == null ? want : 0;
      getWindow().setAttributes(p);
    } catch (RuntimeException e) {
      note("refresh rate", e);
    }
  }

  void heat() {
    try {
      final PowerManager pm = (PowerManager) getSystemService(POWER_SERVICE);
      thermal = pm.getCurrentThermalStatus();
      pm.addThermalStatusListener(new PowerManager.OnThermalStatusChangedListener() {
        public void onThermalStatusChanged(int s) {
          thermal = s;
          if (live == Main.this && !isDestroyed()) js("window.flHeat&&flHeat(" + s + ")");
        }
      });
    } catch (RuntimeException e) {
      note("no heat report", e);
    }
  }

  // ---------- second screen: AYN Thor lower panel, or any extra display ----------
  static void deckWindow(Window w) {
    w.setBackgroundDrawableResource(android.R.color.black);
    w.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON | WindowManager.LayoutParams.FLAG_FULLSCREEN | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS | WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED);
    if (Build.VERSION.SDK_INT >= 28) {
      WindowManager.LayoutParams p = w.getAttributes();
      p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
      w.setAttributes(p);
    }
    immersive(w);
  }

  WebView deckView(Context c) {
    deck = web(c);
    deck.setFocusable(false);
    deck.loadUrl("https://" + HOST + "/deck.html");
    return deck;
  }

  class Second extends Presentation {
    Second(Context c, Display d) {
      super(c, d);
      setCancelable(false);
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent e) {
      return Main.this.dispatchKeyEvent(e);
    }

    @Override
    public boolean dispatchGenericMotionEvent(MotionEvent e) {
      return Main.this.dispatchGenericMotionEvent(e) || super.dispatchGenericMotionEvent(e);
    }

    @Override
    protected void onCreate(Bundle b) {
      super.onCreate(b);
      deckWindow(getWindow());
      // never takes focus: Android then leaves the pad with the game when the lower panel is touched
      getWindow().addFlags(WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE);
      setContentView(deckView(getContext()));
    }
  }

  void later(int ms) {
    ui.removeCallbacks(open);
    ui.postDelayed(open, ms);
  }

  final Runnable open = new Runnable() {
    public void run() {
      openDeck();
    }
  };

  @SuppressWarnings("deprecation")
  void openDeck() {
    if (!deckOn || !started || pres != null || act != null || isFinishing() || game == null) return;
    int mine = getWindowManager().getDefaultDisplay().getDisplayId();
    // smallest first: the built-in panel before a television on the cable
    List<Display> l = new ArrayList<Display>(Arrays.asList(dm.getDisplays()));
    Collections.sort(l, new Comparator<Display>() {
      public int compare(Display a, Display b) {
        return Double.compare(area(a), area(b));
      }
    });
    for (Display d : l) {
      int id = d.getDisplayId();
      if (id == mine || !usable(d) || d.getState() == Display.STATE_OFF) continue;
      if (!refused.contains(id))
        try {
          pres = new Second(this, d);
          pres.setOnDismissListener(new DialogInterface.OnDismissListener() {
            public void onDismiss(DialogInterface i) {
              if (i != pres) return;
              closeDeck();
              later(1500);
            }
          });
          pres.show();
          return;
        } catch (RuntimeException e) {
          // stock Android only allows this window type on external displays, a built-in second panel can refuse it
          note("display " + id + " refused a Presentation", e);
          refused.add(id);
          closeDeck();
        }
      if (!refused.contains(~id))
        try {
          wantDisplay = id;
          ActivityOptions o = ActivityOptions.makeBasic();
          o.setLaunchDisplayId(id);
          startActivity(new Intent(this, DeckAct.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_MULTIPLE_TASK
            | Intent.FLAG_ACTIVITY_NO_ANIMATION | Intent.FLAG_ACTIVITY_EXCLUDE_FROM_RECENTS), o.toBundle());
          return;
        } catch (RuntimeException e) {
          note("display " + id + " refused an activity", e);
          refused.add(~id);
        }
    }
  }

  void closeDeck() {
    Second p = pres;
    DeckAct a = act;
    WebView d = deck;
    pres = null;
    act = null;
    deck = null;
    try {
      if (p != null) p.dismiss();
      if (a != null) a.finishAndRemoveTask();
    } catch (RuntimeException e) {
      note("close second screen", e);
    }
    if (d != null) {
      if (d.getParent() instanceof ViewGroup) ((ViewGroup) d.getParent()).removeView(d);
      d.destroy();
    }
  }

  @Override
  public void onDisplayAdded(int id) {
    refused.remove(id);
    refused.remove(~id);
    later(400);
  }

  @Override
  public void onDisplayRemoved(int id) {
    if (pres != null && pres.getDisplay().getDisplayId() == id || act != null && wantDisplay == id) closeDeck();
  }

  @Override
  @SuppressWarnings("deprecation")
  public void onDisplayChanged(int id) {
    if (id == getWindowManager().getDefaultDisplay().getDisplayId()) js("window.flHz&&flHz(" + mode().getRefreshRate() + ")");
    else if (pres == null && act == null) later(400); // the panel woke up
  }

  // ---------- what the pages can call ----------
  class Bridge {
    @JavascriptInterface
    public void quit() {
      ui.post(new Runnable() {
        public void run() {
          finish();
        }
      });
    }

    @JavascriptInterface
    public String pad() {
      return pad.poll(SystemClock.uptimeMillis());
    }

    @JavascriptInterface
    public boolean hasPad() {
      return hasPad || pad.seen;
    }

    @JavascriptInterface
    public void ready() {
      ready = true;
    }

    @JavascriptInterface
    public String diag() {
      return Main.this.diag();
    }

    @JavascriptInterface
    public float refresh() {
      return mode().getRefreshRate();
    }

    @JavascriptInterface
    public void setHz(final int want) {
      ui.post(new Runnable() {
        public void run() {
          Main.this.setHz(want);
        }
      });
    }

    @JavascriptInterface
    public void send(String from, String m) {
      post(from.equals("game"), m);
    }

    @JavascriptInterface
    public void toggleDeck() {
      ui.post(new Runnable() {
        public void run() {
          if (pres != null || act != null) {
            deckOn = false;
            closeDeck();
            return;
          }
          deckOn = true;
          refused.clear();
          openDeck();
          if (pres == null && act == null && dm.getDisplays().length < 2) toast("No second screen found");
        }
      });
    }

    final ByteArrayOutputStream vid = new ByteArrayOutputStream();

    @JavascriptInterface
    public void saveChunk(String name, String b64, boolean end) {
      try {
        vid.write(android.util.Base64.decode(b64, 0));
        if (!end) return;
        byte[] d = vid.toByteArray();
        vid.reset();
        if (Build.VERSION.SDK_INT >= 29) {
          ContentValues v = new ContentValues();
          v.put("_display_name", name);
          v.put("mime_type", name.endsWith("mp4") ? "video/mp4" : "video/webm");
          v.put("relative_path", "Movies/Fall Line");
          Uri u = getContentResolver().insert(android.provider.MediaStore.Video.Media.EXTERNAL_CONTENT_URI, v);
          OutputStream o = getContentResolver().openOutputStream(u);
          o.write(d);
          o.close();
          toast("Saved to Movies/Fall Line");
        } else {
          File f = new File(getExternalFilesDir("Movies"), name);
          FileOutputStream o = new FileOutputStream(f);
          o.write(d);
          o.close();
          toast("Saved to " + f.getPath());
        }
      } catch (Exception e) {
        vid.reset();
        note("save failed", e);
        toast("Could not save the video");
      }
    }

    @JavascriptInterface
    public void rumble(int ms, float s) {
      Vibrator v = buzz;
      if (v != null) v.vibrate(VibrationEffect.createOneShot(Math.max(10, Math.min(600, ms)), Math.max(1, Math.min(255, (int) (s * 255)))));
    }
  }

  void toast(final String s) {
    ui.post(new Runnable() {
      public void run() {
        Toast.makeText(Main.this, s, Toast.LENGTH_LONG).show();
      }
    });
  }

  // Messages between the pages. Position updates replace each other when the renderer is busy, so they never pile up.
  final Object mail = new Object();
  final ArrayDeque<String> toDeck = new ArrayDeque<String>(), toGame = new ArrayDeque<String>();
  String state;
  boolean busyDeck, busyGame;

  void post(final boolean deckward, String m) {
    synchronized (mail) {
      if (deckward && deck == null) return;
      if (deckward && m.startsWith("{\"t\":\"s\"")) state = m;
      else (deckward ? toDeck : toGame).add(m);
      if (deckward ? busyDeck : busyGame) return;
      if (deckward) busyDeck = true;
      else busyGame = true;
    }
    ui.post(new Runnable() {
      public void run() {
        deliver(deckward);
      }
    });
  }

  void deliver(final boolean deckward) {
    WebView w = deckward ? deck : game;
    StringBuilder b = new StringBuilder();
    synchronized (mail) {
      ArrayDeque<String> q = deckward ? toDeck : toGame;
      if (w == null) q.clear();
      for (String m; (m = q.poll()) != null; ) b.append("onNative(").append(JSONObject.quote(m)).append(");");
      if (deckward && state != null) {
        if (w != null) b.append("onNative(").append(JSONObject.quote(state)).append(");");
        state = null;
      }
      if (b.length() == 0) {
        if (deckward) busyDeck = false;
        else busyGame = false;
        return;
      }
    }
    final WebView to = w;
    final boolean[] done = { false };
    final Runnable next = new Runnable() {
      public void run() {
        if (done[0]) return;
        done[0] = true;
        deliver(deckward);
      }
    };
    w.evaluateJavascript("if(window.onNative){" + b + "}", new ValueCallback<String>() {
      public void onReceiveValue(String v) {
        next.run();
      }
    });
    ui.postDelayed(next, 1000); // a page that died never answers
  }

  // ---------- controller ----------
  void scan() {
    boolean any = false;
    Vibrator pick = null;
    for (int id : InputDevice.getDeviceIds()) {
      InputDevice d = InputDevice.getDevice(id);
      if (d == null || d.isVirtual() || !isPad(d.getSources())) continue;
      any = true;
      define(d);
      if (pick == null && d.getVibrator().hasVibrator()) pick = d.getVibrator();
    }
    if (pick == null) {
      Vibrator v = (Vibrator) getSystemService(VIBRATOR_SERVICE);
      if (v != null && v.hasVibrator()) pick = v;
    }
    hasPad = any;
    buzz = pick;
  }

  static boolean isPad(int s) {
    return (s & InputDevice.SOURCE_GAMEPAD) == InputDevice.SOURCE_GAMEPAD || (s & InputDevice.SOURCE_JOYSTICK) == InputDevice.SOURCE_JOYSTICK;
  }

  void define(InputDevice d) {
    boolean[] has = new boolean[Pad.N];
    float[] lo = new float[Pad.N], hi = new float[Pad.N];
    for (int i = 0; i < Pad.N; i++) {
      InputDevice.MotionRange r = d.getMotionRange(AXES[i], InputDevice.SOURCE_JOYSTICK);
      if (r == null) continue;
      has[i] = true;
      lo[i] = r.getMin();
      hi[i] = r.getMax();
    }
    pad.define(d.getId(), d.getName(), has, lo, hi);
  }

  @Override
  public void onInputDeviceAdded(int id) {
    scan();
  }

  @Override
  public void onInputDeviceChanged(int id) {
    scan();
  }

  @Override
  public void onInputDeviceRemoved(int id) {
    pad.remove(id);
    scan();
  }

  static int bit(int k) {
    switch (k) {
      case KeyEvent.KEYCODE_BUTTON_A: return 0;
      case KeyEvent.KEYCODE_BUTTON_B: return 1;
      case KeyEvent.KEYCODE_BUTTON_X: return 2;
      case KeyEvent.KEYCODE_BUTTON_Y: return 3;
      case KeyEvent.KEYCODE_BUTTON_L1: return 4;
      case KeyEvent.KEYCODE_BUTTON_R1: return 5;
      case KeyEvent.KEYCODE_BUTTON_L2: return Pad.L2;
      case KeyEvent.KEYCODE_BUTTON_R2: return Pad.R2;
      case KeyEvent.KEYCODE_BUTTON_SELECT: return 8;
      case KeyEvent.KEYCODE_BUTTON_START: return 9;
      case KeyEvent.KEYCODE_BUTTON_THUMBL: return 10;
      case KeyEvent.KEYCODE_BUTTON_THUMBR: return 11;
      case KeyEvent.KEYCODE_DPAD_UP: return 12;
      case KeyEvent.KEYCODE_DPAD_DOWN: return 13;
      case KeyEvent.KEYCODE_DPAD_LEFT: return 14;
      case KeyEvent.KEYCODE_DPAD_RIGHT: return 15;
    }
    return -1;
  }

  /** arrow keys of a real keyboard stay arrow keys, a d-pad on any other device is a d-pad */
  static boolean typing(KeyEvent e) {
    InputDevice d = e.getDevice();
    return d != null && d.getKeyboardType() == InputDevice.KEYBOARD_TYPE_ALPHABETIC && !isPad(e.getSource());
  }

  final Runnable held = new Runnable() {
    public void run() {
      if (!pad.both(10, 11)) return;
      // the page shows its own overlay; this one is for when the page is dead
      if (panel != null && !retry) {
        root.removeView(panel);
        panel = null;
      } else if (SystemClock.uptimeMillis() - pad.lastPoll > 1500) panel("No answer from the page", !ready);
    }
  };

  @Override
  public boolean dispatchKeyEvent(KeyEvent e) {
    if (moved) return super.dispatchKeyEvent(e);
    int code = e.getKeyCode(), b = bit(code);
    boolean down = e.getAction() == KeyEvent.ACTION_DOWN;
    if (b >= 0 && (b < 12 || !typing(e))) {
      if (!pad.knows(e.getDeviceId()) && e.getDevice() != null) define(e.getDevice());
      pad.key(e.getDeviceId(), b, down, e.getEventTime());
      if (down && e.getRepeatCount() == 0) {
        if (retry && b == 0) again();
        if (b == 10 || b == 11) {
          ui.removeCallbacks(held);
          ui.postDelayed(held, 2000);
        }
      }
      return true;
    }
    if (code == KeyEvent.KEYCODE_BACK) {
      if (!down && !e.isCanceled()) back();
      return true;
    }
    return super.dispatchKeyEvent(e);
  }

  void back() {
    if (game == null || !ready) {
      moveTaskToBack(true);
      return;
    }
    game.evaluateJavascript("window.flBack?flBack():'exit'", new ValueCallback<String>() {
      public void onReceiveValue(String v) {
        if ("\"exit\"".equals(v)) moveTaskToBack(true);
      }
    });
  }

  @Override
  public boolean dispatchGenericMotionEvent(MotionEvent e) {
    if (moved || (e.getSource() & InputDevice.SOURCE_JOYSTICK) != InputDevice.SOURCE_JOYSTICK || e.getAction() != MotionEvent.ACTION_MOVE)
      return super.dispatchGenericMotionEvent(e);
    int id = e.getDeviceId();
    if (!pad.knows(id) && e.getDevice() != null) define(e.getDevice());
    for (int h = 0; h < e.getHistorySize(); h++) {
      for (int i = 0; i < Pad.N; i++) ax[i] = e.getHistoricalAxisValue(AXES[i], h);
      pad.motion(id, e.getHistoricalEventTime(h), ax);
    }
    for (int i = 0; i < Pad.N; i++) ax[i] = e.getAxisValue(AXES[i]);
    pad.motion(id, e.getEventTime(), ax);
    return true;
  }

  // ---------- one photo that says it all ----------
  String diag() {
    StringBuilder b = new StringBuilder();
    try {
      android.content.pm.PackageInfo p = getPackageManager().getPackageInfo(getPackageName(), 0), w = WebView.getCurrentWebViewPackage();
      b.append("Fall Line ").append(p.versionName).append("  ").append(Build.MANUFACTURER).append(' ').append(Build.MODEL).append("  Android ")
        .append(Build.VERSION.RELEASE).append(" (").append(Build.VERSION.SDK_INT).append(")  ").append(Build.HARDWARE);
      if (Build.VERSION.SDK_INT >= 31) b.append(' ').append(Build.SOC_MODEL);
      b.append("\nWebView ").append(w == null ? "none" : w.packageName + " " + w.versionName).append("  heat ").append(thermal).append("  asked ").append(hz)
        .append(" Hz  crashes ").append(crashes(false)).append('\n');
    } catch (Exception e) {
      b.append(e).append('\n');
    }
    try {
      b.append(pad.describe(SystemClock.uptimeMillis()));
      for (Display d : dm.getDisplays()) {
        Display.Mode m = d.getMode();
        b.append("display ").append(d.getDisplayId()).append(' ').append(d.getName()).append(' ').append(m.getPhysicalWidth()).append('x')
          .append(m.getPhysicalHeight()).append(String.format(Locale.ROOT, "@%.1f", m.getRefreshRate())).append(" state ").append(d.getState())
          .append(" flags ").append(Integer.toHexString(d.getFlags())).append(" modes");
        for (Display.Mode q : d.getSupportedModes())
          b.append(String.format(Locale.ROOT, " %dx%d@%.0f", q.getPhysicalWidth(), q.getPhysicalHeight(), q.getRefreshRate()));
        b.append('\n');
      }
      b.append("second screen: ").append(pres != null ? "presentation" : act != null ? "activity" : deckOn ? "none" : "off").append("  focus ")
        .append(hasWindowFocus() ? "game" : "elsewhere").append('\n');
    } catch (RuntimeException e) {
      b.append(e).append('\n');
    }
    synchronized (log) {
      for (String s : log) b.append("! ").append(s.length() > 160 ? s.substring(0, 160) : s).append('\n');
    }
    return b.toString();
  }
}
