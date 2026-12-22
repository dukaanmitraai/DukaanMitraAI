import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const code = html.match(/<script id="launch-intro-controller">([\s\S]*?)<\/script>/)?.[1]
assert.ok(code, 'inline controller must exist')

function session(reduced = false) {
  let now = 0, serial = 0, reloaded = false
  const timers = new Map()
  function target() {
    const listeners = new Map(), classes = new Set()
    return {
      hidden: false, disabled: false, removed: false, inert: true, textContent: '',
      classList: { add: c => classes.add(c), remove: c => classes.delete(c), contains: c => classes.has(c) },
      addEventListener(name, callback, opts) { listeners.set(name, { callback, once: opts?.once }) },
      emit(name) { const listener = listeners.get(name); if (listener) { if (listener.once) listeners.delete(name); listener.callback() } },
      remove() { this.removed = true },
      removeAttribute(name) { if (name === 'inert') this.inert = false },
    }
  }
  const elements = Object.fromEntries(['launch-intro','root','launch-skip','launch-retry','launch-status'].map(id => [id, target()]))
  elements['launch-retry'].hidden = true
  const window = target(), documentElement = target()
  documentElement.classList.add('intro-opening')
  window.matchMedia = () => ({ matches: reduced })
  window.location = { reload() { reloaded = true } }
  vm.runInNewContext(code, {
    localStorage:{getItem:()=> '1'}, window, document: { getElementById: id => elements[id], documentElement },
    performance: { now: () => now },
    setTimeout(callback, delay) { const id = ++serial; timers.set(id,{callback, at:now+delay}); return id },
    clearTimeout(id) { timers.delete(id) },
  })
  function advance(ms) {
    const end = now+ms
    while (true) {
      const next = [...timers.entries()].filter(([,v])=>v.at<=end).sort((a,b)=>a[1].at-b[1].at)[0]
      if (!next) break
      now = next[1].at; timers.delete(next[0]); next[1].callback()
    }
    now = end
  }
  return { e: elements, window, documentElement, advance, reloaded: () => reloaded }
}

const normal = session()
normal.window.emit('dukaanmitra:ready')
normal.advance(2349)
assert.equal(normal.e['launch-intro'].classList.contains('is-leaving'), false)
normal.advance(1)
assert.equal(normal.e['launch-intro'].classList.contains('is-leaving'), true)
normal.advance(350)
assert.equal(normal.e['launch-intro'].removed, true)
assert.equal(normal.e.root.inert, false)
assert.equal(normal.documentElement.classList.contains('intro-opening'), false)

const slow = session()
slow.advance(2800)
assert.equal(slow.e['launch-intro'].removed, false)
slow.window.emit('dukaanmitra:ready')
slow.advance(350)
assert.equal(slow.e.root.inert, false)

const skip = session()
skip.e['launch-skip'].emit('click')
skip.advance(200)
assert.equal(skip.e.root.inert, true)
skip.window.emit('dukaanmitra:ready')
skip.advance(350)
assert.equal(skip.e.root.inert, false)

const skipReady = session()
skipReady.window.emit('dukaanmitra:ready')
skipReady.e['launch-skip'].emit('click')
skipReady.advance(350)
assert.equal(skipReady.e['launch-intro'].removed, true)

const reduced = session(true)
reduced.window.emit('dukaanmitra:ready')
assert.equal(reduced.e['launch-intro'].removed, true)
assert.equal(reduced.e.root.inert, false)

const stuck = session()
stuck.advance(8000)
assert.equal(stuck.e['launch-retry'].hidden, false)
stuck.e['launch-retry'].emit('click')
assert.equal(stuck.reloaded(), true)
stuck.window.emit('dukaanmitra:ready')
stuck.advance(350)
assert.equal(stuck.e['launch-intro'].removed, true)

console.log('Launch intro tests passed: normal timing, slow load, skip before/after ready, reduced motion, and recovery.')
