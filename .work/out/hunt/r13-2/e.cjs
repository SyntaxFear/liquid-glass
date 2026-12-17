const KB = require('./kb.cjs')
module.exports = async ({ open }) => { const h = await open('app', { gl: true, touch: true, theme: 'dark', notch: true, pg: 'plan', init: KB.init }); const { p } = h; p.setDefaultTimeout(12000); let n = 0
  const shot = async (w, ms = 1500) => { await h.wait(ms); await h.shot(`e${String(n++).padStart(2, '0')}-${w}`) }
  const step = async (w, f, ms) => { try { await f(); await shot(w, ms) } catch (e) { console.log('!!', w, e.message.slice(0, 200)) } }
  const D = p.locator('#trip')
  const at = async (l) => { await l.evaluate((e) => e.scrollIntoView({ block: 'center' })); await h.wait(700); await h.tap(l) }
  const shut = async () => { await p.keyboard.press('Escape'); await h.wait(1200) }
  await h.tap(p.getByRole('button', { name: 'Add' })); await h.wait(1500); await h.tap(p.getByRole('menuitem', { name: 'Trip' })); await h.wait(2500)
  await step('multi', () => at(D.locator('input[role=combobox]').nth(1)), 3000); await shut()
  await step('select', () => at(D.locator('button[role=combobox]').first()), 3000)
  await step('boat', () => h.tap(p.getByRole('option', { name: 'Boat' })), 1500)
  await step('phone', () => at(D.locator('button[role=combobox]').nth(1)), 3500); await shut()
  await step('colour', () => at(D.getByRole('button', { name: /6155f5|colou?r/i }).first()), 3500); await shut()
  await step('end', () => D.locator('textarea').evaluate((e) => e.scrollIntoView()), 1500)
  await step('note', async () => { await h.tap(D.locator('textarea')); await p.keyboard.type('Two of us come later.'); await p.evaluate(() => kb(336, true)); await p.evaluate(KB.show, 336) }, 1500)
  await p.evaluate(() => { document.activeElement.blur(); document.getElementById('KB')?.remove(); return kb(0) }); await h.wait(600)
  await step('pull', () => h.flick({ x: 195, y: 100 }, 0, 420, 12, 20), 2500)
  await step('keep', () => h.tap(p.getByRole('button', { name: 'Keep it' })), 2000)
  await step('cancel', () => h.tap(p.getByRole('button', { name: 'Cancel' })), 2000)
  await step('away', () => h.tap(p.getByRole('button', { name: 'Throw away' })), 2500)
  console.log(await h.menus(), await h.focus())
  console.log(h.errs.slice(0, 6).join('\n')) }
