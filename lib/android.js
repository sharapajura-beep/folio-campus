import {randomBytes,createHash} from 'node:crypto'
const valid=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{43}$/.test(x)
const digest=x=>createHash('sha256').update(x).digest('base64url')
const key=code=>'android/'+digest(code)
export async function grantAppCode({session,pending,cookie,reply,bucket}){
 const code=randomBytes(32).toString('base64url')
 const record={uid:session.uid,version:session.version??"",challenge:pending.challenge,until:Math.min(session.exp,Date.now()+90000)}
 if(!await bucket.put(key(code),JSON.stringify(record)))return reply({},409)
 return reply({code,state:pending.state},200,{'set-cookie':cookie('android',{},0)})
}
export async function android(req,op,{session,pending,cookie,reply,login,bucket}){
 const clear={'set-cookie':cookie('android',{},0)}
 if(op==='android-cancel')return reply({},200,clear)
 if(!req.headers.get('content-type')?.startsWith('application/json')||Number(req.headers.get('content-length'))>1024)return reply({},400)
 const {challenge,state,code,verifier,provider}=await req.json()
 if(op==='android-start'){
  if(!valid(challenge)||!valid(state))return reply({},400)
  if(provider==='google'){
   if(!process.env.GOOGLE_CLIENT_ID)return reply({},503)
   const nonce=randomBytes(32).toString('base64url')
   return reply({googleId:process.env.GOOGLE_CLIENT_ID,nonce},200,{'set-cookie':cookie('android',{challenge,state,nonce},600)})
  }
  return reply({signedIn:!!session},200,{'set-cookie':cookie('android',{challenge,state},600)})
 }
 if(op==='android-approve'){
  if(!session||!pending||pending.nonce||!valid(pending.challenge)||state!==pending.state)return reply({},403)
  return grantAppCode({session,pending,cookie,reply,bucket})
 }
 if(op==='android-redeem'){
  if(!valid(code)||!valid(verifier))return reply({},400)
  const id=key(code),stored=await bucket.get(id)
  if(!stored)return reply({},403)
  const data=await stored.json()
  if(!data.uid||!(data.until>Date.now())||data.challenge!==digest(verifier))return reply({},403)
  // Only the first successful conditional write may create an app session.
  if(!stored.etag||!await bucket.put(id,'{}',{onlyIf:{etagMatches:stored.etag}}))return reply({},403)
  await bucket.delete(id).catch(()=>{})
  return login(data.uid,false,data.version??"")
 }
 return reply({},404)
}
