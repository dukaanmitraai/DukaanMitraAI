import assert from 'node:assert/strict'
import fs from 'node:fs'
import {SUPPORT_EMAIL,SUPPORT_SUBJECT,supportGmailUrl,supportMailtoUrl} from '../src/support.ts'
assert.equal(SUPPORT_EMAIL,'dukaanmitraai@gmail.com')
const gmail = new URL(supportGmailUrl)
assert.equal(gmail.origin,'https://mail.google.com')
assert.equal(gmail.searchParams.get('view'),'cm')
assert.equal(gmail.searchParams.get('to'),SUPPORT_EMAIL)
assert.equal(gmail.searchParams.get('su'),SUPPORT_SUBJECT)
assert.equal(supportMailtoUrl,'mailto:dukaanmitraai@gmail.com?subject=DukaanMitraAI%20Support')
for(const path of ['Onboarding.tsx','OtherPages.tsx']){
 const source=fs.readFileSync(new URL('../src/'+path,import.meta.url),'utf8')
 assert.ok(source.includes('href={supportGmailUrl}'))
 assert.ok(!source.includes('href="mailto:dukaanmitraai@gmail.com"'))
}
console.log('Support email tests passed: Gmail recipient and subject, native mailto fallback, both support entry points.')
