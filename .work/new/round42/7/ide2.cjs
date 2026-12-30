module.exports = async ({ open, ok, settle }) => {
  const foc = (p) => p.evaluate(() => { const e = document.activeElement; return e.ariaLabel || e.name || e.textContent.slice(0, 30) || e.tagName })
  for (const o of [{ nogl: true, height: 900 }, { nogl: true, touch: true, width: 390, height: 780 }]) {
    const p = await open('ide/Damage', o); const hit = (l) => (o.touch ? l.tap() : l.click())
    const go = async (r, first) => {
      await hit(r.getByRole('button', { name: 'Send' })); await settle(p, 500); console.log('errors', await r.getByText(/Mark the place|Take one|Paste it/).evaluateAll((x) => new Set(x.map((e) => e.textContent)).size), await foc(p))
      if (first) { await p.evaluate(() => window.photo(true)); await settle(p, 300) }
      const s = r.locator('[role=application]').first(); await s.scrollIntoViewIfNeeded(); const b = await s.boundingBox(); console.log('sheet', Math.round(b.width), Math.round(b.height))
      const y0 = await p.evaluate(() => scrollY)
      if (o.touch) { const c = await p.context().newCDPSession(p); const t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await t('touchStart', b.x + 40, b.y + 40); for (let i = 1; i < 9; i++) await t('touchMove', b.x + 40 + i * 20, b.y + 40 + i * 8); await t('touchEnd') } else { await p.mouse.move(b.x + 40, b.y + 40); await p.mouse.down(); await p.mouse.move(b.x + 200, b.y + 120, { steps: 8 }); await p.mouse.up() }
      ok('the page stands', y0 === await p.evaluate(() => scrollY)); await hit(r.getByRole('button', { name: 'Clear' })); await hit(r.getByRole('button', { name: 'Undo' })); await settle(p, 200)
      await hit(r.getByRole('button', { name: /^Sort/ })); await settle(p, 500); const d = p.getByRole('dialog').last(); if (!o.touch) { await p.keyboard.type('pencil li'); await p.keyboard.press('Enter') } else await d.getByRole('gridcell', { name: /pencil line/i }).tap(); await settle(p, 500); console.log(await r.getByRole('button', { name: /^Sort/ }).getAttribute('aria-label') ?? await foc(p))
      const a = r.locator('textarea').first(); await hit(a); await p.keyboard.type('{"a": [1,'); await p.keyboard.press('Enter'); await p.keyboard.type('2'); console.log(JSON.stringify(await a.inputValue())); await p.keyboard.press('Escape'); await p.keyboard.press('Tab'); console.log('tab', await foc(p))
      await hit(r.getByRole('button', { name: 'Send' })); await settle(p, 600); console.log(await p.locator('[data-out]').innerText()); console.log('left', await r.getByText(/Mark the place|Take one|Paste it/).count())
    }
    await go(p.locator('#page'), true); await hit(p.getByRole('button', { name: 'Another' })); await settle(p, 700); await go(p.locator('#dialog')); await hit(p.locator('#dialog').getByText('Start again')); await settle(p, 400); console.log('reset', await p.locator('#dialog textarea').first().inputValue() === '', await p.locator('#dialog [role=application] path').count(), 'page keeps', await p.locator('#page textarea').first().inputValue() !== ''); console.log('w', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)); await p.done()
  }
}
