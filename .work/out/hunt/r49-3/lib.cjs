const path = require('path')
module.exports = ({ open, ok, settle }) => {
  const L = { settle, ok }
  /** a phone with `id` shown in `how`, brought to the middle of the window */
  L.phone = async (id, how = 'Page', o = {}) => {
    const p = await open('a/All', { nogl: true, touch: true, width: 390, height: 760, ...o }); p.cdp = await p.context().newCDPSession(p)
    await p.evaluate(([i, h]) => window.show(i, h), [id, how]); await p.waitForSelector('[data-inside] *'); await settle(p, how === 'Page' ? 500 : 1100)
    if (how === 'Page') { await L.mid(p, p.locator('[data-inside]')); }
    p.where = `${id} ${how}`; return p
  }
  L.mid = async (p, l) => { await l.first().evaluate((e) => { const b = e.getBoundingClientRect(); const h = innerHeight; window.scrollBy(0, b.height > h - 200 ? b.top - 90 : b.top + b.height / 2 - h / 2) }); await settle(p, 400) }
  L.T = (p, type, ...pts) => p.cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' || type === 'touchCancel' ? [] : pts.map(([x, y], id) => ({ x, y, id })) })
  L.at = async (p, l) => { if (Array.isArray(l)) return l; const b = await l.first().boundingBox(); if (!b) throw new Error('no box ' + p.where + ' ' + l); return [b.x + b.width / 2, b.y + b.height / 2] }
  L.press = async (p, l, ms = 70, after = 350) => { const a = await L.at(p, l); await L.T(p, 'touchStart', a); await settle(p, ms); await L.T(p, 'touchEnd'); await settle(p, after) }
  L.drag = async (p, l, dx, dy = 0, { n = 12, step = 16, hold = 0, rest = 0, up = true, after = 500 } = {}) => { const [x, y] = await L.at(p, l); await L.T(p, 'touchStart', [x, y]); await settle(p, hold); for (let i = 1; i <= n; i++) { await L.T(p, 'touchMove', [x + dx * i / n, y + dy * i / n]); await settle(p, step) } await settle(p, rest); if (up) { await L.T(p, 'touchEnd'); await settle(p, after) } }
  L.heard = (p) => p.evaluate(() => { const h = window.heard; window.heard = []; return h })
  L.shut = (p) => p.evaluate(() => window.shut.splice(0).join())
  L.state = (p) => p.evaluate(() => { const h = document.querySelector('[data-inside]'), b = h?.getBoundingClientRect(), wide = document.documentElement.scrollWidth, box = h?.closest('[role=dialog]'); return { shut: window.shut.join(), inside: !!h, scroll: Math.round(scrollY), wide, vw: innerWidth, vv: visualViewport.width, scale: visualViewport.scale, box: box && (({ x, y, width, height }) => [x, y, width, height].map(Math.round).join())(box.getBoundingClientRect()), b: b && [b.x, b.y, b.width, b.height].map(Math.round).join() } })
  /** what lies under the finger in the middle of each control: is it the control itself? */
  L.covered = (p, sel = 'button,a,input,textarea,[role=slider],[role=option]') => p.evaluate((sel) => [...document.querySelectorAll('[data-inside]')].flatMap((r) => [...r.querySelectorAll(sel)]).filter((e) => { const b = e.getBoundingClientRect(); return b.width > 4 && b.height > 4 && getComputedStyle(e).pointerEvents !== 'none' && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) }).map((e) => { const b = e.getBoundingClientRect(); const h = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2); const n = (e.getAttribute('aria-label') || e.innerText || e.tagName).slice(0, 24).replace(/\n/g, '/'); return { n, w: Math.round(b.width), h: Math.round(b.height), on: h && (e.contains(h) || h.contains(e)) ? 1 : (h ? h.tagName + '.' + String(h.className.baseVal ?? h.className).slice(0, 30) : 'off'), out: b.right > innerWidth + 1 || b.x < -1 } }), sel)
  L.shot = (p, n) => p.screenshot({ path: path.join(__dirname, 'pic', n + '.png') })
  L.turn = async (p, w = 760, h = 390) => { await p.setViewportSize({ width: w, height: h }); await settle(p, 700) }
  L.done = async (p) => { await p.done() }
  /** a drag up that begins on l: the page scrolls and nothing is told */
  L.scrolls = async (p, l, name) => { await L.heard(p); const a = await p.evaluate(() => scrollY); await L.drag(p, l, 0, -140, { after: 700 }); const b = await p.evaluate(() => scrollY), h = await L.heard(p); ok(`${p.where}: page scrolls with the finger on ${name}`, b - a > 60, `${a} -> ${b} ${JSON.stringify(h)}`); await p.evaluate((y) => scrollTo(0, y), a); await settle(p, 300); return h }
  return L
}
