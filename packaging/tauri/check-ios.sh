#!/bin/bash
# Opens the self-test build in an iPhone simulator and takes a picture of every screen.
# Usage: check-ios.sh <Folio Campus.app> <output folder>
set -eu
app=$1; mkdir -p "$2"; out=$(cd "$2" && pwd); id=app.vercel.foliocampus
phone=$(xcrun simctl list devices available -j | node -e '
 const all=Object.entries(JSON.parse(require("fs").readFileSync(0)).devices).filter(([k])=>k.includes("iOS")).flatMap(([,v])=>v)
 console.log(all.filter(x=>/^iPhone \d+/.test(x.name)).at(-1).udid)')
xcrun simctl boot "$phone" || true
xcrun simctl bootstatus "$phone" -b >/dev/null
xcrun simctl install "$phone" "$app"
SIMCTL_CHILD_FOLIO_SELFTEST="$out" xcrun simctl launch "$phone" "$id"
for step in 1-feed 2-settings 3-appearance 4-dark 5-library 6-reminders 6b-timetable 7-google; do
 for _ in $(seq 120); do [ -e "$out/$step.txt" ] && break; sleep 0.5; done
 [ "$step" = 7-google ] && sleep 6
 xcrun simctl io "$phone" screenshot "$out/$step.png" >/dev/null 2>&1
 echo "$step $(cat "$out/$step.txt")"
 touch "$out/$step.done"
done
for _ in $(seq 60); do [ -s "$out/cookie.txt" ] && break; sleep 0.5; done
cat "$out/cookie.txt"; echo
node - "$out" <<'JS'
const fs=require('fs'),out=process.argv[2]
// The web view returns the result of a script as a JSON string.
const read=n=>{let x=JSON.parse(fs.readFileSync(out+'/'+n+'.txt','utf8'));return JSON.stringify(typeof x==='string'?JSON.parse(x):x)}
const want={'1-feed':'["folio://localhost/demo.html",true,true,true,true]','2-settings':'[true,true]','3-appearance':'[10]','4-dark':'["dark",true]','5-library':'[200,true]','6-reminders':'["true","/demo.html"]','7-google':'["/demo.html"]'}
const bad=Object.keys(want).filter(n=>read(n)!==want[n])
if(!['["string","/demo.html"]','["nothing","/demo.html"]'].includes(read('6b-timetable')))bad.push('timetable')
if(fs.readFileSync(out+'/cookie.txt','utf8')!=='stored=true kept=true')bad.push('cookie')
// One reminder has rung by itself, the other one waits for tomorrow.
const bells=fs.readFileSync(out+'/reminders.log','utf8')
if(!bells.includes('waiting: Zítra | Za 15 min · 9:00\n')||!bells.includes('rung: Nezapomeň: Etika | Za 30 min · 10:30 · 5\n'))bad.push('reminders')
if(bad.length){console.error('Failed: '+bad.join(', '));process.exit(1)}
console.log('iPhone screens OK')
JS
