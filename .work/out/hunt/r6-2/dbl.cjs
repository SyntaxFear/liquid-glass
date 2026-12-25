const { page } = require('./util.cjs')
module.exports = async ({ browser, url }) => { for (const t of ['CMD', 'DLG', 'DROP', 'CONF', 'MENU']) for (const gap of [60, 160, 260]) {
  const p = await page(browser, url, 'touch', { hasTouch: true, isMobile: true, viewport: { width: 390, height: 780 } }), cdp = await p.context().newCDPSession(p)
  await p.evaluate(() => { window.log = []; addEventListener('click', (e) => window.log.push(`click@${Math.round(e.timeStamp)}`), true) })
  const b = await p.locator(`button[data-t=${t}]`).boundingBox(), q = { x: b.x + b.width / 2, y: b.y + b.height / 2 }, tap = () => { cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [q] }); return cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
  tap(); await new Promise((r) => setTimeout(r, gap)); await tap(); await p.waitForTimeout(1200); console.log(t, gap, await p.says()); await p.context().close() } }
