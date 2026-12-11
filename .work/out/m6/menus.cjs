const T = process.argv[2]
const at = (p) => p.evaluate(() => { const a = document.activeElement; return a === document.body ? 'BODY' : (a.getAttribute('aria-label') || a.innerText || a.tagName).slice(0, 24).replace(/\n/g, ' ') })
const openers = { Menu: (p) => p.getByRole('button', { name: 'Menu', exact: true }).click(), Dropdown: (p) => p.getByRole('button', { name: 'Dropdown' }).click(), File: (p) => p.getByRole('menuitem', { name: 'File' }).click(), Split: (p) => p.getByRole('button', { name: 'Split' }).click(), ctx: async (p) => { await p.locator('#ctx').focus(); await p.locator('#ctx').click({ button: 'right' }) }, Tools: (p) => p.getByRole('button', { name: 'Tools' }).click(), Row: async (p) => { await p.getByText('A row').hover(); await p.locator('[data-glass-item-more]').click() }, Fab: (p) => p.getByRole('button', { name: 'Fab' }).click() }
module.exports = async ({ open }) => {
  const kinds = (process.env.HOW || 'ask,late,rejects,throws').split(',')
  for (const h of kinds) { const p = await open('menus', { nogl: true, width: 1000, height: 640 }); p.setDefaultTimeout(6000)
    for (const [name, go] of Object.entries(openers)) { try {
      await p.evaluate((x) => { window.how = x; window.heard = []; window.ran = 0 }, h); await go(p); await p.waitForTimeout(450)
      const row = p.locator('[role=menu], [data-glass-popup]').getByText('Delete the board').last(); const r = (await row.count()) ? row : p.getByText('Delete the board').last(); await r.click(); await p.waitForTimeout(h === 'late' ? 1400 : 600)
      const s = await p.evaluate(() => [document.querySelectorAll('[role=menu]').length, window.heard.join() || '-', 'ran ' + window.ran]); let tail = await at(p)
      if (h === 'ask' || h === 'late') { await p.getByRole('button', { name: 'Cancel' }).click(); await p.waitForTimeout(600); tail = 'in dialog: ' + tail + ' | after: ' + (await at(p)) + ' ' + (await p.locator('output').innerText()) }
      console.log(T, h.padEnd(8), name.padEnd(9), 'menus', ...s, '| focus', tail); await p.keyboard.press('Escape'); await p.waitForTimeout(400)
    } catch (e) { console.log(T, h, name, 'ERR', e.message.slice(0, 160).replace(/\n/g, ' ')); await p.keyboard.press('Escape'); await p.waitForTimeout(400); await p.keyboard.press('Escape'); await p.waitForTimeout(400) } }
    await p.context().close() }
}
