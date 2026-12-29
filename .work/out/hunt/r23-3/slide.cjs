module.exports = async ({ open, ok, settle }) => {
  for (const nogl of [true, false]) for (const s of ['Lock', 'Inline', 'Pay']) for (const key of ['Enter', 'Space']) {
    const p = await open('slide/' + s, { nogl }); await p.getByRole('button').first().focus(); await p.keyboard.press('Enter'); await settle(p, 900)
    // (By Tab, as a visitor comes to it.)
    for (let i = 0; i < 4 && !(await p.evaluate(() => !!document.activeElement.closest('[data-glass-slide]') || document.activeElement.tagName === 'INPUT')); i++) await p.keyboard.press('Tab')
    // Held until one sees that it is open, and a little longer.
    await p.keyboard.down(key); await settle(p, 500); const done = () => p.evaluate(() => told.some((x) => x === 'open' || x === 'paid')); for (let i = 0; i < 90 && !(await done()); i++) { await p.keyboard.down(key); await settle(p, 33) } for (let i = 0; i < 12; i++) { await p.keyboard.down(key); await settle(p, 33) } await p.keyboard.up(key); await settle(p, 900)
    const told = await p.evaluate(() => told); ok(`${s}, ${key} held${nogl ? '' : ', with glass'}: once, and it stays open`, told.length === 2, told)
    await p.keyboard.press('Enter'); await settle(p, 500); ok('  the next press of the button counts', (await p.evaluate(() => told.length)) === told.length + 1, [await p.evaluate(() => told), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 90))]); await p.done()
  }
  for (const gap of [150, 300]) { const p = await open('slide/Code', { nogl: true }); await p.getByRole('button').first().click(); await settle(p, 700); await p.locator('[data-glass-lock] input').first().focus(); await p.keyboard.press('End'); await settle(p, 900); await p.keyboard.type('246', { delay: 100 }); await p.keyboard.press('8'); await settle(p, gap); await p.keyboard.press('Enter'); await settle(p, 900); const told = await p.evaluate(() => told); ok(`the code and Enter, ${gap} ms after`, told.length === 2, told); await p.keyboard.press('Enter'); await settle(p, 400); ok('  a later Enter locks', (await p.evaluate(() => told.length)) === 3, await p.evaluate(() => told)); await p.done() }
}
