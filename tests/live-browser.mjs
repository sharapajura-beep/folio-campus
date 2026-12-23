import {createServer} from 'node:http'
import app from '../lib/app.js'
import {createFeedWatch} from '../lib/realtime.js'
const origin='http://127.0.0.1:4197'
const files=new Map()
const bucket={
 async get(k){return files.get(k)},
 async put(k,body,{onlyIf}){
  if(files.get(k)?.etag!==onlyIf.etagMatches)return null
  const file={etag:crypto.randomUUID(),json:async()=>JSON.parse(body)}
  files.set(k,file)
  return file
 }
}
const watch=createFeedWatch(async()=>files.get('pilot-v1.json').etag)
let step=0,id
async function request(user,path,payload,signal){
 const req=new Request(origin+path,{signal,method:payload?'POST':'GET',headers:{'oai-authenticated-user-id':user,'x-folio':'1','content-type':'application/json'},body:payload?JSON.stringify(payload):undefined})
 return app.fetch(req,{BUCKET:bucket,notifyFeed:watch.publish,watchFeed:since=>{
  const result=watch.watch(since,signal)
  if(step<3)setTimeout(async()=>{
   const op=['post','likes','comment'][step++]
   const res=await request('peer','/feed',{op,id,cat:'life',name:'Jan',text:op==='post'?'Live check 4197':'Comment 4197'})
   id=(await res.json()).posts[0].id
   console.log(op,res.status)
  },750)
  return result
 }})
}
for(const [user,name] of [['reader','Anna'],['peer','Jan']])await request(user,'/feed',{op:'profile',name,home:'PedF',follow:[]})
createServer(async(req,res)=>{
 const url=new URL(req.url,origin)
 if(url.pathname!=='/api/campus'){res.writeHead(404).end();return}
 const controller=new AbortController()
 res.on('close',()=>controller.abort())
 const response=await request('reader',url.searchParams.get('path')||'/',null,controller.signal)
 res.writeHead(response.status,Object.fromEntries(response.headers))
 res.end(Buffer.from(await response.arrayBuffer()))
}).listen(4197,'127.0.0.1')
