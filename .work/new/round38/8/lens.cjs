module.exports = async ({ open, ok, settle }) => {
  if (process.env.NAMES) { const p = await open('lens/Names', { nogl: true, reduced: true, quiet: true }); console.log((await p.locator('main').last().ariaSnapshot()).slice(0, 1600))
    for (const [b, want] of [['One', 'Filters'], ['Two', 'All filters'], ['Three', 'Three'], ['Four', 'Sorting'], ['Five', 'Actions']]) { try { await p.getByRole('button', { name: b === 'x' ? '' : b }).first().click(); await settle(p, 300); const s = await p.locator('[role=dialog],[role=menu]').first().evaluate((e) => [e.getAttribute('role'), e.getAttribute('aria-label'), e.getAttribute('aria-labelledby')]); const n = await p.getByRole(s[0], { name: want ?? '' }).count(); ok(`name ${b}`, n > 0, JSON.stringify([s, await p.locator('[role=dialog],[role=menu]').first().ariaSnapshot()]).slice(0, 200)); await p.keyboard.press('Escape'); await settle(p, 200) } catch (e) { ok(`name ${b}`, false, e.message.slice(0, 200)) } } await p.done() }
  for (const [n, css, dir] of [['one', '', 'ltr'], ['s75', 'scale:.75;transform-origin:0 0', 'ltr'], ['s125rtl', 'scale:1.25;transform-origin:100% 0', 'rtl'], ['z125', 'zoom:1.25', 'ltr']]) {
    const p = await open('lens/Tabs', { dir, width: 900, height: 420 }); await p.evaluate((c) => { document.getElementById('box').style.cssText = c }, css); await settle(p, 900)
    const mid = async (t) => { const b = await p.locator('main').last().getByText(t, { exact: true }).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2] }
    const drag = async (a, z, shot) => { const [x, y] = [await mid(a), await mid(z)]; await p.mouse.move(...x); await p.mouse.down(); await p.mouse.move(...y, { steps: 8 }); await settle(p, 900); if (shot) await p.screenshot({ path: `${__dirname}/pic-lens-${n}.png` }); await p.mouse.up(); await settle(p, 1200) }
    await drag('Day', 'Month', true); ok(`${n} tabs`, await p.evaluate(() => got()) === 'Month', await p.evaluate(() => got()))
    await drag('Trips', 'Prices'); ok(`${n} navbar`, await p.evaluate(() => link()) === 'Prices', await p.evaluate(() => link()))
    await p.screenshot({ path: `${__dirname}/pic-lensrest-${n}.png` }); await p.done()
  }
}
