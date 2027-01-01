module.exports = async ({ open, settle }) => { for (const s of ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8']) for (const pick of [0, 1]) {
  const p = await open('clear/' + s, { nogl: true }), f = p.getByRole('combobox'); await f.focus(); if (pick) for (const q of ['ArrowDown', 'ArrowDown', 'Enter']) { await p.keyboard.press(q); await settle(p, 100) } await settle(p, 500)
  const was = await f.inputValue(); await p.keyboard.press('Control+A'); await p.keyboard.press('Backspace'); await settle(p, 500)
  console.log(s, pick ? 'picked by keys' : 'as it came', '|', was, '->', `"${await f.inputValue()}" told ${await p.locator('#v').textContent()} open ${await f.getAttribute('aria-expanded')}`); await p.done() } }
