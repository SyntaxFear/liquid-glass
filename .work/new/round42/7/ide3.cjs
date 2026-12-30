module.exports = async ({ open, ok, settle }) => {
  for (const o of [{ nogl: true, height: 900 }, { nogl: true, touch: true, width: 390, height: 780 }]) {
    const p = await open('ide/Damage', o); const hit = (l) => (o.touch ? l.tap() : l.click()), r = p.locator('#page')
    const left = () => r.getByText(/Mark the place|Take one|Paste it/).evaluateAll((x) => x.map((e) => `${e.tagName}.${e.checkVisibility({ opacityProperty: true })}:${e.textContent}`))
    await hit(r.getByRole('button', { name: 'Send' })); await settle(p, 500); console.log(await left())
    const s = r.locator('[role=application]').first(); await s.scrollIntoViewIfNeeded(); const b = await s.boundingBox()
    if (o.touch) { const c = await p.context().newCDPSession(p); const t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await t('touchStart', b.x + 40, b.y + 40); for (let i = 1; i < 9; i++) await t('touchMove', b.x + 40 + i * 20, b.y + 40 + i * 8); await t('touchEnd') } else { await p.mouse.move(b.x + 40, b.y + 40); await p.mouse.down(); await p.mouse.move(b.x + 200, b.y + 120, { steps: 8 }); await p.mouse.up() }
    await settle(p, 500); console.log('drawn', await s.locator('path').count(), await left()); await p.screenshot({ path: `${process.env.DIR}/d-${o.width ?? 0}.png` })
    await hit(r.getByRole('button', { name: 'Clear' })); await settle(p, 300); console.log('clear', await s.locator('path').count(), await left()); await hit(r.getByRole('button', { name: 'Undo' })); await settle(p, 500); console.log('undo', await s.locator('path').count(), await left())
    await hit(r.getByRole('button', { name: /^Sort/ })); await settle(p, 600); if (o.touch) await p.getByRole('gridcell', { name: /pencil line/i }).tap(); else { await p.keyboard.type('pencil'); await p.keyboard.press('Enter') } await settle(p, 500); await r.locator('textarea').first().fill('1'); await settle(p, 400); console.log('all', await left())
    await hit(r.getByRole('button', { name: 'Send' })); await settle(p, 700); console.log((await p.locator('[data-out]').innerText()).slice(0, 90), await left()); await p.screenshot({ path: `${process.env.DIR}/e-${o.width ?? 0}.png` }); await p.done()
  }
}
