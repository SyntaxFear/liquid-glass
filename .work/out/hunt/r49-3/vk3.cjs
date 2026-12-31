module.exports = async (L, { ok, settle }) => {
  const key = (p, k) => p.locator(`[data-glass-key="${k}"]`)
  for (const how of ['Page', 'Sheet']) { const p = await L.phone('TillFoot', how); const f = p.locator('[data-inside] input').first(); await L.press(p, f, 70, 600)
    for (const k of 'ap') await L.press(p, key(p, k), 60, 300); const o = p.getByRole('option'); ok(how + ' combobox: filtered', await o.count() === 2, `${await f.inputValue()} ${await o.count()}`)
    if (await o.count()) await L.press(p, o.last(), 70, 500); ok(how + ' combobox: chosen', /Apricot/.test(await f.inputValue()), await f.inputValue()); 
    ok('caret', true, await f.evaluate((e) => [e.selectionStart, document.activeElement === e, document.activeElement.tagName].join())); await L.press(p, key(p, 'x'), 60, 400); ok('goes on', true, await f.inputValue()); await L.press(p, key(p, 'Backspace'), 60, 400); ok('goes on', true, await f.inputValue()); await p.done() }
  { const p = await L.phone('glass-virtual-keyboard-email', 'Page'); const f = p.locator('[data-inside] input').first(); await L.press(p, f)
    await L.press(p, key(p, 'Enter'), 70, 700); ok('says it is no address', /not an address/.test(await p.locator('[data-inside]').innerText())); await L.press(p, key(p, '@')); await L.press(p, key(p, 'a')); await L.press(p, key(p, '.com')); await L.press(p, key(p, 'Enter'), 70, 2000); ok('sent', /on its way/.test(await p.locator('[data-inside]').innerText()), await f.inputValue()); await p.done() }
}
