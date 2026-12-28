// Chats live in Redis. Every user has an inbox: chat ID -> unread count (-1 means hidden),
// and "v", which grows with every change so that open pages know when to reload.
import {createHash,randomUUID} from 'node:crypto'
import {redis,lock,unlock} from './redis.js'
import {boxOf} from './cache.js'
const place=k=>'im:'+k,oldInbox=uid=>'inbox:'+createHash('sha256').update(uid).digest('base64url')
export const scripts={
 put:"local c=redis.call('GET',KEYS[1]) local have=c and string.match(c,'^[^\\n]*') or '' if have~=ARGV[1] then return 0 end redis.call('SET',KEYS[1],ARGV[2],'EX',ARGV[3]) return 1",
 // The free plan counts commands, also those inside a script. Here there are always three, for any number of people.
 // Returns the inboxes that do not exist yet; then nothing has been changed.
 mark:`
  local have,none,box=redis.call('MGET',unpack(KEYS)),{},{}
  for i,k in ipairs(KEYS) do
   if have[i] then box[k]=box[k] or cjson.decode(have[i])
   else none[#none+1]=i end
  end
  if #none>0 then return none end
  for i,k in ipairs(KEYS) do
   local b,c,o,v=box[k],ARGV[i*3-2],ARGV[i*3-1],tonumber(ARGV[i*3])
   if o=='del' then b[c]=nil
   elseif o=='set' then b[c]=v
   elseif o=='ring' then b[c]=math.max(b[c] or 0,0)+v
   elseif (b[c] or -1)>=0 then b[c]=b[c]+v end
   b.v=b.v+1
  end
  local out={}
  for k,b in pairs(box) do
   out[#out+1]=k
   out[#out+1]=cjson.encode(b)
  end
  redis.call('MSET',unpack(out))
  return {}`,
 hit:"local d=tonumber(ARGV[2]) if ARGV[3] then local cur=tonumber(redis.call('GET',KEYS[1]) or 0) local cap=tonumber(ARGV[3]) if cur+d>cap then return cap+1 end end local n=redis.call('INCRBY',KEYS[1],d) if n==d then redis.call('EXPIRE',KEYS[1],ARGV[1]) end return n"
}
const script=(name,keys,...args)=>redis.run('EVAL',scripts[name],keys.length,...keys,...args)
function open(k,value){
 if(!value)return null
 const at=value.indexOf('\n')
 return {etag:value.slice(0,at),data:JSON.parse(unlock(place(k),value.slice(at+1)))}
}
// Before 6.3.0 an inbox was a Redis hash.
async function makeBox(uid){
 const list=await redis.run('HGETALL',oldInbox(uid)),box={v:0}
 for(let i=0;i<list.length;i+=2)box[list[i]]=+list[i+1]
 await redis.run('SET',boxOf(uid),JSON.stringify(box),'NX')
 return JSON.parse(await redis.run('GET',boxOf(uid)))
}
export const chatStore={
 async get(k){return open(k,await redis.run('GET',place(k)))},
 async many(keys){return keys.length?(await redis.run('MGET',...keys.map(place))).map((v,i)=>open(keys[i],v)):[]},
 // Saves only if nobody changed the value since it was read (etag '' means "must be new").
 async put(k,data,etag,days){return await script('put',[place(k)],etag,randomUUID()+'\n'+lock(place(k),JSON.stringify(data)),days*86400)===1},
 async delete(keys){if(keys.length)await redis.run('DEL',...keys.map(place))},
 async inbox(uid){
  const box=await redis.run('GET',boxOf(uid))
  return box?JSON.parse(box):makeBox(uid)
 },
 // rows: [uid, chat, 'set'|'add'|'ring'|'del', number]. 'ring' brings a hidden chat back, 'add' does not.
 async mark(rows){
  if(!rows.length)return
  for(let i=0;i<3;i++){
   const none=await script('mark',rows.map(r=>boxOf(r[0])),...rows.flatMap(([,chat,op,n=0])=>[chat,op,n]))
   if(!none.length)return
   await Promise.all([...new Set(none.map(n=>rows[n-1][0]))].map(makeBox))
  }
  throw Error('Inbox is busy')
 },
 async forget(uid){await redis.run('DEL',boxOf(uid),oldInbox(uid))},
 async hit(k,seconds,n=1,limit){return script('hit',['hit:'+createHash('sha256').update(k).digest('base64url')],seconds,n,...limit!==undefined?[limit]:[])}
}
