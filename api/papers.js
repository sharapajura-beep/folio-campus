import app from '../lib/app.js'
import {often,caller} from '../lib/limit.js'
import {plans} from '../lib/plans.js'
// Anybody can open the demo, so one address gets 120 questions a minute.
const tooOften=often(120,60)
export default {async fetch(request){
 if(tooOften(caller(request.headers)))return Response.json({},{status:429,headers:{'cache-control':'no-store'}})
 const u=new URL(request.url);u.pathname='/papers'
 const plan=u.searchParams.get('src')==='plans'
 const res=plan?plans(u):await app.fetch(new Request(u,{headers:{'oai-authenticated-user-id':'catalog'}}),{BUCKET:{get:async()=>null}})
 // Canteen menus are the same for everyone, so Vercel may keep them for a while.
 if(res.ok&&u.searchParams.get('src')==='menza')res.headers.set('cache-control','public, max-age=0, s-maxage=900, stale-while-revalidate=3600')
 // Study plans are a part of Folio and change only with a new version.
 if(res.ok&&plan)res.headers.set('cache-control','public, max-age=3600, s-maxage=86400')
 return res
}}
