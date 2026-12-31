module.exports = async (L, { ok, settle }) => {
  const key = (p, k) => p.locator(`[data-glass-key="${k}"]`)
  { const p = await L.phone('TillSheet'); await L.press(p, p.getByRole('button', { name: 'Write' }), 70, 1000); const d = p.getByRole('dialog'), f = d.locator('input'); await L.press(p, f, 70, 400)
    for (const k of 'hello') await L.press(p, key(p, k), 50, 40); ok('sheet from the page: writes', await f.inputValue() === 'hello', await f.inputValue())
    await L.drag(p, key(p, 'Shift'), 0, 250); ok('drag down over the keys', await d.count() === 1); await L.drag(p, d.locator('h2'), 0, 420, { after: 1100 }); ok('the sheet is pulled away by its head', await d.count() === 0); await p.done() }
  for (const how of ['Page', 'Sheet']) { const p = await L.phone('TillFruit', how); const f = p.locator('[data-inside] input').first(); await L.press(p, f, 70, 600)
    for (const k of 'ap') await L.press(p, key(p, k), 60, 300); const o = p.getByRole('option'); ok(how + ' combobox: filtered', await o.count() === 2, `${await f.inputValue()} ${await o.count()}`)
    if (await o.count()) await L.press(p, o.last(), 70, 500); ok(how + ' combobox: chosen', /Apricot/.test(await f.inputValue()), await f.inputValue()); await p.done() }
  { const p = await L.phone('glass-virtual-keyboard-email', 'Page'); const f = p.locator('[data-inside] input').first()
    await L.press(p, key(p, 'Enter'), 70, 700); ok('says it is no address', /not an address/.test(await p.locator('[data-inside]').innerText())); await L.press(p, key(p, '@')); await L.press(p, key(p, 'a')); await L.press(p, key(p, '.com')); await L.press(p, key(p, 'Enter'), 70, 2000); ok('sent', /on its way/.test(await p.locator('[data-inside]').innerText()), await f.inputValue()); await p.done() }
  for (const theme of ['light', 'dark']) { const p = await L.phone('Till', theme === 'dark' ? 'Sheet' : 'Page', { nogl: false, theme, shape: 2, width: 360 }); const a = await L.at(p, key(p, 'g')); await L.T(p, 'touchStart', a); await settle(p, 300); await L.shot(p, 'vk-' + theme); await L.T(p, 'touchEnd'); await p.done() }
}
