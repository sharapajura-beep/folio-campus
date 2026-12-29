// A small Redis for tests. With FOLIO_TEST_REDIS=port it talks to a real local server instead.
import net from 'node:net'
import {after} from 'node:test'
import {randomUUID} from 'node:crypto'
import {redis} from '../lib/redis.js'
import {scripts} from '../lib/chat-store.js'
import {scripts as cache} from '../lib/cache.js'
import {scripts as bells} from '../lib/bells.js'
Object.assign(process.env,{KV_REST_API_URL:'http://redis.invalid',KV_REST_API_TOKEN:'mock'})
export const log=[]
const data=new Map(),expires=new Map(),hash=k=>data.get(k)||data.set(k,{}).get(k)
function read(k){
 if(expires.get(k)<=Date.now()){data.delete(k);expires.delete(k)}
 return data.get(k)??null
}
const fake={
 GET:read,MGET:(...k)=>k.map(read),
 PEXPIRETIME:k=>read(k)===null?-2:expires.get(k)??-1,
 SET(k,v,...o){
  if(o.includes('NX')&&read(k)!==null)return null
  if(o.includes('PXAT'))expires.set(k,+o[o.indexOf('PXAT')+1])
  else if(o.includes('EX'))expires.set(k,Date.now()+1000*o[o.indexOf('EX')+1])
  else expires.delete(k)
  data.set(k,String(v));return 'OK'
 },
 DEL(...k){
  if(!k.length)throw Error('ERR wrong number of arguments for \'del\' command')
  return k.filter(x=>{expires.delete(x);return data.delete(x)}).length
 },
 INCR:k=>(data.set(k,String(+(data.get(k)||0)+1)),+data.get(k)),
 SCAN:()=>['0',[...data.keys()]],
 HSET:(k,...v)=>{for(let i=0;i<v.length;i+=2)hash(k)[v[i]]=v[i+1];return v.length/2},
 ZADD:(k,score,name)=>{hash(k)[name]=+score;return 1},
 ZREM:(k,name)=>delete hash(k)[name]?1:0,
 ZRANGEBYSCORE:(k,from,to)=>Object.entries(data.get(k)||{}).filter(([,s])=>s>=(from==='-inf'?-Infinity:+from)&&s<=+to).sort((a,b)=>a[1]-b[1]).flatMap(([n,s])=>[n,String(s)]),
 HGETALL:k=>Object.entries(data.get(k)||{}).flat(),
 EVAL(code,count,...rest){
  const keys=rest.slice(0,count),args=rest.slice(count)
  if(code===scripts.put){
   if((read(keys[0])||'').split('\n')[0]!==args[0])return 0
   fake.SET(keys[0],args[1],'EX',args[2]);return 1
  }
  if(code===scripts.mark){
   const none=keys.flatMap((k,i)=>data.has(k)?[]:[i+1])
   if(!none.length)keys.forEach((k,i)=>{
    const h=JSON.parse(data.get(k)),[c,o,v]=args.slice(i*3)
    if(o==='del')delete h[c];else if(o==='set')h[c]=+v;else if(o==='ring')h[c]=Math.max(h[c]||0,0)+ +v;else if((h[c]??-1)>=0)h[c]+=+v
    h.v++;data.set(k,JSON.stringify(h))
   })
   return none
  }
  if(code===bells.move){
   if((hash(keys[0])[args[0]]||0)!==+args[1])return 0
   if(+args[2])hash(keys[0])[args[0]]=+args[2];else delete hash(keys[0])[args[0]]
   return 1
  }
  if(code===cache.save){if((data.get(keys[0])||'')!==args[0])return 0;data.set(keys[0],args[1]);data.set(keys[1],args[2]);return 1}
  if(code===cache.seed){if(data.has(keys[1]))return 0;data.set(keys[0],args[0]);data.set(keys[1],args[1]);data.set(keys[2],args[0]);return 1}
  if(code===cache.keep){
   const have=(read(keys[0])||'').split('\n')[0]
   if((have==='none'?'':have)!==args[0])return 0
   fake.SET(keys[0],args[1]);return 1
  }
  if(code===cache.snapshot)return keys.flatMap((k,i)=>read(k)===null?[]:[[i+1,read(k),fake.PEXPIRETIME(k)]])
  if(code===cache.revive){
   keys.forEach((k,i)=>fake.SET(k,args[2*i],'NX',...(+args[2*i+1]?['PXAT',args[2*i+1]]:[])))
   return 1
  }
  if(code===scripts.hit){
  const d=+args[1],cap=args[2]!==undefined?+args[2]:undefined
  let cur=+(data.get(keys[0])||0)
  if(cap!==undefined&&cur+d>cap)return cap+1
  cur+=d;data.set(keys[0],cur);return cur
 }
  if(code===cache.settle&&read(keys[0])===args[0])fake.SET(keys[0],args[1],'EX',args[2])
  return 1
 }
}
let real
if(process.env.FOLIO_TEST_REDIS){
 const socket=net.connect(+process.env.FOLIO_TEST_REDIS);after(()=>socket.destroy())
 let buffer=Buffer.alloc(0);const waiting=[]
 const parse=at=>{
  const end=buffer.indexOf('\r\n',at);if(end<0)return
  const type=String.fromCharCode(buffer[at]),head=buffer.toString('utf8',at+1,end)
  if(type==='+')return [head,end+2]
  if(type==='-')return [Error(head),end+2]
  if(type===':')return [+head,end+2]
  if(+head<0)return [null,end+2]
  if(type==='$')return buffer.length<end+4+ +head?undefined:[buffer.toString('utf8',end+2,end+2+ +head),end+4+ +head]
  const list=[];let next=end+2
  for(let i=0;i<+head;i++){const item=parse(next);if(!item)return;list.push(item[0]);next=item[1]}
  return [list,next]
 }
 socket.on('data',d=>{buffer=Buffer.concat([buffer,d]);for(let r;buffer.length&&(r=parse(0));){buffer=buffer.subarray(r[1]);const [ok,no]=waiting.shift();r[0] instanceof Error?no(r[0]):ok(r[0])}})
 real=(...c)=>new Promise((ok,no)=>{waiting.push([ok,no]);socket.write(`*${c.length}\r\n`+c.map(x=>`$${Buffer.byteLength(String(x))}\r\n${x}\r\n`).join(''))})
}
// Test files run at the same time, so each one uses its own keys on a real server.
const mine=randomUUID()+':'
const spaced=c=>c[0]==='EVAL'?[...c.slice(0,3),...c.slice(3,3+c[2]).map(k=>mine+k),...c.slice(3+c[2])]:['MGET','DEL'].includes(c[0])?[c[0],...c.slice(1).map(k=>mine+k)]:[c[0],mine+c[1],...c.slice(2)]
const scan=async c=>{const [next,found]=await real(...c,'MATCH',mine+'*');return [next,found.map(k=>k.slice(mine.length))]}
export const run=async(...c)=>real?c[0]==='SCAN'?scan(c):real(...spaced(c)):fake[c[0]](...c.slice(1))
redis.run=async(...c)=>{log.push(c);return run(...c)}
