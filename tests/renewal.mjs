import vm from 'node:vm'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const code=fs.readFileSync('public/index.html','utf8').split('<script>')[1].split('</script>')[0]
async function open(hash,answer=()=>Response.json({ok:true}),{kept={},status={},limited=false}={}){
 const page={elements:{},calls:[],urls:[]}
 const context={URLSearchParams,localStorage:{},sessionStorage:{getItem:k=>kept[k]??null,setItem(k,v){kept[k]=v},removeItem(k){delete kept[k]}},navigator:{language:'ru'},
  location:{search:'',hash,origin:'https://folio-campus.vercel.app',assign:x=>page.assigned=x,replace:x=>page.replaced=x},
  history:{replaceState:(_,__,x)=>page.urls.push(x)},
  fetch:async(url,opts)=>{page.calls.push([url,opts.body]);return opts.method?answer():limited&&page.calls.length>1?Response.json({error:'wait'},{status:429}):Response.json({googleId:'client',nonce:'nonce'+page.calls.length,providers:[],...status})},
  window:{addEventListener(){}},
  document:{documentElement:{},getElementById:id=>page.elements[id]??={replaceChildren(){}},createElement:()=>({})}}
 vm.runInNewContext(code,context)
 for(let i=0;i<5;i++)await new Promise(r=>setImmediate(r))
 return page
}
// The button asks for a fresh nonce on every click, so an old tab still works.
const page=await open('')
await page.elements.googleLogin.onclick()
const url=new URL(page.assigned),q=url.searchParams
assert.equal(url.origin+url.pathname,'https://accounts.google.com/o/oauth2/v2/auth')
assert.equal(q.get('redirect_uri'),'https://folio-campus.vercel.app/')
assert.equal(q.get('client_id'),'client');assert.equal(q.get('response_type'),'id_token');assert.equal(q.get('nonce'),'nonce2')
// Returning from Google: the token leaves the address bar and goes to our server only.
const back=await open('#id_token=token&authuser=0')
assert.deepEqual(back.urls,['/'])
assert.equal(back.calls[0][0],'/api/campus?op=google');assert.equal(JSON.parse(back.calls[0][1]).credential,'token')
assert.equal(back.replaced,'/api/campus')
const late=await open('#id_token=token',()=>Response.json({error:'restart_google'},{status:403}))
assert.match(late.elements.msg.textContent,/истекло/);assert.equal(late.replaced,undefined);assert.equal(late.elements.googleLogin.disabled,false)
// Too many attempts is not a reason to change the browser: the message says to come back later.
const often=await open('#id_token=token',()=>Response.json({error:'wait'},{status:429}))
assert.match(often.elements.msg.textContent,/Слишком много попыток/);assert.equal(often.elements.googleLogin.disabled,false)
const pressed=await open('',undefined,{limited:true});await pressed.elements.googleLogin.onclick()
assert.match(pressed.elements.msg.textContent,/Слишком много попыток/);assert.equal(pressed.assigned,undefined);assert.equal(pressed.elements.googleLogin.disabled,false)
const cancelled=await open('#error=access_denied')
assert.ok(!cancelled.elements.msg?.textContent);assert.equal(cancelled.elements.googleLogin.disabled,false)
assert.match((await open('#error=server_error')).elements.msg.textContent,/Не удалось/)
// An invitation link waits for the sign-in, and opens at once for a signed-in person.
const id='0f8fad5b-d9cb-469f-a165-70867728950e',kept={},invited=await open('#event/'+id,undefined,{kept})
assert.equal(kept.folioEvent,id);assert.match(invited.elements.invited.textContent,/пригласили/);assert.equal(invited.replaced,undefined)
const returned=await open('#id_token=token',undefined,{kept})
assert.equal(returned.replaced,'/api/campus');assert.equal(kept.folioEvent,id)
assert.equal((await open('#event/'+id,undefined,{status:{signedIn:true}})).replaced,'/api/campus')
const wrong={};await open('#event/<b>',undefined,{kept:wrong});assert.deepEqual(wrong,{})
console.log('Google redirect, return, expiry and cancel checks passed')
