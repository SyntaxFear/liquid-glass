const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('podcast/App', { nogl: true, width: 1280, height: 900 })
  const go = async (n) => { await p.getByRole('link', { name: n, exact: true }).click(); await settle(p, 500) }
  // gradient by the keys: add, move, delete, angle, kind
  await go('Cover'); await p.getByRole('button', { name: /^Choose a gradient/ }).focus(); await p.keyboard.press('Enter'); await settle(p, 800); console.log(await focus(p))
  const d = p.getByRole('dialog'); await d.getByRole('button', { name: /Add/ }).click(); await settle(p, 400); console.log(await focus(p), await d.getByRole('slider').evaluateAll((l) => l.map((e) => e.getAttribute('aria-valuetext') + '@' + e.getAttribute('aria-valuenow'))))
  await d.getByRole('slider').nth(1).focus(); await p.keyboard.press('Shift+ArrowRight'); await p.keyboard.press('Enter'); await settle(p, 200); await pic(p, 'p6a'); await p.keyboard.press('Delete'); await settle(p, 300); console.log('deleted', await focus(p))
  const a = d.getByRole('textbox').first(); await a.fill('45'); await p.keyboard.press('Enter'); await settle(p, 300); console.log(await p.getByRole('button', { name: /^Choose a gradient/, includeHidden: true }).first().textContent(), 'open', await d.count())
  await p.keyboard.press('Escape'); await settle(p, 600); await p.getByRole('button', { name: 'Undo' }).click(); await settle(p, 400); console.log('undo', await p.getByRole('button', { name: /^Choose a gradient/ }).textContent())
  // empty name, too early; taken name
  await p.getByLabel('Name').fill(''); await p.keyboard.press('Enter'); await settle(p, 500); console.log('empty', await focus(p)); await p.getByLabel('Name').fill('Taken'); await p.keyboard.press('Enter'); await settle(p, 1300); await pic(p, 'p6b'); console.log('taken', await focus(p))
  await p.getByLabel('Name').fill('Nightly'); await p.keyboard.press('Enter'); await settle(p, 1200); await p.keyboard.press('Enter'); await settle(p, 1200); await pic(p, 'p6c')
  await go('Sound'); const s = p.getByRole('group', { name: 'Voice' }).getByRole('slider').first(); await s.focus(); for (let i = 0; i < 5; i++) { await p.keyboard.press('ArrowRight'); await settle(p, 750) } await settle(p, 500)
  await go('News'); await settle(p, 600); const r = p.locator('main li, li').filter({ hasText: 'Sound saved' }); console.log('rows', await r.count())
  await p.keyboard.press('Tab'); for (let i = 0; i < 14 && !/^BUTTON.*(1 more|2 more|3 more)/.test(await focus(p)); i++) await p.keyboard.press('Tab'); console.log(await focus(p)); await p.keyboard.press('Enter'); await settle(p, 600); await pic(p, 'p6d'); console.log(await focus(p))
  await p.keyboard.press('Tab'); console.log(await focus(p)); await p.keyboard.press('Tab'); console.log(await focus(p)); await p.keyboard.press('Enter'); await settle(p, 500); await pic(p, 'p6e'); console.log(await focus(p)); await p.keyboard.press('Enter'); await settle(p, 600); await pic(p, 'p6f'); console.log(await focus(p))
  await p.getByRole('button', { name: /^Notifications/ }).click(); await settle(p, 800); await p.keyboard.press('Escape'); await settle(p, 600); await pic(p, 'p6g')
  await p.done()
}
