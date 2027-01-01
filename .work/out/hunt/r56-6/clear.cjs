module.exports = async ({ open, ok, settle }) => {
  for (const [s, name] of [['Plain', 'Font'], ['Forms', 'Font'], ['Forms', 'City']]) for (const way of ['Tab', 'Escape Tab', 'Enter', 'Escape Enter', 'press beside']) {
    const p = await open('clear/' + s, { nogl: true }), f = p.getByRole('combobox', { name }), log = []
    const at = async (w) => log.push(`${w}: field "${await f.inputValue()}" v ${await p.locator('#v').textContent()} open ${await f.getAttribute('aria-expanded')}`)
    await f.click(); await settle(p, 400); await p.keyboard.press('Control+A'); await p.keyboard.press('Backspace'); await settle(p, 400); await at('emptied')
    if (way === 'press beside') await p.mouse.click(700, 700); else for (const k of way.split(' ')) { await p.keyboard.press(k); await settle(p, 500); await at(k) }
    await settle(p, 500); await at('after')
    if (s === 'Forms') { await p.getByRole('button', { name: /Send/ }).click(); await settle(p, 800); await at('sent') }
    console.log(s, name, '|', way, '|', log.join(' ; ')); await p.done() } }
