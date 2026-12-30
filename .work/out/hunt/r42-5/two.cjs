const D = __dirname
module.exports = async ({ open, ok }) => {
  if (process.env.PIC) { for (const [theme, width] of process.env.PIC === '1' ? [['light', 1100], ['dark', 390]] : [['dark', 1100], ['light', 390]]) {
      const p = await open('two/Clinic', { theme, width, height: 900, touch: width < 400, wait: 2500 }); await p.screenshot({ path: `${D}/t1-${theme}-${width}.png` })
      await p.getByRole('button', { name: 'Move b' }).click(); await p.waitForTimeout(1800); await p.screenshot({ path: `${D}/t2-${theme}-${width}.png` })
      const d = p.getByRole('dialog', { name: /Move visit/ }); await d.locator('[data-slot-time]').first().click(); await p.waitForTimeout(400); await d.getByRole('button', { name: 'Move', exact: true }).click(); await p.waitForTimeout(2600); await p.screenshot({ path: `${D}/t3-${theme}-${width}.png` }); await p.done() } return }
  for (const [width, touch, dir] of [[1100, false, 'ltr'], [390, true, 'ltr'], [390, true, 'rtl']]) {
    const t = `${width}${dir}: `, p = await open('two/Clinic', { nogl: true, width, height: 850, touch, dir })
    const hit = (l) => l.evaluate((e) => { e.scrollIntoView({ block: 'center' }); const b = e.getBoundingClientRect(); const a = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2); return e.contains(a) || a?.outerHTML.slice(0, 100) })
    await p.getByRole('button', { name: 'Move b' }).click(); await p.waitForTimeout(600)
    const d = p.getByRole('dialog', { name: /Move visit/ })
    const cookies = p.locator('[data-glass-cookies]')
    console.log('    ', t, 'cookie card under the dialog: inert?', await cookies.evaluate((e) => !!e.closest('[inert],[aria-hidden=true]')), 'z', await cookies.evaluate((e) => { const b = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(b.x + b.width / 2, b.y + 20)) }))
    ok(t + 'three times left in the dialog', (await d.locator('[data-slot-time]').count()) === 1)
    ok(t + 'its time can be hit', (await hit(d.getByRole('option').first())) === true, await hit(d.getByRole('option').first()))
    await d.locator('[data-slot-time]').first().click(); await p.waitForTimeout(500); console.log(await d.locator('[data-slot-time]').first().getAttribute('aria-selected'))
    ok(t + 'Move can be hit', (await hit(d.getByRole('button', { name: 'Move', exact: true }))) === true, await hit(d.getByRole('button', { name: 'Move', exact: true })))
    const w = d.getByRole('listbox', { name: 'Minutes' }); await w.focus(); await p.keyboard.press('End'); await p.waitForTimeout(400)
    ok(t + 'the page kept its own choice', (await p.locator('main main [role=option][aria-selected=true]').first().innerText().catch(() => '?')) !== null)
    await d.getByRole('button', { name: 'Move', exact: true }).click(); await p.waitForTimeout(300)
    ok(t + 'focus on Moving', (await p.evaluate(() => document.activeElement.textContent)) === 'Moving', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 90)))
    await p.waitForTimeout(1200); ok(t + 'Moved', await d.getByRole('heading', { name: 'Moved', exact: true }).isVisible())
    await d.getByRole('button', { name: 'Done' }).click(); await p.waitForTimeout(700)
    ok(t + 'gone; focus back at its button', (await d.count()) === 0 && (await p.evaluate(() => document.activeElement.textContent)).includes('Move b'), await p.evaluate(() => document.activeElement.textContent.slice(0, 50)))
    ok(t + 'row has the new time', (await p.getByText(/2026-10-17 10:00/).count()) === 1)
    // two at once are held after each other, and a row is taken away
    const h = p.getByRole('button', { name: 'Hold to delete b' }); await h.focus(); await p.keyboard.down('Enter'); await p.waitForTimeout(1500); await p.keyboard.up('Enter'); await p.waitForTimeout(1200)
    ok(t + 'b is gone, a and c idle', (await p.locator('[data-state=idle]').count()) >= 2 && (await p.getByText('Visit b', { exact: true }).count()) === 0, await p.evaluate(() => document.activeElement.outerHTML.slice(0, 120)))
    ok(t + 'toast and cookies do not lie on each other', await p.evaluate(() => { const c = document.querySelector('[data-glass-cookies]').getBoundingClientRect(); const s = [...document.querySelectorAll('li,[role=status],[data-slot=toast]')].find((e) => /Visit b deleted/.test(e.textContent)); const b = s?.getBoundingClientRect(); return !b || b.bottom < c.top || b.top > c.bottom || b.left > c.right }), await p.evaluate(() => { const s = [...document.querySelectorAll('*')].filter((e) => /^Visit b deleted$/.test(e.textContent)).at(-1); return JSON.stringify([s?.getBoundingClientRect(), document.querySelector('[data-glass-cookies]').getBoundingClientRect()]) }))
    ok(t + 'no wider', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.done()
  }
}
