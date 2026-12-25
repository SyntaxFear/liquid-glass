const KB = require('./kb.cjs')
module.exports = async ({ open }) => { const h = await open('app', { gl: true, touch: true, theme: 'dark', notch: true, pg: 'plan', init: KB.init }); const { p } = h; let n = 0
  const shot = async (w, ms = 1500) => { await h.wait(ms); await h.shot(`d${String(n++).padStart(2, '0')}-${w}`) }
  const step = async (w, f, ms) => { try { await f(); await shot(w, ms) } catch (e) { console.log('!!', w, e.message.slice(0, 200)) } }
  const D = p.locator('#trip')
  const at = async (l) => { await l.evaluate((e) => e.scrollIntoView({ block: 'center' })); await h.wait(500); await h.tap(l) }
  await step('fab', () => h.tap(p.getByRole('button', { name: 'Add' })), 2000)
  await step('sheet', () => h.tap(p.getByRole('menuitem', { name: 'Trip' })), 3000)
  await step('empty', () => h.tap(p.getByRole('button', { name: 'Make it' })), 2000)
  await step('name', async () => { await p.keyboard.type('Lisbon'); await p.evaluate(() => kb(336, true)); await p.evaluate(KB.show, 336) }, 1500)
  await step('city', async () => { await h.tap(p.locator('#trip input[role=combobox]').first()); await h.wait(1200); await p.keyboard.type('li') }, 2500)
  await step('citypick', () => h.tap(p.getByRole('option', { name: 'Lisbon' })), 1500)
  await p.evaluate(() => { document.activeElement.blur(); document.getElementById('KB')?.remove(); return kb(0) })
  await step('range', () => at(D.getByRole('button', { name: /calendar|date/i }).first()), 3000)
  await step('days', async () => { await h.tap(p.getByRole('gridcell').filter({ hasText: /^12$/ }).last()); await h.wait(500); await h.tap(p.getByRole('gridcell').filter({ hasText: /^19$/ }).last()) }, 2500)
  console.log(await h.menus())
  await step('time', () => at(D.getByRole('button', { name: /time/i }).first()), 3000)
  await step('timepick', () => h.tap(p.getByRole('option').nth(20)), 2000)
  console.log(h.errs.slice(0, 6).join('\n')) }
