# Fall Line

Freestyle skiing with two sticks and no trick buttons. Six invented parks, real-force physics, a drone, session markers, an object placer and a physics Tweak menu.

![Main menu](shots/menu.jpg)

![Six maps](shots/maps.jpg)

![Second screen](shots/deck.jpg)

On a dual-screen handheld the second screen is a touch console: balance and landing coach, map, trick lessons, park builder, physics and replay controls.

Skis or snowboard, falls with real reflexes, a replay editor with video export, a full day and night cycle, and lifts you can ride.

![Snowboard](shots/snowboard.jpg)

![Day and night](shots/day.jpg)

![A fall](shots/fall.jpg)

![Riders](shots/riders.jpg)

## Play
- **Android:** [download FallLine.apk](https://github.com/arthurlemaitre48-hue/fall-line-ski/raw/gh-pages/FallLine.apk), then open it.
- **iPhone and iPad:** open https://arthurlemaitre48-hue.github.io/fall-line-ski/ in Safari, tap Share, then Add to Home Screen.
- **Computer:** open the same site. A controller is best.

## Controls
| Action | Controller | Keyboard |
|---|---|---|
| Lean, carve, shift weight | Left stick | A D W S |
| Wind up spins and flips, balance on rails | Right stick | Arrows |
| Pop | Hold LT or RT to go down, let go to jump | Hold Ctrl or Space, let go |
| Tuck in the air to spin faster | LT, RT | Hold Ctrl or Space |
| Grab | LB, RB with stick angle | F, G |
| Spawn speed, stance, drone | D-pad | Alt with arrows |
| Respawn at marker | Hold Y | Hold R |
| Get up after a fall | LT or RT | Space |
| Ride a lift | X, when close and slow | 2 |
| Tweak menu | View | F4 |

![Street](shots/street.jpg)

## Build
Run `npm i three@0.170.0 esbuild` in `build/`, then `bash tools/b.sh`. `tools/park.py` makes the mountains, `src/parks.js` holds the park layouts, `bash android/build.sh` makes the APK. The release signing key is not in this repository.

Inspired by the ski game Jibbers. Not affiliated with it; all maps, art and code here are original.
