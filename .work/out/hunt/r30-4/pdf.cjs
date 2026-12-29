module.exports = async ({ open, ok }) => {
  const at = (p) => p.evaluate(() => { const e = document.activeElement; return e?.getAttribute('aria-label') ?? (e?.textContent || e?.tagName).slice(0, 30) })
  const log = (p) => p.evaluate(() => { const l = window.log.map((x) => x.join('|')); window.log.length = 0; return l.join(' ; ') })
  const B = (p, n) => p.getByRole('button', { name: n, exact: typeof n === 'string' }).filter({ visible: true }).first()
  const list = (p) => p.locator('[role=menuitemradio]:visible, [role=menuitem]:visible, [role=option]:visible').count(), find = (p) => p.locator('input[type=search]:visible, [role=searchbox]:visible, input[type=text][aria-label*=ind]:visible').count()
  for (const s of ['Page', 'Held']) {
    const p = await open('pdf/' + s, { nogl: true, width: 1000, height: 900 }); const y = (w, b, x) => ok(`${s}: ${w}`, b, JSON.stringify(x ?? ''))
    if (s === 'Held') { await B(p, 'Open').click(); await p.waitForTimeout(900) }
    let l = await log(p); y('loaded once', (l.match(/load/g) ?? []).length <= 2 && !/page/.test(l), l)
    await B(p, /^Zoom:/).click(); await p.waitForTimeout(600); y('list open', (await list(p)) > 0, await list(p)); await p.keyboard.press('Escape'); await p.waitForTimeout(600); y('Escape shuts list alone', (await list(p)) === 0 && (await B(p, /^Zoom:/).count()) === 1, await at(p)); y('focus zoom', /^Zoom/.test(await at(p)), await at(p))
    await B(p, 'Find').click(); await p.waitForTimeout(400); await p.keyboard.type('harbour'); await p.waitForTimeout(700); y('found', /of 5/.test(await p.locator('main').last().innerText()), ''); const f = await find(p)
    await B(p, /^Zoom:/).click(); await p.waitForTimeout(600); const n = await list(p); await p.keyboard.press('Escape'); await p.waitForTimeout(600); y('with the search open: list alone shuts', n > 0 && (await list(p)) === 0 && (await find(p)) === f && f > 0, [n, await list(p), f, await find(p), await at(p)])
    await B(p, /^Zoom:/).click(); await p.waitForTimeout(500); await p.getByText('150').filter({ visible: true }).first().click(); await p.waitForTimeout(700); l = await log(p); y('zoom told once', (l.match(/zoom/g) ?? []).length === 1, l)
    await B(p, 'Find').click().catch(() => {}); await p.waitForTimeout(300); await log(p); await B(p, /Next page/).click(); await p.waitForTimeout(1200); l = await log(p); y('page told once', l === 'page|2', l)
    if (s === 'Held') { await B(p, /Next page/).click(); await p.waitForTimeout(900); await B(p, /Next page/).click(); await p.waitForTimeout(1000); y('shut from inside', (await p.locator('[role=dialog]:visible').count()) === 0, await log(p)); y('focus', (await at(p)) === 'Open', await at(p)) }
    await p.done()
  }
}
