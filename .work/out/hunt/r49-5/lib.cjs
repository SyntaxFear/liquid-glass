module.exports = ({ open, ok, settle }) => {
  const L = { log: (...a) => console.log('  ·', ...a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x)))) }
  L.app = async (id, how = '', o = {}) => {
    const p = await open('phone/App', { nogl: true, touch: true, width: 390, height: 760, wait: 500, ...o }); p.setDefaultTimeout(+process.env.WAIT || 8000)
    const c = await p.context().newCDPSession(p), T = (type, pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y })) })
    const at = async (l) => { const b = await (typeof l === 'string' ? p.locator(l).first() : l).boundingBox(); if (!b) throw new Error('no box ' + l); return [b.x + b.width / 2, b.y + b.height / 2, b] }
    const f = {
      p, c, T, at, s: (ms) => settle(p, ms),
      tap: async (l, ms = 500) => { const [x, y] = Array.isArray(l) ? l : await at(l); await T('touchStart', [[x, y]]); await settle(p, 60); await T('touchEnd', []); await settle(p, ms) },
      hold: async (l, ms = 600, after = 500) => { const [x, y] = Array.isArray(l) ? l : await at(l); await T('touchStart', [[x, y]]); await settle(p, ms); await T('touchEnd', []); await settle(p, after) },
      drag: async (l, dx, dy, { n = 12, gap = 25, rest = 0, after = 600, up = true, wait = 30 } = {}) => { const [x, y] = Array.isArray(l) ? l : await at(l); await T('touchStart', [[x, y]]); await settle(p, wait); for (let i = 1; i <= n; i++) { await T('touchMove', [[x + (dx * i) / n, y + (dy * i) / n]]); await settle(p, gap) } if (rest) await settle(p, rest); if (up) { await T('touchEnd', []); await settle(p, after) } },
      told: () => p.evaluate(() => told.splice(0)), clicks: () => p.evaluate(() => clicks.splice(0)),
      y: () => p.evaluate(() => Math.round(scrollY)), wide: () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      body: () => p.evaluate(() => { let e = document.querySelector('[data-inside]'); while (e && !(e.scrollHeight > e.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; return e ? [e === document.documentElement ? 'page' : 'box', Math.round(e.scrollTop), e.scrollHeight, e.clientHeight] : null }),
      seen: (l) => (typeof l === 'string' ? p.locator(l).first() : l).evaluate((e) => { const r = e.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, h = document.elementFromPoint(x, y); return { r: [r.x, r.y, r.width, r.height].map(Math.round), hit: !!h && (e.contains(h) || h.contains(e)), over: h ? h.tagName + '.' + String(h.className.baseVal ?? h.className).slice(0, 40) : null } }),
      act: () => p.evaluate(() => { const e = document.activeElement; return `${e.tagName}|${e.getAttribute('role') ?? ''}|${(e.getAttribute('aria-label') ?? e.textContent ?? '').slice(0, 30)}` }),
      shot: (n) => p.screenshot({ path: __dirname + '/' + n + '.png' }),
      snap: (sel) => p.locator(sel).first().ariaSnapshot(), done: () => p.done(),
    }
    f.tapAll = async (l, ms) => { await (typeof l === 'string' ? p.locator(l).first() : l).scrollIntoViewIfNeeded(); return f.tap(l, ms) }
    if (id) { await p.evaluate(([i, h]) => show(i, h), [id, how]); await settle(p, how ? 1300 : 700); if (!how) await p.evaluate(() => { const e = document.querySelector('[data-inside]'), r = e.getBoundingClientRect(); scrollTo(0, scrollY + r.y - 110) }); await settle(p, 300) }
    return f
  }
  return L
}
