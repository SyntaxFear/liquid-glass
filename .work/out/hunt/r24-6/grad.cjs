const D = __dirname
module.exports = async ({ open, ok }) => {
  for (const theme of (process.env.T ?? '').split(',').filter(Boolean)) {
    const p = await open('glass-gradient-picker-basic', { theme, nogl: !process.env.GL })
    for (let k = 0; k < +(process.env.N ?? 1); k++) {
      await p.locator('button[aria-haspopup]').click(); await p.waitForTimeout(900)
      const v = () => p.locator('input[data-gradient]').inputValue()
      await p.getByRole('button', { name: 'Lagoon' }).click(); await p.waitForTimeout(200); ok('preset', (await v()).startsWith('linear-gradient(135deg'), await v())
      const s = p.getByRole('slider', { name: 'Color stop 2' }); const b = await s.boundingBox()
      await p.mouse.move(b.x + 13, b.y + 13); await p.mouse.down(); await p.mouse.move(b.x - 400, b.y + 200, { steps: 6 }); await p.mouse.move(b.x + 40, b.y, { steps: 4 }); await p.waitForTimeout(150); await p.mouse.up()
      await p.getByRole('button', { name: 'Add a color' }).click(); await p.getByRole('button', { name: 'Add a color' }).click(); console.log(await v())
      const a = p.getByRole('spinbutton', { name: 'Angle' }); await a.click(); await p.keyboard.type('45'); await p.keyboard.press('Tab'); ok('angle', (await v()).includes('45deg'), await v())
      const area = await p.getByRole('dialog').boundingBox(); await p.mouse.click(area.x + 100, area.y + 200); await p.waitForTimeout(200); await p.screenshot({ path: `${D}/g-${theme}${k}.png` }); console.log(await v())
      await p.mouse.click(20, 20); await p.waitForTimeout(700); ok('shut', await p.getByRole('dialog').count() === 0)
    }
    await p.screenshot({ path: `${D}/g-${theme}-shut.png` })
  }
  const p = await open('glass-gradient-picker-panel', { phone: true }); await p.getByRole('slider', { name: 'Color stop 3' }).scrollIntoViewIfNeeded(); await p.waitForTimeout(300); await p.screenshot({ path: `${D}/g-phone.png` })
  const k = await open('glass-gradient-picker-basic', { nogl: true }); await k.keyboard.press('Tab'); await k.keyboard.press('Enter'); await k.waitForTimeout(600); const seq = []
  for (let i = 0; i < 14; i++) { seq.push(await k.evaluate(() => document.activeElement.getAttribute('aria-label') ?? document.activeElement.tagName)); await k.keyboard.press('Tab') } console.log(seq.join(' > '))
}
