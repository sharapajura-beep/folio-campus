import app from '../lib/app.js'
// Anybody can open the demo, so one address gets 120 questions a minute. Every server counts for itself.
const seen=new Map()
let minute=0
function tooOften(ip){
 const now=Math.floor(Date.now()/60000)
 if(now!==minute){minute=now;seen.clear()}
 seen.set(ip,(seen.get(ip)||0)+1)
 return seen.get(ip)>120
}
export default {async fetch(request){
 if(tooOften(request.headers.get('x-forwarded-for')||''))return Response.json({},{status:429,headers:{'cache-control':'no-store'}})
 const u=new URL(request.url);u.pathname='/papers'
 const res=await app.fetch(new Request(u,{headers:{'oai-authenticated-user-id':'catalog'}}),{BUCKET:{get:async()=>null}})
 // Canteen menus are the same for everyone, so Vercel may keep them for a while.
 if(res.ok&&u.searchParams.get('src')==='menza')res.headers.set('cache-control','public, max-age=0, s-maxage=900, stale-while-revalidate=3600')
 return res
}}
