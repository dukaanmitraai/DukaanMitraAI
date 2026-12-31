import assert from 'node:assert/strict'
import worker,{certificateOK,verifyAccess} from '../docs/backend-starter/owner-worker.mjs'
import {metrics} from '../owner/model.ts'
const fp='a'.repeat(64),tls={certPresented:'1',certVerified:'SUCCESS',certRevoked:'0',certFingerprintSHA256:fp}
assert.equal(certificateOK(tls,fp),true)
for (const bad of [undefined,{...tls,certRevoked:'1'},{...tls,certVerified:'NONE'},{...tls,certFingerprintSHA256:'b'.repeat(64)}])assert.equal(certificateOK(bad,fp),false)
assert.equal(certificateOK(tls,''),false)
const env={ACCESS_ISSUER:'https://example.cloudflareaccess.com',ACCESS_AUD:'test-audience',OWNER_SUB:'test-owner'}
const now=1700000000
const {privateKey,publicKey}=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify'])
const jwk={...await crypto.subtle.exportKey('jwk',publicKey),kid:'test-key'}
const encode=x=>Buffer.from(JSON.stringify(x)).toString('base64url')
const claims={iss:env.ACCESS_ISSUER,aud:[env.ACCESS_AUD],sub:env.OWNER_SUB,iat:now,exp:now+300}
async function jwt(c,h={alg:'RS256',kid:'test-key'}){const p=encode(h)+'.'+encode(c);return p+'.'+Buffer.from(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',privateKey,new TextEncoder().encode(p))).toString('base64url')}
const fetcher=async()=>Response.json({keys:[jwk]})
assert.equal(await verifyAccess(await jwt(claims),env,fetcher,now),true)
for(const bad of [{...claims,sub:'other'},{...claims,aud:['different']},{...claims,exp:now-1},{...claims,iss:'https://other.cloudflareaccess.com'}])assert.equal(await verifyAccess(await jwt(bad),env,fetcher,now),false)
assert.equal(await verifyAccess(await jwt(claims,{alg:'none',kid:'test-key'}),env,fetcher,now),false)
assert.equal(await verifyAccess('',env,fetcher,now),false)
const request=new Request('https://owner.example.org/api/admin/overview')
assert.equal((await worker.fetch(request,{OWNER_HOST:'owner.example.org',LAPTOP_CERT_SHA256:fp})).status,403)
assert.equal((await worker.fetch(new Request('https://unapproved.example.org/index.html'),{OWNER_HOST:'owner.example.org'})).status,404)
const s={asOf:'2026-12-31T10:00:00Z',businesses:[],payments:[{date:'2026-12-10',status:'Captured',amountPaise:100000,feePaise:2360,refundPaise:10000,taxPaise:5000},{date:'2026-12-10',status:'Failed',amountPaise:100000,feePaise:0,refundPaise:0,taxPaise:0}],expenses:[{date:'2026-12-10',amountPaise:20000}],tickets:[]}
assert.equal(metrics(s,'2026-12').net,62640)
console.log('Owner tests passed: certificate pin, token signature/identity/audience/expiry, default deny, no failed payment revenue, correct fee/refund/tax/cost calculation.')
