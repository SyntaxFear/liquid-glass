// Counts what a page does while nobody touches it: frames, timers, observers, listeners on window and document, mutations.
exports.INIT = () => {
  const N = (window.N = { raf: 0, fired: 0, set: 0, mut: 0, ro: 0, io: 0, mo: 0, live: new Set(), lis: new Map(), where: {} })
  const note = (k) => { const s = (new Error().stack || '').split('\n').slice(3, 6).map((x) => x.trim().replace(/\(?https?:.*?:(\d+):\d+\)?/, '$1')).join(' < '); const w = k + ' ' + s; N.where[w] = (N.where[w] || 0) + 1 }
  const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (f) => { N.raf++; note('raf'); return raf(f) }
  const st = window.setTimeout.bind(window), ct = window.clearTimeout.bind(window), si = window.setInterval.bind(window), ci = window.clearInterval.bind(window)
  window.setTimeout = (f, ms, ...a) => { N.set++; const id = st((...b) => { N.live.delete(id); N.fired++; typeof f === 'function' && f(...b) }, ms, ...a); N.live.add(id); note('timeout ' + ms); return id }
  window.clearTimeout = (id) => { N.live.delete(id); ct(id) }
  window.setInterval = (f, ms, ...a) => { N.set++; const id = si((...b) => { N.fired++; f(...b) }, ms, ...a); N.live.add(id); note('interval ' + ms); return id }
  window.clearInterval = (id) => { N.live.delete(id); ci(id) }
  for (const [name, k] of [['ResizeObserver', 'ro'], ['IntersectionObserver', 'io'], ['MutationObserver', 'mo']]) {
    const O = window[name]
    window[name] = class extends O { constructor(...a) { super(...a); this.seen = new Set() } observe(t, o) { if (!this.seen.size) N[k]++; this.seen.add(t); return super.observe(t, o) } unobserve(t) { if (this.seen.delete(t) && !this.seen.size) N[k]--; return super.unobserve?.(t) } disconnect() { if (this.seen.size) N[k]--; this.seen.clear(); return super.disconnect() } }
  }
  const add = EventTarget.prototype.addEventListener, rem = EventTarget.prototype.removeEventListener
  const name = (t) => (t === window ? 'window' : t === document ? 'document' : t === window.visualViewport ? 'viewport' : t instanceof MediaQueryList ? 'media' : t === document.fonts ? 'fonts' : t === document.documentElement ? 'html' : t === document.body ? 'body' : null)
  const ids = new WeakMap(); const have = new Map()
  const keyOf = (t, type, f, o) => { if (!f) return; if (!ids.has(f)) ids.set(f, Math.random()); return `${type}|${ids.get(f)}|${!!(o === true || o?.capture)}` }
  EventTarget.prototype.addEventListener = function (type, f, o) { const n = name(this ?? window); if (n && f) { const t = this ?? window; if (!have.has(t)) have.set(t, new Map()); const m = have.get(t), key = keyOf(t, type, f, o); if (!m.has(key)) { m.set(key, n + ' ' + type); N.lis.set(n + ' ' + type, (N.lis.get(n + ' ' + type) || 0) + 1)
        const gone = () => { if (m.delete(key)) N.lis.set(n + ' ' + type, N.lis.get(n + ' ' + type) - 1) }
        if (o?.signal) add.call(o.signal, 'abort', gone); if (o?.once) add.call(t, type, gone, { once: true, capture: !!o.capture }) } } return add.call(this ?? window, type, f, o) }
  EventTarget.prototype.removeEventListener = function (type, f, o) { const t = this ?? window, n = name(t); if (n && f) { const m = have.get(t), key = keyOf(t, type, f, o); if (m?.delete(key)) N.lis.set(n + ' ' + type, N.lis.get(n + ' ' + type) - 1) } return rem.call(t, type, f, o) }
  add.call(document, 'DOMContentLoaded', () => { const o = new (Object.getPrototypeOf(window.MutationObserver))((r) => { N.mut += r.length; for (const x of r) { const w = 'mut ' + x.type + ' ' + (x.attributeName || '') + ' ' + (x.target.nodeName) + '.' + String(x.target.className?.baseVal ?? x.target.className ?? '').slice(0, 40); N.where[w] = (N.where[w] || 0) + 1 } }); o.observe(document, { subtree: true, childList: true, attributes: true, characterData: true }) })
  window.zero = () => { Object.assign(N, { raf: 0, fired: 0, set: 0, mut: 0, where: {} }); window.calls && (window.calls.length = 0) }
  window.state = () => ({ nodes: document.querySelectorAll('*').length, live: N.live.size, ro: N.ro, io: N.io, mo: N.mo, lis: Object.fromEntries([...N.lis].filter(([, n]) => n)) })
  window.told = () => ({ raf: N.raf, fired: N.fired, mut: N.mut, calls: window.calls?.length ?? 0, top: Object.entries(N.where).sort((a, b) => b[1] - a[1]).slice(0, 4) })
}
/** Puts the counters in every page that is opened from now on. */
exports.arm = (x) => { const made = x.browser.newContext.bind(x.browser); x.browser.newContext = async (o) => { const c = await made(o); await c.addInitScript(exports.INIT); return c } }
exports.task = async (p) => { p.cdp ??= await p.context().newCDPSession(p); await p.cdp.send('Performance.enable'); const { metrics } = await p.cdp.send('Performance.getMetrics'); const g = (n) => metrics.find((m) => m.name === n)?.value ?? 0; return { task: g('TaskDuration') * 1000, style: g('RecalcStyleCount'), lay: g('LayoutCount'), listeners: g('JSEventListeners'), nodes: g('Nodes') } }
