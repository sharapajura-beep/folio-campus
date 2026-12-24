import vm from 'node:vm'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const code=fs.readFileSync('public/index.html','utf8').split('<script>')[1].split('</script>')[0]
const elements={},events={},now=Date.now()
let focused=false,time=now,timer,reload=0,callback,link,click
const context={URLSearchParams,localStorage:{},navigator:{language:'ru'},Date:{now:()=>time},
 location:{search:'',reload:()=>reload++,replace:x=>link=x},
 fetch:async(_,opts)=>opts.method?Response.json({error:'restart_google'},{status:403}):Response.json({googleId:'test',nonce:'test',refreshAfter:600}),
 setInterval:f=>timer=f,setTimeout:f=>f(),
 window:{addEventListener:(k,f)=>events[k]=f,google:{accounts:{id:{initialize:o=>callback=o.callback,renderButton:(_,o)=>click=o.click_listener}}}},
 document:{hasFocus:()=>focused,documentElement:{},getElementById:id=>elements[id]??={replaceChildren(){}},addEventListener:(k,f)=>events[k]=f,createElement:()=>({}),head:{append:x=>x.onload()}}}
vm.runInNewContext(code,context)
await new Promise(r=>setImmediate(r))
timer();assert.equal(reload,0)
time+=590000;click();assert.equal(elements.msg.textContent,'')
focused=true;click();assert.match(elements.msg.textContent,/Google/)
time+=30000;timer();assert.equal(reload,0)
time+=250000;context.document.hidden=true;timer();assert.equal(reload,0)
context.document.hidden=false;events.visibilitychange();assert.equal(reload,1)
await callback({credential:'test'})
assert.equal(link,'/?renewed')
console.log('Button refresh, background tab, popup and retry checks passed')
