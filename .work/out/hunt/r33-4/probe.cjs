// Counts what a page does by itself: put(p) once it is loaded; look(p) → numbers.
exports.put = (p) => p.evaluate(() => {
  const w = window, n = (w.n = { raf: 0, timeout: 0, interval: 0, mut: 0 }), W = (w.where = {})
  const mark = (k) => { const s = (new Error().stack || '').split('\n').slice(3, 6).map((l) => l.trim().replace(/\(?http.*?assets\/[^:]*:/, '@').slice(0, 60)).join(' < '); W[k + ' ' + s] = (W[k + ' ' + s] || 0) + 1 }
  const T = (w.live = { timeout: new Set(), interval: new Set(), raf: new Set(), obs: new Map(), ls: new Map() })
  const st = w.setTimeout.bind(w), ct = w.clearTimeout.bind(w), si = w.setInterval.bind(w), ci = w.clearInterval.bind(w), rf = w.requestAnimationFrame.bind(w), cf = w.cancelAnimationFrame.bind(w)
  w.setTimeout = (f, ms, ...a) => { n.timeout++; mark('timeout'); const id = st((...b) => { T.timeout.delete(id); f(...b) }, ms, ...a); T.timeout.add(id); return id }
  w.clearTimeout = (id) => { T.timeout.delete(id); ct(id) }
  w.setInterval = (f, ms, ...a) => { const id = si((...b) => { n.interval++; f(...b) }, ms, ...a); T.interval.add(id); return id }
  w.clearInterval = (id) => { T.interval.delete(id); T.timeout.delete(id); ci(id) }
  w.requestAnimationFrame = (f) => { n.raf++; mark('raf'); const id = rf((t) => { T.raf.delete(id); f(t) }); T.raf.add(id); return id }
  w.cancelAnimationFrame = (id) => { T.raf.delete(id); cf(id) }
  for (const k of ['ResizeObserver', 'IntersectionObserver', 'MutationObserver', 'PerformanceObserver']) {
    const O = w[k]; w[k] = class extends O { constructor(...a) { super(...a); this.s = (new Error().stack || '').split('\n').slice(2, 4).join('<').replace(/http[^ ]*assets\/[^:]*/g, '').slice(0, 120) } observe(...a) { T.obs.set(this, k + this.s); return super.observe(...a) } disconnect() { T.obs.delete(this); return super.disconnect() } }
  }
  for (const [o, name] of [[w, 'window'], [document, 'document'], [document.documentElement, 'html'], [document.body, 'body'], [w.visualViewport, 'vv']]) {
    const add = o.addEventListener.bind(o), rem = o.removeEventListener.bind(o), key = (t, f, c) => { const cap = typeof c === 'object' ? !!c?.capture : !!c; return [t, f, cap] }
    const list = []
    T.ls.set(name, list)
    o.addEventListener = (t, f, c) => { const [a, b, d] = key(t, f, c); if (f && !list.some((x) => x[0] === a && x[1] === b && x[2] === d)) { const e = [a, b, d]; list.push(e); const off = () => { const i = list.indexOf(e); if (i >= 0) list.splice(i, 1) }; c?.signal?.addEventListener('abort', off); if (c?.once) add(t, off, c) } return add(t, f, c) }
    o.removeEventListener = (t, f, c) => { const [a, b, d] = key(t, f, c); const i = list.findIndex((x) => x[0] === a && x[1] === b && x[2] === d); if (i >= 0) list.splice(i, 1); return rem(t, f, c) }
  }
  // kept out of the count: the watcher itself
  const M = Object.getPrototypeOf(w.MutationObserver); const m = new M((l) => { n.mut += l.length; for (const r of l) { const k = 'mut ' + r.type + ' ' + (r.attributeName || '') + ' ' + (r.target.tagName || r.target.parentElement?.tagName || '#') + '.' + String(r.target.className?.baseVal ?? r.target.className ?? '').slice(0, 30); W[k] = (W[k] || 0) + 1 } })
  w.mo = m; m.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true })
})
exports.cdp = async (p) => { const c = (p.c ??= await p.context().newCDPSession(p)); if (!p.on1) { p.on1 = 1; await c.send('Performance.enable'); await c.send('HeapProfiler.enable') } return c }
exports.metrics = async (p, gc) => { const c = await exports.cdp(p); if (gc) for (let i = 0; i < 3; i++) await c.send('HeapProfiler.collectGarbage'); const { metrics } = await c.send('Performance.getMetrics'); const m = Object.fromEntries(metrics.map((x) => [x.name, x.value])); return { task: m.TaskDuration * 1000, nodes: m.Nodes, listeners: m.JSEventListeners, heap: Math.round(m.JSHeapUsedSize / 1e4) / 100 } }
exports.zero = (p) => p.evaluate(() => { for (const k in n) n[k] = 0; for (const k in where) delete where[k]; calls.length = 0 })
exports.look = (p) => p.evaluate(() => ({ ...n, calls: calls.length, anims: document.getAnimations().filter((a) => a.playState === 'running').length }))
exports.why = (p, m = 6) => p.evaluate((m) => Object.entries(where).sort((a, b) => b[1] - a[1]).slice(0, m).map(([k, v]) => `${v}× ${k}`), m)
exports.live = (p) => p.evaluate(() => ({ timeout: live.timeout.size, interval: live.interval.size, raf: live.raf.size, obs: live.obs.size, ls: [...live.ls].map(([k, l]) => `${k}:${l.length}`).join(' '), dom: document.querySelectorAll('*').length, inert: document.querySelectorAll('[inert]').length, body: document.body.getAttribute('style') || '', html: document.documentElement.getAttribute('style') || '', y: scrollY, active: document.activeElement?.id || document.activeElement?.tagName }))
