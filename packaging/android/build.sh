#!/bin/bash
set -eu
cd "$(dirname "$0")/../.."
export PATH="$JAVA_HOME/bin:$ANDROID_BUILD_TOOLS:$PATH"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
res="$work/res"
mkdir -p "$work/assets" release/native "$res/mipmap-xxxhdpi" "$res/mipmap-anydpi-v26" "$res/drawable" "$res/values" "$res/values-night" "$work/classes" release
cp public/192.png "$res/mipmap-xxxhdpi/folio.png"
cp public/512.png "$res/drawable/dialog.png"
cp packaging/android/mono.png "$res/drawable/mono.png"
# The window before the page is ready has the colours of the page, so a dark phone does not flash white.
echo '<resources><color name="crimson">#c30032</color><color name="page">#f5f4fb</color><style name="Folio" parent="@android:style/Theme.Material.Light.NoActionBar"><item name="android:windowBackground">@color/page</item><item name="android:statusBarColor">@color/page</item></style></resources>' >"$res/values/colors.xml"
echo '<resources><color name="page">#110f1c</color></resources>' >"$res/values-night/colors.xml"
echo '<inset xmlns:android="http://schemas.android.com/apk/res/android" android:drawable="@drawable/dialog" android:inset="13%"/>' >"$res/drawable/mark.xml"
echo '<inset xmlns:android="http://schemas.android.com/apk/res/android" android:drawable="@drawable/mono" android:inset="13%"/>' >"$res/drawable/mark_mono.xml"
echo '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@color/crimson"/><foreground android:drawable="@drawable/mark"/><monochrome android:drawable="@drawable/mark_mono"/></adaptive-icon>' >"$res/mipmap-anydpi-v26/folio.xml"
cp packaging/android/icons/*.xml "$res/drawable/"
aapt2 compile --dir "$res" -o "$work/res.zip"
cp packaging/catalog*.txt packaging/words.txt public/{32,180,192,512}.png public/manifest.webmanifest public/glass.js packaging/android/mobile.js "$work/assets/"
FOLIO_DEMO_OUT="$work/assets" node scripts/build-demo.mjs
node packaging/android/bundle.mjs "$work/assets"
version=$(node -p "require('./package.json').version")
# 0.5.5 becomes 505, so every release installs over the previous one.
code=$(node -p "const [a,b,c]='$version'.split('.').map(Number);a*10000+b*100+c")
aapt2 link --version-name "$version" --version-code "$code" --java "$work" -A "$work/assets" -I "$ANDROID_JAR" --manifest packaging/android/AndroidManifest.xml -o "$work/app.apk" "$work/res.zip"
javac -encoding UTF-8 --release 8 -classpath "$ANDROID_JAR" -d "$work/classes" packaging/android/*.java "$work/app/vercel/foliocampus/R.java"
d8 --min-api 24 --lib "$ANDROID_JAR" --output "$work" "$work"/classes/app/vercel/foliocampus/*.class
(cd "$work"; zip -q app.apk classes.dex)
zipalign -f 4 "$work/app.apk" "$work/aligned.apk"
umask 077
dir="$HOME/Library/Application Support/FolioCampus"
mkdir -p "$dir"
key="$dir/test.p12"
if [ ! -e "$key" ]; then
 openssl rand -hex 32 >"$dir/test.pass"
 keytool -genkeypair -alias foliotest -keystore "$key" -storepass:file "$dir/test.pass" -keyalg RSA -keysize 3072 -validity 3650 -dname "CN=Folio Campus Test"
fi
apk=release/native/Folio-Campus.apk
apksigner sign --ks "$key" --ks-pass "file:$dir/test.pass" --out "$apk" "$work/aligned.apk"
apksigner verify --verbose "$apk"
aapt2 dump badging "$apk" | head -10
