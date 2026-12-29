// Only Vercel can call this: the schedule every quarter of an hour, and the wake-ups it orders for exact minutes.
import {handleCallback} from '@vercel/queue'
import {bucket as blob} from '../lib/storage.js'
import {cached} from '../lib/cache.js'
import {look,ring} from '../lib/bells.js'
const bucket=cached(blob)
export const POST=handleCallback(message=>message?.at?ring(bucket):look(bucket),{retry:(_,{deliveryCount})=>deliveryCount>3?{acknowledge:true}:{afterSeconds:20}})
