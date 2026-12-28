// The free Blob plan allows few reads and writes, so Redis does the daily work.
// The feed lives in Redis, and Blob gets a copy of it about every two hours while something changes.
// Chats and the libraries of saved papers live in Redis too. Twice a day all of them go to Blob in one
// encrypted file. If Redis ever loses its data, the next visit brings back both copies.
// Session markers and 2FA records live in Blob, and Redis keeps encrypted copies of them.
// Without Redis everything is read from Blob and written there.
import {createHash,randomUUID} from 'node:crypto'
import {redis,lock,unlock} from './redis.js'
import {strongTag} from './storage.js'
const FEED='pilot-v1.json',TTL=86400,BUSY=30,EVERY=7200,HALF=43200
const BODY='feed:body',TAG='feed:tag',KEPT='feed:kept',PAUSE='feed:pause'
const DUMP='redis-v1.json',REST='dump:pause',EPOCH='dump:epoch',TROUBLE='backup:trouble'
const sha=(text,form)=>createHash('sha256').update(text).digest(form)
const small=k=>k.startsWith('factor/')||k.startsWith('session-version/')
const lasting=k=>k.startsWith('libraries/')
const place=k=>(lasting(k)?'lib:':'copy:')+sha(k,'base64url')
export const boxOf=uid=>'box:'+sha(uid,'base64url')
export const scripts={
 // Replaces our own "busy" mark only, so a slower writer cannot bring back an old copy.
 settle:"if redis.call('GET',KEYS[1])==ARGV[1] then redis.call('SET',KEYS[1],ARGV[2],'EX',ARGV[3]) end return 1",
 // Saves the feed only if nobody changed it since it was read.
 save:"if (redis.call('GET',KEYS[1]) or '')~=ARGV[1] then return 0 end redis.call('MSET',KEYS[1],ARGV[2],KEYS[2],ARGV[3]) return 1",
 // The same for a library. "none" says that there was nothing to read.
 keep:"local c=redis.call('GET',KEYS[1]) local have=c and string.match(c,'^[^\\n]*') or '' if have=='none' then have='' end if have~=ARGV[1] then return 0 end redis.call('SET',KEYS[1],ARGV[2]) return 1",
 // Read each chat value and its deletion time together, even during a new message.
 snapshot:`
  local rows={}
  for i,v in ipairs(redis.call('MGET',unpack(KEYS))) do
   if v then rows[#rows+1]={i,v,redis.call('PEXPIRETIME',KEYS[i])} end
  end
  return rows`,
 // NX keeps newer records. PXAT keeps the original deadline, even after repeated restores.
 revive:`
  for i,k in ipairs(KEYS) do
   local value,deadline=ARGV[2*i-1],ARGV[2*i]
   if deadline=='0' then redis.call('SET',k,value,'NX')
   else redis.call('SET',k,value,'NX','PXAT',deadline) end
  end
  return 1`,
 // Brings the feed from Blob if Redis has none.
 seed:"if redis.call('EXISTS',KEYS[2])==1 then return 0 end redis.call('MSET',KEYS[1],ARGV[1],KEYS[2],ARGV[2],KEYS[3],ARGV[1]) return 1"
}
const pack=(k,etag,body)=>etag+'\n'+lock(k+etag,body)
const file=(etag,body)=>({etag,body:Buffer.from(body),customMetadata:{},json:async()=>JSON.parse(body)})
function unpack(k,copy){
 const at=copy.indexOf('\n'),etag=copy.slice(0,at)
 return file(etag,unlock(k+etag,copy.slice(at+1)))
}
// undefined: Redis does not know. null: there is no such record.
const known=(k,copy)=>!copy||copy.startsWith('busy:')?undefined:copy==='none'?null:unpack(k,copy)
// Older snapshots have only [key,value]. Estimate activity from the chat, page
// or reports and fall back to the file date for records without a timestamp.
function legacyDeadline(key,value,uploadedAt){
 const data=JSON.parse(unlock(key,value.slice(value.indexOf('\n')+1)))
 const items=Array.isArray(data)?data:data.messages||[]
 const at=Math.max(data.at||0,...items.map(m=>m.at||0))
 const saved=Number(uploadedAt)||Date.now()
 return Math.min(at||saved,saved)+180*86400000
}
export function cached(bucket){
 let memory={}
 const quiet=promise=>promise.catch(e=>{console.error('cache',e.name)})
 const run=(name,keys,...args)=>redis.run('EVAL',scripts[name],keys.length,...keys,...args)
 // The health check reports this, and the owner gets a letter.
 const trouble=()=>quiet(redis.run('SET',TROUBLE,'1','EX',21600))
 // One file with all chats and libraries: twice a day it costs one write instead of one for every message.
 async function dump(){
  try{
   const marker=randomUUID()
   if(!await redis.run('SET',REST,marker,'NX','EX',HALF))return
   const epoch=await redis.run('GET',EPOCH),names=new Set(),rows=[]
   let at='0'
   do{
    const [next,found]=await redis.run('SCAN',at,'COUNT',1000)
    // Short-lived attachments stay in the chat store and are never restored from a backup.
    for(const k of found)if(!k.startsWith('im:file/')&&/^(?:im|box|lib):/.test(k))names.add(k)
    at=String(next)
   }while(at!=='0')
   const chats=[],other=[]
   for(const k of names)(k.startsWith('im:')?chats:other).push(k)
   for(let i=0;i<chats.length;i+=20){
    const part=chats.slice(i,i+20)
    for(const [index,value,deadline] of await run('snapshot',part)){
     if(!Number.isSafeInteger(deadline)||deadline<=0)throw Error('Missing chat expiry')
     rows.push([part[index-1],value,deadline])
    }
   }
   for(let i=0;i<other.length;i+=20){
    const part=other.slice(i,i+20),values=await redis.run('MGET',...part)
    part.forEach((k,n)=>{if(values[n]&&values[n]!=='none')rows.push([k,values[n]])})
   }
   // A successful empty scan must retire a previous copy. Losing Redis
   // during the scan must never replace that copy with an empty one.
   const previous=rows.length?null:await bucket.get(DUMP)
   if(!rows.length&&!previous)return
   if(await redis.run('GET',REST)!==marker)return
   const opts=previous?{onlyIf:{etagMatches:previous.etag}}:{overwrite:true}
   if(!await bucket.put(DUMP,JSON.stringify({sealed:lock(DUMP,JSON.stringify(rows))}),opts))throw Error('Concurrent chat backup')
   // Somebody deleted their account meanwhile, so this copy may still hold their messages.
   if(await redis.run('GET',EPOCH)!==epoch){await bucket.delete(DUMP);await redis.run('DEL',REST)}
  }catch(e){
   console.error('dump',e.name)
   await quiet(redis.run('SET',REST,'1','EX',1800))
   await trouble()
  }
 }
 async function restore(){
  const old=await bucket.get(DUMP)
  if(!old)return
  const rows=[]
  try{
   const saved=JSON.parse(unlock(DUMP,(await old.json()).sealed))
   if(!Array.isArray(saved))throw Error('Invalid snapshot')
   for(const [key,value,until] of saved){
    if(!/^(?:im|box|lib):/.test(key)||typeof value!=='string')throw Error('Invalid record')
    let deadline=0
    if(key.startsWith('im:')){
     deadline=until===undefined?legacyDeadline(key,value,old.uploadedAt):until
     if(!Number.isSafeInteger(deadline)||deadline<=0)throw Error('Invalid chat expiry')
     if(deadline<=Date.now())continue
    }
    rows.push([key,value,deadline])
   }
  }catch(e){
   // Keep the unreadable file for a week instead of writing an emptier one over it.
   console.error('restore',e.name)
   await redis.run('SET',REST,'1','EX',604800)
   return trouble()
  }
  for(let i=0;i<rows.length;i+=20){
   const part=rows.slice(i,i+20)
   await run('revive',part.map(r=>r[0]),...part.flatMap(([,value,deadline])=>[value,deadline]))
  }
 }
 // Read the Blob version *before* selecting the Redis snapshot. A slow backup
 // must never overwrite a later one, especially after an account was erased.
 async function backup(force=false){
  try{
   if(!await redis.run('SET',PAUSE,'1',...(force?[]:['NX']),'EX',EVERY))return
   for(let i=0;i<3;i++){
    const old=await bucket.get(FEED)
    const copy=await redis.run('GET',BODY)
    if(!copy)throw Error('Missing Redis feed')
    const {etag,body}=unpack(FEED,copy)
    const onlyIf=old?{etagMatches:old.etag}:{etagDoesNotMatch:'*'}
    if(!await bucket.put(FEED,body.toString(),{onlyIf}))continue
    await redis.run('SET',KEPT,etag)
    return
   }
   throw Error('Concurrent feed backup')
  }catch(e){
   console.error('backup',e.name)
   await trouble()
   await quiet(redis.run('SET',PAUSE,'1','EX',300))
   if(force)throw e
  }
 }
 async function readFeed(again=true){
  const [tag,kept,pause,rested]=await redis.run('MGET',TAG,KEPT,PAUSE,REST)
  if(!tag||tag!==memory.etag){
   const copy=await redis.run('GET',BODY)
   if(!copy){
    const obj=await bucket.get(FEED)
    if(!obj)return null
    const body=JSON.stringify(await obj.json())
    // Before the feed, because everybody reads the feed first.
    await restore()
    await run('seed',[TAG,BODY,KEPT],obj.etag,pack(FEED,obj.etag,body))
    // Somebody may have brought it, and even changed it, in the meantime.
    if(again)return readFeed(false)
    throw Error('Feed is busy')
   }
   const obj=unpack(FEED,copy)
   // If only the version key was lost, keep the newer encrypted data.
   if(!tag)await redis.run('SET',TAG,obj.etag,'NX')
   memory={etag:obj.etag,body:obj.body.toString()}
  }
  const {etag,body}=memory
  if(etag!==kept&&!pause)await backup()
  if(!rested)await dump()
  return file(etag,body)
 }
 async function get(k){
  if(!redis.enabled())return bucket.get(k)
  if(k===FEED){
   const found=await quiet(readFeed())
   if(found!==undefined)return found
   // Redis is away: people can still read the latest copy, but nothing can be saved until it returns.
   const old=await bucket.get(k)
   if(!old)throw Error('No feed backup')
   return {...old,stale:true}
  }
  if(lasting(k)){
   let [copy,tag]=await redis.run('MGET',place(k),TAG)
   // Without the feed Redis has just lost everything: first bring the copies back.
   if(!tag){await get(FEED);copy=await redis.run('GET',place(k))}
   const found=known(k,copy)
   if(found!==undefined)return found
   const obj=await bucket.get(k)
   if(!obj){await redis.run('SET',place(k),'none','NX','EX',TTL);return null}
   const body=JSON.stringify(await obj.json())
   await redis.run('SET',place(k),pack(k,obj.etag,body),'NX')
   return known(k,await redis.run('GET',place(k)))??null
  }
  if(!small(k))return bucket.get(k)
  const found=await quiet(redis.run('GET',place(k)).then(copy=>known(k,copy)))
  if(found!==undefined)return found
  const obj=await bucket.get(k)
  if(obj&&!obj.etag)return obj
  const body=obj&&JSON.stringify(await obj.json())
  // NX: a write that started meanwhile wins over this possibly older copy.
  await quiet(redis.run('SET',place(k),obj?pack(k,obj.etag,body):'none','EX',TTL,'NX'))
  return obj?file(obj.etag,body):null
 }
 async function put(k,data,opts){
  if(!redis.enabled())return bucket.put(k,data,opts)
  if(k===FEED){
   const etag=randomUUID(),body=String(data)
   if(await run('save',[TAG,BODY],opts?.onlyIf?.etagMatches||'',etag,pack(FEED,etag,body))!==1)return null
   memory={etag,body}
   // A deleted account must not wait in the old copy.
   await backup(opts?.backup)
   return {etag}
  }
  if(lasting(k)){
   const etag=randomUUID()
   return await run('keep',[place(k)],opts?.onlyIf?.etagMatches||'',pack(k,etag,String(data)))===1?{etag}:null
  }
  if(!small(k))return bucket.put(k,data,opts)
  // An old copy must never outlive a change, so without Redis the change fails and can be repeated.
  const busy='busy:'+randomUUID()
  await redis.run('SET',place(k),busy,'EX',BUSY)
  const stored=await bucket.put(k,data,opts)
  if(stored?.etag)await quiet(run('settle',[place(k)],busy,pack(k,strongTag(stored.etag),String(data)),TTL))
  return stored
 }
 const self={
  get,put,
  async delete(keys){
   const kept=[keys].flat().filter(lasting)
   if(kept.length&&redis.enabled())await redis.run('DEL',...kept.map(place))
   const list=[keys].flat().filter(small)
   if(list.length&&redis.enabled())for(const k of list)await redis.run('SET',place(k),'busy:'+randomUUID(),'EX',BUSY)
   return bucket.delete(keys)
  },
  // Called after an account is erased: the old copy goes away at once, and the next visit makes a new one.
  async forgetCopies(){
   if(!redis.enabled())return
   await redis.run('INCR',EPOCH)
   await bucket.delete(DUMP)
   await redis.run('DEL',REST)
  },
  async healthy(){
   const [tag,bad]=await redis.run('MGET',TAG,TROUBLE)
   if(!tag&&(await get(FEED))?.stale)return false
   return !bad
  },
  async feedVersion(){
   if(!redis.enabled())return bucket.feedVersion()
   const tag=await redis.run('GET',TAG)
   if(tag)return tag
   const obj=await get(FEED)
   if(!obj)throw Error('Missing feed')
   return obj.etag
  },
  // Open pages ask every few seconds whether anything is new. One command brings all that such a request needs.
  async glance(uid){
   const names=['session-version/'+uid,'factor/'+sha(uid,'base64').replaceAll('/','_')]
   let [session,factor,tag,box,kept,pause,rested]=await redis.run('MGET',...names.map(place),TAG,boxOf(uid),KEPT,PAUSE,REST)
   // Redis has lost its data: bring the copies back before anybody gets a new empty inbox.
   if(!tag){await get(FEED);box=await redis.run('GET',boxOf(uid))}
   if(tag&&tag!==kept&&!pause)await backup()
   if(tag&&!rested)await dump()
   const seen=new Map([session,factor].map((copy,i)=>[names[i],known(names[i],copy)]))
   return {box:box&&JSON.parse(box),bucket:{...self,
    get:async k=>seen.get(k)!==undefined?seen.get(k):get(k),
    feedVersion:async()=>tag||self.feedVersion()}}
  }
 }
 return self
}
