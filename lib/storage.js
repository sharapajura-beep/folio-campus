import {get,put,del,BlobPreconditionFailedError} from '@vercel/blob'
let lastFeedTag
// Storage compresses files over 1 KB and then returns a weak tag (W/"…"),
// which conditional writes always reject. Ask for the plain file and its strong tag.
const headers={'accept-encoding':'identity'}
export const strongTag=tag=>tag.replace(/^W\//,'')
export const bucket={
 async feedVersion(){
  const result=await get('pilot-v1.json',{access:'private',useCache:false,headers,ifNoneMatch:lastFeedTag,abortSignal:AbortSignal.timeout(8000)})
  if(!result)throw Error('Missing feed')
  if(result.statusCode===304)return lastFeedTag
  await result.stream.cancel()
  lastFeedTag=strongTag(result.blob.etag)
  return lastFeedTag
 },
 async get(k){
  // A photo never changes under its name, so Vercel's cache may answer. The free plan counts only reads that miss it.
  const photo=k.startsWith('photos/')
  const r=await get(k,{access:'private',useCache:photo,headers})
  if(!r)return null
  const body=Buffer.from(await new Response(r.stream).arrayBuffer())
  return {etag:strongTag(r.blob.etag||''),uploadedAt:r.blob.uploadedAt,body:photo?body.subarray(8):body,customMetadata:photo?{until:body.readDoubleBE(0)}:{},json:async()=>JSON.parse(body.toString())}
 },
 async put(k,data,opts={}){
  if(k.startsWith('photos/')){
   const head=Buffer.alloc(8)
   head.writeDoubleBE(Number(opts.customMetadata?.until||0))
   data=Buffer.concat([head,data])
  }
  try{
   return await put(k,data,{access:'private',addRandomSuffix:false,contentType:'application/octet-stream',
     ...(opts.onlyIf?.etagMatches?{ifMatch:opts.onlyIf.etagMatches}:{allowOverwrite:!!opts.overwrite})})
  }catch(e){if(e instanceof BlobPreconditionFailedError||/already exists/i.test(e.message))return null
   throw e}
 },
 async delete(keys){await del(keys)}
}
