// Every request reads the session marker, the 2FA record and often the feed. The free Blob plan
// allows few reads, so Redis keeps an encrypted copy. Blob stays the source of truth:
// without Redis, or when it fails, everything is read from Blob.
import {createHash,randomUUID} from 'node:crypto'
import {redis,lock,unlock} from './redis.js'
import {strongTag} from './storage.js'
const FEED='pilot-v1.json',TTL=600,BUSY=30
const hot=k=>k===FEED||k.startsWith('factor/')||k.startsWith('session-version/')
const place=k=>'copy:'+createHash('sha256').update(k).digest('base64url')
// Replaces our own "busy" mark only, so a slower writer cannot bring back an old copy.
const SETTLE="if redis.call('GET',KEYS[1])==ARGV[1] then redis.call('SET',KEYS[1],ARGV[2],'EX',ARGV[3]) end return 1"
const pack=(k,etag,body)=>etag+'\n'+lock(k+etag,body)
const file=(etag,body)=>({etag,body:Buffer.from(body),customMetadata:{},json:async()=>JSON.parse(body)})
export function cached(bucket){
 let memory={}
 const quiet=promise=>promise.catch(e=>{console.error('cache',e.name)})
 async function look(k){
  if(k===FEED){
   const tag=(await redis.run('GETRANGE',place(k),0,199)).split('\n')[0]
   if(tag&&tag===memory.etag)return file(tag,memory.body)
  }
  const copy=await redis.run('GET',place(k))
  if(!copy||copy.startsWith('busy:'))return
  if(copy==='none')return null
  const at=copy.indexOf('\n'),etag=copy.slice(0,at),body=unlock(k+etag,copy.slice(at+1))
  if(k===FEED)memory={etag,body}
  return file(etag,body)
 }
 async function get(k){
  if(!hot(k)||!redis.enabled())return bucket.get(k)
  const found=await quiet(look(k))
  if(found!==undefined)return found
  const obj=await bucket.get(k)
  if(obj&&!obj.etag)return obj
  const body=obj&&JSON.stringify(await obj.json())
  // NX: a write that started meanwhile wins over this possibly older copy.
  await quiet(redis.run('SET',place(k),obj?pack(k,obj.etag,body):'none','EX',TTL,'NX'))
  return obj?file(obj.etag,body):obj??null
 }
 return {
  get,
  async put(k,data,opts){
   if(!hot(k)||!redis.enabled())return bucket.put(k,data,opts)
   const busy='busy:'+randomUUID(),mark=redis.run('SET',place(k),busy,'EX',BUSY)
   // A revoked session must never live on in an old copy, so without Redis revoking fails and can be repeated.
   if(k.startsWith('session-version/'))await mark;else await quiet(mark)
   const stored=await bucket.put(k,data,opts)
   if(stored?.etag)await quiet(redis.run('EVAL',SETTLE,1,place(k),busy,pack(k,strongTag(stored.etag),String(data)),TTL))
   return stored
  },
  async delete(keys){
   const list=[keys].flat().filter(hot)
   if(list.length&&redis.enabled())for(const k of list)await redis.run('SET',place(k),'busy:'+randomUUID(),'EX',BUSY)
   return bucket.delete(keys)
  },
  async feedVersion(){
   if(!redis.enabled())return bucket.feedVersion()
   const tag=await quiet(redis.run('GETRANGE',place(FEED),0,199))
   if(tag&&tag.includes('\n'))return tag.split('\n')[0]
   const obj=await get(FEED)
   if(!obj)throw Error('Missing feed')
   return obj.etag
  }
 }
}
