#!/bin/bash
set -eu
cd "$(dirname "$0")/../.."
work=$(mktemp -d)
mkdir -p release/native
sips -Z 256 packaging/dialog.png --out "$work/icon.png" >/dev/null
python3 - "$work" <<'PY'
import struct,sys,pathlib
p=pathlib.Path(sys.argv[1])
b=(p/'icon.png').read_bytes()
(p/'icon.ico').write_bytes(struct.pack('<HHHBBBBHHII',0,1,1,0,0,0,0,1,32,len(b),22)+b)
PY
"$DOTNET" "$CSC" -nologo -target:winexe -platform:anycpu -optimize+ -nostdlib -win32icon:"$work/icon.ico" -resource:packaging/catalog.txt,catalog -resource:"$work/icon.png",icon -out:release/native/Folio-Campus.exe -r:"$REF/mscorlib.dll,$REF/System.dll,$REF/System.Core.dll,$REF/System.Drawing.dll,$REF/System.Windows.Forms.dll" packaging/windows/Folio.cs
