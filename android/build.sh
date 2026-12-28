set -e; cd /home/user/ski/android; FW=${FW:-/tmp/android-all.jar}; export JAVA_TOOL_OPTIONS=; rm -rf out; mkdir -p out/cls out/a/assets
cp -r ../web out/a/assets/web; rm -f out/a/assets/web/sw.js out/a/assets/web/*.apk
javac -nowarn --release 8 -cp $FW -d out/cls src/app/fallline/*.java
dalvik-exchange --dex --min-sdk-version=26 --output=out/a/classes.dex out/cls
aapt package -f -M AndroidManifest.xml -S res -I $FW -A out/a/assets -F out/u.apk
(cd out/a && zip -q ../u.apk classes.dex); zipalign -f 4 out/u.apk out/al.apk
[ -f key.jks ] || keytool -genkeypair -keystore key.jks -storepass fallline -keypass fallline -alias k -keyalg RSA -keysize 2048 -validity 12000 -dname "CN=Fall Line" 2>/dev/null
apksigner sign --ks key.jks --ks-pass pass:fallline --min-sdk-version 26 --out ../FallLine.apk out/al.apk
apksigner verify --verbose --min-sdk-version 26 ../FallLine.apk | head -5; aapt dump badging ../FallLine.apk | head -8; ls -la ../FallLine.apk
