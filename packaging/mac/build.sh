#!/bin/bash
set -eu
cd "$(dirname "$0")/../.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir -p "$work/assets"
cp packaging/catalog.txt "$work/assets"
FOLIO_DEMO_OUT="$work/assets" node scripts/build-demo.mjs
node packaging/mac/bundle.mjs "$work/assets"
app="$work/disk/Folio Campus.app"
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources" "$work/Icon.iconset" release/native
for size in 16 32 128 256 512; do
  for scale in 1 2; do
    suffix=''
    if [ "$scale" = 2 ]; then suffix='@2x'; fi
    sips -Z $((size*scale)) packaging/dialog.png --out "$work/Icon.iconset/icon_${size}x${size}${suffix}.png" >/dev/null
  done
done
cp "$work/assets/desktop.html" packaging/android/mobile.js packaging/catalog.txt packaging/words.txt packaging/dialog.png "$app/Contents/Resources/"
iconutil -c icns "$work/Icon.iconset" -o "$app/Contents/Resources/Icon.icns"
version=$(node -p "require('./package.json').version")
code=$(node -p "const [a,b,c]='$version'.split('.').map(Number);a*10000+b*100+c")
cat > "$app/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0"><dict>
<key>CFBundleName</key><string>Folio Campus</string>
<key>CFBundleExecutable</key><string>Folio</string>
<key>CFBundleIdentifier</key><string>app.vercel.foliocampus</string>
<key>CFBundleIconFile</key><string>Icon</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleShortVersionString</key><string>$version</string>
<key>CFBundleVersion</key><string>$code</string>
<key>NSCameraUsageDescription</key><string>Take a photo for a Folio Campus story</string>
<key>LSMinimumSystemVersion</key><string>12.0</string>
</dict></plist>
PLIST
for arch in arm64 x86_64; do
 xcrun swiftc -parse-as-library -O -target "$arch-apple-macosx12.0" packaging/mac/main.swift packaging/mac/WebCampus.swift -o "$work/$arch"
done
lipo -create "$work/arm64" "$work/x86_64" -output "$app/Contents/MacOS/Folio"
for lang in en cs ru uk sk de es fr pl zh; do
 mkdir -p "$app/Contents/Resources/$lang.lproj"
 cp "packaging/mac/$lang.lproj/InfoPlist.strings" "$app/Contents/Resources/$lang.lproj/"
done
plutil -lint "$app/Contents/Info.plist"
codesign --force --sign - "$app"
codesign --verify --strict --all-architectures "$app"
ln -s /Applications "$work/disk/Applications"
hdiutil create -ov -volname 'Folio Campus' -srcfolder "$work/disk" -format UDZO release/native/Folio-Campus.dmg
hdiutil verify release/native/Folio-Campus.dmg

ditto "$app" "release/native/Folio Campus.app"
codesign --verify --strict --all-architectures "release/native/Folio Campus.app"
