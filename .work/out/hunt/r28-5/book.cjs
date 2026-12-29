module.exports = async ({ open, ok, settle }) => {
  const shot = (p, n, full) => p.screenshot({ path: `${__dirname}/${n}.png`, fullPage: !!full })
  const L = (p) => p.evaluate(() => JSON.stringify(window.log ?? []))
  const F = (p) => p.evaluate(() => { const e = document.activeElement; return (e.getAttribute('aria-label') || e.innerText || e.tagName).slice(0, 60).replace(/\n/g, '|') })
  const only = process.env.ONLY
  if (!only || only === 'mouse') {
    const p = await open('book/Book', { nogl: true, width: 1280, height: 900, wait: 1500 })
    console.log('cookie', await p.getByRole('dialog', { name: 'Cookies' }).isVisible(), 'pier', await p.getByRole('button', { name: /^From/ }).innerText(), await L(p)); await shot(p, 'b1', true)
    await p.getByRole('button', { name: 'Only necessary' }).click(); await settle(p, 400)
    await p.getByRole('button', { name: 'Sail', exact: true }).click(); await settle(p, 500); await p.getByRole('button', { name: 'Take three hours' }).click(); await settle(p, 1400)
    console.log('h1', await p.locator('h1').innerText()); await p.keyboard.press('Escape'); await settle(p, 400); console.log('focus', await F(p))
    await p.getByRole('button', { name: 'Book the boat' }).click(); await settle(p, 500); console.log('empty: focus', await F(p)); await shot(p, 'b2', true)
    await p.keyboard.type('Ana'); 
    const times = p.getByRole('option').filter({ has: p.locator('xpath=self::*[@data-slot-time]') }); const t = p.locator('[data-slot-time]:not(:disabled)'); await t.first().click(); await settle(p, 200); console.log('slot', await p.locator('[data-slot-now]').innerText())
    await p.getByRole('button', { name: 'Next' }).click(); await settle(p, 200); await shot(p, 'b3', true); await settle(p, 800); console.log('month', await p.evaluate(() => document.querySelector('[data-glass-weeks]')?.closest('[role]')?.getAttribute('aria-label')), 'slot kept', await p.locator('[data-slot-now]').innerText(), 'dom', await p.evaluate(() => document.querySelector('input[name=slot]').value))
    await p.getByRole('button', { name: 'Book the boat' }).click(); await settle(p, 600); console.log('dialog', await p.getByRole('dialog').allInnerTexts(), 'f', await F(p))
    await p.getByRole('button', { name: /passkey/ }).click(); await settle(p, 1000); console.log((await p.getByRole('dialog').innerText()).replace(/\n/g, '|')); await p.getByRole('button', { name: /email/ }).click(); await settle(p, 1400); console.log('back focus', await F(p)); await shot(p, 'b4', true)
    await p.getByRole('button', { name: 'Book the boat' }).click(); await settle(p, 1600); console.log('receipt', (await p.getByRole('dialog').innerText()).replace(/\n/g, '|'), '\n', await L(p)); await shot(p, 'b5')
    await p.getByRole('button', { name: 'Done' }).click(); await settle(p, 600); console.log('f', await F(p), await p.locator('form').innerText().then((x) => x.slice(-120).replace(/\n/g, '|')))
    const h = p.getByRole('button', { name: 'Hold to cancel' }); await h.scrollIntoViewIfNeeded(); const b = await h.boundingBox(); await p.mouse.move(b.x + 30, b.y + 10); await p.mouse.down(); await settle(p, 1400); await p.mouse.up(); await settle(p, 1100); console.log('trips', await p.locator('#trips').innerText(), await F(p))
    await p.getByRole('button', { name: 'Cookies' }).click(); await settle(p, 600); console.log('asked', await F(p)); await p.getByRole('switch', { name: 'Statistics' }).click(); await p.getByRole('button', { name: 'Save choice' }).click(); await settle(p, 500); console.log(await p.locator('[data-cookies]').innerText(), await F(p)); await p.done()
  }
}
