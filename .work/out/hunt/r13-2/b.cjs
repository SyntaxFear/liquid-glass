// chat: swipe, open, keyboard, send, reactions, menus, lightbox, back
const KB = require('./kb.cjs')
module.exports = async ({ open }) => { const h = await open('app', { gl: true, touch: true, theme: 'dark', notch: true, pg: 'chat', init: KB.init }); const { p } = h; let n = 0
  const shot = async (w, ms = 1500) => { await h.wait(ms); await h.shot(`b${String(n++).padStart(2, '0')}-${w}`) }
  const step = async (w, f, ms) => { try { await f(); await shot(w, ms) } catch (e) { console.log('!!', w, e.message.slice(0, 200)) } }
  const row = (t) => p.locator('#rows').getByText(t, { exact: true })
  await step('swipe', async () => { const a = await h.mid(row('Kwame Mensah')); await h.wait(1500); await h.flick({ x: 330, y: a.y }, -150, 0, 20, 30) })
  await step('far', async () => { const a = await h.mid(row('Mateo Silva')); await h.flick({ x: 350, y: a.y }, -320, 0, 20, 40) }, 2600)
  await step('undo', () => h.tap(p.getByRole('button', { name: 'Undo' }).last()), 2500)
  await step('select', () => h.tap(p.getByRole('button', { name: 'Select' })))
  await step('picked', async () => { await h.tap(row('Ana Beridze')); await h.wait(400); await h.tap(row('Yuki Tanaka')) }, 2500)
  await step('done', () => h.tap(p.getByRole('button', { name: 'Done' })), 1500)
  await step('chat', () => h.tap(row('Ana Beridze')), 3000)
  await step('up', async () => { await h.flick({ x: 200, y: 300 }, 0, 350, 10, 16) }, 2000)
  await step('field', async () => { await h.tap(p.locator('textarea')); await p.evaluate(() => kb(336, true)); await p.evaluate(KB.show, 336) }, 1500)
  await step('typed', async () => { await p.keyboard.type('Shall I bring the big rope and the small stove, or does your aunt have both of them there?') }, 1500)
  await step('sent', () => h.tap(p.getByRole('button', { name: 'Send' })), 900)
  await step('answer', async () => {}, 3000)
  await step('at', async () => { await h.tap(p.locator('textarea')); await p.keyboard.type('Ask @k') }, 2500)
  await step('atpick', () => h.tap(p.getByRole('option').first()), 1500)
  await step('nokb', async () => { await p.evaluate(() => { document.activeElement.blur(); document.getElementById('KB')?.remove(); return kb(0) }) }, 1500)
  await step('more', () => h.tap(p.getByRole('button', { name: 'More' })), 2000)
  await step('unmore', () => h.tap({ x: 100, y: 500 }), 1500)
  await step('mic', () => h.tap(p.getByRole('button', { name: /voice|record/i }).first()), 1500)
  console.log(h.errs.slice(0, 6).join('\n')) }
