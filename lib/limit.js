// Counts in the memory of one server. That costs nothing, so it stands in front of Redis and Blob,
// whose free plans are small. Every server counts for itself, and a new one starts from zero.
export function often(most,seconds){
 const seen=new Map()
 let turn=0
 return who=>{
  const now=Math.floor(Date.now()/1000/seconds)
  // Somebody with very many addresses must not fill the memory either.
  if(now!==turn||seen.size>50000){turn=now;seen.clear()}
  const n=(seen.get(who)||0)+1
  seen.set(who,n)
  return n>most
 }
}
// One home or server gets a whole block of IPv6 addresses, and it counts as one.
export function network(address){
 if(!address.includes(':')||address.includes('.'))return address
 const [start,rest='']=address.split('::'),head=start.split(':'),tail=rest?rest.split(':'):[]
 return [...head,...Array(Math.max(0,8-head.length-tail.length)).fill('0'),...tail].slice(0,4).join(':')
}
export const caller=headers=>network((headers.get('x-forwarded-for')||'').split(',')[0].trim())
