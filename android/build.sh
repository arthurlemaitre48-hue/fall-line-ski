# Builds the APK from ../web. Env: KEY (keystore, default a throwaway debug key), KEYPASS, ALIAS, APK (output), FW (framework jar), DEBUG=1 for remote inspection.
set -e; cd "$(dirname "$0")"; FW=${FW:-/tmp/android-all.jar}; unset JAVA_TOOL_OPTIONS _JAVA_OPTIONS
KEYPASS=${KEYPASS:-fallline}; ALIAS=${ALIAS:-k}
if [ -z "$KEY" ]; then
  KEY="${TMPDIR:-/tmp}/fallline-debug.jks"; echo "no KEY given: signing with a throwaway debug key, not for release"
  [ -f "$KEY" ] || keytool -genkeypair -keystore "$KEY" -storepass "$KEYPASS" -keypass "$KEYPASS" -alias "$ALIAS" -keyalg RSA -keysize 2048 -validity 12000 -dname "CN=Fall Line Debug" 2>/dev/null
fi
[ -f "$KEY" ] || { echo "KEY not found: $KEY"; exit 1; }
APK=${APK:-$PWD/out/FallLine.apk}; rm -rf out; mkdir -p out/cls out/a/assets
bash test/run.sh
cp -r ../web out/a/assets/web; rm -f out/a/assets/web/sw.js out/a/assets/web/*.apk
javac -nowarn --release 8 -cp "$FW" -d out/cls src/app/fallline/*.java 2>&1 | grep -v "warning\|^Note" || true
[ -f out/cls/app/fallline/Main.class ]
dalvik-exchange --dex --min-sdk-version=26 --output=out/a/classes.dex out/cls
aapt package -f ${DEBUG:+--debug-mode} -M AndroidManifest.xml -S res -I "$FW" -A out/a/assets -F out/u.apk
(cd out/a && zip -q ../u.apk classes.dex); zipalign -f 4 out/u.apk out/al.apk
apksigner sign --ks "$KEY" --ks-key-alias "$ALIAS" --ks-pass "pass:$KEYPASS" --min-sdk-version 26 --out "$APK" out/al.apk
apksigner verify --verbose --min-sdk-version 26 "$APK" | head -5; aapt dump badging "$APK" | head -8; ls -la "$APK"
