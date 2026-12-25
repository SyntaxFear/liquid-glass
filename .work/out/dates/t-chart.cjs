module.exports = async ({ open, ok }) => {
  let p = await open('glass-chart-parts', { theme: 'dark' }); await p.waitForTimeout(1500)
  await p.locator('li', { hasText: 'Partners' }).hover(); await p.waitForTimeout(1500)
  ok('legend row lights', (await p.locator('li', { hasText: 'Partners' }).evaluate((e) => getComputedStyle(e).backgroundColor)) !== 'rgba(0, 0, 0, 0)')
  ok('middle says it', (await p.getByText(/Partners · 28/).count()) === 1)
  await p.screenshot({ path: __dirname + '/c-ring.png' }); await p.context().close()
  p = await open('glass-chart-bars'); await p.waitForTimeout(1500)
  const s = p.getByRole('slider'); await s.focus(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(1500)
  ok('keys read', (await s.getAttribute('aria-valuenow')) === '2'); await p.screenshot({ path: __dirname + '/c-bars.png' })
  await p.keyboard.press('Escape'); await p.context().close()
  for (const [d, n] of [['glass-date-picker-basic', /Choose a date/], ['glass-date-range-picker-basic', /Choose the dates/], ['glass-time-picker-columns', /Choose a time/]]) {
    p = await open(d, { theme: 'dark', width: 1000 }); await p.getByRole('button', { name: n }).first().click(); await p.waitForTimeout(5000); await p.screenshot({ path: __dirname + `/o-${d}.png` }); await p.context().close()
  }
  p = await open('glass-date-range-picker-presets', { phone: true }); await p.getByRole('button', { name: /Choose the dates/ }).tap(); await p.waitForTimeout(5000); ok('a sheet on a phone', await p.getByRole('dialog').isVisible()); await p.screenshot({ path: __dirname + '/o-sheet.png' })
}
