import test from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {gzipSync} from 'node:zlib'
import {strongTag} from '../lib/storage.js'

test('weak storage tags become usable for conditional writes',()=>{
 assert.equal(strongTag('W/"abc"'),'"abc"')
 assert.equal(strongTag('"abc"'),'"abc"')
 assert.equal(strongTag(''),'')
})
