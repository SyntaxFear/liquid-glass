const { page } = require('./util.cjs')
module.exports = async ({ browser, url }) => {
 for (const [d, o] of [['touch', {}], ['touch', { gl: 1 }], ['touch', { reducedMotion: 'reduce' }], ['glass-lightbox-basic', {}], ['glass-lightbox-basic', { gl: 1 }]]) {
  const p = await page(browser, url, d, { ...o, hasTouch: true, isMobile: true, viewport: { width: 390, height: 780 } }), W = o.gl ? 5000 : 2000, l = []
  p.setDefaultTimeout(20000)
  await p.evaluate(() => { const S = 'position:fixed;left:0;right:0;height:44px;z-index:1;background:#fc0', b = document.createElement('button'); b.textContent = 'PAGE BUTTON'; b.style = S + ';bottom:150px'; b.onclick = () => window.log.push('PAGE BUTTON PRESSED'); document.body.append(b); window.log = []; for (const t of ['pointerdown', 'pointerup', 'touchend', 'mousedown', 'click']) addEventListener(t, (e) => window.log.push(`${t}@${e.target.tagName}${e.target.closest('[role=dialog]') ? '(pane)' : ''}`), true); const s = document.querySelector('[data-stage] button[aria-haspopup=dialog]') })
  const pics = p.locator('button[aria-haspopup=dialog]:has(img)'), open = () => p.evaluate(() => { const e = document.querySelector('[aria-label=Pictures],[role=dialog]'); return !!e && !e.hasAttribute('data-ending-style') && e.checkVisibility() })
  const b = await pics.first().boundingBox(); await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(W); l.push('open ' + await open()); await p.evaluate(() => { window.log = [] })
  if (d !== 'touch') await p.screenshot({ path: `${__dirname}/lb-${o.gl ? 'gl' : 'nogl'}-open.png` })
  await p.touchscreen.tap(195, 780 - 150 - 22); await p.waitForTimeout(W); l.push('tap over page button: open=' + await open() + ' ' + await p.log())
  await p.keyboard.press('Escape'); await p.waitForTimeout(W)
  const b2 = await pics.first().boundingBox(), q = [b2.x + b2.width / 2, b2.y + b2.height / 2]; await p.touchscreen.tap(...q); await p.waitForTimeout(W); await p.evaluate(() => { window.log = [] }); await p.touchscreen.tap(...q); await p.waitForTimeout(W); l.push(`tap where the thumb is (y ${Math.round(q[1])}): open=${await open()} ${await p.log()}`)
  console.log(d, JSON.stringify(o), '\n  ' + l.join('\n  ')); await p.context().close() } }
