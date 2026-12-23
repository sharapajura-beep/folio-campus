#!/bin/bash
set -eu
cd "$(dirname "$0")/../.."
sdk=iphonesimulator
target=arm64-apple-ios16.0-simulator
app="release/native/Folio Simulator.app"
if [ "${1:-}" = device ]; then
 sdk=iphoneos
 target=arm64-apple-ios16.0
 app="release/native/Folio Device.app"
fi
mkdir -p "$app"
cp packaging/catalog.txt packaging/dialog.png "$app/"
sips -Z 120 packaging/dialog.png --out "$app/Icon.png" >/dev/null
cat > "$app/Info.plist" <<'PLIST'
<plist version="1.0"><dict>
<key>CFBundleName</key><string>Folio Campus</string>
<key>CFBundleIdentifier</key><string>app.vercel.foliocampus</string>
<key>CFBundleExecutable</key><string>Folio</string>
<key>CFBundleIconFiles</key><array><string>Icon.png</string></array>
<key>MinimumOSVersion</key><string>16.0</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleShortVersionString</key><string>0.2.0</string>
<key>CFBundleVersion</key><string>2</string>
<key>UILaunchScreen</key><dict/>
<key>UIDeviceFamily</key><array><integer>1</integer></array>
</dict></plist>
PLIST
xcrun --sdk "$sdk" swiftc -sdk "$(xcrun --sdk "$sdk" --show-sdk-path)" -target "$target" -parse-as-library packaging/mac/main.swift -o "$app/Folio"
if [ "$sdk" = iphonesimulator ]; then
 codesign -s - --force "$app"
 ditto -c -k --keepParent "$app" release/native/Folio-iOS-Simulator.zip
fi
