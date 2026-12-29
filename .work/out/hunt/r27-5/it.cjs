module.exports = async ({ open, ok, settle }) => {
  const p = await open('it/Rows', { nogl: true }); const foc = () => p.evaluate(() => document.activeElement.getAttribute('aria-label') || document.activeElement.textContent)
  await p.getByRole('button', { name: 'Row b', exact: true }).focus(); await p.keyboard.press('Enter'); await settle(p, 500); ok('pressed away: the next has it', /Row c/.test(await foc()), await foc())
  await p.getByRole('button', { name: 'Del c' }).focus(); await p.keyboard.press('Enter'); await settle(p, 500); ok('by its button: the next row has it', /d/.test(await foc()), await foc())
  await p.locator('[data-glass-item-more]').first().click(); await settle(p, 500); await p.getByRole('menuitem', { name: 'Delete' }).click(); await settle(p, 1200); ok('from its menu: the next row', await p.evaluate(() => !!document.activeElement.closest('li,[data-glass-item]')), await foc()); await p.done()
  if (!process.env.PATCH) for (const theme of ['light', 'dark']) { const g = await open('it/Glass', { theme, width: 640, height: 300, timeout: 60000 }); await g.mouse.move(420, 180); await settle(g, 600); await g.screenshot({ path: `${__dirname}/h-${theme}.png` }); await g.done() }
}
