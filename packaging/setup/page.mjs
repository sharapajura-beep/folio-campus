// Puts the drawing and the icon into the installer page: page.html -> assets/page.html
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {scene} from '../../lib/scene.js'
const root=fileURLToPath(new URL('../../',import.meta.url)),here=root+'packaging/setup/'
mkdirSync(here+'assets',{recursive:true})
writeFileSync(here+'assets/page.html',readFileSync(here+'page.html','utf8')
 .replace('<!--scene-->',()=>scene())
 .replace('<!--icon-->',()=>'data:image/png;base64,'+readFileSync(root+'public/192.png','base64')))
