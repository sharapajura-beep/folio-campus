import {readdirSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'

const root=fileURLToPath(new URL('../',import.meta.url))
const excluded=new Set(['storage.mjs','covers.mjs','live-browser.mjs','redis-mock.mjs','authenticator.mjs'])
const tests=readdirSync(new URL('../tests/',import.meta.url))
 .filter(f=>!excluded.has(f)&&/\.(mjs|test\.js)$/.test(f))
 .map(f=>'tests/'+f)
const run=spawnSync(process.execPath,['--test','--test-concurrency=4','--test-timeout=20000',...tests],{cwd:root,stdio:'inherit'})
if(run.error)throw run.error
process.exitCode=run.status??1
