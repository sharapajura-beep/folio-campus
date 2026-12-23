import assert from 'node:assert/strict'
import {randomBytes,createHash} from 'node:crypto'
import {OAuth2Client} from 'google-auth-library'
import server from '../api/campus.js'
import {bucket} from '../lib/storage.js'
const random=()=>randomBytes(32).toString('base64url')
for(const k of ['FOLIO_SESSION_KEY','FOLIO_TOTP_KEY','BLOB_READ_WRITE_TOKEN','GOOGLE_CLIENT_ID'])process.env[k]=random()
const origin='https://folio-campus.vercel.app',objects=new Map()
bucket.get=async k=>objects.get(k)
bucket.delete=async k=>objects.delete(k)
bucket.put=async(k,body,opt)=>{
 if(opt?objects.get(k)?.etag!==opt.onlyIf.etagMatches:objects.has(k))return null
 const v={etag:random(),json:async()=>JSON.parse(body)}
 objects.set(k,v);return v
}
const call=(op,cookie='',data,source=origin)=>server.fetch(new Request(origin+'/api/campus'+(op?'?op='+op:''),{
 method:data?'POST':'GET',headers:{origin:source,cookie,'content-type':'application/json'},body:JSON.stringify(data)
}))
const first=r=>r.headers.get('set-cookie').split(';')[0]
const verifier=random(),challenge=createHash('sha256').update(verifier).digest('base64url'),state=random()
assert.equal((await call('android-start','',{challenge,state},'https://example.org')).status,403)
assert.equal((await call('android-start','',{challenge:'oops',state})).status,400)
const start=await call('android-start','',{challenge,state}),pending=first(start)
assert.equal((await start.json()).signedIn,false)
assert.equal((await call('android-approve',pending,{state})).status,403)
const status=await call('status'),{nonce}=await status.json()
OAuth2Client.prototype.verifyIdToken=async()=>({getPayload:()=>({sub:'local-test',nonce})})
const auth=await call('google',first(status),{credential:'test'})
const signed=first(auth)+'; '+pending
assert.equal((await call('',signed)).headers.get('location'),'/android.html#confirm')
assert.equal((await call('android-approve',signed,{state:random()})).status,403)
const {code}=await (await call('android-approve',signed,{state})).json()
assert.ok(code)
assert.equal((await call('android-redeem','',{code,verifier:random()})).status,403)
const redeem=()=>call('android-redeem','',{code,verifier})
const results=await Promise.all([redeem(),redeem()])
assert.deepEqual(results.map(r=>r.status).sort(),[200,403])
const session=first(results.find(r=>r.ok))
assert.equal((await (await call('status',session)).json()).signedIn,true)
assert.equal((await redeem()).status,403)
const expired=await (await call('android-approve',signed,{state})).json()
const now=Date.now;Date.now=()=>now()+91000
assert.equal((await call('android-redeem','',{code:expired.code,verifier})).status,403)
Date.now=now
assert.equal((await call('android-cancel',pending,{})).status,200)
console.log('Android handoff: origin, challenge, sign-in, state, expiry, race, replay OK')

// App Google sign-in must resolve to the same account as Sign in with Google on the site.
const appFlow=await call('android-start',first(auth),{challenge,state,provider:'google'})
const appCookie=first(appFlow)
const info=await appFlow.json()
assert.ok(info.googleId&&info.nonce)
assert.equal((await call('android-approve',first(auth)+'; '+appCookie,{state})).status,403)
const appLogin=()=>call('google-app',appCookie,{credential:'test',state})
assert.equal((await appLogin()).status,401)
assert.equal((await call('google-app',appCookie,{credential:'test',state:random()})).status,400)
OAuth2Client.prototype.verifyIdToken=async ({audience})=>{
 assert.equal(audience,info.googleId)
 return {getPayload:()=>({sub:'local-test',nonce:info.nonce})}
}
const grant=await appLogin()
assert.equal(grant.status,200)
const appCode=await grant.json()
assert.equal(appCode.state,state)
const exchange=await call('android-redeem','',{code:appCode.code,verifier})
assert.equal(exchange.status,200)
const uid=res=>JSON.parse(Buffer.from(first(res).split('=')[1].split('.')[0],'base64url')).uid
assert.equal(uid(exchange),uid(auth))
assert.equal((await call('android-redeem','',{code:appCode.code,verifier})).status,403)
console.log('Google native flow: same user, nonce, state and one-time exchange OK')
