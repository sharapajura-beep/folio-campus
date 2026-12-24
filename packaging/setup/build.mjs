// Builds the Windows download around the installer that Tauri has just made.
// Usage: node build.mjs <Tauri installer> <result.exe>
import {copyFileSync,readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import './page.mjs'
const here=fileURLToPath(new URL('./',import.meta.url)),[installer,result]=process.argv.slice(2).map(p=>resolve(p))
const target=resolve(here,'../tauri/target')
execFileSync('cargo',['build','--release','--locked'],{cwd:here,stdio:'inherit',env:{...process.env,CARGO_TARGET_DIR:target,FOLIO_SETUP:installer,FOLIO_VERSION:JSON.parse(readFileSync(here+'../../package.json','utf8')).version}})
copyFileSync(target+'/release/folio-campus-setup.exe',result)
