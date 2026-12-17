const KB = require('./kb.cjs')
module.exports = async ({ open }) => { const h = await open('app', { gl: true, touch: true, theme: 'dark', notch: true, pg: 'plan', init: KB.init }); const { p } = h; p.setDefaultTimeout(12000); let n = 0
  const shot = async (w, ms = 1500) => { await h.wait(ms); await h.shot(`f${String(n++).padStart(2, '0')}-${w}`) }
  const step = async (w, f, ms) => { try { await f(); await shot(w, ms) } catch (e) { console.log('!!', w, e.message.slice(0, 200)) } }
  const note = p.locator('#trip textarea[rows="3"]')
  const drag = async (q, dx, dy, w) => { await h.T('touchStart', [q]); await h.wait(700); for (let i = 1; i <= 14; i++) { await h.T('touchMove', [{ x: q.x + dx * i / 14, y: q.y + dy * i / 14 }]); await h.wait(50) } await shot(w + '-held', 900); await h.T('touchEnd', []); await shot(w + '-let', 1600) }
  await h.tap(p.getByRole('button', { name: 'Add' })); await h.wait(1500); await h.tap(p.getByRole('menuitem', { name: 'Trip' })); await h.wait(2500)
  await step('note', async () => { await note.evaluate((e) => e.scrollIntoView({ block: 'center' })); await h.wait(600); await h.tap(note); await p.keyboard.type('Two of us come later.'); await p.evaluate(() => kb(336, true)); await p.evaluate(KB.show, 336) }, 1500)
  await p.evaluate(() => { document.activeElement.blur(); document.getElementById('KB')?.remove(); return kb(0) }); await h.wait(600)
  await step('pull', () => h.flick({ x: 195, y: 100 }, 0, 420, 12, 20), 2500)
  await step('keep', () => h.tap(p.getByRole('button', { name: 'Keep it' })), 2000)
  await step('cancel', () => h.tap(p.getByRole('button', { name: 'Cancel' })), 2000)
  await step('away', () => h.tap(p.getByRole('button', { name: 'Throw away' })), 2500)
  console.log(await h.menus(), await h.focus())
  await drag(await h.mid(p.locator('[data-sortable-handle]').first()), 0, 125, 'stop')
  await step('board', () => h.tap(p.getByRole('radio', { name: 'Board' }).or(p.getByText('Board', { exact: true })).last()), 2500)
  await drag(await h.mid(p.getByText('Book the ferry')), 150, 60, 'card')
  await step('days', () => h.tap(p.getByText('Days', { exact: true }).last()), 3000)
  const ev = p.locator('[data-event-value],[data-glass-event]').or(p.getByText('Lunch with Priya')).last(); await ev.evaluate((e) => e.scrollIntoView({ block: 'center' })).catch(() => {}); await h.wait(500)
  await step('event', () => h.tap(p.getByText('Lunch with Priya').last()), 2500); await p.keyboard.press('Escape'); await h.wait(900)
  await drag(await h.mid(p.getByText('Lunch with Priya').last()), 0, -90, 'event')
  console.log(h.errs.slice(0, 6).join('\n')) }
