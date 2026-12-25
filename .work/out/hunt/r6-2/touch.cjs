const { page } = require('./util.cjs')
module.exports = async ({ browser, url }) => {
 const gl = !!process.env.GL, W = gl ? 2500 : 700
 const T = (process.env.T || 'MENU,DROP,DROP2,POP,DLG,CONF,CONF2,SEL,DATE,CMD,pic,row').split(','), G = (process.env.G || 'tap,dbl,slowdbl,long,slide,scroll,hscroll').split(',')
 const sel = (t) => t === 'pic' ? '[data-pics] button' : t === 'row' ? '[data-row]' : `[data-t=${t}] button, button[data-t=${t}]`
 const jobs = T.flatMap((t) => G.map((g) => [t, g])), res = {}; let i = 0
 await Promise.all(Array.from({ length: gl ? 1 : 4 }, async () => { while (i < jobs.length) { const [t, g] = jobs[i++]
  const p = await page(browser, url, gl ? 'touchgl' : 'touch', { gl, hasTouch: true, isMobile: true, viewport: { width: 390, height: 780 }, deviceScaleFactor: gl ? 1 : 2, ...(process.env.DIRR ? {} : {}) })
  p.setDefaultTimeout(40000); const cdp = await p.context().newCDPSession(p), ev = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }), w = (ms) => p.waitForTimeout(ms)
  const el = p.locator(sel(t)).first(); await el.scrollIntoViewIfNeeded(); await w(200); const b = await el.boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2
  await p.evaluate(() => { window.log = []; addEventListener('contextmenu', () => window.log.push('ctxevent'), true) })
  const l = [], say = async (n) => { const s = await p.st(); l.push(`${n}: ${s.open} f=${s.f} [${s.log}] y=${await p.evaluate(() => Math.round(scrollY))}`) }
  const tap = () => p.touchscreen.tap(x, y)
  try {
  if (g === 'tap') { await tap(); await w(W); await say('open'); await p.touchscreen.tap(385, 775); await w(W); await say('away'); await tap(); await w(W); await say('again'); await p.touchscreen.tap(385, 775); await w(W); await say('away') }
  if (g === 'dbl') { await tap(); await w(90); await tap(); await w(W); await say('dbl') }
  if (g === 'slowdbl') { await tap(); await w(330); await tap(); await w(W); await say('330ms') }
  if (g === 'long') { await ev('touchStart', x, y); await w(900); await say('held'); await ev('touchEnd'); await w(W); await say('let go') }
  if (g === 'slide') { await ev('touchStart', x, y); await w(gl ? 1500 : 700); const o = p.locator('[role=menuitem],[role=option]').nth(1); const r = await o.boundingBox({ timeout: 300 }).catch(() => null); const to = r ? [r.x + 30, r.y + r.height / 2] : [x, y + 90]; for (let k = 1; k <= 8; k++) { await ev('touchMove', x + (to[0] - x) * k / 8, y + (to[1] - y) * k / 8); await w(20) } await say('moved'); await ev('touchEnd'); await w(W); await say('let go') }
  if (g === 'scroll') { await ev('touchStart', x, y); for (let k = 1; k <= 10; k++) { await ev('touchMove', x, y - k * 12); await w(16) } await say('scrolls'); await ev('touchEnd'); await w(W); await say('end') }
  if (g === 'hscroll') { await ev('touchStart', x, y); await w(60); for (let k = 1; k <= 6; k++) { await ev('touchMove', x - k * 10, y); await w(16) } await ev('touchEnd'); await w(W); await say('end') }
  } catch (e) { l.push('!' + e.message.slice(0, 100)) }
  console.log(`${t}/${g} ${l.join(' | ')}${p.errs.length ? ' ERR ' + p.errs.join(';').slice(0, 200) : ''}`); await p.context().close() } }))
}
