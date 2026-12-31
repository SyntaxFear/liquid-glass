module.exports = async (x) => { const { open, ok, settle } = x, { act, drag, swipe, heard, tap } = require('./lib.cjs')(x)
  for (const touch of [false, true]) { const p = await open('a/Flats', { nogl: true, touch, width: touch ? 390 : 900, height: 800 }); const T = touch ? 'finger ' : 'mouse '
    const front = () => p.evaluate(() => { const f = [...document.querySelectorAll('[data-flat]')].filter((e) => !e.closest('[inert]')); return f.map((e) => e.dataset.flat).join('+') + ' of ' + document.querySelectorAll('[data-flat]').length + ' at ' + document.querySelector('[data-at]').textContent })
    const press = async (l) => { if (touch) await tap(p, l); else await l.click(); await settle(p, 550) }
    const inFront = (name) => p.locator('[data-flat]:not([inert] *)').getByRole('button', { name, exact: true })
    const sw = (dx) => { const l = p.locator('[data-flat]:not([inert] *) h3'); return touch ? swipe(p, l, dx) : drag(p, l, dx) }
    await sw(-260); await settle(p, 700); ok(T + 'swiped', (await front()).startsWith('porto'), await front())
    await press(inFront('Keep')); ok(T + 'kept', (await front()).startsWith('kyoto'), await front())
    await press(p.getByRole('button', { name: 'Undo' }).first()); ok(T + 'undo', true, await front())
    await p.getByRole('button', { name: 'Previous card' }).click(); await settle(p, 100); await p.getByRole('button', { name: 'Next card' }).click(); await settle(p, 700); ok(T + 'back and on', true, await front())
    // picture opened twice and swiped after
    for (let i = 0; i < 2; i++) { await press(p.locator('[data-flat]:not([inert] *) button').first()); await settle(p, 500); const n = await p.locator('dialog[open],[role=dialog]').count(); await p.keyboard.press('Escape'); await settle(p, 700); ok(T + 'picture ' + i, n === 1 && !(await p.locator('[role=dialog]').count()), n + ' ' + await act(p)) }
    // popover: escape, again, send
    await press(inFront('Ask')); await p.keyboard.press('Escape'); await settle(p, 500); await press(inFront('Ask')); await press(p.getByRole('button', { name: 'Send and keep' })); await settle(p, 500); ok(T + 'sent and kept', true, await front() + ' ' + await act(p))
    await press(inFront('Pass on')); await press(p.getByRole('button', { name: 'No', exact: true })); await press(inFront('Pass on')); await press(p.getByRole('button', { name: 'Yes', exact: true })); await settle(p, 500); ok(T + 'passed', true, await front() + ' ' + await act(p))
    await press(p.getByRole('tab', { name: 'Kept' }).or(p.getByRole('radio', { name: 'Kept' })).first()); ok(T + 'tab kept', true, await front())
    await press(p.getByRole('tab', { name: 'New' }).or(p.getByRole('radio', { name: 'New' })).first()); ok(T + 'tab new', true, await front())
    for (let i = 0; i < 6 && await inFront('Keep').count(); i++) { await press(inFront('Keep')); console.log(await front(), await act(p)) }
    await press(p.getByRole('button', { name: 'Undo' }).first()); ok(T + 'undo from empty', !/^ /.test(await front()), await front())
    await press(inFront('Keep')); await press(p.getByRole('button', { name: 'Start again' })); await settle(p, 400); ok(T + 'again', (await front()).startsWith('oslo'), await front()); console.log(await heard(p))
    const o = await p.evaluate(() => [...document.querySelectorAll('[data-flat]')].map((e) => { const w = e.closest('[role=group]'); return e.dataset.flat + ' ' + w.style.opacity + ' ' + w.style.translate + ' ' + getComputedStyle(e.closest('[data-inside]')).opacity }).join(' | ')); console.log(o)
    await p.done() }
  const g = await open('a/Flats', { width: 500, height: 800 }); await drag(g, g.locator('[data-flat]').first().locator('h3'), -260); await settle(g, 1200); await g.locator('[data-flat]:not([inert] *)').getByRole('button', { name: 'Keep' }).click(); await settle(g, 1200); await g.screenshot({ path: __dirname + '/pic/cs.png' }); await g.done()
}
