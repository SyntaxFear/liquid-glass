module.exports = async ({ open, ok, settle }) => {
  const at = async (n, o) => { const p = await open(`z/${n}`, { nogl: true, width: 700, height: 700, timeout: 8000, ...o }); p.f = p.getByRole('combobox').first(); p.v = async (m) => { await settle(p, 400); return { out: await p.locator('output').textContent(), typed: await p.f.inputValue() } }; return p }
  const go = async (what, n, enter, word, want) => { const p = await at(n); await enter(p); await settle(p, 500); await p.f.click(); await settle(p, 300); await p.keyboard.type(word); await settle(p, 300); const typed = await p.f.inputValue(); await p.keyboard.press('Enter'); const s = await p.v(); ok(`${what}: "${word}" takes the place of the name`, typed === word && s.out === want, JSON.stringify({ typed, ...s })); await p.context().close() }
  const dialog = (p) => p.getByRole('button', { name: 'Open' }).click()
  await go('zone, page, first press', 'ZonePage', async () => {}, 'berl', 'Europe/Berlin')
  await go('zone, page, after Tab', 'ZonePage', async (p) => { await p.getByRole('button', { name: 'Before' }).focus(); await p.keyboard.press('Tab') }, 'berl', 'Europe/Berlin')
  await go('zone, dialog', 'ZoneDialog', dialog, 'berl', 'Europe/Berlin')
  await go('zone, dialog, New York', 'ZoneDialog', dialog, 'new york city', 'America/New_York')
  await go('country, dialog', 'CountryDialog', dialog, 'port', 'PT')
  await go('combobox, dialog', 'BoxDialog', dialog, 'qui', 'Quince')
  // What is to stay: a second press puts the caret, a drag takes some letters, two presses a word
  const p = await at('ZoneDialog'); await dialog(p); await settle(p, 500); const r = await p.f.boundingBox(), y = r.y + r.height / 2
  await p.f.click(); await settle(p, 700); await p.f.click(); const c = await p.f.evaluate((e) => [e.selectionStart, e.selectionEnd]); ok('a second press puts the caret', c[0] === c[1], String(c)); await p.context().close()
  const q = await at('ZoneDialog'); await dialog(q); await settle(q, 500); const b = await q.f.boundingBox(); await q.mouse.move(b.x + 60, y); await q.mouse.down(); await q.mouse.move(b.x + 2, y, { steps: 6 }); await q.mouse.up(); await settle(q, 200); const d = await q.f.evaluate((e) => [e.selectionStart, e.selectionEnd, e.value.length]); console.log('dragged', String(d)); ok('the list opens at the press', await q.getByRole('listbox').count() > 0); await q.context().close()
}
