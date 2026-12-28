# Fall Line

Freestyle skiing on six real mountains: Chamonix, Zermatt, Kitzbühel, Verbier, Whistler and Jackson Hole.

![The rider](shots/rider.jpg)

**Freestyle**, **Race** and **Avalanche** on every run, with three difficulty levels and stars to earn.

![Avalanche](shots/avalanche.jpg)

## Play
- **Android:** [download FallLine.apk](https://github.com/arthurlemaitre48-hue/fall-line-ski/raw/gh-pages/FallLine.apk), then open it.
- **iPhone and iPad:** open https://arthurlemaitre48-hue.github.io/fall-line-ski/ in Safari, tap Share, then Add to Home Screen.
- **Computer:** open the same site. Controller or keyboard.

## Build
`src/` is the game, `web/` the finished site, `android/` the Android app with the AYN Thor second screen.
Run `npm i three@0.170.0 esbuild` in `build/`, then `bash tools/b.sh`. `bash android/build.sh` makes the APK. The release signing key is not in this repository.

## Data
Terrain: Mapzen terrain tiles (SRTM, EU-DEM, USGS 3DEP, CDEM and others). Pistes, lifts, buildings, forests: © OpenStreetMap contributors, Overture Maps Foundation (ODbL). Not affiliated with the resorts. Jumps and rails are added for the game.
