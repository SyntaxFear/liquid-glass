const J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  const at = (p) => p.evaluate(() => { const e = document.activeElement; return `${e.tagName} ${e.dataset.slotTime ?? e.getAttribute('aria-label') ?? e.innerText?.slice(0, 20) ?? ''}` })
  const only = process.env.ONLY ?? 'book,story,feed,reset'
  if (only.includes('book')) {
    const p = await open('rep/Book', { nogl: true, height: 1100 }), t = (n) => p.locator(`[data-slot-time="${n}"]`)
    const step = async (name, f, ms = 350) => { await f(); await settle(p, ms); console.log(name, '|', await at(p), '|', await p.evaluate(() => [window.v, new FormData(document.querySelector('form')).get('slot'), document.querySelector('[id$="-day"]')?.innerText].join(' '))) }
    await step('focus 12:15', () => t('2026-10-19T12:15').click())
    await step('others go', () => p.evaluate(() => slots((s) => s.filter((x) => x !== '2026-10-19T07:00'))))
    await step('it goes', () => p.evaluate(() => slots((s) => s.filter((x) => x !== '2026-10-19T12:15'))))
    await step('it becomes disabled', () => p.evaluate(() => slots((s) => s.map((x) => x === '2026-10-19T18:30' ? { value: x, disabled: true } : x))))
    await step('all of the day go', () => p.evaluate(() => slots((s) => s.filter((x) => (x.value ?? x) > '2026-10-20'))))
    await step('back', () => p.evaluate(() => slots(S)))
    await step('press 18:30', () => t('2026-10-19T18:30').click())
    await step('disabled while focused', () => p.evaluate(() => slots((s) => s.map((x) => x === '2026-10-19T18:30' ? { value: x, disabled: true } : x))))
    await step('press 7', () => t('2026-10-19T07:00').click()); await step('page picks and shuts', async () => { await p.evaluate(() => { window.onpick = (n) => slots((s) => s.filter((x) => x !== n)) }); await t('2026-10-19T12:15').click() })
    await p.evaluate(() => { window.onpick = null; slots(S) }); await settle(p, 200)
    await step('off, on', async () => { await t('2026-10-19T07:00').click(); await p.evaluate(() => more({ disabled: true })); await settle(p, 200); await p.evaluate(() => more({})) })
    await step('loading', async () => { await t('2026-10-19T12:15').focus(); await p.evaluate(() => { more({ loading: true }); slots([]) }); await settle(p, 200); await p.evaluate(() => { more({}); slots(S) }) })
    await step('readOnly', async () => { await p.evaluate(() => more({ readOnly: true })); await t('2026-10-19T18:30').click() }); await step('readOnly, on', () => p.getByRole('textbox', { name: 'Name' }).click())
    await step('day by hand', async () => { await p.evaluate(() => more({})); await t('2026-10-19T07:00').click(); await p.getByRole('gridcell', { name: /October 21/ }).click() })
    await step('month by hand', () => p.getByRole('button', { name: 'Next' }).click())
    await step('focus stays out while times go', async () => { await t('2026-10-21T07:00').click(); await p.getByText('Name', { exact: true }).click(); await p.mouse.click(900, 900); await p.evaluate(() => slots((s) => s.filter((x) => x !== '2026-10-21T07:00'))) })
    await p.done()
    // The window is left and the time that has the focus goes meanwhile.
    for (const away of ['window', 'frame']) { const q = await open('rep/Book', { nogl: true, height: 1100 }); const c = await q.context().newCDPSession(q)
      await q.locator('[data-slot-time="2026-10-19T12:15"]').click(); await settle(q, 200)
      if (away === 'window') { await c.send('Emulation.setFocusEmulationEnabled', { enabled: false }); const o = await q.context().newPage(); await o.bringToFront(); await settle(q, 200); console.log('left: hasFocus', await q.evaluate(() => document.hasFocus()), await at(q)); await q.evaluate(() => slots((s) => s.filter((x) => x !== '2026-10-19T12:15'))); await settle(q, 200); await o.close(); await q.bringToFront(); await settle(q, 300) } else { await q.evaluate(() => { const e = document.activeElement; e.dispatchEvent(new FocusEvent('blur')); e.dispatchEvent(new FocusEvent('focusout', { bubbles: true })); slots((s) => s.filter((x) => x !== '2026-10-19T12:15')) }); await settle(q, 300) }
      console.log('came back,', away, await at(q)); await q.done() }
    const k = await open('rep/Kept', { nogl: true }); console.log('kept', await k.evaluate(() => [document.querySelector('input[name=slot]').value, document.querySelector('[id$="-day"]').innerText, document.querySelectorAll('[aria-selected=true][data-slot-time]').length])); await k.done()
    const m = await open('rep/Months', { nogl: true }); await m.locator('[data-slot-time]').first().click(); for (let i = 0; i < 2; i++) { await m.getByRole('button', { name: 'Next' }).click(); await settle(m, 700); console.log('month', await at(m), await m.evaluate(() => [document.querySelector('p').innerText, document.querySelector('[id$="-day"]')?.innerText, document.querySelectorAll('td button:not([disabled]), [role=gridcell]:not([aria-disabled=true])').length])) } await m.done()
  }
  const said = (p) => p.evaluate(() => document.querySelector('[data-glass-story-viewer] > [role=status]')?.textContent ?? 'shut')
  if (only.includes('story')) for (const o of ['', '&own=1']) {
    const p = await open('rep/Sorted' + o, { nogl: true, width: 390, height: 780 }), say = []
    const step = async (n, f, ms = 600) => { await f(); await settle(p, ms); say.push(`${n}: ${await said(p)}`) }
    await step('open Ben', () => p.getByRole('button', { name: /^Ben/ }).click())
    for (const k of ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft', 'PageUp', 'PageDown', 'PageDown', 'ArrowRight', 'ArrowRight']) await step(k, () => p.keyboard.press(k))
    console.log(o, say.join('\n  '), J(await p.evaluate(() => [window.log, window.seen, [...document.querySelectorAll('nav li button')].map((b) => b.innerText.split('\n')[0]), document.activeElement.innerText?.slice(0, 5)])))
    say.length = 0; await step('reopen Ana', () => p.getByRole('button', { name: /^Ana/ }).click()); for (const k of ['PageDown', 'PageDown', 'PageDown', 'PageDown']) await step(k, () => p.keyboard.press(k)); console.log('again', say.join('\n  ')); await p.done()
    const q = await open('rep/Sorted' + o, { nogl: true, width: 390, height: 780 }); await q.getByRole('button', { name: /^Ana/ }).click(); await settle(q, 500); say.length = 0
    const go = async (n, f) => { await f(); await settle(q, 500); say.push(`${n}: ${await said(q)}`) }
    await go('PageDown', () => q.keyboard.press('PageDown')); await go('Cy goes', () => q.evaluate(() => set((a) => a.filter((x) => x.id !== 'Cy')))); await go('Ed comes', () => q.evaluate(() => set((a) => [one('Ed', 4), ...a]))); await go('PageDown', () => q.keyboard.press('PageDown')); await go('PageDown', () => q.keyboard.press('PageDown')); await go('PageUp', () => q.keyboard.press('PageUp')); await go('the one shown goes', () => q.evaluate(() => set((a) => a.filter((x) => x.id !== 'Dan')))); await go('PageDown', () => q.keyboard.press('PageDown')); await go('PageUp', () => q.keyboard.press('PageUp')); await go('Escape', () => q.keyboard.press('Escape')); console.log('changes', o, say.join('\n  ')); await q.done()
    const r = await open('rep/Sorted&ms=.4' + o, { nogl: true, width: 390, height: 780 }); await r.getByRole('button', { name: /^Ana/ }).click(); await settle(r, 5500); console.log('by itself', J(await r.evaluate(() => [window.log, window.seen]))); await r.done()
  }
  if (only.includes('feed')) for (const s of ['FeedSheet', 'FeedArea', 'FeedTabs', 'FeedLate']) for (const width of [1100, 390]) {
    const p = await open('rep/' + s, { nogl: true, width, height: 800, touch: width < 500 })
    if (s === 'FeedTabs') { await p.getByText('Feed', { exact: true }).last().click(); await settle(p, 400) }
    if (s === 'FeedLate') { await p.evaluate(() => bar(true)); await settle(p, 200) }
    await p.evaluate(() => { let e = document.querySelector('[data-slot=activity-feed]').parentElement; while (e && !(e.scrollHeight > e.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; e = e ?? document.scrollingElement; window.sc = e; e.scrollTop = 900 }); await settle(p, 400); await p.evaluate(() => window.fresh()); await settle(p, 500)
    console.log(s, width, J(await p.evaluate(() => { const b = [...document.querySelectorAll('[data-slot=activity-feed] button')].find((x) => /1 new/.test(x.innerText)), r = b.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { hit: b.contains(t), y: r.y, from: r.y - (window.sc === document.scrollingElement ? 0 : window.sc.getBoundingClientRect().y) } }))); await p.done()
  }
  if (only.includes('reset')) for (const o of ['', '&late=120', '&late=900']) { const p = await open('rep/Resets' + o, { nogl: true, height: 1000 }); await p.getByRole('button', { name: 'Reset', exact: true }).last().click(); await settle(p, 1500); console.log('reset', o, J(await p.evaluate(() => [window.now, window.calls, Object.fromEntries(new FormData(document.querySelector('form')))])))
    const s = p.getByRole('slider').first(); await s.focus(); await p.keyboard.press('ArrowRight'); await settle(p, 1300); await p.keyboard.press('ArrowRight'); await settle(p, 1300); console.log('  then right twice', J(await p.evaluate(() => window.now.xy))); await p.getByRole('button', { name: 'Reset', exact: true }).last().click(); await settle(p, 1300); console.log('  and reset', J(await p.evaluate(() => window.now.xy))); await p.done() }
}
