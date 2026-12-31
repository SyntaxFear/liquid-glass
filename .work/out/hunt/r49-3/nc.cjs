module.exports = async (L, { ok, settle }) => {
  for (const how of (process.env.HOW ?? 'Page,Sheet,Popover').split(',')) {
    const p = await L.phone('glass-notification-center-basic', how); const box = p.locator('[data-glass-notifications]'), rows = p.locator('[data-glass-notification]:not([inert])'), row = (id) => p.locator(`[data-glass-notification=${id}]`)
    const cov = (await L.covered(p, 'button')).filter((c) => c.on !== 1 || c.out || c.w < 24 || c.h < 24); if (cov.length) console.log(how, 'covered', JSON.stringify(cov).slice(0, 500))
    if (how === 'Page') await L.scrolls(p, row('review'), 'a row')
    await L.press(p, box.getByRole('button', { name: /2 more/ }), 70, 600); ok(how + ': unfolds', await rows.count() === 6, '' + await rows.count())
    const top = await box.evaluate((e) => [...e.querySelectorAll('*')].map((x) => x.scrollHeight - x.clientHeight > 4 && /auto|scroll/.test(getComputedStyle(x).overflowY) ? 1 : 0).reduce((a, b) => a + b, 0)); console.log(how, 'scrollers', top)
    await L.press(p, box.getByRole('button', { name: /less/i }), 400, 600); ok(how + ': folds again', await rows.count() === 4, '' + await rows.count())
    // swipe a row open, then its red button
    await L.drag(p, row('photos'), -120, 3, { after: 600 }); let st = await L.state(p); ok(how + ': swiped, nothing shut', !st.shut && st.wide <= 390, JSON.stringify(st)); await L.shot(p, 'nc-swiped-' + how)
    const rm = p.getByRole('button', { name: /remove|clear|delete/i }); console.log(how, 'names', JSON.stringify(await rm.evaluateAll((l) => l.map((e) => e.getAttribute('aria-label') || e.innerText))))
    await L.drag(p, row('photos'), 120, 3, { after: 600 }); await L.drag(p, row('photos'), -300, 3, { n: 14, after: 900 }); ok(how + ': a whole swipe takes it away', await row('photos').count() === 0 || await row('photos').getAttribute('inert') !== null, `${await rows.count()}`)
    for (const [ms, w] of [[70, /read/i], [450, /^clear$/i]]) { await L.drag(p, row('review'), -120, 3, { after: 500 }); const tray = row('review').locator('[data-glass-item-cut] > div').first().getByRole('button', { name: w }); console.log(how, await tray.getAttribute('aria-label')); await L.press(p, tray, ms, 900); st = await L.state(p); ok(`${how}: tray button ${ms}`, !st.shut, JSON.stringify(st) + (await box.locator('h2 + span').innerText()) + await rows.count()) }
    await L.drag(p, box.locator('h2'), 0, 60, { rest: 200, after: 900 }); if (how !== 'Page') ok(how + ': a small pull on its head leaves it', (await L.state(p)).inside)
    await L.press(p, box.getByRole('button', { name: /clear.*mail/i }), 300, 900); st = await L.state(p); ok(how + ': group gone, layer stays', !st.shut, JSON.stringify(st) + await rows.count())
    await L.press(p, box.getByRole('button', { name: /^clear/i }).first(), 70, 1100); st = await L.state(p); ok(how + ': all gone, says so, stays', !st.shut && await rows.count() === 0, JSON.stringify(st)); await L.shot(p, 'nc-empty-' + how)
    await L.turn(p); st = await L.state(p); ok(how + ': turned', st.inside && st.wide <= 760, JSON.stringify(st)); await p.done()
  }
}
