import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {stripTypeScriptTypes} from 'node:module'
const source=readFileSync('src/workspaceCloud.tsx','utf8')
const body=source.slice(source.indexOf('const fields='),source.indexOf('async function logout')).replace('export class','class')
const owner='test-owner'
let row=null,failed=false,confirmed=true
const db={auth:{getUser:async()=>({data:{user:{id:owner,email_confirmed_at:confirmed}}})},from(table){
 let patch,version
 return {select(){return this},eq(k,v){if(k==='revision')version=v;else assert.equal(v,owner);return this},
 insert(v){patch={...v,revision:1};return this},
 update(v){patch=v;return this},
 async single(){if(patch)row=patch;return {data:row}},
 async maybeSingle(){
  await new Promise(r=>setImmediate(r))
  if(table==='dm_customer_profiles')return {data:{business_name:'Test Shop'}}
  if(!patch)return {data:row}
  if(failed)return {error:'offline'}
  if(version!==row.revision)return {data:null}
  row=patch
  return {data:row}
 }}
}}
const {Workspace,load}=Function('db','isoDate','document',stripTypeScriptTypes(body,{mode:'transform'})+';return {Workspace,load}')(db,()=> '2027-01-01',{hidden:false})
await assert.rejects(load('other'))
confirmed=false
await assert.rejects(load(owner))
confirmed=true
const start=await load(owner)
assert.equal(start.payload.profile.business,'Test Shop')
assert.equal(start.payload.transactions.length,0)
const a=new Workspace(owner,start),b=new Workspace(owner,start)
const wait=async w=>{while(w.writing)await new Promise(r=>setImmediate(r))}
a.update({...start.payload,stock:[1]})
a.update({...start.payload,stock:[2]})
await wait(a)
assert.equal(row.revision,3)
assert.deepEqual((await load(owner)).payload.stock,[2])
await b.check()
assert.equal(b.status,'Newer version available')
const stale=new Workspace(owner,start)
stale.update({...start.payload,stock:[9]})
await wait(stale)
assert.equal(stale.status,'Conflicting edits')
assert.deepEqual(row.payload.stock,[2])
failed=true
a.update({...start.payload,stock:[3]})
await wait(a)
assert.equal(a.status,'Save failed')
failed=false
await a.flush()
assert.equal(a.status,'Saved to cloud')
assert.deepEqual(row.payload.stock,[3])
console.log('Workspace mock passed: identity, empty start, ordered writes, second device, stale rejection, retry.')
