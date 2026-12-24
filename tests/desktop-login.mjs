import vm from 'node:vm'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const script=readFileSync('public/android.js','utf8')
for(const platform of ['mac','windows','ios','android']){
 const storage={removeItem(k){delete this[k]}},elements={}
 const run=async hash=>{
  const ctx={URLSearchParams,sessionStorage:storage,history:{replaceState(){}},location:{hash,replace(){}},
   document:{querySelector:()=>({}),getElementById:k=>elements[k]??={}},
   fetch:async url=>Response.json(url.endsWith('approve')?{code:'abc',state:'state'}:{signedIn:false})}
  vm.runInNewContext(script,ctx)
  await new Promise(resolve=>setImmediate(resolve))
 }
 await run('#challenge.state'+(platform==='android'?'':'.'+platform))
 await run('#confirm')
 await elements.approve.onclick()
 assert.equal(elements.open.href,platform!=='android'?'app.vercel.foliocampus.'+platform+'://login/complete?code=abc&state=state':'intent://login/complete?code=abc&state=state#Intent;scheme=app.vercel.foliocampus;package=app.vercel.foliocampus;end')
}
console.log('Mac, Windows, iPhone and Android browser callbacks OK')
for(const platform of ['mac','windows','ios','android']){
 const state='a'.repeat(43),challenge='b'.repeat(43),storage={removeItem(k){delete this[k]}}
 const open=async hash=>{
  const page={elements:{}}
  const ctx={URLSearchParams,sessionStorage:storage,history:{replaceState(){}},location:{hash,search:'',origin:'https://folio-campus.vercel.app',assign:x=>page.assigned=x},
   document:{getElementById:k=>page.elements[k]??={}},
   fetch:async (url,options)=>{
    const body=JSON.parse(options.body)
    assert.equal(body.state,state)
    if(url.endsWith('google-app'))assert.equal(body.credential,'token')
    return Response.json(url.endsWith('google-app')?{code:'abc',state}:{googleId:'test',nonce:'test'})
   }}
  vm.runInNewContext(script,ctx)
  for(let i=0;i<5;i++)await new Promise(resolve=>setImmediate(resolve))
  return page
 }
 const begin=async()=>{const page=await open('#'+challenge+'.'+state+'.'+platform+'.google');await page.elements.google.onclick();return new URL(page.assigned)}
 const url=await begin()
 assert.equal(url.searchParams.get('redirect_uri'),'https://folio-campus.vercel.app/android.html')
 assert.equal(url.searchParams.get('state'),state)
 const target=platform!=='android'?'app.vercel.foliocampus.'+platform+'://login/complete?':'intent://login/complete?'
 assert.ok((await open('#state='+state+'&id_token=token')).elements.open.href.startsWith(target))
 // A replayed or foreign answer must not produce a link into the app.
 assert.equal((await open('#state='+state+'&id_token=token')).elements.open.href,undefined)
 await begin()
 assert.equal((await open('#state='+'c'.repeat(43)+'&id_token=token')).elements.open.href,undefined)
 await begin()
 assert.equal((await open('#state='+state+'&error=access_denied')).elements.google.hidden,false)
}
console.log('Google redirect return for all platforms OK')
