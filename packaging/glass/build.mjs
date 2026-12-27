// Builds public/glass.js:  npm i --no-save esbuild@0.25 preact@10 && node packaging/glass/build.mjs
import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
const here=new URL('.',import.meta.url).pathname,notice=readFileSync(here+'NOTICE','utf8').trim()
await build({
 entryPoints:[here+'glass.tsx'],outfile:process.argv[2]||here+'../../public/glass.js',
 bundle:true,minify:true,format:'iife',target:['es2022','safari16.4'],charset:'utf8',
 jsx:'automatic',jsxImportSource:'preact',alias:{react:'preact/compat'},nodePaths:(process.env.NODE_PATH||'').split(':').filter(Boolean),
 legalComments:'none',banner:{js:'/*!\n'+notice+'\n*/'}
})
