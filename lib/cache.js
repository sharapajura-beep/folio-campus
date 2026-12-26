// The free Blob plan allows few reads and writes, so Redis does the daily work.
// The feed lives in Redis, and Blob gets a copy of it about once an hour while something changes.
// Session markers and 2FA records live in Blob, and Redis keeps encrypted copies of them.
// Without Redis everything is read from Blob and written there.
import {createHash,randomUUID} from 'node:crypto'
import {redis,lock,unlock} from './redis.js'
import {strongTag} from './storage.js'
const FEED='pilot-v1.json',TTL=86400,BUSY=30,HOUR=3600
const BODY='feed:body',TAG='feed:tag',KEPT='feed:kept',PAUSE='feed:pause'
const sha=(text,form)=>createHash('sha256').update(text).digest(form)
const small=k=>k.startsWith('factor/')||k.startsWith('session-version/')
const place=k=>'copy:'+sha(k,'base64url')
export const boxOf=uid=>'box:'+sha(uid,'base64url')
export const scripts={
 // Replaces our own "busy" mark only, so a slower writer cannot bring back an old copy.
 settle:"if redis.call('GET',KEYS[1])==ARGV[1] then redis.call('SET',KEYS[1],ARGV[2],'EX',ARGV[3]) end return 1",
 // Saves the feed only if nobody changed it since it was read.
 save:"if (redis.call('GET',KEYS[1]) or '')~=ARGV[1] then return 0 end redis.call('MSET',KEYS[1],ARGV[2],KEYS[2],ARGV[3]) return 1",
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
export function cached(bucket){
 let memory={}
 const quiet=promise=>promise.catch(e=>{console.error('cache',e.name)})
 const run=(name,keys,...args)=>redis.run('EVAL',scripts[name],keys.length,...keys,...args)
 // Read the Blob version *before* selecting the Redis snapshot. A slow backup
 // must never overwrite a later one, especially after an account was erased.
 async function backup(force=false){
  try{
   if(!await redis.run('SET',PAUSE,'1',...(force?[]:['NX']),'EX',HOUR))return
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
   await quiet(redis.run('SET',PAUSE,'1','EX',300))
   if(force)throw e
  }
 }
 async function readFeed(again=true){
  const [tag,kept,pause]=await redis.run('MGET',TAG,KEPT,PAUSE)
  if(!tag||tag!==memory.etag){
   const copy=await redis.run('GET',BODY)
   if(!copy){
    const obj=await bucket.get(FEED)
    if(!obj)return null
    const body=JSON.stringify(await obj.json())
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
   const list=[keys].flat().filter(small)
   if(list.length&&redis.enabled())for(const k of list)await redis.run('SET',place(k),'busy:'+randomUUID(),'EX',BUSY)
   return bucket.delete(keys)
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
   const [session,factor,tag,box,kept,pause]=await redis.run('MGET',...names.map(place),TAG,boxOf(uid),KEPT,PAUSE)
   if(tag&&tag!==kept&&!pause)await backup()
   const seen=new Map([session,factor].map((copy,i)=>[names[i],known(names[i],copy)]))
   return {box:box&&JSON.parse(box),bucket:{...self,
    get:async k=>seen.get(k)!==undefined?seen.get(k):get(k),
    feedVersion:async()=>tag||self.feedVersion()}}
  }
 }
 return self
}
