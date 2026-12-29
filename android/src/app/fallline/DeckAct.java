package app.fallline;

import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.view.InputDevice;
import android.view.KeyEvent;
import android.view.MotionEvent;

/**
 * The touch console as a small activity, for a second panel that refuses a Presentation window.
 * An activity takes the focus of its display, so it hands every key and stick event to the game.
 */
public class DeckAct extends Activity {
  @Override
  public void onCreate(Bundle b) {
    super.onCreate(b);
    Main m = Main.live;
    if (m == null || m.game == null || m.pres != null || m.act != null) {
      finishAndRemoveTask();
      return;
    }
    if (getWindowManager().getDefaultDisplay().getDisplayId() != m.wantDisplay) {
      // the system put it somewhere else, possibly over the game
      m.refused.add(~m.wantDisplay);
      finishAndRemoveTask();
      return;
    }
    m.act = this;
    Main.deckWindow(getWindow());
    setContentView(m.deckView(this));
    if (Build.VERSION.SDK_INT >= 30) getWindow().getDecorView().requestUnbufferedDispatch(InputDevice.SOURCE_CLASS_JOYSTICK);
  }

  @Override
  public void onWindowFocusChanged(boolean f) {
    super.onWindowFocusChanged(f);
    if (f) Main.immersive(getWindow());
    else if (Main.live != null) Main.live.letGo();
  }

  @Override
  public boolean dispatchKeyEvent(KeyEvent e) {
    Main m = Main.live;
    return m != null ? m.dispatchKeyEvent(e) : super.dispatchKeyEvent(e);
  }

  @Override
  public boolean dispatchGenericMotionEvent(MotionEvent e) {
    Main m = Main.live;
    return m != null && m.dispatchGenericMotionEvent(e) || super.dispatchGenericMotionEvent(e);
  }

  @Override
  protected void onDestroy() {
    Main m = Main.live;
    if (m != null && m.act == this) m.closeDeck();
    super.onDestroy();
  }
}
