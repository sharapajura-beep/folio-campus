function demo(){
 const opened=new Promise((resolve,reject)=>{
  const req=indexedDB.open('folioLocalV1',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('files')
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
 const transact=async fn=>{const db=await opened;return new Promise((ok,fail)=>{
 const tx=db.transaction('files','readwrite'),os=tx.objectStore('files')
 let result
 fn(os,v=>{result=v})
 tx.oncomplete=()=>ok(result);tx.onabort=()=>fail(tx.error)
 })}
 const bucket={
 get:async k=>{const rec=await transact((os,done)=>{const a=os.get(k);a.onsuccess=()=>done(a.result)})
 return rec?{...rec,json:async()=>JSON.parse(rec.body)}:null},
 put:(k,body,options={})=>transact((os,done)=>{const cond=options.onlyIf||{},a=os.get(k);a.onsuccess=()=>{
 if((cond.etagMatches&&a.result?.etag!==cond.etagMatches)||(cond.etagDoesNotMatch&&a.result))return done(null)
 os.put({body,etag:crypto.randomUUID(),customMetadata:options.customMetadata||{}},k);done(true)}}),
 delete:keys=>transact((os,done)=>{for(const k of [keys].flat())os.delete(k);done(true)})
 }
 return async(path,opts)=>{
 const uri=new URL(path,location.origin)
 if(uri.pathname==='/shelf')return shelfApi(new Request(uri,opts),bucket,'visitor')
 if(uri.pathname==='/account'){await eraseAccount(bucket,'visitor');return send({ok:true})}
 if(uri.pathname==='/feed')return feed(new Request(uri,opts),bucket,'visitor',false)
 if(uri.pathname.startsWith('/photo/'))return media(bucket,uri.pathname.slice(7))
 if(uri.pathname==='/papers'){try{const r=await fetch('/api/papers'+uri.search);if(r.ok&&r.headers.get('content-type')?.includes('application/json'))return r}catch{}return papers(uri)}
 return send({},404)
 }
}
export const run=demo()