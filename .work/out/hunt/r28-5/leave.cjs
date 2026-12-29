module.exports = async ({ open, ok, settle }) => {
  const at = (p) => p.evaluate(() => { const e = document.activeElement; return `${e.tagName} ${e.dataset.slotTime ?? e.getAttribute('aria-label') ?? ''}` })
  for (const s of ['DocsForm', 'KitForm', 'FieldOnly', 'Bare']) for (const touch of [false, true]) {
    const p = await open('leave/' + s, { nogl: true, height: 1100, ...(touch ? { touch, width: 390 } : {}) }); const hit = (l) => touch ? l.tap() : l.click()
    const name = p.getByRole('textbox', { name: 'Name' })
    await hit(p.locator('[data-slot-time]').nth(1)); await settle(p, 250); await hit(name); await settle(p, 250); await p.keyboard.type('Ana')
    ok(`${s}${touch ? ', finger' : ''}: a time, then the name: it can be written`, (await name.inputValue()) === 'Ana', `"${await name.inputValue()}", focus on ${await at(p)}`)
    if (!touch) { await p.locator('[data-slot-time]').nth(0).focus(); await p.keyboard.press('Tab'); await settle(p, 200); ok(`${s}: Tab goes on from the times`, (await at(p)).startsWith('INPUT'), await at(p)) }
    await p.done()
  }
  const p = await open('leave/WithSelect', { nogl: true, height: 1100 }); await p.locator('[data-slot-time]').nth(1).click(); await settle(p, 250); await p.getByRole('combobox').first().click(); await settle(p, 600); ok('a Select opens after a time', (await p.getByRole('option', { name: 'Three' }).count()) === 1 && await p.getByRole('option', { name: 'Three' }).isVisible(), await at(p)); await p.done()
  // A press on nothing, further down the page: it stays where it was scrolled to.
  const q = await open('leave/Far', { nogl: true }); await q.locator('[data-slot-time]').nth(1).click(); await settle(q, 200); await q.evaluate(() => scrollTo({ top: 1500, behavior: 'instant' })); await settle(q, 200); await q.mouse.click(300, 400); await settle(q, 300); ok('a press on the text far down leaves the page there', (await q.evaluate(() => scrollY)) > 1400, `${await q.evaluate(() => scrollY)}, focus on ${await at(q)}`); await q.done()
}
