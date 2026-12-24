// One storage check per active worker, regardless of tab count. readVersion may return one version
// for everybody, or a Map with a version for each waiting key.
export function createFeedWatch(readVersion,{interval=3000,timeout=22000}={}){
 const waiting=new Set()
 let timer,checking=false,lastCheck=0,epoch=0
 function publish(version){
  epoch++
  for(const entry of waiting){
   const now=version instanceof Map?version.get(entry.key):version
   if(now!==undefined&&entry.since!==now)entry.finish(true)
  }
 }
 function schedule(){
  if(!waiting.size||timer||checking)return
  timer=setTimeout(check,Math.max(0,lastCheck+interval-Date.now()))
 }
 async function check(){
  timer=null
  checking=true
  const started=epoch
  try{
   const version=await readVersion([...new Set([...waiting].map(entry=>entry.key))])
   if(started===epoch)publish(version)
  }catch{
   for(const entry of waiting)entry.finish(null)
  }finally{
   lastCheck=Date.now()
   checking=false
   schedule()
  }
 }
 function watch(since,signal,key=''){
  if(!since||since.length>256)return Promise.resolve(new Response(null,{status:400}))
  return new Promise(resolve=>{
   const abort=()=>finish(false)
   const end=setTimeout(abort,timeout)
   const entry={since,key,finish}
   function finish(changed){
    if(!waiting.delete(entry))return
    clearTimeout(end)
    signal.removeEventListener('abort',abort)
    if(!waiting.size){clearTimeout(timer);timer=null}
    resolve(new Response(null,{status:changed===null?503:changed?200:204,
     headers:{'cache-control':'private,no-store'}}))
   }
   waiting.add(entry)
   if(signal.aborted)return abort()
   signal.addEventListener('abort',abort,{once:true})
   schedule()
  })
 }
 return {watch,publish}
}
