const path = require('path')
module.exports = async ({ open, ok }) => {
  for (const o of [{ phone: true, theme: 'dark' }]) {
    const n = o.phone ? 'phone dark' : 'light', p = await open('zz-fields-dialog', o), pic = (x) => p.screenshot({ path: path.join(__dirname, `s-dlg-${x}-${n[0]}.png`) })
    await p.getByRole('button', { name: 'Open' }).click(); await p.waitForTimeout(1500)
    const d = p.getByRole('dialog'); await d.getByRole('button', { name: 'Send' }).click(); await p.waitForTimeout(1200)
    ok(`${n}: summary in the dialog`, await d.getByText('Check these').isVisible()); await pic('summary')
    const b = d.getByRole('button', { name: 'Small' }), box = await b.boundingBox(); ok(`${n}: sm button 24, off, dimmed once`, box.height === 24 && (await b.isDisabled()) && (await b.evaluate((e) => getComputedStyle(e).opacity)) === '1', JSON.stringify(box))
    const c = d.locator('input[role=combobox]').first(); await c.click(); await p.waitForTimeout(1500); await pic('list'); await p.getByRole('option', { name: 'Lisbon' }).first().click(); await p.waitForTimeout(900); ok(`${n}: chosen`, (await c.inputValue()) === 'Lisbon'); ok(`${n}: focus stays in the field`, await c.evaluate((e) => e === document.activeElement))
    await c.press('ArrowDown'); await p.waitForTimeout(900); await c.press('Escape'); await p.waitForTimeout(900); ok(`${n}: Escape shuts the list alone`, (await d.count()) === 1 && (await c.getAttribute('aria-expanded')) === 'false')
    await p.keyboard.press('Escape'); await p.waitForTimeout(1200); ok(`${n}: then the dialog, focus back`, (await d.count()) === 0 && (await p.evaluate(() => document.activeElement.textContent)) === 'Open')
  }
}
