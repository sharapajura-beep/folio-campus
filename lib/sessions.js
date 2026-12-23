import {randomUUID} from 'node:crypto'

export async function versionFor(bucket,uid){
 const key='session-version/'+uid
 const file=await bucket.get(key)
 if(!file)return {key,version:''}
 const {version}=await file.json()
 if(!file.etag||!version||typeof version!=='string')throw Error('Invalid session record')
 return {key,version,etag:file.etag}
}

export async function rotate(bucket,record){
 const version=randomUUID()
 const onlyIf=record.etag?{etagMatches:record.etag}:{etagDoesNotMatch:'*'}
 return await bucket.put(record.key,JSON.stringify({version}),{onlyIf})?version:null
}
