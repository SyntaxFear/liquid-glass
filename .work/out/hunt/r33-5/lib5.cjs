// The instruments: what a page listens to, waits for and draws. `arm(browser)` before the first open; then in the page: __m()
const init = () => {
  const L = new Map(), T = new Set(), I = new Set(), R = new Set(), O = { ro: new Set(), mo: new Set(), io: new Set() }; const c = { raf: 0, to: 0, iv: 0, mut: 0, net: 0 }
  window.__who = {}; const who = (k) => { if (window.__trace) { const s = new Error().stack.split('\n').slice(3, 7).map((x) => x.trim().replace(/\(?http.*\//, '').slice(0, 60)).join(' < '); const q = k + ' ' + s; window.__who[q] = (window.__who[q] ?? 0) + 1 } }
  for (const [n, t] of [['window', window], ['document', document]]) {
    const a = t.addEventListener.bind(t), r = t.removeEventListener.bind(t), ids = new WeakMap(); let k = 0; const id = (f) => { if (!f) return 0; if (!ids.has(f)) ids.set(f, ++k); return ids.get(f) }
    const key = (e, f, o) => n + ' ' + e + ' ' + id(f) + ' ' + !!(o === true || o?.capture)
    t.addEventListener = (e, f, o) => { L.set(key(e, f, o), n + ':' + e); o?.signal?.addEventListener('abort', () => L.delete(key(e, f, o))); if (o?.once) { const g = f; } return a(e, f, o) }
    t.removeEventListener = (e, f, o) => { L.delete(key(e, f, o)); return r(e, f, o) }
  }
  const st = window.setTimeout, ct = window.clearTimeout, si = window.setInterval, ci = window.clearInterval, rf = window.requestAnimationFrame, cf = window.cancelAnimationFrame
  window.setTimeout = (f, ms, ...a) => { c.to++; who('to' + ms); const i = st((...b) => { T.delete(i); typeof f === 'function' && f(...b) }, ms, ...a); T.add(i); return i }
  window.clearTimeout = (i) => { T.delete(i); ct(i) }
  window.setInterval = (f, ms, ...a) => { who('iv' + ms); const i = si((...b) => { c.iv++; f(...b) }, ms, ...a); I.add(i); return i }
  window.clearInterval = (i) => { I.delete(i); ci(i) }
  window.requestAnimationFrame = (f) => { c.raf++; who('raf'); const i = rf((t) => { R.delete(i); f(t) }); R.add(i); return i }
  window.cancelAnimationFrame = (i) => { R.delete(i); cf(i) }
  const MO = window.MutationObserver
  for (const [k, n] of [['ro', 'ResizeObserver'], ['mo', 'MutationObserver'], ['io', 'IntersectionObserver']]) { const C = window[n]; window[n] = class extends C { constructor(...a) { super(...a); this.__n = new Set() } observe(t, o) { this.__n.add(t); O[k].add(this); super.observe(t, o) } unobserve(t) { this.__n.delete(t); if (!this.__n.size) O[k].delete(this); super.unobserve(t) } disconnect() { this.__n.clear(); O[k].delete(this); super.disconnect() } } }
  const fe = window.fetch; window.fetch = (...a) => { c.net++; return fe(...a) }
  document.addEventListener('DOMContentLoaded', () => new MO((l) => { c.mut += l.length; if (window.__trace) for (const m of l) { const q = 'mut ' + m.type + ' ' + (m.attributeName ?? '') + ' ' + (m.target.nodeName) + ' ' + (m.target.getAttribute?.('data-slot') ?? ''); window.__who[q] = (window.__who[q] ?? 0) + 1 } }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true }))
  window.__m = () => { const by = {}; for (const v of L.values()) by[v] = (by[v] ?? 0) + 1; return { ...c, calls: window.calls?.length ?? 0, L: L.size, by, T: T.size, I: I.size, R: R.size, ro: O.ro.size, mo: O.mo.size, io: O.io.size, nodes: document.querySelectorAll('*').length, body: document.body.children.length, sy: scrollY, inert: document.querySelectorAll('[inert]').length, lock: getComputedStyle(document.documentElement).overflow + '/' + getComputedStyle(document.body).overflow, anim: document.getAnimations().filter((a) => a.playState === 'running').length } }
}
exports.arm = (b) => { const nc = b.newContext; b.newContext = async (o) => { const c = await nc.call(b, o); await c.addInitScript(init); return c } }
exports.cost = async (p, ms) => { const s = p.__s ??= await p.context().newCDPSession(p); if (!p.__on) { await s.send('Performance.enable'); p.__on = 1 }
  const g = async () => Object.fromEntries((await s.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value])); const a = await g(), m = await p.evaluate(() => __m()); await p.waitForTimeout(ms); const z = await g(), n = await p.evaluate(() => __m())
  return { raf: n.raf - m.raf, to: n.to - m.to, iv: n.iv - m.iv, mut: n.mut - m.mut, net: n.net - m.net, calls: n.calls - m.calls, anim: n.anim, task: +((z.TaskDuration - a.TaskDuration) * 1000).toFixed(0) } }
exports.gc = async (p) => { const s = p.__s ??= await p.context().newCDPSession(p); await s.send('HeapProfiler.collectGarbage'); await s.send('HeapProfiler.collectGarbage'); return s.send('Memory.getDOMCounters') }
