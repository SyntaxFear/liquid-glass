module.exports = async ({ open, ok, settle }) => {
  const J = (p) => p.evaluate(() => JSON.stringify(window.room) + ' ' + (window.said ?? []).join(' | ') + ' foc=' + (document.activeElement.ariaLabel || document.activeElement.textContent.slice(0, 20)))
  for (const o of [{ theme: 'light', width: 1000, height: 800 }, { theme: 'dark', touch: true, width: 390, height: 800 }]) {
    const p = await open('house/House', { ...o, wait: 300 }); await p.keyboard.press('Tab'); await settle(p, 1200); console.log('early', await J(p))
    const s = (n) => p.getByRole('slider', { name: n }).last()
    if (!o.touch) { for (let i = 0; i < 1; i++) await p.keyboard.press('Space'); await settle(p, 200); console.log('lamp off', await J(p)); await s('Light').focus(); await p.keyboard.press('ArrowUp'); await p.keyboard.press('PageUp'); console.log('keys', await J(p)); await s('Warmth').focus(); await p.keyboard.press('ArrowUp'); console.log(await s('Warmth').getAttribute('aria-valuetext')) }
    await (o.touch ? p.getByRole('button', { name: /Door/ }).tap() : p.getByRole('button', { name: /Door/ }).click()); await settle(p, 1000); console.log('door', await J(p), await p.getByRole('button', { name: /Door/ }).getAttribute('aria-pressed'))
    await p.screenshot({ path: `${process.env.DIR}/h-${o.theme}-1.png` }); const b = p.getByRole('button', { name: 'In a sheet' }); await (o.touch ? b.tap() : b.click()); await settle(p, 1200)
    const x = await p.getByRole('dialog').getByRole('group', { name: 'Hall' }).boundingBox(); console.log(x); const cell = (x.width - 36) / 4; const px = x.x + 2.5 * cell + 24, py = x.y + cell * 1.5
    if (o.touch) { const c = await p.context().newCDPSession(p); const t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await t('touchStart', px, py); for (let i = 1; i < 8; i++) await t('touchMove', px, py - i * 6); await t('touchEnd') } else { await p.mouse.move(px, py); await p.mouse.down(); await p.mouse.move(px, py - 42, { steps: 6 }); await p.mouse.up() }
    await settle(p, 500); ok('sheet still open', await p.getByRole('dialog').count() === 1); console.log('pulled', await J(p)); await p.evaluate(() => window.setRoom((r) => ({ ...r, warm: 18 }))); await settle(p, 900); await p.screenshot({ path: `${process.env.DIR}/h-${o.theme}-2.png` }); await p.keyboard.press('Escape'); await settle(p, 900); console.log('w', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)); await p.done()
  }
}
