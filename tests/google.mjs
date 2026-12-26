import {bucket} from '../lib/storage.js'
bucket.get=async()=>null
import {randomBytes} from 'node:crypto'
import {OAuth2Client} from 'google-auth-library'
import assert from 'node:assert/strict'
import server from '../api/campus.js'
import fs from 'node:fs'
for(const k of ['FOLIO_SESSION_KEY','FOLIO_TOTP_KEY','BLOB_READ_WRITE_TOKEN','GOOGLE_CLIENT_ID'])process.env[k]=randomBytes(32).toString('base64url')
const origin='https://folio-campus.vercel.app'
const req=(op,cookie='',source=origin)=>server.fetch(new Request(origin+'/api/campus?op='+op,{method:op==='status'?'GET':'POST',headers:{origin:source,cookie,'content-type':'application/json'},body:op==='status'?undefined:JSON.stringify({credential:'invalid'})}))
const status=await req('status')
const {nonce,googleId}=await status.json()
assert(nonce&&googleId)
const cookie=status.headers.get('set-cookie').split(';')[0]
assert.equal((await req('google')).status,403)
assert.equal((await req('google',cookie,'https://example.org')).status,403)
assert.equal((await req('google',cookie)).status,400)
const original=OAuth2Client.prototype.verifyIdToken
try{
 for(const valid of [false,true]){
 OAuth2Client.prototype.verifyIdToken=async ({audience})=>{assert.equal(audience,googleId);return {getPayload:()=>({sub:'local-test',nonce:valid?nonce:'bad'})}}
 const r=await req('google',cookie)
 assert.equal(r.status,valid?200:401)
 if(valid)assert((await (await req('status',r.headers.get('set-cookie').split(';')[0])).json()).signedIn)
 }
}finally{OAuth2Client.prototype.verifyIdToken=original}
for(const [,js] of fs.readFileSync('public/index.html','utf8').matchAll(/<script[^>]*>(.*?)<\/script>/gs))new Function(js)
console.log('Google origin, cookie, invalid credential, simulated nonce and session checks passed')
const clock=Date.now
try{
 let now=clock()
 Date.now=()=>now
 const a=await req('status')
 const aNonce=(await a.json()).nonce
 now+=610000
 const b=await req('status',a.headers.get('set-cookie').split(';')[0])
 const jar=b.headers.get('set-cookie').split(';')[0]
 const bNonce=(await b.json()).nonce
 assert.notEqual(aNonce,bNonce)
 let current=aNonce
 OAuth2Client.prototype.verifyIdToken=async()=>({getPayload:()=>({sub:'local-test',nonce:current})})
 assert.equal((await req('google',jar)).status,200)
 now+=300000
 assert.equal((await req('google',jar)).status,401)
 current=bNonce
 const signed=await req('google',jar)
 assert.equal(signed.status,200)
 const header=signed.headers.get('set-cookie'),session=header.split(';')[0]
 assert.match(header,/Max-Age=2592000\b/)
 const issued=now
 now+=610000
 assert.equal((await (await req('google',jar)).json()).error,'restart_google')
 now=issued+30*86400000-1
 assert.equal((await (await req('status',session)).json()).signedIn,true)
 now++
 assert.equal((await (await req('status',session)).json()).signedIn,false)
 console.log('Concurrent login, expiration and 30-day session checks passed')
}finally{Date.now=clock;OAuth2Client.prototype.verifyIdToken=original}
