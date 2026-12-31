import assert from 'node:assert/strict'
import fs from 'node:fs'
const source = fs.readFileSync(new URL('../src/i18n.ts', import.meta.url), 'utf8')
const rows = source.match(/const entries = `([\s\S]*?)`/)[1].trim().split('\n')
const entries = new Map()
for (const line of rows) {
  const columns = line.split('|')
  assert.equal(columns.length, 4, 'Invalid dictionary row: ' + columns[0])
  const [key, hi, mr, hinglish] = columns
  assert.ok(columns.every(v => v.trim()), 'Missing translation: ' + key)
  assert.ok(!entries.has(key), 'Duplicate key: ' + key)
  assert.ok(!/[\u0900-\u097F\uFFFD]/u.test(hinglish), 'Mixed Devanagari or replacement character in Hinglish: ' + key)
  entries.set(key, [hi, mr, hinglish])
}
const warning = entries.get('Demo only. Use fictional data. Browser storage is not encrypted, authenticated or cloud-synced by the app.')[2]
assert.ok(warning.includes('Secure login'))
assert.ok(warning.includes('cloud sync abhi available nahi'))
assert.equal(entries.get('Hinglish')[2], 'Hinglish')
assert.equal(entries.get('Export / share')[2], 'Export / share karein')
const css = fs.readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8')
assert.match(css, /language-switch select,\.landing-header \.language-switch select\{width:81px;min-width:81px/)
console.log('Translation regression passed for ' + entries.size + ' entries across all four languages.')
