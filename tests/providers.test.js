import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash,generateKeyPairSync,sign} from 'node:crypto'
import {available,connect} from '../lib/providers.js'

const origin='https://campus.invalid',client='local-test'
const encode=value=>Buffer.from(JSON.stringify(value)).toString('base64url')
const {privateKey}=generateKeyPairSync('rsa',{modulusLength:2048})
function token(issuer,nonce){
 const now=Math.floor(Date.now()/1000)
 const body=encode({alg:'RS256'})+'.'+encode({iss:issuer,aud:client,sub:'student',iat:now,exp:now+60,nonce})
 return body+'.'+sign('sha256',Buffer.from(body),privateKey).toString('base64url')
}

test.beforeEach(()=>{
 for(const p of ['MICROSOFT','YAHOO']){
  delete process.env[p+'_CLIENT_ID']
  delete process.env[p+'_CLIENT_SECRET']
 }
})

test('incomplete provider settings stay disabled without discovery',async t=>{
 const fetch=t.mock.method(globalThis,'fetch',()=>assert.fail('unexpected request'))
 process.env.MICROSOFT_CLIENT_ID=client
 assert.deepEqual(available(),[])
 await assert.rejects(connect('microsoft',origin),/disabled/)
 assert.equal(fetch.mock.callCount(),0)
})

for(const p of ['microsoft','yahoo'])test(p+' sign-in uses the selected provider and a matching callback',async t=>{
 const issuer=p==='yahoo'?'https://api.login.yahoo.com':'https://login.microsoftonline.com/9188040d-6c67-4c5b-b112-36a304b66dad/v2.0'
 process.env[p.toUpperCase()+'_CLIENT_ID']=client
 process.env[p.toUpperCase()+'_CLIENT_SECRET']='test-only'
 assert.deepEqual(available(),[p])
 let nonce,grants=0
 t.mock.method(globalThis,'fetch',async(input,opts)=>{
  const url=String(input)
  if(url===issuer+'/.well-known/openid-configuration'){
   return Response.json({issuer,authorization_endpoint:issuer+'/authorize',token_endpoint:issuer+'/token',code_challenge_methods_supported:['S256']})
  }
  assert.equal(url,issuer+'/token')
  assert.equal(opts.method,'POST')
  const body=new URLSearchParams(opts.body)
  assert.equal(body.get('redirect_uri'),origin+'/api/campus')
  assert.equal(body.get('code'),'test-code')
  assert.equal(body.get('code_verifier'),context.verifier)
  grants++
  return Response.json({token_type:'Bearer',access_token:'test',id_token:token(issuer,nonce)})
 })
 const {url,context}=await connect(p,origin)
 assert.equal(url.searchParams.get('redirect_uri'),origin+'/api/campus')
 assert.equal(url.searchParams.get('code_challenge'),createHash('sha256').update(context.verifier).digest('base64url'))
 assert.equal(url.searchParams.get('state'),context.state)
 nonce=url.searchParams.get('nonce')
 assert.ok(nonce)
 const callback=new URL(origin+'/api/campus?code=test-code')
 callback.searchParams.set('state',context.state)
 await assert.rejects(connect(p,origin,callback,{...context,p:'other'}),/flow/)
 await assert.rejects(connect(p,origin,callback,{...context,state:'other'}),e=>/state/i.test(e.cause?.message))
 assert.equal(grants,0)
 const uid=await connect(p,origin,callback,context)
 assert.equal(uid,createHash('sha256').update(issuer+'\nstudent').digest('hex'))
 nonce='another-request'
 await assert.rejects(connect(p,origin,callback,context),e=>/nonce/i.test(e.cause?.message))
 assert.equal(grants,2)
})
