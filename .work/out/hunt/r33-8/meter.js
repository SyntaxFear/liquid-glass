(() => {
  const M = (window.M = { raf: 0, timers: new Set(), started: 0, ls: new Map(), obs: new Set(), mut: 0, stacks: {} })
  const note = (k) => { if (!window.TRACE) return; const s = k + ' ' + (new Error().stack.split('\n').slice(3, 7).map((x) => x.trim().replace(/\(http.*?assets\//, '(').slice(0, 70)).join(' < ')); M.stacks[s] = (M.stacks[s] || 0) + 1 }
  const r = requestAnimationFrame; window.requestAnimationFrame = (f) => { M.raf++; note('raf'); return r.call(window, f) }
  const st = setTimeout, ct = clearTimeout, si = setInterval, ci = clearInterval
  window.setTimeout = (f, ms, ...a) => { M.started++; note('timeout ' + ms); const id = st(() => { M.timers.delete(id); typeof f === 'function' && f(...a) }, ms); M.timers.add(id); return id }
  window.clearTimeout = (id) => { M.timers.delete(id); ct(id) }
  window.setInterval = (f, ms, ...a) => { const id = si(() => { M.started++; f(...a) }, ms); M.timers.add(id); return id }
  window.clearInterval = (id) => { M.timers.delete(id); ci(id) }
  const add = EventTarget.prototype.addEventListener, rem = EventTarget.prototype.removeEventListener
  const nm = (t) => t === window ? 'window' : t === document ? 'document' : t === document.documentElement ? 'html' : t === document.body ? 'body' : window.MediaQueryList && t instanceof MediaQueryList ? 'media' : null
  const cap = (o) => !!(typeof o === 'object' ? o?.capture : o)
  const ids = new WeakMap(); let seq = 0; const id = (f) => { if (!f) return 0; if (!ids.has(f)) ids.set(f, ++seq); return ids.get(f) }
  EventTarget.prototype.addEventListener = function (t, f, o) { const n = nm(this ?? window); if (n && f) { const k = `${n} ${t} ${id(f)} ${cap(o)}`; M.ls.set(k, `${n} ${t} ${String(f.name || f).slice(0, 60)}`); if (o && typeof o === 'object') { o.signal?.addEventListener('abort', () => M.ls.delete(k)); if (o.once) add.call(this, t, () => M.ls.delete(k), o) } } return add.call(this, t, f, o) }
  EventTarget.prototype.removeEventListener = function (t, f, o) { const n = nm(this ?? window); if (n && f) M.ls.delete(`${n} ${t} ${id(f)} ${cap(o)}`); return rem.call(this, t, f, o) }
  for (const K of ['ResizeObserver', 'IntersectionObserver', 'MutationObserver']) { const O = window[K]; window[K] = class extends O { observe(...a) { this.n ??= new Set(); this.n.add(a[0]); this.k = K; M.obs.add(this); return super.observe(...a) } unobserve(e) { this.n?.delete(e); if (!this.n?.size) M.obs.delete(this); return super.unobserve(e) } disconnect() { this.n?.clear(); M.obs.delete(this); return super.disconnect() } } }
  document.addEventListener('DOMContentLoaded', () => new (Object.getPrototypeOf(window.MutationObserver))((l) => (M.mut += l.length)).observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true }))
  window.snap = () => ({ ls: [...M.ls.values()].sort(), obs: [...M.obs].map((o) => o.k + ' ' + [...o.n].map((e) => (e.isConnected ? 'in ' : 'OUT ') + (e.tagName || e.nodeName) + '.' + String(e.className || '').slice(0, 30)).slice(0, 3).join('|')), timers: M.timers.size, nodes: document.querySelectorAll('*').length, body: document.body.children.length, inert: document.querySelectorAll('[inert]').length, html: document.documentElement.getAttribute('style') + '|' + document.body.getAttribute('style') + '|' + document.body.className })
})()
