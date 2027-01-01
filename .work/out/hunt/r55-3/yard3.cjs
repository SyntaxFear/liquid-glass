const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('yard/App', { nogl: true, width: 1280, height: 860 }); const B = (n, o = {}) => p.getByRole('button', { name: n, exact: true, ...o })
  await B('Berths').click(); await settle(p, 800); await pic(p, 'y3a'); const m = p.getByLabel('Berths').last()
  await p.getByRole('combobox', { name: 'Boat' }).or(p.getByRole('button', { name: /Boat/ })).first().click(); await settle(p, 500); await p.getByRole('option', { name: 'Skua' }).click(); await settle(p, 1200); await pic(p, 'y3b'); console.log('focus', await focus(p))
  await p.getByRole('button', { name: /^Zoom in/ }).click(); await p.getByRole('button', { name: /^Zoom in/ }).click(); await settle(p, 1000); await pic(p, 'y3c')
  await p.getByRole('button', { name: 'All boats' }).click(); await settle(p, 1400); await pic(p, 'y3d')
  await p.getByRole('button', { name: /^Dunlin/ }).click(); await settle(p, 900); await pic(p, 'y3e'); console.log(await focus(p)); await p.keyboard.press('Escape'); await settle(p, 400); console.log('esc', await focus(p)); await pic(p, 'y3f')
  // user menu, crane
  await p.getByRole('button', { name: /^Account/ }).click(); await settle(p, 500); await pic(p, 'y3g'); await p.getByRole('menuitem', { name: 'Set the crane' }).click(); await settle(p, 1400); await pic(p, 'y3h'); console.log('crane', await focus(p))
  const w = p.getByRole('listbox'); await w.nth(0).focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await settle(p, 900); await pic(p, 'y3i')
  const b = await w.nth(0).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.wheel(0, 120); await settle(p, 1200); await B('Set it').click(); await settle(p, 800); console.log('lift', await p.locator('[data-lift]').textContent(), await focus(p))
  await B('Cancel').count(); await p.getByRole('button', { name: /^Crane at/ }).click(); await settle(p, 1000); await pic(p, 'y3j'); await p.keyboard.press('Escape'); await settle(p, 500); console.log(await focus(p))
  await p.getByRole('button', { name: /^Account/ }).click(); await p.getByRole('menuitem', { name: 'Light or dark' }).click(); await settle(p, 700); await pic(p, 'y3k')
  await B('Toggle sidebar').or(p.getByRole('button', { name: /sidebar/i })).first().click(); await settle(p, 900); await pic(p, 'y3l')
  await p.done()
}
