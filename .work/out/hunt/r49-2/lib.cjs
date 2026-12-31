module.exports = (x) => { const { open, settle, ok } = x; const L = {
 V: (o = {}) => ({ nogl: true, touch: true, width: 390, height: 760, ...o }),
 page: async (name, o) => { const p = await open(name.replace(/^a\//, process.env.SLUG + '/'), L.V(o)); const c = await p.context().newCDPSession(p)
  p.t = (type, ...pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : pts.map(([x, y], id) => ({ x, y, id })) })
  p.w = (ms) => p.waitForTimeout(ms)
  p.mid = async (l) => { if (typeof l === 'string') l = p.locator(l).first(); const r = await l.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2, r] }
  p.pt = async (l) => { if (Array.isArray(l)) return l; if (typeof l === 'string') l = p.locator(l).first(); if (!process.env.NOC) await l.evaluate((e) => { const r = e.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight - 110) { e.scrollIntoView({ block: 'center', behavior: 'instant' }); return new Promise((d) => setTimeout(d, 250)) } }); return p.mid(l) }
  // a finger: down, still for ms, up
  p.tap2 = async (l, ms = 60, after = 500) => { const [x, y] = await p.pt(l); await p.t('touchStart', [x, y]); await p.w(ms); await p.t('touchEnd'); await p.w(after) }
  p.drag = async (l, dx, dy, { n = 14, ms = 16, held = 0, rest = 0, after = 600, up = true } = {}) => { const [x, y] = await p.pt(l); await p.t('touchStart', [x, y]); if (held) await p.w(held); for (let i = 1; i <= n; i++) { await p.t('touchMove', [x + dx * i / n, y + dy * i / n]); await p.w(ms) } if (rest) await p.w(rest); if (up) { await p.t('touchEnd'); await p.w(after) } }
  p.flick = (l, dx, dy) => p.drag(l, dx, dy, { n: 5, ms: 12 })
  p.show = async (id, how) => { await p.evaluate(([i, h]) => show(i, h), [id, how]); await p.w(1100) }
  p.shut = () => p.evaluate(() => { const s = shut.join(); shut.length = 0; return s })
  p.log = () => p.evaluate(() => { const s = JSON.stringify(window.L ?? []); window.L = []; return s })
  p.pic = (n) => p.screenshot({ path: `${__dirname}/${n}.png` })
  p.wide = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  p.at = ([x, y]) => p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? e.tagName + ' ' + (e.closest('button,a,[role]')?.textContent || '').slice(0, 40) + ' ' + (e.closest('[aria-label]')?.getAttribute('aria-label') ?? '') : null }, [x, y])
  return p } }; return L }
