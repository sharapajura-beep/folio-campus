# Clicks through the installer on real Windows as a person would and saves a picture of every page.
param([string]$Setup, [string]$Out)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type @'
using System; using System.Text; using System.Collections.Generic; using System.Runtime.InteropServices;
public static class Win {
  public delegate bool Each(IntPtr h, IntPtr p);
  [StructLayout(LayoutKind.Sequential)] public struct Rect { public int L, T, R, B; }
  [DllImport("user32")] static extern bool EnumWindows(Each f, IntPtr p);
  [DllImport("user32")] static extern bool EnumChildWindows(IntPtr h, Each f, IntPtr p);
  [DllImport("user32", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32", CharSet = CharSet.Unicode)] static extern int GetClassName(IntPtr h, StringBuilder s, int n);
  [DllImport("user32")] public static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32")] public static extern bool GetWindowRect(IntPtr h, out Rect r);
  [DllImport("user32")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32")] public static extern bool SetProcessDPIAware();
  [DllImport("user32")] public static extern IntPtr GetDlgItem(IntPtr h, int id);
  [DllImport("user32")] public static extern bool PostMessage(IntPtr h, uint m, IntPtr w, IntPtr l);
  public static string Text(IntPtr h) { var s = new StringBuilder(500); GetWindowText(h, s, 500); return s.ToString(); }
  static string Class(IntPtr h) { var s = new StringBuilder(99); GetClassName(h, s, 99); return s.ToString(); }
  public static IntPtr Find() { var found = IntPtr.Zero; EnumWindows((h, p) => { if (IsWindowVisible(h) && Class(h) == "#32770" && Text(h).Contains("Folio Campus")) { found = h; return false; } return true; }, IntPtr.Zero); return found; }
  public static Dictionary<string, IntPtr> Children(IntPtr w) { var all = new Dictionary<string, IntPtr>(); EnumChildWindows(w, (h, p) => { var t = Text(h).Replace("&", ""); if (IsWindowVisible(h) && t.Trim() != "") all[t] = h; return true; }, IntPtr.Zero); return all; }
  public static void Click(IntPtr h) { PostMessage(h, 0xF5, IntPtr.Zero, IntPtr.Zero); }
}
'@
[void][Win]::SetProcessDPIAware()
New-Item -ItemType Directory -Force $Out | Out-Null
$Out = (Resolve-Path $Out).Path

function Shot($name) {
  $w = [Win]::Find(); if ($w -eq [IntPtr]::Zero) { return }
  [void][Win]::SetForegroundWindow($w)
  $r = New-Object Win+Rect; [void][Win]::GetWindowRect($w, [ref]$r)
  $b = New-Object Drawing.Bitmap ($r.R - $r.L), ($r.B - $r.T)
  $g = [Drawing.Graphics]::FromImage($b); $g.CopyFromScreen($r.L, $r.T, 0, 0, $b.Size)
  $b.Save("$Out\$name.png"); $g.Dispose(); $b.Dispose()
  Write-Host "$name : $(([Win]::Children($w).Keys) -join ' | ')"
}
# Waits for a page that shows this text.
function Page($text, $name, [switch]$Progress) {
  $end = (Get-Date).AddSeconds(90); $n = 0
  while ((Get-Date) -lt $end) {
    $w = [Win]::Find()
    if ($w -ne [IntPtr]::Zero) {
      $c = [Win]::Children($w)
      if ($c.ContainsKey($text)) { Start-Sleep -Milliseconds 700; Shot $name; return }
      if ($Progress -and $n -lt 4) { $n++; Shot "$name-before-$n" }
    }
    Start-Sleep -Milliseconds 60
  }
  Shot "$name-missing"; throw "The page with '$text' did not appear"
}
function Press($text) { $c = [Win]::Children([Win]::Find()); if (-not $c.ContainsKey($text)) { throw "No '$text' button" }; [Win]::Click($c[$text]) }
function Gone { $end = (Get-Date).AddSeconds(30); while ([Win]::Find() -ne [IntPtr]::Zero) { if ((Get-Date) -gt $end) { Shot 'stuck'; throw 'The window did not close' }; Start-Sleep -Milliseconds 100 } }

$key = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\Folio Campus'
$link = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Folio Campus.lnk'
$app = "$env:LOCALAPPDATA\Folio Campus\folio-campus.exe"

foreach ($round in 'new', 'update') {
  Start-Process $Setup
  Page 'Install Folio Campus' "$round-1-start"
  Press 'Install'
  Page 'All set' "$round-3-done" -Progress
  # The update round leaves the shortcut box empty: the choice has to be respected.
  if ($round -eq 'update') { Remove-Item $link; Press 'Add a desktop shortcut' }
  Press 'Open Folio Campus'
  Start-Sleep -Milliseconds 300
  Press 'Done'; Gone
  if (-not (Test-Path $app)) { throw 'The app is not installed' }
  if ((Test-Path $link) -ne ($round -eq 'new')) { throw "Wrong desktop shortcut after '$round'" }
  if (Get-Process folio-campus -ErrorAction SilentlyContinue) { throw 'The app started although the box was cleared' }
  $version = (Get-ItemProperty $key).DisplayVersion; Write-Host "$round installed $version"
  if ($version -eq '0.0.1') { throw 'The version was not updated' }
  # The next round has to look like an update of an old version.
  Set-ItemProperty $key DisplayVersion '0.0.1'
}
# A newer installed version still gets the question.
Set-ItemProperty $key DisplayVersion '99.0.0'
Start-Process $Setup
Page 'Install Folio Campus' 'newer-1-start'; Press 'Install'
Page 'Uninstall before installing' 'newer-2-question'
Press 'Cancel'; Start-Sleep -Seconds 1
$w = [Win]::Find(); if ($w -ne [IntPtr]::Zero) { $c = [Win]::Children($w); if ($c.ContainsKey('Yes')) { Press 'Yes' } }
Gone

Start-Process "$env:LOCALAPPDATA\Folio Campus\uninstall.exe"
Page 'Uninstall' 'remove-1-start'; Press 'Uninstall'
# The Close button is there from the start but does nothing until the files are gone.
Page 'Uninstallation Complete' 'remove-2-done'
Press 'Close'; Gone
if (Test-Path $app) { throw 'The app is still there after the uninstall' }
Write-Host 'The installer works'
