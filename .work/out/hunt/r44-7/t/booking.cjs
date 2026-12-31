module.exports = async ({ go, ok, settle, HOW }) => {
  const top = (p) => p.evaluate(() => { const l = document.querySelector('[role=listbox]'); let e = l; while (e && !(e.scrollHeight > e.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; return [Math.round(e?.scrollTop ?? -1), Math.round(scrollY)] })
  const wheel = (p) => p.evaluate(() => { const l = document.querySelector('[role=listbox]'); let e = l; while (e && !(e.scrollHeight > e.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; e.scrollTop = 220 })
  {
    const p = await go('BookingOwn', { rate: 0 }); await wheel(p); await settle(p, 200)
    const a = await top(p)
    const off = await p.evaluate(() => { const r = [...document.querySelectorAll('[role=option]:disabled')].map((e) => e.getBoundingClientRect()).filter((b) => b.top > 200)[0]; return [r.x + r.width / 2, r.y + r.height / 2] })
    console.log('taken at', off, await p.evaluate(([x, y]) => document.elementFromPoint(x, y)?.outerHTML.slice(0, 90), off))
    await p.mouse.click(...off); await settle(p, 400); const b = await top(p)
    ok('a press on a taken time leaves the list where it is', a[0] === b[0], `${a} -> ${b} focus ${await p.evaluate(() => document.activeElement.dataset.slotTime)}`)
    await wheel(p); await settle(p, 200)
    const gap = await p.evaluate(() => { const r = [...document.querySelectorAll('[role=option]:not(:disabled)')].map((e) => e.getBoundingClientRect()).filter((b) => b.top > 200)[0]; return [r.right + 4, r.y + 20] })
    await p.mouse.click(...gap); await settle(p, 400); const c = await top(p); ok('a press between two times leaves the list where it is', a[0] === c[0], `${a} -> ${c}`)
    await p.done()
    const t = await go('BookingOwn', { rate: 0, width: 390, height: 700, touch: true }); await t.evaluate(() => { const o = [...document.querySelectorAll('[role=option]:disabled')].at(-1); scrollTo(0, o.getBoundingClientRect().top + scrollY - 200) }); await settle(t, 200); const s = await t.evaluate(() => scrollY)
    const o2 = await t.evaluate(() => { const r = [...document.querySelectorAll('[role=option]:disabled')].map((e) => e.getBoundingClientRect()).at(-1); return [r.x + r.width / 2, r.y + r.height / 2] })
    await t.touchscreen.tap(...o2); await settle(t, 400); ok('phone: a tap on a taken time leaves the page where it is', s === await t.evaluate(() => scrollY), `${s} -> ${await t.evaluate(() => scrollY)}`); const h = await t.evaluate(() => { const r = [...document.querySelectorAll('[role=presentation]')].filter((e) => e.textContent === 'Evening')[0].getBoundingClientRect(); return [r.x + 100, r.y + 6] }); if (h[1] > 0) { const s2 = await t.evaluate(() => scrollY); await t.touchscreen.tap(...h); await settle(t, 400); ok('phone: a tap on the word Evening leaves the page where it is', s2 === await t.evaluate(() => scrollY), `${s2} -> ${await t.evaluate(() => scrollY)}`) } await t.done()
  }
  for (const how of HOW) {
    const p = await go(`Booking&how=${how}`, { rate: how === 'now' ? 6 : 4 })
    const free = p.locator('[role=option]:not(:disabled)')
    await free.nth(1).click(); await free.nth(3).click(); await settle(p, 700)
    const v = await p.v(); const sel = await p.locator('[role=option][aria-selected=true]').getAttribute('data-slot-time')
    ok(`${how}: the last of two quick presses holds`, v === sel && v === '2026-10-19T09:30', `${v} ${sel} ${JSON.stringify(await p.said())}`)
    // another day, a time there, quickly
    await p.locator('[data-slot=calendar-day][data-value="2026-10-21"]').click(); await free.nth(2).click(); await settle(p, 700)
    ok(`${how}: another day and a time`, (await p.v())?.startsWith('2026-10-21'), `${await p.v()}`)
    ok(`${how}: the form has it`, await p.evaluate(() => new FormData(document.forms[0]).get('t')) === await p.v())
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); await settle(p, 600)
    ok(`${how}: keys`, await p.v() === await p.evaluate(() => document.activeElement.dataset.slotTime), await p.v())
    // its times go and come while one looks
    await p.evaluate(() => { window.loading(true); window.slots([]) }); await settle(p, 300); await p.evaluate(() => { window.slots(window.SLOTS.slice(0, 30)) }); await settle(p, 200); await p.evaluate(() => { window.slots(window.SLOTS); window.loading(false) }); await settle(p, 500)
    ok(`${how}: the value came through the fetch`, await p.locator('[role=option][aria-selected=true]').getAttribute('data-slot-time') === await p.v())
    // months quickly
    await p.getByRole('button', { name: /next/i }).first().click(); await p.getByRole('button', { name: /previous/i }).first().click(); await p.getByRole('button', { name: /next/i }).first().click(); await settle(p, 900)
    ok(`${how}: the month`, /November/.test(await p.locator('form').innerText()), (await p.locator('form').innerText()).slice(0, 60))
    await p.evaluate(() => window.wait()); await settle(p, 200); await p.evaluate(() => window.come()); await settle(p, 500)
    ok(`${how}: whole after Suspense`, await p.locator('[role=option]').count() > 0 && await p.evaluate(() => new FormData(document.forms[0]).get('t')) === await p.v())
    await p.done()
  }
}
