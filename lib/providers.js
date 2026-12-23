import * as oidc from 'openid-client'
import {createHash} from 'node:crypto'
const defs={
 microsoft:'https://login.microsoftonline.com/9188040d-6c67-4c5b-b112-36a304b66dad/v2.0',
 yahoo:'https://api.login.yahoo.com'
}
const creds=p=>[process.env[p.toUpperCase()+'_CLIENT_ID'],process.env[p.toUpperCase()+'_CLIENT_SECRET']]
export const available=()=>Object.keys(defs).filter(p=>creds(p).every(Boolean))
export async function connect(p,origin,requestURL,flow){
 if(!available().includes(p))throw Error('disabled')
 const [id,secret]=creds(p)
 const config=await oidc.discovery(new URL(defs[p]),id,secret,p==='yahoo'?oidc.ClientSecretBasic(secret):oidc.ClientSecretPost(secret))
 const redirect_uri=origin+'/api/campus'
 if(!requestURL){
  const state=oidc.randomState(),nonce=oidc.randomNonce(),verifier=oidc.randomPKCECodeVerifier()
  const pkce=config.serverMetadata().supportsPKCE()
  const url=oidc.buildAuthorizationUrl(config,{redirect_uri,scope:'openid profile',state,nonce,
   ...(pkce?{code_challenge:await oidc.calculatePKCECodeChallenge(verifier),code_challenge_method:'S256'}:{})})
  return {url,context:{p,state,nonce,verifier:pkce?verifier:undefined}}
 }
 if(!flow||flow.p!==p)throw Error('flow')
 const tokens=await oidc.authorizationCodeGrant(config,requestURL,{expectedState:flow.state,expectedNonce:flow.nonce,pkceCodeVerifier:flow.verifier,idTokenExpected:true})
 const claims=tokens.claims()
 if(!claims?.sub)throw Error('identity')
 return createHash('sha256').update(claims.iss+'\n'+claims.sub).digest('hex')
}
