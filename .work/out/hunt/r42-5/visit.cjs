const D = __dirname
module.exports = async ({ open, ok }) => {
  for (const way of (process.env.WAY ?? 'mouse,finger,keys').split(',')) {
    const phone = way === 'finger', t = way + ': '
    const p = await open('visit/Visit', { nogl: true, width: phone ? 390 : 1100, height: 850, touch: phone, wait: 500 })
    const log = () => p.evaluate(() => window.log.join('\n'))
    const act = async (l) => { if (way === 'keys') { await l.focus(); await p.keyboard.press('Enter') } else if (phone) await l.tap(); else await l.click() }
    const wide = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    const card = p.locator('[data-glass-cookies]')
    ok(t + 'cookie card there, no focus taken', (await card.count()) === 1 && (await p.evaluate(() => document.activeElement === document.body)))
    if (way === 'keys') { await p.keyboard.press('Tab'); ok(t + 'Tab comes to the card first', await card.evaluate((c) => c.contains(document.activeElement)), await p.evaluate(() => document.activeElement.textContent)) }
    await act(card.getByRole('button', { name: 'Choose' })); await p.waitForTimeout(500)
    ok(t + 'focus on the first that can be changed', await p.evaluate(() => document.activeElement.closest('[data-glass-cookies]') !== null && document.activeElement.matches('input,[role=switch]')))
    const sw = card.getByRole('switch', { name: 'Statistics' }); if (way === 'keys') await p.keyboard.press('Space'); else await act(sw)
    await act(card.getByRole('button', { name: 'Save choice' })); await p.waitForTimeout(600)
    ok(t + 'answered', (await card.count()) === 0 && /"stat":true/.test(await log()) && (await p.locator('main[data-stat=true]').count()) === 1, await log())
    await p.waitForTimeout(500)
    // send with nothing
    await act(p.getByRole('button', { name: 'Book', exact: true })); await p.waitForTimeout(500)
    ok(t + 'asked for a time and a name', (await p.getByText('Choose a time.').first().isVisible()) && (await p.getByText('Say your name.').first().isVisible()), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 120)))
    // next month, then a day, then a time
    await act(p.getByRole('button', { name: 'Next' })); await p.waitForTimeout(1300)
    const day = p.locator('[role=gridcell]').filter({ hasText: /10/ }).first()
    if (way === 'keys') { await day.focus(); await p.keyboard.press('Enter') } else await act(day)
    await p.waitForTimeout(500)
    const opt = p.getByRole('option', { name: '2:00 PM' }); await act(opt); await p.waitForTimeout(400)
    ok(t + 'time chosen, message gone', (await opt.getAttribute('aria-selected')) === 'true' && !(await p.getByText('Choose a time.').first().isVisible().catch(() => false)))
    // the wheels
    const wheel = p.getByRole('listbox', { name: /People/ }); await wheel.scrollIntoViewIfNeeded()
    if (way === 'keys') { await wheel.focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowDown') } else { const b = await wheel.boundingBox(); await act(p.getByRole('listbox', { name: /People/ }).locator('xpath=.')).catch(() => {}); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.wheel(0, 40) }
    await p.waitForTimeout(900)
    const name = p.getByLabel('Name'); await name.fill('Ana'); await p.waitForTimeout(100)
    // it was taken meanwhile
    await p.evaluate(() => window.taken.add('2026-11-10T14:00'))
    await act(p.getByRole('button', { name: 'Book', exact: true })); await p.waitForTimeout(1500)
    ok(t + 'said to be taken, and gone', (await p.getByText('That time was taken').count()) > 0 && (await opt.count()) === 0, (await log()).split('\n').at(-2))
    ok(t + 'month stays', (await p.getByText('November 2026').count()) > 0)
    await act(p.getByRole('option', { name: '2:30 PM' })); await p.waitForTimeout(300)
    await p.evaluate(() => (window.fail = true))
    await act(p.getByRole('button', { name: 'Book', exact: true })); await p.waitForTimeout(500)
    ok(t + 'result: focus on the title', (await p.evaluate(() => document.activeElement.textContent)) === 'Asking the clinic', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 100)))
    const y = await p.getByRole('heading', { name: 'Asking' }).boundingBox(); ok(t + 'and in sight', y.y > 0 && y.y < 850, JSON.stringify(y))
    await p.waitForTimeout(1200); ok(t + 'error', (await p.getByText('Nothing was booked').count()) === 1)
    await act(p.getByRole('button', { name: 'Try again' })); await p.waitForTimeout(300); ok(t + 'focus not lost', await p.evaluate(() => document.activeElement !== document.body), await p.evaluate(() => document.activeElement.tagName))
    await p.waitForTimeout(1100); ok(t + 'done', (await p.getByText('See you soon').count()) === 1)
    // cancel it by holding; it fails once
    await p.evaluate(() => (window.bad = true)); await act(p.getByRole('button', { name: 'Cancel the visit' })); await p.waitForTimeout(600)
    const hold = p.getByRole('dialog').getByRole('button', { name: 'Hold to cancel' })
    const press = async (ms) => { if (way === 'keys') { await hold.focus(); await p.keyboard.down('Space'); await p.waitForTimeout(ms); await p.keyboard.up('Space') } else { const b = await hold.boundingBox(); if (phone) { const c = await p.context().newCDPSession(p); const at = [{ x: b.x + 60, y: b.y + 15 }]; await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at }); await p.waitForTimeout(ms); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) } else { await p.mouse.move(b.x + 60, b.y + 15); await p.mouse.down(); await p.waitForTimeout(ms); await p.mouse.up() } } }
    await press(500); await p.waitForTimeout(500); ok(t + 'let go too soon: nothing', !/hold failed/.test(await log()) && (await hold.getAttribute('data-state')) === 'idle')
    await press(1500); await p.waitForTimeout(900); ok(t + 'failed once, says so', /hold failed/.test(await log()) && /Did not work/.test(await hold.innerText()), await hold.innerText())
    await press(1500); await p.waitForTimeout(1500); ok(t + 'cancelled: the form is back, no dialog', (await p.getByRole('dialog').count()) === 0 && (await p.getByText('Book a visit').count()) === 1, await p.evaluate(() => document.activeElement.outerHTML.slice(0, 80)))
    ok(t + 'page can be pressed and scrolled', await p.evaluate(() => !document.querySelector('main').closest('[inert]') && getComputedStyle(document.body).overflow !== 'hidden' && getComputedStyle(document.documentElement).overflow !== 'hidden'))
    // the month nobody has
    await p.waitForTimeout(300)
    for (let i = 0; i < 4 && !(await p.getByText('December 2026').count()); i++) { await act(p.getByRole('button', { name: 'Next' })); await p.waitForTimeout(1100) }
    console.log('    december:', (await p.locator('form [role=group]').first().innerText()).replace(/\n/g, '|').slice(-120))
    // cookies again
    await act(p.getByRole('button', { name: 'Cookies' })); await p.waitForTimeout(500); ok(t + 'asked again: switch on, focus in it', (await card.getByRole('switch', { name: 'Statistics' }).isChecked()) && (await card.evaluate((c) => c.contains(document.activeElement))))
    await p.keyboard.press('Escape'); await p.waitForTimeout(500); ok(t + 'Escape leaves it as it was', (await card.count()) === 0 && (await p.locator('main[data-stat=true]').count()) === 1 && (await p.evaluate(() => document.activeElement.textContent)) === 'Cookies', await p.evaluate(() => document.activeElement.textContent))
    // the sheet and the page show one value
    await act(p.getByRole('button', { name: 'Change duration' })); await p.waitForTimeout(800)
    const w2 = p.getByRole('dialog').getByRole('listbox'); await w2.focus(); await p.keyboard.press('Home'); await p.waitForTimeout(400); await p.keyboard.press('Escape'); await p.waitForTimeout(700)
    ok(t + 'sheet and page agree', (await p.locator('input[name=mins]').inputValue()) === '15', await p.locator('input[name=mins]').inputValue())
    ok(t + 'no wider', (await wide()) <= 0, await wide()); await p.done()
  }
}
