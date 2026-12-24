// A small Redis for tests. With FOLIO_TEST_REDIS=port it talks to a real local server instead.
import net from 'node:net'
import {after} from 'node:test'
import {randomUUID} from 'node:crypto'
import {redis} from '../lib/redis.js'
import {scripts} from '../lib/chat-store.js'
Object.assign(process.env,{KV_REST_API_URL:'http://redis.invalid',KV_REST_API_TOKEN:'mock'})
export const log=[]
const data=new Map(),hash=k=>data.get(k)||data.set(k,{}).get(k)
const fake={
 GET:k=>data.get(k)??null,MGET:(...k)=>k.map(x=>data.get(x)??null),
 GETRANGE:(k,a,b)=>(data.get(k)||'').slice(a,b+1),
 SET:(k,v,...o)=>o.includes('NX')&&data.has(k)?null:(data.set(k,v),'OK'),
 DEL:(...k)=>k.filter(x=>data.delete(x)).length,
 HGETALL:k=>Object.entries(data.get(k)||{}).flat(),
 EVAL(code,count,...rest){
  const keys=rest.slice(0,count),args=rest.slice(count)
  if(code===scripts.put){
   if((data.get(keys[0])||'').split('\n')[0]!==args[0])return 0
   data.set(keys[0],args[1]);return 1
  }
  if(code===scripts.mark){keys.forEach((k,i)=>{
   const h=hash(k),[c,o,v]=args.slice(i*3)
   if(o==='del')delete h[c];else if(o==='set')h[c]=String(v);else if(+(h[c]??-1)>=0)h[c]=String(+h[c]+ +v)
   h.v=String(+(h.v||0)+1)
  });return 1}
  if(code===scripts.versions)return keys.map(k=>data.get(k)?.v||'0')
  if(code===scripts.hit){data.set(keys[0],(data.get(keys[0])||0)+1);return data.get(keys[0])}
  if(data.get(keys[0])===args[0])data.set(keys[0],args[1])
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
export const run=async(...c)=>real?real(...spaced(c)):fake[c[0]](...c.slice(1))
redis.run=async(...c)=>{log.push(c);return run(...c)}
