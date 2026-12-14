module.exports = async ({ open, ok }) => {
  const p = await open('glass-trace-basic'); const list = p.locator('ul[aria-label=Sources]'), pane = p.locator('[data-slot=tooltip-content]')
  await list.waitFor(); await p.keyboard.press('Tab'); await list.locator('a').first().focus()
  for (const [i, w] of ['State of the Georgian', 'Forecast for Gudauri', 'Kazbek in October'].entries()) { if (i) await p.keyboard.press('Tab'); let there = false; for (let k = 0; k < 25 && !there; k++) { await p.waitForTimeout(200); there = await pane.filter({ hasText: w }).isVisible() } ok(`by keyboard: ${w}`, there, await p.evaluate(() => document.activeElement?.textContent)) }
  ok('one pane for the list', await pane.count() === 1); await p.keyboard.press('Escape'); await p.waitForTimeout(700); ok('Escape puts it away, focus stays', !(await pane.isVisible().catch(() => false)) && await p.evaluate(() => document.activeElement?.localName) === 'a'); await p.context().close()
}
