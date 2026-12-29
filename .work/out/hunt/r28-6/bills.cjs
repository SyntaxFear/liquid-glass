module.exports = async ({ open, ok, settle }) => {
  for (const o of [{ width: 1280 }, { width: 390, touch: true }]) {
    const w = o.width
    const p = await open('bills/Bills', { nogl: true, height: 844, ...o })
    const out = () => p.locator('output').innerText()
    const files = []
    p.on('download', (d) => files.push(d.suggestedFilename()))
    const row = (id) => p.locator('[data-glass-row=' + id + ']')
    const press = (id) => row(id).locator('[data-glass-tree-words]').click()

    const statement = p.locator('button[data-state]').first()
    await statement.click()
    await settle(p, 800)
    ok(w + ' saved', files[0] === '2026-03 to 2026-10.csv' && (await statement.getAttribute('data-state')) === 'success', files.join())
    await p.getByRole('button', { name: /^From/ }).click()
    await settle(p, 700)
    await p.getByRole('gridcell', { name: /May/ }).click()
    await settle(p, 600)
    ok(w + ' another file: the arrow again', (await statement.getAttribute('data-state')) === 'idle')
    await p.getByRole('button', { name: /^To/ }).click()
    await settle(p, 700)
    ok(w + ' April is off', await p.getByRole('gridcell', { name: /April/ }).evaluate((e) => e.getAttribute('aria-disabled') === 'true' || e.disabled === true))
    await p.keyboard.press('Escape')
    await settle(p, 500)

    await press('travel')
    await settle(p, 900)
    ok(w + ' ticked before it was fetched: all three', (await p.locator('tr[aria-selected=true]').count()) >= 3, await out())
    await row('travel2').getByRole('checkbox').click()
    await settle(p, 200)
    ok(w + ' one let go', (await out()) === 'travel1,travel3', await out())
    await press('food')
    await settle(p, 800)
    ok(w + ' not loaded', await p.getByText('Not loaded').first().isVisible())
    await press('food')
    await settle(p, 800)
    ok(w + ' then it is', (await row('food3').count()) === 1)

    await p.getByRole('button', { name: 'All payments' }).click()
    await settle(p, 800)
    const box = p.locator('[data-slot=scroll-area-viewport]:has(li[data-index])')
    for (let i = 0; i < 5; i++) {
      await box.evaluate((e) => void (e.scrollTop = e.scrollHeight))
      await settle(p, 600)
    }
    ok(w + ' the last of ninety', await p.getByText('Payment 90').isVisible())
    await p.getByRole('button', { name: 'Receipt 90' }).click()
    await settle(p, 700)
    ok(w + ' its receipt', files.at(-1) === 'r89.txt', files.join())
    await p.keyboard.press('Escape')
    await settle(p, 800)
    ok(w + ' the focus back', (await p.evaluate(() => document.activeElement.innerText)) === 'All payments')
    await p.done()
  }
}
