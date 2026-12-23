import {bucket} from '../lib/storage.js'
bucket.get=async()=>null
import assert from 'node:assert/strict'
import server from '../api/campus.js'
const origin='https://folio-campus.vercel.app'
for(const k of ['FOLIO_SESSION_KEY','FOLIO_TOTP_KEY','BLOB_READ_WRITE_TOKEN'])process.env[k]=crypto.randomUUID()
const request=(path,cookie='')=>server.fetch(new Request(origin+'/api/campus?'+path,{headers:{cookie}}))
const providers=async()=> (await (await request('op=status')).json()).providers
delete process.env.CUNI_CAS_ENABLED
assert(!(await providers()).includes('cuni'))
assert.equal((await request('provider=cuni')).status,404)
process.env.CUNI_CAS_ENABLED='true'
assert((await providers()).includes('cuni'))
const start=await request('provider=cuni')
const login=new URL(start.headers.get('location'))
assert.equal(login.origin+login.pathname,'https://cas.cuni.cz/cas/login')
const service=login.searchParams.get('service'),callback=new URL(service)
assert.equal(callback.origin+callback.pathname,origin+'/api/campus')
const cookie=start.headers.get('set-cookie').split(';')[0]
const query=callback.search.slice(1)+'&ticket=ST-test'
let calls=0
globalThis.fetch=async (url,options)=>{
 calls++
 assert.equal(url,'https://cas.cuni.cz/cas/p3/serviceValidate')
 assert.equal(options.body.get('service'),service)
 assert.equal(options.body.get('ticket'),'ST-test')
 return Response.json({serviceResponse:calls===1?{authenticationSuccess:{user:'test-user'}}:{authenticationFailure:{code:'INVALID_TICKET'}}})
}
const fails=async result=>{
 assert.equal(result.headers.get('location'),'/?failed=cuni')
 assert(!result.headers.get('set-cookie').includes('__Host-folio='))
}
await fails(await request(query))
await fails(await request(query.replace(callback.searchParams.get('state'),'wrong'),cookie))
await fails(await request(query+'&ticket=ST-test',cookie))
assert.equal(calls,0)
const success=await request(query,cookie)
assert.equal(success.headers.get('location'),'/api/campus')
const session=success.headers.getSetCookie().find(c=>c.startsWith('__Host-folio=')).split(';')[0]
assert((await (await request('op=status',session)).json()).signedIn)
await fails(await request(query,cookie))
assert.equal(calls,2)
