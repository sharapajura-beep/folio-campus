// Chats live in Redis. Every user has an inbox: chat ID -> unread count (-1 means hidden),
// and "v", which grows with every change so that open pages know when to reload.
import {createHash,randomUUID} from 'node:crypto'
import {redis,lock,unlock} from './redis.js'
const place=k=>'im:'+k,inboxOf=uid=>'inbox:'+createHash('sha256').update(uid).digest('base64url')
export const scripts={
 put:"local c=redis.call('GET',KEYS[1]) local have=c and string.match(c,'^[^\\n]*') or '' if have~=ARGV[1] then return 0 end redis.call('SET',KEYS[1],ARGV[2],'EX',ARGV[3]) return 1",
 mark:"for i,k in ipairs(KEYS) do local c,o,v=ARGV[i*3-2],ARGV[i*3-1],ARGV[i*3] if o=='del' then redis.call('HDEL',k,c) elseif o=='set' then redis.call('HSET',k,c,v) elseif tonumber(redis.call('HGET',k,c) or '-1')>=0 then redis.call('HINCRBY',k,c,v) end redis.call('HINCRBY',k,'v',1) end return 1",
 versions:"local r={} for i,k in ipairs(KEYS) do r[i]=redis.call('HGET',k,'v') or '0' end return r",
 hit:"local n=redis.call('INCR',KEYS[1]) if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end return n"
}
const script=(name,keys,...args)=>redis.run('EVAL',scripts[name],keys.length,...keys,...args)
function open(k,value){
 if(!value)return null
 const at=value.indexOf('\n')
 return {etag:value.slice(0,at),data:JSON.parse(unlock(place(k),value.slice(at+1)))}
}
export const chatStore={
 async get(k){return open(k,await redis.run('GET',place(k)))},
 async many(keys){return keys.length?(await redis.run('MGET',...keys.map(place))).map((v,i)=>open(keys[i],v)):[]},
 // Saves only if nobody changed the value since it was read (etag '' means "must be new").
 async put(k,data,etag,days){return await script('put',[place(k)],etag,randomUUID()+'\n'+lock(place(k),JSON.stringify(data)),days*86400)===1},
 async delete(keys){if(keys.length)await redis.run('DEL',...keys.map(place))},
 async inbox(uid){
  const list=await redis.run('HGETALL',inboxOf(uid)),out={}
  for(let i=0;i<list.length;i+=2)out[list[i]]=list[i+1]
  return out
 },
 // rows: [uid, chat, 'set'|'add'|'del', number]
 async mark(rows){if(rows.length)await script('mark',rows.map(r=>inboxOf(r[0])),...rows.flatMap(([,chat,op,n=0])=>[chat,op,n]))},
 async forget(uid){await redis.run('DEL',inboxOf(uid))},
 async versions(uids){const list=await script('versions',uids.map(inboxOf));return new Map(uids.map((u,i)=>[u,String(list[i])]))},
 async hit(k,seconds){return script('hit',['hit:'+createHash('sha256').update(k).digest('base64url')],seconds)}
}
