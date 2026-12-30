// What a page does while nobody touches it. `wrap(browser)` before open(); then `await reset(p)`, wait, `await read(p)`.
const code = () => {
  const c = (window.C = { raf: 0, rafBy: {}, timers: 0, timerBy: {}, muts: 0, mutBy: {}, live: { raf: new Set(), timer: new Map(), on: new Map(), obs: new Map() } })
  const where = () => (new Error().stack ?? '').split('\n').slice(3, 6).map((l) => l.trim().replace(/\(?https?:.*?:(\d+):\d+\)?/, '$1').replace(/^at /, '')).join(' < ')
  const [r, x] = [requestAnimationFrame.bind(window), cancelAnimationFrame.bind(window)]
  window.requestAnimationFrame = (f) => { c.raf++; const by = where(); c.rafBy[by] = (c.rafBy[by] ?? 0) + 1; const id = r((t) => { c.live.raf.delete(id); f(t) }); c.live.raf.add(id); return id }
  window.cancelAnimationFrame = (id) => { c.live.raf.delete(id); x(id) }
  for (const [set, clear, once] of [['setTimeout', 'clearTimeout', 1], ['setInterval', 'clearInterval', 0]]) {
    const [s, k] = [window[set].bind(window), window[clear].bind(window)]
    window[set] = (f, ms, ...a) => { const by = `${set} ${ms} ${where()}`; const run = (...b) => { c.timers++; c.timerBy[by] = (c.timerBy[by] ?? 0) + 1; if (once) c.live.timer.delete(id); return typeof f === 'function' ? f(...b) : undefined }; const id = s(run, ms, ...a); c.live.timer.set(id, by); return id }
    window[clear] = (id) => { c.live.timer.delete(id); k(id) }
  }
  const name = (t) => (t === window ? 'window' : t === document ? 'document' : t === visualViewport ? 'viewport' : t instanceof MediaQueryList ? 'media' : t === document.body ? 'body' : t === document.documentElement ? 'html' : '')
  const seen = new WeakMap()
  const [add, rem] = [EventTarget.prototype.addEventListener, EventTarget.prototype.removeEventListener]
  const key = (t, type, f, o) => { if (!f) return; let m = seen.get(f); if (!m) seen.set(f, (m = new Map())); const k = `${name(t)} ${type} ${!!(typeof o === 'object' ? o?.capture : o)}`; return [m, k] }
  EventTarget.prototype.addEventListener = function (type, f, o) { const n = name(this); if (n && f) { const [m, k] = key(this, type, f, o); if (!m.has(k)) { m.set(k, 1); c.live.on.set(k, (c.live.on.get(k) ?? 0) + 1); const gone = () => { if (m.delete(k)) c.live.on.set(k, c.live.on.get(k) - 1) }; if (o?.signal) add.call(o.signal, 'abort', gone); m.gone = gone; if (o?.once) add.call(this, type, gone, o) } } return add.call(this, type, f, o) }
  EventTarget.prototype.removeEventListener = function (type, f, o) { const n = name(this); if (n && f) { const [m, k] = key(this, type, f, o); if (m.delete(k)) c.live.on.set(k, c.live.on.get(k) - 1) } return rem.call(this, type, f, o) }
  for (const n of ['ResizeObserver', 'MutationObserver', 'IntersectionObserver']) {
    const O = window[n]
    window[n] = class extends O { constructor(...a) { super(...a) } observe(...a) { if (!this.own) c.live.obs.set(this, n + ' ' + where()); return super.observe(...a) } disconnect() { c.live.obs.delete(this); return super.disconnect() } }
  }
  addEventListener('DOMContentLoaded', () => { const m = new MutationObserver((all) => { for (const { type, attributeName, target } of all) { if (target.nodeType === 1 && target.hasAttribute?.('data-n') && attributeName === 'data-n') continue; c.muts++; const by = `${type} ${attributeName ?? ''} ${target.nodeName}.${String(target.className?.baseVal ?? target.className ?? '').slice(0, 50)}`; c.mutBy[by] = (c.mutBy[by] ?? 0) + 1 } }); m.own = 1; m.observe(document, { subtree: true, childList: true, attributes: true, characterData: true }) })
}
const top = (o, n = 3) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${v}x ${k}`).join(' | ')
exports.wrap = (browser) => { const make = browser.newContext.bind(browser); browser.newContext = async (o) => { const c = await make(o); await c.addInitScript(code); return c } }
exports.reset = async (p) => { p.cdp ??= await p.context().newCDPSession(p); await p.cdp.send('Performance.enable').catch(() => {}); p.req = 0; if (!p.reqs) { p.reqs = 1; p.on('request', (r) => r.url().startsWith('data:') || p.req++) } await p.evaluate(() => { Object.assign(C, { raf: 0, rafBy: {}, timers: 0, timerBy: {}, muts: 0, mutBy: {} }); window.log = [] }); p.t0 = await task(p) }
const task = async (p) => (await p.cdp.send('Performance.getMetrics')).metrics.find((m) => m.name === 'TaskDuration').value
exports.read = async (p) => { const t = await task(p); const c = await p.evaluate(() => ({ raf: C.raf, rafBy: C.rafBy, timers: C.timers, timerBy: C.timerBy, muts: C.muts, mutBy: C.mutBy, log: window.log ?? [] })); return { ...c, ms: Math.round((t - p.t0) * 1000), req: p.req, by: [top(c.rafBy), top(c.timerBy), top(c.mutBy)] } }
exports.live = (p) => p.evaluate(() => ({ raf: C.live.raf.size, timers: [...C.live.timer.values()], on: Object.fromEntries([...C.live.on].filter(([, n]) => n)), obs: [...C.live.obs.values()], nodes: document.querySelectorAll('*').length, scroll: scrollY, inert: document.querySelectorAll('[inert]').length, body: document.body.getAttribute('style') ?? '', html: document.documentElement.getAttribute('style') ?? '' }))
