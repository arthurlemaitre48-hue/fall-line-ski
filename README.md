# Fall Line

A freestyle ski game with two sticks and no trick buttons. One mountain, three jump lines, a rail line, a pipe.

![Carving](shots/v9_carve.jpg)

![A 360, frame by frame](shots/v9_360.jpg)

![Evening](shots/v9_evening.jpg)

![Night](shots/v9_night.jpg)

## Play
- **Android:** [download FallLine.apk](https://github.com/arthurlemaitre48-hue/fall-line-ski/raw/gh-pages/FallLine.apk), then open it. Made for the AYN Thor: the piste map is on the second screen.
- **iPhone and iPad:** open https://arthurlemaitre48-hue.github.io/fall-line-ski/ in Safari, tap Share, then Add to Home Screen.
- **Computer:** open the same site. A controller is best.

## Controls
| Action | Controller | Keyboard |
|---|---|---|
| Lean, carve, shift weight, balance on rails | Left stick | A D W S |
| Wind up and throw spins and flips | Right stick | Arrows |
| Pop | Hold LT or RT to go down, let go at the lip | Hold Ctrl or Space, let go |
| Tuck in the air to spin faster | Hold LT and RT | Hold Ctrl or Space |
| Grab | LB, RB, the stick picks which one | F, G |
| Start speed, stance, drone | D-pad | Alt with arrows |
| Respawn at marker | Hold Y | Hold R |
| Ride a lift | X, when close and slow | 2 |
| Tweak menu | View | F4 |
| Diagnostics | Hold L3 and R3 for two seconds | |

![Second screen](shots/v9_second_screen.jpg)

## Build
Run `npm i three@0.170.0 esbuild` in `build/`, then `bash tools/b.sh`. `tools/park.py` and `tools/far.py` make the mountains, `src/parks.js` holds the park, `tools/feel/` tests the physics with simulated riders, `KEY=<keystore> bash android/build.sh` makes the APK. The release signing key is not in this repository.

Third-party models, scans, photographs and fonts are listed with their licences in `web/CREDITS.txt`.

Inspired by the ski game Jibbers. Not affiliated with it; the maps, code and design here are original.
