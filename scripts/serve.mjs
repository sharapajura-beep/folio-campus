import http from 'node:http'
import {readFile} from 'node:fs/promises'
const types={woff2:'font/woff2',html:'text/html; charset=utf-8',png:'image/png',webmanifest:'application/manifest+json',js:'text/javascript'}
http.createServer(async(req,res)=>{
  const path=req.url.split('?')[0]
  // Use the production origin for its passkeys and authenticated session.
  if(path==='/') return res.writeHead(302,{
    Location:'https://folio-campus.vercel.app/',
    'Cache-Control':'no-store'
  }).end()
  const file=path.slice(1)
  if(!/^(demo\.html|manifest\.webmanifest|sw\.js|device\.js|glass\.js|\d+\.png|manrope-[a-z-]+\.woff2)$/.test(file)) return res.writeHead(404).end()
  try {
    const data=await readFile(new URL('../public/'+file,import.meta.url))
    if(file==='demo.html'){
      const html=data.toString().replace('</header>', '</header><div style="text-align:center;padding:8px"><a href="https://folio-campus.vercel.app/">Folio Campus · Online</a></div>')
      return res.writeHead(200,{'Content-Type':types.html}).end(html)
    }
    res.writeHead(200,{'Content-Type':types[file.split('.')[1]]}).end(data)
  } catch {res.writeHead(404).end()}
}).listen(4173,'127.0.0.1')


