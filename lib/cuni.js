// Confirm CAS 3 JSON support and the stable user identifier with UK before enabling.
const cas='https://cas.cuni.cz/cas/'
export const cuniEnabled=()=>process.env.CUNI_CAS_ENABLED==='true'
const service=(origin,state)=>origin+'/api/campus?op=cuni-return&state='+encodeURIComponent(state)

export function cuniLogin(origin,state){
 const login=new URL('login',cas)
 login.searchParams.set('service',service(origin,state))
 return login.href
}

export async function cuniIdentity(origin,query,flow){
 if(flow?.kind!=='cuni'||!flow.state||query.getAll('state').length!==1||
    query.get('state')!==flow.state||query.getAll('ticket').length!==1)return null
 const ticket=query.get('ticket')
 if(!/^ST-[A-Za-z0-9._~-]{1,2048}$/.test(ticket))return null
 const res=await fetch(cas+'p3/serviceValidate',{
  method:'POST',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(8000),
  headers:{accept:'application/json'},
  body:new URLSearchParams({service:service(origin,flow.state),ticket,format:'JSON'})
 })
 if(!res.ok||!res.headers.get('content-type')?.startsWith('application/json'))return null
 const result=(await res.json())?.serviceResponse
 const user=result?.authenticationSuccess?.user
 if(result?.authenticationFailure||typeof user!=='string'||!user.trim()||user.length>256)return null
 return user
}
