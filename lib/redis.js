// Upstash Redis over HTTPS. Vercel adds the variables when the database is connected to the project.
import {createCipheriv,createDecipheriv,createHash,randomBytes} from 'node:crypto'
const url=()=>process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL
const token=()=>process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN
export const redis={
 enabled:()=>!!(url()&&token()),
 async run(...command){
  const res=await fetch(url(),{method:'POST',headers:{authorization:'Bearer '+token(),'content-type':'application/json'},body:JSON.stringify(command),signal:AbortSignal.timeout(4000)})
  const {result,error}=await res.json()
  if(!res.ok||error)throw Error('Redis '+res.status)
  return result
 }
}
// Everything is encrypted before it leaves our server. The label ties a value to its place.
const secret=()=>createHash('sha256').update('folio-redis:'+process.env.FOLIO_TOTP_KEY).digest()
export function lock(label,text){
 const iv=randomBytes(12),c=createCipheriv('aes-256-gcm',secret(),iv).setAAD(Buffer.from(label))
 const data=Buffer.concat([c.update(text,'utf8'),c.final()])
 return Buffer.concat([iv,c.getAuthTag(),data]).toString('base64')
}
export function unlock(label,sealed){
 const raw=Buffer.from(sealed,'base64')
 const d=createDecipheriv('aes-256-gcm',secret(),raw.subarray(0,12)).setAAD(Buffer.from(label)).setAuthTag(raw.subarray(12,28))
 return Buffer.concat([d.update(raw.subarray(28)),d.final()]).toString('utf8')
}
