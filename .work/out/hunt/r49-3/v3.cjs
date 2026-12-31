module.exports = async (L, { ok, settle }) => {
  for (const [id, how] of (process.env.HOW ?? 'sides:Page,basic:Page,basic:Sheet,sides:Dialog,sides:Popover').split(',').map((x) => x.split(':'))) {
    const p = await L.phone('glass-viewer-360-' + id, how); const s = p.locator('[data-inside] [role=slider]'), v = async () => +(await s.getAttribute('aria-valuenow'))
    await settle(p, 800); const play = p.locator('[data-inside]').getByRole('button', { name: /turn/i })
    if (id === 'sides') { const a = await v(); await settle(p, 800); const b = await v(); ok(how + ': turns by itself', a !== b, a + ' ' + b); if (how === 'Page') { await L.scrolls(p, s, 'the picture'); ok(how + ': a scroll past it does not stop it', /Stop/.test(await play.getAttribute('aria-label'))) } if (/Stop/.test(await play.getAttribute('aria-label'))) await L.press(p, play); const c = await v(); await settle(p, 400); ok(how + ': stands', c === await v()) }
    else if (how === 'Page') { const a = await v(); await L.scrolls(p, s, 'the picture'); ok(how + ': angle as it was', a === await v(), a + ' ' + await v()) }
    let a = await v(); await L.drag(p, s, 100, 0, { rest: 150 }); let b = await v(); ok(how + ': slow drag turns', Math.abs(((b - a + 540) % 360) - 180) > 40, a + ' ' + b)
    a = await v(); await L.drag(p, s, -110, 4, { n: 5, step: 12, after: 40 }); b = await v(); await settle(p, 250); await L.press(p, s, 60, 100); const c = await v(); await settle(p, 500); ok(how + ': flick runs on, a tap stops it', b !== c && c === await v(), [a, b, c, await v()].join())
    await L.press(p, s, 700); ok(how + ': a hold turns nothing', c === await v())
    const f = p.locator('[data-inside] .touch-none').last(), fb = await f.boundingBox(); a = await v(); await L.drag(p, [fb.x + fb.width / 2 + 110, fb.y + 44], -20, 25, { rest: 100 }); b = await v(); ok(how + ': the ring', a !== b, a + ' ' + b)
    await L.press(p, play, 70, 700); const d = await v(); ok(how + ': plays', b !== d, b + ' ' + d); await L.press(p, play, 500, 300)
    if (id === 'sides') { await L.press(p, p.locator('[data-inside]').getByRole('button', { name: 'Back' }), 70, 900); ok(how + ': Back', await v() === 180, '' + await v()) }
    const st = await L.state(p); ok(how + ': there', st.shut === '' && st.wide <= 390, JSON.stringify(st))
    await L.turn(p); const s2 = await L.state(p); ok(how + ': turned round', s2.inside && s2.wide <= 760 && !s2.shut, JSON.stringify(s2)); await s.scrollIntoViewIfNeeded(); await settle(p, 300); a = await v(); const bb = await s.boundingBox(); await L.drag(p, [bb.x + bb.width / 2, Math.max(bb.y + 30, 80)], 120, 0, { rest: 100 }); ok(how + ': turns there', a !== await v(), `${a} ${await v()} ${JSON.stringify(bb)}`); await L.turn(p, 390, 760); ok(how + ': back', (await L.state(p)).wide <= 390)
    await p.done()
  }
}
