// Counts what a page does and holds: put into every context before its scripts. `raw` has the browser's own functions.
exports.TAP = () => {
  const c = (window.count = { raf: 0, timeouts: 0, intervals: 0, mut: 0, fetch: 0, live: { mo: 0, ro: 0, io: 0, win: 0, doc: 0, timers: 0, rafs: 0 }, names: {}, who: {} })
  const raw = (window.raw = { setTimeout: setTimeout.bind(window), clearTimeout: clearTimeout.bind(window), setInterval: setInterval.bind(window), clearInterval: clearInterval.bind(window), raf: requestAnimationFrame.bind(window) })
  const t = new Set(), r = new Set()
  const where = () => { const m = (new Error().stack || '').split('\n').slice(3, 6).map((l) => l.trim().replace(/\(.*\/assets\/[^:]*:/, '(')).join(' < '); return m }
  const note = (k) => { if (window.watching) { const s = k + ' ' + where(); c.who[s] = (c.who[s] || 0) + 1 } }
  window.setTimeout = (f, ms, ...a) => { c.timeouts++; note('timeout'); const id = raw.setTimeout(() => { t.delete(id); c.live.timers = t.size; typeof f === 'function' ? f(...a) : 0 }, ms); t.add(id); c.live.timers = t.size; return id }
  window.clearTimeout = (id) => { t.delete(id); c.live.timers = t.size; raw.clearTimeout(id) }
  window.setInterval = (f, ms, ...a) => { c.intervals++; note('interval'); const id = raw.setInterval(() => { c.timeouts++; f(...a) }, ms); t.add(id); c.live.timers = t.size; return id }
  window.clearInterval = (id) => { t.delete(id); c.live.timers = t.size; raw.clearInterval(id) }
  window.requestAnimationFrame = (f) => { c.raf++; note('raf'); const id = raw.raf((n) => { r.delete(id); c.live.rafs = r.size; f(n) }); r.add(id); c.live.rafs = r.size; return id }
  const caf = cancelAnimationFrame.bind(window); window.cancelAnimationFrame = (id) => { r.delete(id); c.live.rafs = r.size; caf(id) }
  const M = MutationObserver
  for (const [name, key] of [['MutationObserver', 'mo'], ['ResizeObserver', 'ro'], ['IntersectionObserver', 'io']]) {
    const O = window[name]
    const on = new Map()
window[name] = class extends O { observe(...a) { on.has(this) || on.set(this, new Map()); const g = on.get(this); if (![...g.keys()].some((r) => r.deref() === a[0])) g.set(new WeakRef(a[0]), 1); sum(); return super.observe(...a) } unobserve(el) { const g = on.get(this); if (g) { for (const r of g.keys()) if (r.deref() === el || !r.deref()) g.delete(r); if (!g.size) on.delete(this) } sum(); return super.unobserve(el) } disconnect() { on.delete(this); sum(); return super.disconnect() } }
    const sum = () => { c.live[key] = on.size }
  }
  const add = EventTarget.prototype.addEventListener, del = EventTarget.prototype.removeEventListener
  const held = new Map()
  const kind = (x) => (x === window || x === undefined || x === null ? 'win' : x === document ? 'doc' : null)
  const cap = (o) => (typeof o === 'object' && o ? !!o.capture : !!o)
  const keyOf = new WeakMap(); let n = 0
  const id = (f) => { if (!keyOf.has(f)) keyOf.set(f, ++n); return keyOf.get(f) }
  const upd = () => { c.live.win = 0; c.live.doc = 0; c.names = {}; for (const [k, type] of held.values()) { c.live[k]++; c.names[k + ':' + type] = (c.names[k + ':' + type] || 0) + 1 } }
  EventTarget.prototype.addEventListener = function (type, f, o) { const k = kind(this); if (k && f) { const key = `${k}|${type}|${id(f)}|${cap(o)}`; held.set(key, [k, type]); upd(); if (o && o.signal) add.call(o.signal, 'abort', () => { held.delete(key); upd() }); if (o && o.once) { const g = () => { held.delete(key); upd() }; add.call(this ?? window, type, g, o) } } return add.call(this ?? window, type, f, o) }
  EventTarget.prototype.removeEventListener = function (type, f, o) { const k = kind(this); if (k && f) { held.delete(`${k}|${type}|${id(f)}|${cap(o)}`); upd() } return del.call(this ?? window, type, f, o) }
  add.call(document, 'DOMContentLoaded', () => { new M((l) => { c.mut += l.length; if (window.watching) for (const m of l) { const s = 'mut ' + m.type + ' ' + (m.attributeName || '') + ' ' + (m.target.nodeName + '.' + String(m.target.getAttribute?.('class') || m.target.parentElement?.getAttribute('class') || '').slice(0, 60)); c.who[s] = (c.who[s] || 0) + 1 } }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true }) })
}
exports.tapped = (browser) => { if (browser.tapped) return; browser.tapped = true; const make = browser.newContext.bind(browser); browser.newContext = async (o) => { const x = await make(o); await x.addInitScript(exports.TAP); return x } }
exports.NAMES = ['Testimonial', 'Joystick', 'Poll', 'Masked', 'Flow', 'User', 'Language', 'Flip', 'Json', 'Scroll', 'Apps', 'Address', 'Receipt', 'Keyboard', 'Download']
/** Works for `ms` and says what the page did in that time. */
exports.rest = async (p, ms) => {
  p.cdp ??= await p.context().newCDPSession(p); await p.cdp.send('Performance.enable')
  const task = async () => (await p.cdp.send('Performance.getMetrics')).metrics.find((m) => m.name === 'TaskDuration').value
  await p.evaluate(() => { const c = window.count; c.raf = c.timeouts = c.mut = 0; c.who = {}; window.calls.length = 0; window.watching = true })
  const a = await task(); let req = 0; const f = () => req++; p.on('request', f); await p.waitForTimeout(ms); p.off('request', f)
  const b = await task()
  return p.evaluate((x) => { window.watching = false; const c = window.count; return { ...x, raf: c.raf, timers: c.timeouts, mut: c.mut, calls: window.calls.length, who: Object.entries(c.who).sort((a, b) => b[1] - a[1]).slice(0, 5) } }, { task: Math.round((b - a) * 1000), req })
}
