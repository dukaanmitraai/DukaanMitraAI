import fs from 'node:fs'
import assert from 'node:assert/strict'
const app=fs.readFileSync('src/App.tsx','utf8')
assert.match(app,/mode==='Simple'\?<SimpleDashboard/)
assert.match(app,/Show all tools/)
assert.match(app,/path="\/admin-preview" element={<Navigate/)
assert.doesNotMatch(app,/to="\/admin-preview"/)
assert.match(fs.readFileSync('src/SimpleDashboard.tsx','utf8'),/\/sales\?new=1/)
assert.match(fs.readFileSync('src/Transactions.tsx','utf8'),/params.get\('new'\)==='1'/)
for(const f of fs.readdirSync('dist/assets').filter(x=>x.endsWith('.js')))assert.doesNotMatch(fs.readFileSync('dist/assets/'+f,'utf8'),/Sample Kirana|Owner workspace \/|owner_access_denied/)
for(const f of fs.readdirSync('dist-owner/assets').filter(x=>x.endsWith('.js')))assert.doesNotMatch(fs.readFileSync('dist-owner/assets/'+f,'utf8'),/Sample Kirana|TEST-PAY|DEMO-001/)
assert.doesNotMatch(fs.readFileSync('dist/sw.js','utf8'),/\.\/_headers/)
console.log('Workspace v4 isolation tests passed; both builds exclude inappropriate owner/sample data.')
