// count: what stays on the page and what runs while nothing happens
exports.spy = () => { const w = window; w.N = { on: 0, raf: 0, timers: 0 }; const T = EventTarget.prototype, a = T.addEventListener, r = T.removeEventListener, live = new Map()
  const key = (t, k, f, o) => { let m = live.get(t); if (!m) live.set(t, (m = new Set())); return [m, k + (typeof o === 'object' ? !!o?.capture : !!o)] }
  T.addEventListener = function (k, f, o) { if (f && (this === w || this === document || this === document.documentElement || this === document.body)) { f.__k ??= Math.random(); live.set(k + f.__k + (typeof o === 'object' ? !!o?.capture : !!o) + (this === w), 1); o?.signal?.addEventListener?.call && a.call(o.signal, 'abort', () => live.delete(k + f.__k + !!o?.capture + (this === w))) } return a.call(this, k, f, o) }
  T.removeEventListener = function (k, f, o) { if (f) live.delete(k + f.__k + (typeof o === 'object' ? !!o?.capture : !!o) + (this === w)); return r.call(this, k, f, o) }
  const q = w.requestAnimationFrame; w.requestAnimationFrame = (f) => { w.N.raf++; return q.call(w, f) }; w.N.listeners = () => live.size }
exports.rest = async (p) => { await p.waitForTimeout(1500); return p.evaluate(async () => { const n = window.N.raf; await new Promise((d) => setTimeout(d, 1000)); return { nodes: document.querySelectorAll('*').length, canvas: document.querySelectorAll('canvas').length, listeners: window.N.listeners(), rafPerSecond: window.N.raf - n, anims: document.getAnimations().length } }) }
exports.same = (a, b) => b.nodes <= a.nodes + 3 && b.canvas <= a.canvas && b.listeners <= a.listeners + 2 && b.rafPerSecond <= Math.max(2, a.rafPerSecond)
exports.log = (p) => p.evaluate(() => { const l = window.log.slice(); window.log.length = 0; return l })
