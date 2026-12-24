// Creates the files that are compiled into the Windows and iPhone apps: the demo and the icons.
import {mkdirSync,copyFileSync,rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('../../',import.meta.url)),here=root+'packaging/tauri/'
const assets=here+'assets'
const node=(args,env)=>execFileSync(process.execPath,args,{cwd:root,stdio:'inherit',env:{...process.env,...env}})
rmSync(assets,{recursive:true,force:true})
mkdirSync(assets,{recursive:true})
node(['scripts/build-demo.mjs'],{FOLIO_DEMO_OUT:assets})
node(['packaging/android/bundle.mjs',assets])
for(const file of ['32.png','180.png','192.png','512.png','manifest.webmanifest'])copyFileSync(root+'public/'+file,assets+'/'+file)
copyFileSync(root+'packaging/android/mobile.js',assets+'/mobile.js')
execFileSync('npx --yes @tauri-apps/cli@2.13.1 icon ../../public/512.png -o icons --ios-color "#c30032"',{cwd:here,stdio:'inherit',shell:true})
