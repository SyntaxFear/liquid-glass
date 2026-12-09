module.exports = async ({ open }) => {
  let p; const w = (ms) => p.waitForTimeout(ms), G = (k) => p.evaluate((k) => JSON.stringify(window[k]), k)
  if (!process.env.SETS) for (const how of ['button twice', 'button dbl', 'Enter twice', 'button then Enter', 'Enter dbl']) for (const d of ['ActOk', 'Plain']) {
    p = await open(d); const b = p.locator('button[type=submit]').first(), i = p.locator('input').first(), log = []
    await p.evaluate(() => document.addEventListener('submit', () => { window.subs = (window.subs ?? 0) + 1 }, true))
    if (how[0] === 'E') await i.focus()
    if (how === 'button dbl') await b.dblclick(); else if (how === 'Enter dbl') { await p.keyboard.press('Enter'); await p.keyboard.press('Enter') } else {
      if (how[0] === 'b') await b.click(); else await p.keyboard.press('Enter'); await w(400); log.push(await G('calls'))
      if (how === 'button twice') await b.click(); else { if (how[0] === 'b') await i.focus(); await p.keyboard.press('Enter') } }
    await w(200); log.push(await G('calls')); await w(2600); log.push(await G('calls')); console.log(d, how, 'calls', log.join(' '), 'submits', await G('subs')); await p.context().close()
  }
  const items = () => p.evaluate(() => [...document.querySelectorAll('[role=menuitem],[role=option],[role=dialog][data-open]')].map((e) => e.textContent.slice(0, 12)).join(',') || '-')
  if (process.env.SETS) {
    for (const t of ['Plain', 'Drop']) { p = await open('BusySet'); await p.evaluate(() => window.setB(true)); await w(300); const r = await p.getByText(t, { exact: true }).first().boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await w(700); console.log('fieldset disabled', t, await items()); await p.screenshot({ path: `${__dirname}/set-${t}.png` }); await p.context().close() }
    p = await open('BusySet'); await p.evaluate(() => window.setB(true)); await w(300); for (const b of await p.locator('button').all()) { const r = await b.boundingBox(); if (!r) continue; await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await w(500); console.log('  button', JSON.stringify(await b.innerText()), await items()); await p.keyboard.press('Escape'); await w(400) } await p.context().close()
    p = await open('Busy2'); await p.getByText('B1').first().click(); await w(600); await p.getByRole('menuitem').click(); await w(500); console.log('Busy2 focus', await p.evaluate(() => document.activeElement.tagName)); await w(1200); console.log('  after', await p.evaluate(() => document.activeElement.tagName)); await p.context().close()
  }
}
