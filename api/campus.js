import {versionFor,rotate} from '../lib/sessions.js'
const bucket=cached(blob)
import {android,grantAppCode} from '../lib/android.js'
import {OAuth2Client} from 'google-auth-library'
const googleClient=new OAuth2Client()
import {createHmac,timingSafeEqual,createHash,randomUUID} from 'node:crypto'
import {generateRegistrationOptions,generateAuthenticationOptions,verifyRegistrationResponse,verifyAuthenticationResponse} from '@simplewebauthn/server'
import {bucket as blob} from '../lib/storage.js'
import {cached} from '../lib/cache.js'
import {redis} from '../lib/redis.js'
import {chatStore} from '../lib/chat-store.js'
import {available,connect} from '../lib/providers.js'
import {cuniEnabled,cuniLogin,cuniIdentity} from '../lib/cuni.js'
import app from '../lib/app.js'
const origin='https://folio-campus.vercel.app',rpID=new URL(origin).hostname
const hash=x=>createHash('sha256').update(x).digest('hex')
const mac=x=>createHmac('sha256',process.env.FOLIO_SESSION_KEY).update(x).digest()
const cookie=(key,data,ttl)=>{
 const text=Buffer.from(JSON.stringify({...data,exp:Date.now()+ttl*1000})).toString('base64url')
 return '__Host-'+key+'='+text+'.'+mac(key+text).toString('base64url')+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age='+ttl
}
function read(req,key){
 try{
 const raw=req.headers.get('cookie').split(/; */).find(x=>x.startsWith('__Host-'+key+'='))
 const [text,sig]=raw.split('=')[1].split('.')
 if(!timingSafeEqual(mac(key+text),Buffer.from(sig,'base64url')))return
 const data=JSON.parse(Buffer.from(text,'base64url'))
 if(data.exp>Date.now())return data
 }catch{}
}
// Lets account deletion find the passkey, which is stored under its credential ID.
const linkPasskey=(uid,key)=>bucket.put('passkey-index/'+uid,JSON.stringify({key}),{onlyIf:{etagDoesNotMatch:'*'}}).catch(()=>{})
// How long a sign-in lasts, in seconds. NIST SP 800-63B-4 advises 30 days at most for ordinary services.
const SIGNED_IN=30*86400
const reply=(data,status=200,extra={})=>Response.json(data,{status,headers:{'cache-control':'private,no-store',...extra}})
async function login(uid,redirect=false,expected){
 const {version}=await versionFor(bucket,uid)
 if(expected!==undefined&&expected!==version)return reply({},403)
 const r=reply({ok:true},redirect?303:200,redirect?{location:'/api/campus'}:{})
 r.headers.append('set-cookie',cookie('folio',{uid,version},SIGNED_IN))
 r.headers.append('set-cookie',cookie('challenge',{},0))
 return r
}
export default {async fetch(req){
 const url=new URL(req.url),q=url.searchParams,op=q.get('op'),post=req.method==='POST'
 if(url.origin!==origin)return reply({},403)
 if(!process.env.FOLIO_SESSION_KEY||!process.env.FOLIO_TOTP_KEY||!process.env.BLOB_READ_WRITE_TOKEN)return reply({error:'config'},503)
 if(post&&req.headers.get('origin')!==origin)return reply({},403)
 if(!post&&req.method!=='GET')return reply({},405)
 const presented=read(req,'folio'),flow=read(req,'challenge')
 try{
 // If Redis fails, these frequent questions must not use up the few reads Blob allows. Pages ask again later.
 const seen=presented?.uid&&redis.enabled()&&!post&&op==='app'&&/^\/(changes|chats)\?/.test(q.get('path')||'')?await bucket.glance(presented.uid).catch(()=>false):null
 if(seen===false)return reply({},503)
 const store=seen?.bucket||bucket
 const record=presented?.uid?await versionFor(store,presented.uid):null
 const session=record&&(presented.version??'')===record.version?presented:null
 const pending=read(req,'android')
 if(post&&op?.startsWith('android-'))return await android(req,op,{session,pending,cookie,reply,login,bucket})
 if(!op&&!post&&session&&pending?.state&&!pending.nonce&&!q.has('path')&&!q.has('code')&&!q.has('provider')&&!q.has('error'))
  return reply({},303,{location:'/android.html#confirm'})
 if(op==='status'){
 const data={signedIn:!!session,providers:available(),chats:redis.enabled()}
 if(cuniEnabled()&&!session)data.providers.unshift('cuni')
 if(!session&&process.env.GOOGLE_CLIENT_ID){
 const nonce=randomUUID(),now=Date.now(),ttl=900
 const previous=read(req,'google')?.pending||[]
 const pending=previous.filter(x=>x.until>now).slice(-4)
 pending.push({nonce,until:now+ttl*1000})
 return reply({...data,googleId:process.env.GOOGLE_CLIENT_ID,nonce,refreshAfter:600},200,{'set-cookie':cookie('google',{pending},ttl)})
 }
 return reply(data)
 }
 if(op==='google-app'&&post){
 const audience=process.env.GOOGLE_CLIENT_ID
 if(!pending?.nonce||!audience||!req.headers.get('content-type')?.startsWith('application/json'))return reply({},403)
 const {state,credential}=await req.json()
 if(state!==pending.state||typeof credential!=='string'||credential.length>10000)return reply({},400)
 const ticket=await googleClient.verifyIdToken({idToken:credential,audience})
 const payload=ticket.getPayload()
 if(!payload?.sub||payload.nonce!==pending.nonce)return reply({},401)
 const uid=hash('https://accounts.google.com\n'+payload.sub)
 return await grantAppCode({session:{uid,exp:pending.exp,version:(await versionFor(bucket,uid)).version},pending,cookie,reply,bucket})
 }
 if(op==='google'&&post){
 const attempt=read(req,'google'),audience=process.env.GOOGLE_CLIENT_ID
 if(!audience||req.headers.get('content-type')?.split(';')[0]!=='application/json')return reply({},403)
 const pending=attempt?.pending?.filter(x=>x.until>Date.now())
 if(!pending?.length)return reply({error:'restart_google'},403)
 const {credential}=await req.json()
 if(typeof credential!=='string'||credential.length>10000)return reply({},400)
 const ticket=await googleClient.verifyIdToken({idToken:credential,audience})
 const payload=ticket.getPayload()
 if(!payload?.sub||!pending.some(x=>x.nonce===payload.nonce))return reply({error:'restart_google'},401)
 const r=await login(hash('https://accounts.google.com\n'+payload.sub))
 r.headers.append('set-cookie',cookie('google',{},0))
 return r
 }
 if(op==='logout'&&post){
  const clear=cookie('folio',{},0)
  if((req.headers.get('accept')||'').includes('text/html')){
   const page=`<!doctype html><html lang="cs"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=/"><title>Folio Campus</title><style>*{box-sizing:border-box}body{margin:0;min-height:100dvh;display:grid;place-items:center;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;background:radial-gradient(ellipse at 50% 40%,#fff 24%,#eef3f7 85%);color:#1b222a}.brand{text-align:center}img{display:block;width:78px;height:78px;border-radius:23px;margin:0 auto 17px;box-shadow:0 10px 24px #00365724}b{font-size:32px;letter-spacing:-1.7px;color:#003657}b span{color:#bd1030}p{margin:12px 0 0;color:#003657;font-weight:600}.t{display:block;width:112px;height:4px;overflow:hidden;border-radius:9px;background:#d7e1e8;margin:24px auto 0}.t:after{content:'';display:block;width:44%;height:100%;border-radius:inherit;background:#003657;animation:w 1s ease-in-out infinite alternate}@keyframes w{to{transform:translateX(128%)}}@media(prefers-color-scheme:dark){body{background:#12171c;color:#edf1f5}b,p{color:#9ccbee}b span{color:#ff8b9f}.t{background:#343d47}.t:after{background:#9ccbee}}</style><div class="brand" role="status"><img src="/192.png?v=dialog1" alt=""><b>Folio <span>Campus</span></b><p id="m">Odhlašování z účtu…</p><i class="t" role="progressbar"></i></div><script>const l=localStorage.folioLang||(navigator.language||'').split('-')[0];const t={cs:'Odhlašování z účtu…',ru:'Выход из аккаунта…',uk:'Вихід з акаунта…',en:'Signing out…'};document.getElementById('m').textContent=t[l]||t.en;location.replace('/');</script></html>`
   return new Response(page,{status:200,headers:{'content-type':'text/html;charset=utf-8','cache-control':'private,no-store','referrer-policy':'no-referrer','set-cookie':clear}})
  }
  return reply({},303,{location:'/','set-cookie':clear})
 }
 if(!post&&(op==='cuni-return'||q.get('provider')==='cuni')){
  if(!cuniEnabled())return reply({},404)
  if(session)return reply({},303,{location:'/api/campus'})
  if(op!=='cuni-return'){
   const state=randomUUID()
   return reply({},302,{location:cuniLogin(origin,state),'set-cookie':cookie('cuni',{kind:'cuni',state},300)})
  }
  let user
  try{user=await cuniIdentity(origin,q,read(req,'cuni'))}catch{ /* Never log CAS tickets. */ }
  const r=user?await login(hash('https://cas.cuni.cz/cas/\n'+user),true):reply({},303,{location:'/?failed=cuni'})
  r.headers.set('referrer-policy','no-referrer')
  r.headers.append('set-cookie',cookie('cuni',{},0))
  return r
 }
 if(q.has('provider')&&!post){
 const {url:location,context}=await connect(q.get('provider'),origin)
 return reply({},302,{location:String(location),'set-cookie':cookie('challenge',context,600)})
 }
 if(!post&&(q.has('code')||q.has('error'))){
 if(!flow?.p||q.has('error'))return reply({},303,{location:'/?failed=1'})
 return login(await connect(flow.p,origin,url,flow),true)
 }
 if(post&&(op==='register'||op==='login')){
 const opts=op==='register'?await generateRegistrationOptions({rpID,rpName:'Folio Campus',userName:'Folio '+randomUUID().slice(0,8),attestationType:'none',authenticatorSelection:{residentKey:'required',userVerification:'required'}}):await generateAuthenticationOptions({rpID,userVerification:'required'})
 return reply(opts,200,{'set-cookie':cookie('challenge',{op,challenge:opts.challenge},180)})
 }
 if(op==='verify'&&post&&flow?.challenge){
 if(Number(req.headers.get('content-length'))>65536)return reply({},413)
 const response=await req.json()
 const key='credentials/'+hash(response.id)
 const expected={response,expectedChallenge:flow.challenge,expectedOrigin:origin,expectedRPID:rpID,requireUserVerification:true}
 if(flow.op==='register'){
 const v=await verifyRegistrationResponse(expected)
 if(!v.verified)return reply({},403)
 const {id,publicKey,counter}=v.registrationInfo.credential
 if(id!==response.id)return reply({},403)
 const stored=await bucket.put(key,JSON.stringify({id,publicKey:Buffer.from(publicKey).toString('base64url'),counter}))
 if(!stored)return reply({},409)
 const uid=hash('passkey:'+id)
 await linkPasskey(uid,key)
 return login(uid)
 }
 const obj=await bucket.get(key)
 if(!obj)return reply({},401)
 const c=await obj.json()
 if(c.last===flow.challenge)return reply({},401)
 const v=await verifyAuthenticationResponse({...expected,credential:{...c,publicKey:Buffer.from(c.publicKey,'base64url')}})
 if(!v.verified)return reply({},403)
 if(!await bucket.put(key,JSON.stringify({...c,counter:v.authenticationInfo.newCounter,last:flow.challenge}),{onlyIf:{etagMatches:obj.etag}}))return reply({},409)
 const uid=hash('passkey:'+c.id)
 await linkPasskey(uid,key)
 return login(uid)
 }
 if(!session)return reply({},!op&&!post?303:401,!op&&!post?{location:'/'}:{})
 const target=new URL(q.get('path')||'/',origin)
 if(target.origin!==origin||!/^\/(?:feed|changes|factor|sessions|account|papers|shelf|chats|photo\/[a-f0-9-]{36})?$/.test(target.pathname))return reply({},404)
 const headers=new Headers({'oai-authenticated-user-id':session.uid})
 for(const k of ['content-type','x-folio-ticket','x-folio','origin'])if(req.headers.has(k))headers.set(k,req.headers.get(k))
 return await app.fetch(new Request(target,{method:req.method,headers,body:post?await req.arrayBuffer():undefined}),{
  BUCKET:store,FOLIO_TOTP_KEY:process.env.FOLIO_TOTP_KEY,
  CHATS:redis.enabled()?seen?.box?{...chatStore,inbox:async()=>seen.box}:chatStore:null,
  async deleteAccount(erase){
   if(!post||op!=='app')return reply({},403)
   const {uid}=session,ttl=Math.floor((session.exp-Date.now())/1000)
   if(ttl<1)return reply({},401)
   // Rotate first so no other device can write while data is being erased.
   const version=await rotate(bucket,record)
   if(!version)return reply({},409)
   try{
    await erase()
    const index='passkey-index/'+uid,link=await bucket.get(index)
    if(link)await bucket.delete([(await link.json()).key,index])
   }catch(e){
    console.error('delete',e.name)
    return reply({error:'failed'},500,{'set-cookie':cookie('folio',{uid,version},ttl)})
   }
   return reply({ok:true},200,{'set-cookie':cookie('folio',{},0)})
  },
  async revokeOthers(){
   if(!post||op!=='app'||req.headers.get('x-folio')!=='1')return reply({},403)
   const ttl=Math.floor((session.exp-Date.now())/1000)
   if(ttl<1)return reply({},401)
   const version=await rotate(bucket,record)
   if(!version)return reply({},409)
   return reply({ok:true},200,{'set-cookie':cookie('folio',{uid:session.uid,version},ttl)})
  }
 })
 }catch(e){console.error('campus',e.name,e.code||'failed');return q.has('code')?reply({},303,{location:'/?failed=1'}):reply({error:'failed'},400)}
}}
