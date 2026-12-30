// Shared: draws counted, the page's parts read, and the screen used against the same one freshly loaded.
const path = require('path'), fs = require('fs'), D = path.join(__dirname, 'pics'); fs.mkdirSync(D, { recursive: true })
exports.D = D
const count = () => { window.draws = 0; const C = WebGL2RenderingContext.prototype; for (const k of ['drawArrays', 'drawElements']) { const f = C[k]; C[k] = function (...a) { window.draws++; return f.apply(this, a) } } }
const T0 = Date.now(); exports.t = (n) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', n)
exports.count = (p) => p.evaluate(count)
exports.draws = async (p, ms = 2000) => { await p.evaluate(() => { window.draws = 0 }); await p.waitForTimeout(ms); return p.evaluate(() => window.draws) }
exports.rest = async (p, most = 22000) => { let calm = 0; for (let t = 0; t < most && calm < 2; t += 400) { calm = (await exports.draws(p, 400)) ? 0 : calm + 1 } return calm >= 2 }
exports.boxes = (p) => p.evaluate(() => [...document.querySelectorAll('#root *, body > :not(#root) *')].filter((e) => !(e instanceof SVGElement && !(e instanceof SVGSVGElement)) && e.checkVisibility({ opacityProperty: true, visibilityProperty: true })).map((e) => { const r = e.getBoundingClientRect(); const own = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data.trim()).join(' ').trim(); return { k: e.tagName.toLowerCase() + (e.getAttribute('role') ? `[${e.getAttribute('role')}]` : '') + (e.getAttribute('aria-label') ? `"${e.getAttribute('aria-label')}"` : ''), t: own, s: ['aria-pressed', 'aria-selected', 'aria-checked', 'aria-expanded', 'aria-disabled', 'aria-valuenow', 'aria-valuetext'].filter((a) => e.hasAttribute(a)).map((a) => a + '=' + e.getAttribute(a)).join(), b: [r.x, r.y, r.width, r.height].map((n) => Math.round(n)) } }).filter((x) => x.b[2] > 2 && x.b[3] > 2 && (x.t || x.s || /button|canvas|input|\[/.test(x.k))))
/** The screen as used (parked: no pointer, no focus), and loaded anew with the same state. */
exports.fresh = async (p, ok, name) => {
  await p.mouse.move(1, 1); await p.evaluate(() => { document.activeElement?.blur?.() }); await p.waitForTimeout(600); const restful = await exports.rest(p)
  exports.t('rest'); ok(`${name}: comes to rest`, restful)
  const top = await p.evaluate(() => scrollY), a = await exports.boxes(p); await p.screenshot({ path: path.join(D, name + '.L.png') })
  const state = { top, a, store: await p.evaluate(() => ({ ...localStorage })), url: p.url(), view: p.viewportSize() }; fs.writeFileSync(path.join(D, name + '.json'), JSON.stringify(state))
  if (process.env.LATER) return
  await p.reload(); return exports.anew(p, ok, name, state)
}
/** The second half: this page, loaded with that state, against what was written down. */
exports.anew = async (p, ok, name, { top, a }) => {
  await p.waitForTimeout(1500); await exports.count(p); await p.mouse.move(1, 1); await p.evaluate((y) => scrollTo(0, y), top); await p.waitForTimeout(700); await exports.rest(p)
  const b = await exports.boxes(p); await p.screenshot({ path: path.join(D, name + '.F.png') })
  // (A word that changed stays in letters, a plain one is whole: texts are compared by the picture.)
  const skip = (x) => x.k === 'span' && x.t.length < 2, key = (x) => JSON.stringify([x.k, x.t, x.s]), out = [], rest = b.filter((x) => !skip(x))
  for (const x of a.filter((x) => !skip(x))) { const i = rest.findIndex((y) => key(y) === key(x) && y.b.every((n, j) => Math.abs(n - x.b[j]) <= 1)); if (i < 0) out.push('used ' + key(x) + x.b); else rest.splice(i, 1) }
  out.push(...rest.map((x) => 'fresh ' + key(x) + x.b))
  ok(`${name}: used and fresh are alike`, !out.length, out.slice(0, 14).join('\n   ')); return out
}
/** Takes a place off World Clock: by the menu, or on a phone by a swipe over the row and its red button. */
exports.gone = async (p, name, phone) => {
  if (!phone) { await p.getByRole('button', { name: new RegExp(`More.*${name}`) }).click(); await p.waitForTimeout(700); await p.getByRole('menuitem', { name: 'Remove' }).click(); return }
  const r = await p.getByRole('listitem').filter({ hasText: name }).first().boundingBox(), c = await p.context().newCDPSession(p), y = r.y + r.height / 2, x = r.x + r.width - 40
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); for (let i = 1; i <= 8; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x - i * 14, y }] }); await p.waitForTimeout(30) }
  await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(700); await p.screenshot({ path: exports.D + '/swipe.png' })
  const red = p.getByRole('button', { name: /Remove/ }).first(); if (await red.count()) await red.tap()
}
