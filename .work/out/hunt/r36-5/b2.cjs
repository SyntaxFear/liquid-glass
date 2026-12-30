module.exports = async ({ open, ok }) => {
  const logs = (p) => p.evaluate(() => { const l = window.log ?? []; window.log = []; return JSON.stringify(l) }), W = (p, t = 600) => p.waitForTimeout(t), D = (p) => p.locator('[role=dialog]').count(), alt = (p) => p.locator('[role=dialog] img[alt]:not([alt=""])').evaluateAll((l) => l.map((i) => i.alt).join())
  for (const touch of [false, true]) {
    const p = await open('b2/Story', { nogl: true, touch, width: touch ? 390 : 1000 })
    const nino = p.getByRole('button', { name: /Nino/ }).first()
    if (touch) { await nino.tap(); await nino.tap({ force: true, timeout: 300 }).catch(() => {}) } else await nino.dblclick(); await W(p, 900); console.log('double on Nino', touch, await D(p), await alt(p), await logs(p)); if (await D(p)) await p.keyboard.press('Escape'); await W(p); await logs(p)
    const b = await nino.boundingBox(), x = b.x + 20, y = b.y + 20
    for (const gap of [60, 150, 300]) { if (touch) { await p.touchscreen.tap(x, y); await W(p, gap); await p.touchscreen.tap(x, y) } else { await p.mouse.click(x, y); await W(p, gap); await p.mouse.click(x, y) } await W(p, 900); console.log('two presses', gap, await D(p), await alt(p), await logs(p)); if (await D(p)) await p.keyboard.press('Escape'); await W(p); await logs(p) }
    for (let i = 0; i < 2; i++) { await nino.click(); await W(p, 700); console.log('open', i, await alt(p), await logs(p)); await p.keyboard.press('ArrowRight'); await W(p, 300); await p.keyboard.press('ArrowRight'); await W(p, 300); console.log(await alt(p)); await p.keyboard.press('ArrowRight'); await W(p, 800); console.log('end', await D(p), await logs(p), await p.evaluate(() => document.activeElement.innerText)) }
    if (!touch) { await nino.focus(); await p.keyboard.down('Enter'); for (let i = 0; i < 6; i++) { await W(p, 40); await p.keyboard.down('Enter') } await p.keyboard.up('Enter'); await W(p, 800); console.log('Enter held', await D(p), await alt(p), await logs(p)); await p.keyboard.press('Escape'); await W(p)
      await p.evaluate(() => S.setHere(false)); await W(p, 100); await p.evaluate(() => S.setHere(true)); await W(p); console.log('names', await p.getByRole('button').evaluateAll((l) => l.map((b) => b.getAttribute('aria-label') || b.innerText).join('|')))
      await nino.click(); await W(p); await p.evaluate(() => S.setPs([])); await W(p, 800); console.log('all gone', await D(p), await logs(p), await p.locator('main.p-6').innerText()); await p.evaluate(() => S.setPs(S.P)); await W(p, 800); console.log('come', await D(p), await p.locator('main.p-6').innerText()) }
    await p.done()
  }
  const p = await open('b2/Kept', { nogl: true }); for (let i = 0; i < 3; i++) { await p.getByText('Look').click(); await W(p); console.log('kept', await alt(p)); await p.keyboard.press('ArrowRight'); await W(p, 400); await p.keyboard.press('Escape'); await W(p) } console.log(await logs(p)); await p.done()
}
