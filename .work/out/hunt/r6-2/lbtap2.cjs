const { page } = require('./util.cjs')
module.exports = async ({ browser, url }) => {
 for (const [d, o] of (process.env.NOGL ? [['glass-lightbox-basic', { reducedMotion: 'reduce' }], ['glass-lightbox-basic', {}]] : [['glass-lightbox-basic', { gl: 1 }]])) {
  const p = await page(browser, url, d, { ...o, hasTouch: true, isMobile: true, viewport: { width: 390, height: 780 } }), W = o.gl ? 4000 : 1500, l = []
  p.setDefaultTimeout(20000)
  await p.evaluate(() => { const b = document.createElement('button'); b.textContent = 'PAGE BUTTON'; b.style = 'position:fixed;left:0;right:0;height:44px;z-index:1;background:#fc0;bottom:150px'; b.onclick = () => window.log.push('PAGE BUTTON PRESSED'); document.body.append(b); window.log = []; for (const t of ['pointerdown', 'click']) addEventListener(t, (e) => window.log.push(`${t}@${e.target.tagName}${e.target.closest('[role=dialog]') ? '(pane)' : ''}`), true) })
  const open = () => p.evaluate(() => { const e = document.querySelector('[role=dialog]'); return !!e && !e.hasAttribute('data-ending-style') && !e.hasAttribute('data-closed') && e.checkVisibility() })
  const b = await p.locator('button[aria-haspopup=dialog]:has(img)').first().boundingBox(), q = [b.x + b.width / 2, b.y + b.height / 2]
  await p.touchscreen.tap(...q); await p.waitForTimeout(W); l.push('open ' + await open() + ' ' + await p.log())
  for (let i = 0; i < 4 && await open(); i++) { await p.touchscreen.tap(195, 608); await p.waitForTimeout(700); l.push(`tap ${i + 1} over the page button: ${await p.log()} open=${await open()}`) }
  await p.waitForTimeout(W)
  console.log(d, JSON.stringify(o), '\n  ' + l.join('\n  '), 'thumb y', q[1]); await p.context().close() } }
