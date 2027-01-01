module.exports = async ({ open, ok, settle }) => { const foc = (p) => p.evaluate(() => { const a = document.activeElement; return a === document.body ? 'BODY' : a.closest('li')?.textContent ?? a.tagName })
  for (const how of ['keys', 'mouse', 'menu']) { const p = await open('news/Center', { nogl: true }), list = p.getByRole('listitem'), row = list.filter({ hasText: 'Message 2' }), more = row.getByRole('button', { name: 'More' })
    if (how === 'mouse') { await row.hover(); await settle(p, 200) } else { await p.keyboard.press('Tab'); await more.focus(); if (how === 'menu') { await p.keyboard.press('Enter'); await settle(p, 600) } }
    for (const i of [4, 5]) { await p.evaluate((i) => window.come(i), i); await settle(p, 700) }
    ok(`${how}: the row that is in use is still there after two more have come`, (await row.count()) === 1, JSON.stringify(await list.allTextContents()))
    if (how === 'keys') ok('keys: the focus is where it was', /Message 2/.test(await foc(p)), await foc(p))
    if (how === 'menu') { ok('menu: it is still open', (await p.getByRole('menu').count()) === 1, 'shut'); await p.keyboard.press('End'); await p.keyboard.press('Enter'); await settle(p, 900); ok('menu: Clear takes that one', !(await list.allTextContents()).some((t) => /Message 2/.test(t)) && /Message/.test(await foc(p)), `${await list.allTextContents()} focus ${await foc(p)}`) }
    await p.mouse.move(900, 700); await p.evaluate(() => document.activeElement.blur()); await settle(p, 900); ok(`${how}: left alone, three show and the rest is behind them`, (await list.count()) === 3 && (await p.getByRole('button', { name: how === 'menu' ? '1 more' : '2 more' }).count()) === 1, `${await list.count()}`)
    await p.done() } }
