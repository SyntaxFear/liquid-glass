module.exports = async ({ open }) => {
  for (const [width, touch, theme] of [[1280, false, 'light'], [390, true, 'dark'], [1280, false, 'dark'], [390, true, 'light']]) {
    const p = await open('team/Team', { width, height: 900, touch, theme, wait: 5000 })
    if (theme === 'light') { await p.getByRole('row', { name: /Trains/ }).first().click(); } 
    await p.screenshot({ path: `${__dirname}/team-${width}-${theme}.png`, fullPage: width === 390 })
    if (width === 1280 && theme === 'dark') { await p.locator('[data-word]').nth(1).hover({ force: true }); await p.waitForTimeout(1200); await p.getByRole('button', { name: /^Workspace/ }).click(); await p.waitForTimeout(1500); await p.screenshot({ path: `${__dirname}/team-menu.png` }) }
    await p.done()
  }
}
