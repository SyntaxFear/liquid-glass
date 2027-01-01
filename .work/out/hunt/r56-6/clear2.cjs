module.exports = async ({ open, settle }) => { for (const [s, mode] of [['Refuse', 'refused'], ['Refuse', 'focus only'], ['RefuseFont', 'refused'], ['RefuseFont', 'refused, slow'], ['RefuseFont', 'mouse pick, refused']]) {
  const p = await open('clear/' + s, { nogl: true }), f = p.getByRole('combobox'), k = async (...s) => { for (const q of s) { await p.keyboard.press(q); await settle(p, 70) } }, log = []
  const at = async (w) => log.push(`${w}: "${await f.inputValue()}" cross ${await p.getByRole('button', { name: 'Clear' }).count()} open ${await f.getAttribute('aria-expanded')} v ${await p.locator('#v').textContent()}`)
  if (/mouse/.test(mode)) { await f.click(); await settle(p, 400); await p.getByRole('option', { name: 'Courier New' }).click() } else { await f.focus(); await k('ArrowDown', 'ArrowDown', 'Enter') } await settle(p, 500); await at('chosen')
  if (/refused/.test(mode)) { await p.getByRole('button', { name: /Send/ }).focus(); await k('Enter'); await settle(p, 1000); await at('refused') }
  const w = /slow/.test(mode) ? 600 : 70
  await p.keyboard.press('Control+A'); await settle(p, w); await p.keyboard.press('Backspace'); await settle(p, w); await settle(p, 500); await at('emptied')
  await k('Escape'); await settle(p, 200); await at('Escape'); await k('Enter'); await settle(p, 1000); await at('Enter'); await k('Tab'); await settle(p, 500); await at('Tab')
  console.log(s, mode + '\n   ' + log.join('\n   ')); await p.done() } }
