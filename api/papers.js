import app from '../lib/app.js'
export default {fetch(request){
 const u=new URL(request.url);u.pathname='/papers'
 return app.fetch(new Request(u,{headers:{'oai-authenticated-user-id':'catalog'}}),{BUCKET:{get:async()=>null}})
}}
