module.exports = async ({ open, ok, browser }) => {
  const H = require('./h.cjs')('d1'+(process.env.P??''), browser)
  const P=process.env.P; for (const theme of P==='a'?['dark']:P==='b'?['light']:[]) {
    let p = await open('glass-storage-meter-basic', { theme }); await H.shot(p, 'sm ' + theme)
    if (theme === 'dark') { await p.click('text=Delete the videos'); await p.waitForTimeout(150); await H.shot(p, 'mid'); await p.waitForTimeout(900); await H.shot(p, 'after'); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(900); console.log(await H.foc(p)) } await p.close()
    p = await open('glass-storage-meter-seats', { theme }); await H.shot(p, 'seats ' + theme); await p.close()
    p = await open('glass-coupon-basic', { theme }); const b = p.locator('button', { hasText: 'Apply' }).first(); await b.click(); await p.waitForTimeout(400); await H.shot(p, 'applying'); await p.waitForTimeout(1200); await H.shot(p, 'applied'); console.log('focus after', await H.foc(p)); await p.close()
    p = await open('glass-coupon-glass', { theme }); await H.shot(p, 'coupon glass'); await p.close()
    p = await open('glass-treemap-basic', { theme }); await p.mouse.move(330, 300); await p.waitForTimeout(900); await H.shot(p, 'tm hover'); await p.mouse.move(700, 420); await p.waitForTimeout(900); await H.shot(p, 'tm hover2'); await p.close()
    p = await open('glass-treemap-flat', { theme }); await p.click('text=After tidying'); await p.waitForTimeout(250); await H.shot(p, 'flat mid'); await p.waitForTimeout(900); await H.shot(p, 'flat after'); await p.close()
  }
  for (const d of P!=='c'?[]:['glass-storage-meter-basic', 'glass-storage-meter-seats', 'glass-coupon-basic', 'glass-coupon-glass', 'glass-treemap-basic', 'glass-treemap-flat']) {
    const p = await open(d, { phone: true, theme: 'dark', nogl: true }); const t = p.locator('button').first(); if (await t.count()) await t.tap().catch(() => {}); if (/treemap/.test(d)) await p.touchscreen.tap(120, 250); await p.waitForTimeout(1100); await H.shot(p, d.slice(6) + ' phone'); ok('no wider ' + d, (await H.wide(p)) <= 0); 
    // keyboard
    const seq = []; for (let i = 0; i < 6; i++) { await p.keyboard.press('Tab'); seq.push(await H.foc(p)) } console.log(d, seq.join(' > ')); await p.close()
  }
  if (P==='c') { const p = await open('glass-treemap-basic', { theme: 'dark' }); await p.keyboard.press('Tab'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(900); await H.shot(p, 'tm keys'); await p.keyboard.press('End'); await p.waitForTimeout(900); await H.shot(p, 'tm end'); await p.keyboard.press('Escape'); await p.waitForTimeout(900); await H.shot(p, 'tm esc'); await p.close() }
  await H.sheet(6, 330)
}
