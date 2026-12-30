const D = __dirname
module.exports = async ({ open, ok }) => {
  if (process.env.PIC) { const [theme, width] = { 1: ['light', 390], 2: ['dark', 1100], 3: ['dark', 390], 4: ['light', 1100] }[process.env.PIC]
    const p = await open('shop/Shop', { theme, width, height: 844, touch: width < 400, wait: 2500 }); const shot = (n) => p.screenshot({ path: `${D}/${n}-${theme}-${width}.png` })
    await p.getByRole('button', { name: 'Actions' }).click(); await p.waitForTimeout(1600); await shot('p1'); await p.getByRole('menuitem', { name: 'Scan' }).click(); await p.waitForTimeout(2200); await shot('p2')
    await p.evaluate(() => (window.codes = ['4000000000004'])); await p.waitForTimeout(2600); await shot('p3'); await p.keyboard.press('Escape'); await p.waitForTimeout(900); await p.getByRole('button', { name: 'Lock' }).first().click(); await p.waitForTimeout(1800); await shot('p4'); return p.done() }
  for (const way of (process.env.WAY ?? 'mouse,finger,keys').split(',')) {
    const phone = way === 'finger', t = way + ': '
    const p = await open('shop/Shop', { nogl: true, width: phone ? 390 : 1100, height: 844, touch: phone, wait: 1500 })
    const log = () => p.evaluate(() => window.log.join(' | '))
    const act = async (l) => { if (way === 'keys') { await l.focus(); await p.keyboard.press('Enter') } else if (phone) await l.tap(); else await l.click() }
    const rows = p.locator('li[data-index]'), active = () => p.evaluate(() => `${document.activeElement.tagName} ${document.activeElement.getAttribute('aria-label') ?? document.activeElement.textContent.slice(0, 40)}`)
    ok(t + 'rows', (await rows.count()) > 8, await rows.count())
    // to the end
    const vp = p.locator('[data-slot=scroll-area-viewport]').first(); for (let i = 0; i < 6; i++) { await vp.evaluate((e) => e.scrollTo(0, 1e6)); await p.waitForTimeout(800) }
    ok(t + 'all came', (await rows.last().getAttribute('aria-setsize')) === '140', `${await rows.last().innerText()} ${await log()}`)
    // to the first, by the menu
    const menu = p.getByRole('button', { name: 'Actions' })
    if (way === 'keys') { await menu.focus(); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(400); await p.keyboard.press('t'); await p.waitForTimeout(100); await p.keyboard.press('Enter') } else if (phone) { await act(menu); await p.waitForTimeout(500); await act(p.getByRole('menuitem', { name: 'To the first' })) } else { const b = await menu.boundingBox(); await p.mouse.move(b.x + 24, b.y + 24); await p.mouse.down(); await p.mouse.move(b.x + 10, b.y - 10, { steps: 4 }); await p.waitForTimeout(500); const m = await p.getByRole('menuitem', { name: 'To the first' }).boundingBox(); await p.mouse.move(m.x + 24, m.y + 24, { steps: 6 }); await p.waitForTimeout(150); await p.mouse.up() }
    await p.waitForTimeout(700); ok(t + 'first row again', (await vp.evaluate((e) => e.scrollTop)) === 0, `${await vp.evaluate((e) => e.scrollTop)} ${await active()}`)
    // search, type fast, nothing, again
    await p.getByLabel('Search').pressSequentially('honey', { delay: 60 }); await p.waitForTimeout(900); ok(t + 'honey', /Honey/.test(await rows.first().innerText()) && (await rows.count()) > 5, await rows.count())
    ok(t + 'long name stays in its row', await rows.first().evaluate((r) => r.scrollWidth <= r.clientWidth + 1))
    // edit one
    await act(rows.first().getByRole('button', { name: /^Edit/ })); await p.waitForTimeout(900)
    const sheet = p.getByRole('dialog'); const w = sheet.getByRole('listbox'); await w.focus(); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(500); ok(t + 'stock 29', (await p.getByRole('listbox').getByRole('option', { selected: true }).innerText()).startsWith('29'), await p.getByRole('listbox').getByRole('option', { selected: true }).innerText())
    await p.keyboard.press('Escape'); await p.waitForTimeout(800); ok(t + 'focus back in its row', /BUTTON Edit Honey/.test(await active()), await active()); ok(t + 'row says 29', /29/.test(await rows.first().innerText()))
    // delete it
    await act(rows.first().getByRole('button', { name: /^Edit/ })); await p.waitForTimeout(900); const h = sheet.getByRole('button', { name: 'Hold to delete' }); await h.focus(); await p.keyboard.down('Space'); await p.waitForTimeout(1400); await p.keyboard.up('Space'); await p.waitForTimeout(1600)
    ok(t + 'deleted, sheet gone', (await sheet.count()) === 0 && !/Honey.* 4\b/.test(await rows.first().innerText()), `${await rows.first().innerText()} / ${await active()}`)
    // scan
    if (way === 'keys') { await menu.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(400); await p.keyboard.press('Enter') } else { await act(menu); await p.waitForTimeout(500); await act(p.getByRole('menuitem', { name: 'Scan' })) }
    await p.waitForTimeout(1300); ok(t + 'scanner on in the dialog', (await p.locator('[data-view=on]').count()) === 1, `${await p.locator('[data-scanner-stage]').getAttribute('data-view')} ${await active()}`)
    await p.evaluate(() => (window.codes = ['999'])); await p.waitForTimeout(1000); ok(t + 'unknown: toast, stays', (await p.getByText('Not in this shop').count()) > 0 && (await p.locator('[data-view=done]').count()) === 1)
    await p.evaluate(() => (window.codes = [])); await p.locator('[data-scanner-main]').evaluate((e) => { const b = e.getBoundingClientRect(); window.hit = e.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2)) }); ok(t + 'Scan again can be pressed under the toast', await p.evaluate(() => window.hit))
    await act(p.getByRole('button', { name: 'Scan again' })); await p.waitForTimeout(600); ok(t + 'on again, focus on Stop', (await p.locator('[data-view=on]').count()) === 1, await active())
    await p.evaluate(() => (window.codes = ['4000000000005'])); await p.waitForTimeout(1900); ok(t + 'its sheet opens, scanner gone', (await p.getByRole('dialog', { name: 'Tea 5' }).count()) === 1 && (await p.locator('[data-scanner-stage]').count()) === 0, `${await active()} ${(await log()).slice(-120)}`)
    await p.keyboard.press('Escape'); await p.waitForTimeout(900); console.log('   ', t, 'focus after the second dialog', await active())
    // lock
    await act(p.getByRole('button', { name: 'Lock' }).first()); await p.waitForTimeout(700); const s = p.getByRole('dialog', { name: 'Locked' }); ok(t + 'locked over all', (await s.count()) === 1, await active())
    await s.getByRole('slider').focus(); await p.keyboard.press('End'); await p.waitForTimeout(1500); await p.keyboard.type('1111', { delay: 60 }); await p.waitForTimeout(900); ok(t + 'wrong', (await s.getByRole('status').allInnerTexts()).join().length > 2, (await s.getByRole('status').allInnerTexts()).join())
    await p.keyboard.type('2468', { delay: 60 }); await p.waitForTimeout(1500); ok(t + 'open, focus back', (await s.count()) === 0 && /Lock/.test(await active()), await active())
    ok(t + 'no wider', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.done()
  }
}
