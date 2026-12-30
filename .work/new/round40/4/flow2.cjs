module.exports = async ({ open, settle }) => {
  const scr = (g, b, n) => g.screenshot({ path: __dirname + `/x/f-${n}.png`, clip: { x: 0, y: b.y - 14, width: 390, height: 110 } })
  { const g = await open('flow2/Ends', { width: 390, height: 700, theme: 'dark', touch: true, wait: 2000 }); const b = await g.locator('#h').boundingBox(); const c = await g.context().newCDPSession(g), t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  await scr(g, b, 'a-rest'); await g.touchscreen.tap(90, b.y + 40); await settle(g, 1200); await scr(g, b, 'b-first'); await g.touchscreen.tap(200, 660); await settle(g, 500)
  for (let r = 0; r < 4; r++) { await t('touchStart', 340, b.y + 40); for (let i = 1; i < 8; i++) { await t('touchMove', 340 - i * 40, b.y + 40); await settle(g, 12) } await t('touchEnd'); await settle(g, 200) } await settle(g, 1500); await scr(g, b, 'c-scrolled'); await g.touchscreen.tap(300, b.y + 40); await settle(g, 1200); await scr(g, b, 'd-last'); await settle(g, 3000); await scr(g, b, 'e-last-later')
  await g.evaluate(() => window.dispatchEvent(new Event('resize'))); await settle(g, 1200); await scr(g, b, 'f-resize'); await g.done() }
  { const g = await open('flow2/Ends', { width: 390, height: 700, theme: 'light', wait: 2000 }); const b = await g.locator('#h').boundingBox(); await g.locator('#h [role=slider]').focus(); await g.keyboard.press('End'); await settle(g, 2000); await scr(g, b, 'g-key-light'); await g.done() }
}
