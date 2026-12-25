const path = require('path'), O = (n) => path.join(__dirname, n)
module.exports = async ({ open, ok }) => {
  await Promise.all(['light', 'dark'].map(async (theme) => {
    const p = await open('glass-filters-zz-tmp', { theme, height: 1000 })
    const on = await p.locator('[data-off] button:not(:disabled)').evaluateAll((all) => all.map((e) => e.outerHTML.slice(0, 120)))
    ok(theme + ' disabled: no button answers', !on.length, on.join(' | '))
    await p.locator('main > section').screenshot({ path: O(`d-off-${theme}.png`) })
    await p.evaluate(() => scrollTo(0, 0)); await p.getByRole('button', { name: 'Open', exact: true }).click(); await p.waitForTimeout(1600)
    const d = p.getByRole('dialog'); ok(theme + ' dialog: the rows are a quiet fill, no pane', await d.locator('[data-glass-panel]').count() === 1 && await d.locator('[data-glass-panel][data-glass-host]').count() === 0)
    await p.screenshot({ path: O(`d-dialog-${theme}.png`) })
    await d.getByRole('button', { name: /^Retry/ }).click(); ok(theme + ' dialog: retry keeps the focus on the row', await p.evaluate(() => document.activeElement.matches('[data-glass-file]')))
    await d.getByRole('button', { name: /^(Remove|Cancel) Ticket/ }).click(); await p.waitForTimeout(700); ok(theme + ' dialog: row gone, focus on the well', await d.locator('[data-glass-panel]').count() === 0 && await p.evaluate(() => document.activeElement.dataset.slot === 'file-input-trigger'))
    await d.getByText('Porto').click(); await p.keyboard.press('Escape'); await p.waitForTimeout(300); ok(theme + ' dialog: Escape leaves the text, not the dialog', await d.count() === 1)
    await p.keyboard.press('Escape'); await p.waitForTimeout(900); ok(theme + ' dialog shut, focus back', await d.count() === 0 && await p.evaluate(() => document.activeElement.textContent === 'Open'))
    await p.context().close()
  }))
  const p = await open('glass-filters-basic', { phone: true, theme: 'dark' }); await p.getByRole('button', { name: 'Due, Late', exact: true }).tap(); await p.waitForTimeout(1300); await p.keyboard.press('Escape'); await p.waitForTimeout(700); await p.locator('main > section').screenshot({ path: O('d-ring.png') })
  ok('phone: focus on the value', await p.evaluate(() => document.activeElement.textContent === 'Due, Late')); await p.context().close()
}
