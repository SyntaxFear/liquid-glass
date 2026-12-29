const D = __dirname, W = process.env.W || 'mouse'
module.exports = async ({ open, ok, settle }) => {
  const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? `${a.tagName} ${a.getAttribute('aria-label') || a.textContent.slice(0, 40)}` : 'none' })
  const wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  if (W === 'look') {
    for (const [theme, width, height] of [['light', 1280, 900], ['dark', 390, 844]]) {
      const p = await open('shop/Shop', { theme, width, height, timeout: 60000 })
      await settle(p, 1500); await p.screenshot({ path: `${D}/shop-${theme}-1.png` })
      await p.getByRole('button', { name: 'Add to cart' }).first().click(); await settle(p, 900)
      const m = p.locator('main img').first(); const b = await m.boundingBox(); if (width > 1000) { await p.mouse.move(b.x + 100, b.y + 100); await p.mouse.move(b.x + 160, b.y + 140, { steps: 4 }) } await settle(p, 900)
      await p.screenshot({ path: `${D}/shop-${theme}-2.png` })
      await p.getByRole('button', { name: /^Cart/ }).click(); await settle(p, 1500); await p.screenshot({ path: `${D}/shop-${theme}-3.png` })
      await p.keyboard.press('Escape'); await settle(p, 700); await p.evaluate(() => scrollTo(0, 1e6)); await settle(p, 1200); await p.screenshot({ path: `${D}/shop-${theme}-4.png` })
      ok(theme + ' no wider', await wide(p) <= 0, await wide(p)); await p.done()
    }
    return
  }
  const touch = W === 'touch', p = await open('shop/Shop', { nogl: true, width: touch ? 390 : 1280, height: touch ? 844 : 900, touch, timeout: 20000 })
  const press = async (l) => touch ? l.tap() : l.click()
  if (W !== 'keys') {
    await press(p.getByRole('button', { name: 'Add to cart' }).first()); await settle(p, 500)
    await press(p.getByRole('tab', { name: 'lamp' }).or(p.getByText('lamp', { exact: true })).first()); await settle(p, 400)
    ok('the picture is the lamp', await p.locator('img[alt="Reading lamp"]').count() > 0)
    await press(p.getByRole('button', { name: 'Add to cart' }).first()); await settle(p, 500)
    await press(p.getByRole('button', { name: 'Notifications' }).first()); await settle(p, 700)
    ok('bell holds two', await p.getByRole('dialog').getByText('is in your cart').count() === 2, await p.getByRole('dialog').innerText())
    await p.keyboard.press('Escape'); await settle(p, 500)
    await press(p.getByRole('button', { name: /^Cart/ })); await settle(p, 900)
    const s = p.getByRole('dialog', { name: 'Cart' })
    const plus = s.getByRole('button', { name: /Increase|Increment|More|plus/i }).first(); console.log('plus', await plus.getAttribute('aria-label'))
    for (let i = 0; i < 4; i++) await press(plus); await settle(p, 900)
    ok('mug is 5', (await p.evaluate(() => items.find((i) => i.id === 'mug').quantity)) === 5, await p.evaluate(() => JSON.stringify([items.map((i) => [i.id, i.quantity]), q])))
    await press(s.getByRole('button', { name: 'Remove Reading lamp' })); await settle(p, 1100)
    ok('lamp gone', await s.getByText('Reading lamp').count() === 0); console.log('focus after bin:', await act(p))
    await p.keyboard.press('Escape'); await settle(p, 600); ok('sheet shut', await s.count() === 0); console.log('focus after shut:', await act(p))
    await press(p.getByRole('button', { name: /^Cart/ })); await settle(p, 800)
    ok('still 5', /5/.test(await s.getByRole('spinbutton').or(s.locator('input')).first().inputValue()))
    await press(s.getByRole('button', { name: 'Check out' })); await settle(p, 2500)
    ok('paid 5, empty, shut', await p.evaluate(() => paid[0] === 5 && !items.length) && await s.count() === 0); console.log('focus after pay:', await act(p))
    await p.evaluate(() => scrollTo(0, 1e6)); await settle(p, 400)
    if (touch) { const g = p.getByRole('button', { name: 'Help' }); await g.tap(); await settle(p, 700); ok('Returns is seen', await p.getByRole('link', { name: 'Returns' }).isVisible()); await g.tap(); await settle(p, 600); ok('folded', (await g.getAttribute('aria-expanded')) === 'false') }
    await press(p.getByRole('button', { name: 'Read more' })); await settle(p, 600); ok('less', await p.getByRole('button', { name: 'Show less' }).count() === 1)
    await p.evaluate(() => scrollTo(0, 0)); await settle(p, 300)
    await press(p.getByRole('button', { name: 'Look closely' })); await settle(p, 900)
    const d = p.getByRole('dialog', { name: 'Reading lamp' }); const mb = d.getByRole('button', { name: 'Magnify' }); const b = await mb.boundingBox()
    if (touch) await mb.tap(); else { await p.mouse.move(b.x + 40, b.y + 40); await p.mouse.move(b.x + 80, b.y + 60, { steps: 5 }) } await settle(p, 500)
    await p.screenshot({ path: `${D}/shop-${W}-dialog.png` })
    await mb.focus(); await p.keyboard.press('Enter'); await settle(p, 300); if (await mb.getAttribute('aria-pressed') !== 'true') await p.keyboard.press('Enter'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Escape'); await settle(p, 500)
    ok('escape takes the lens, not the dialog', await d.count() === 1 && await mb.getAttribute('aria-pressed') !== 'true'); await p.keyboard.press('Escape'); await settle(p, 500); ok('then the dialog', await d.count() === 0)
  } else {
    const seen = []; for (let i = 0; i < 34; i++) { await p.keyboard.press('Tab'); await settle(p, 40); seen.push(await act(p)) } console.log(seen.join('\n'))
  }
  ok('no wider', await wide(p) <= 0, await wide(p)); await p.done()
}
