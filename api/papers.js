import app from '../lib/app.js'
export default {async fetch(request){
 const u=new URL(request.url);u.pathname='/papers'
 const res=await app.fetch(new Request(u,{headers:{'oai-authenticated-user-id':'catalog'}}),{BUCKET:{get:async()=>null}})
 // Canteen menus are the same for everyone, so Vercel may keep them for a while.
 if(res.ok&&u.searchParams.get('src')==='menza')res.headers.set('cache-control','public, max-age=0, s-maxage=900, stale-while-revalidate=3600')
 return res
}}
