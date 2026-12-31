module.exports = async (L, { ok, settle }) => {
  const key = (p, k) => p.locator(`[data-inside] [data-glass-key="${k}"]`)
  for (const how of (process.env.HOW ?? 'Page,Sheet,Body,Dialog,Popover').split(',')) {
    const p = await L.phone('Till', how)
    const f = p.locator('[data-inside] input').first(); const v = () => f.inputValue()
    const cov = (await L.covered(p)).filter((c) => c.on !== 1 || c.out || c.w < 24); ok(how + ': every key in sight', !cov.length, JSON.stringify(cov).slice(0, 300))
    await L.press(p, f); const was = await L.state(p)
    for (const k of ['a', 'b', ' ', 'c']) await L.press(p, key(p, k), 60, 60)
    ok(how + ': writes', (await v()) === 'ab c', await v())
    await L.press(p, key(p, 'd'), 650); ok(how + ': a held letter is one', (await v()) === 'ab cd', await v())
    await L.press(p, key(p, 'Shift'), 60, 500); await L.press(p, key(p, 'E'), 60, 60); ok(how + ': capital', /cdE$/.test(await v()), await v())
    await L.press(p, key(p, 'to:signs')); await L.press(p, key(p, '1')); await L.press(p, key(p, 'to:letters')); ok(how + ': sign', /E1$/.test(await v()), await v())
    // two thumbs
    const [a, b] = [await L.at(p, key(p, 'x')), await L.at(p, key(p, 'y'))]
    await p.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: a[0], y: a[1], id: 0 }] }); await settle(p, 40)
    await p.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: a[0], y: a[1], id: 0 }, { x: b[0], y: b[1], id: 1 }] }); await settle(p, 40)
    await p.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [{ x: b[0], y: b[1], id: 1 }] }); await settle(p, 40); await L.T(p, 'touchEnd'); await settle(p, 300)
    ok(how + ': two thumbs', /xy$/.test(await v()), await v())
    await L.press(p, key(p, 'Backspace'), 1500); ok(how + ': delete runs', (await v()).length <= 1, await v())
    const st = await L.state(p); ok(how + ': nothing moved or shut', st.shut === '' && st.scroll === was.scroll && st.box === was.box && st.wide <= 390, JSON.stringify([was, st]))
    await L.drag(p, key(p, 'g'), 0, 160); ok(how + ': a drag down on a key writes nothing, shuts nothing', (await L.state(p)).shut === '' && !/g/.test(await v()), JSON.stringify([await L.state(p), await v()]))
    if (how === 'Page') await L.scrolls(p, key(p, 'h'), 'a key')
    await L.turn(p); const s2 = await L.state(p); ok(how + ': turned, still here', s2.inside && s2.wide <= 760, JSON.stringify(s2))
    if (how !== 'Page') { const e = key(p, 'Enter'); await e.scrollIntoViewIfNeeded(); await settle(p, 300); await L.press(p, key(p, 'q')); ok(how + ': writes turned', /q/.test(await v()), await v()) }
    await p.done()
  }
}
