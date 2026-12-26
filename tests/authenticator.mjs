// A passkey made of plain code: it answers the server the way a phone would.
import {createHash,generateKeyPairSync,randomBytes,sign} from 'node:crypto'
const sha=x=>createHash('sha256').update(x).digest(),b64=x=>Buffer.from(x).toString('base64url')
const head=(type,n)=>n<24?Buffer.from([type<<5|n]):n<256?Buffer.from([type<<5|24,n]):Buffer.from([type<<5|25,n>>8,n&255])
function cbor(x){
 if(typeof x==='number')return x<0?head(1,-1-x):head(0,x)
 if(typeof x==='string')return Buffer.concat([head(3,Buffer.byteLength(x)),Buffer.from(x)])
 if(Buffer.isBuffer(x))return Buffer.concat([head(2,x.length),x])
 return Buffer.concat([head(5,x.size),...[...x].flatMap(([k,v])=>[cbor(k),cbor(v)])])
}
export function authenticator(origin){
 const {publicKey,privateKey}=generateKeyPairSync('ec',{namedCurve:'P-256'}),jwk=publicKey.export({format:'jwk'}),id=randomBytes(16)
 const cose=cbor(new Map([[1,2],[3,-7],[-1,1],[-2,Buffer.from(jwk.x,'base64url')],[-3,Buffer.from(jwk.y,'base64url')]]))
 let count=0
 const data=(flags,rest=[])=>{const n=Buffer.alloc(4);n.writeUInt32BE(++count);return Buffer.concat([sha(new URL(origin).hostname),Buffer.from([flags]),n,...rest])}
 const client=(type,challenge)=>Buffer.from(JSON.stringify({type,challenge,origin,crossOrigin:false}))
 const answer=response=>({id:b64(id),rawId:b64(id),type:'public-key',clientExtensionResults:{},response})
 return {
  create:({challenge})=>answer({clientDataJSON:b64(client('webauthn.create',challenge)),transports:['internal'],
   attestationObject:b64(cbor(new Map([['fmt','none'],['attStmt',new Map()],['authData',data(0x45,[Buffer.alloc(16),Buffer.from([0,16]),id,cose])]])))}),
  get({challenge}){
   const c=client('webauthn.get',challenge),a=data(5)
   return answer({clientDataJSON:b64(c),authenticatorData:b64(a),signature:b64(sign('sha256',Buffer.concat([a,sha(c)]),privateKey))})
  }
 }
}
