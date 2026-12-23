import vm from 'node:vm'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const script=readFileSync('public/android.js','utf8')
for(const platform of ['mac','android']){
 const storage={removeItem(k){delete this[k]}},elements={}
 const run=async hash=>{
  const ctx={URLSearchParams,sessionStorage:storage,history:{replaceState(){}},location:{hash,replace(){}},
   document:{querySelector:()=>({}),getElementById:k=>elements[k]??={}},
   fetch:async url=>Response.json(url.endsWith('approve')?{code:'abc',state:'state'}:{signedIn:false})}
  vm.runInNewContext(script,ctx)
  await new Promise(resolve=>setImmediate(resolve))
 }
 await run('#challenge.state'+(platform==='mac'?'.mac':''))
 await run('#confirm')
 await elements.approve.onclick()
 assert.equal(elements.open.href,platform==='mac'?'app.vercel.foliocampus.mac://login/complete?code=abc&state=state':'intent://login/complete?code=abc&state=state#Intent;scheme=app.vercel.foliocampus;package=app.vercel.foliocampus;end')
}
console.log('Mac and Android browser callbacks OK')
for(const platform of ['mac','android']){
 const elements={},state='a'.repeat(43)
 let callback,script
 const ctx={URLSearchParams,sessionStorage:{removeItem(){}},history:{replaceState(){}},location:{hash:'#'+'b'.repeat(43)+'.'+state+'.'+platform+'.google'},
  document:{getElementById:k=>elements[k]??={replaceChildren(){},clientWidth:320},head:{append:x=>script=x},createElement:()=>({})},
  window:{google:{accounts:{id:{initialize:o=>callback=o.callback,renderButton(){}}}}},
  fetch:async (url,options)=>{
   assert.equal(JSON.parse(options.body).state,state)
   return Response.json(url.endsWith('google-app')?{code:'abc',state}:{googleId:'test',nonce:'test'})
  }}
 vm.runInNewContext(scriptSource(),ctx)
 await script.onload()
 await callback({credential:'test'})
 assert.ok(elements.open.href.startsWith(platform==='mac'?'app.vercel.foliocampus.mac://login/complete?':'intent://login/complete?'))
}
function scriptSource(){return script}
console.log('Google button return for both platforms OK')
