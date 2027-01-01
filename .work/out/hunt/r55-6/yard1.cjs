const D = '/home/user/liquid-glass/.work/out/hunt/r55-6'
module.exports = async (x) => {
  const { open, settle } = x, T = !!process.env.TOUCH, G = process.env.GL === '1'
  const p = await open('yard/App', { nogl: !G, width: T ? 390 : 1280, height: T ? 844 : 900, touch: T, wait: 300 })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, T ? 'yt' : G ? 'yg' : 'y'), go = (l) => T ? l.tap() : l.click()
  const c = T && await p.context().newCDPSession(p)
  const nav = (n) => go(p.getByRole('tablist', { name: 'Yard' }).getByRole('tab', { name: n }))
  const drag = async (pts) => { if (T) { const t = (type, q) => c.send('Input.dispatchTouchEvent', { type, touchPoints: q ? [{ x: q[0], y: q[1] }] : [] }); await t('touchStart', pts[0]); for (const q of pts.slice(1)) { await t('touchMove', q); await settle(p, 30) } await t('touchEnd') } else { await p.mouse.move(...pts[0]); await p.mouse.down(); for (const q of pts.slice(1)) await p.mouse.move(...q, { steps: 4 }); await p.mouse.up() } }
  const sheet = () => p.getByRole('application').or(p.locator('canvas')).first()
  await pic(0); await settle(p, 1100); await pic(1)
  await step('open kelp', () => go(b('Open').nth(1)), 1000); await pic(2)
  await step('send empty', () => go(b('Save the job')), 900); await pic(3)
  const box = async () => { const r = await p.getByText('Where is it damaged?').evaluate((e) => { const q = e.closest('[data-slot]')?.parentElement ?? e.parentElement, s = [...document.querySelectorAll('.h-52')].at(-1).getBoundingClientRect(); return { x: s.x, y: s.y, w: s.width, h: s.height } }); return r }
  await step('draw', async () => { let r = await box(); await drag([[r.x + 100, r.y + 100], [r.x + 130, r.y + 120], [r.x + 170, r.y + 100]]); await drag([[r.x + 200, r.y + 110], [r.x + 240, r.y + 130], [r.x + 230, r.y + 90]]) }, 500); await pic(4)
  await step('undo', () => go(p.getByRole('button', { name: 'Undo' }).first())); await step('redo', () => go(p.getByRole('button', { name: 'Redo' }).first()))
  await step('paint', () => go(p.getByRole('button', { name: /New paint|gradient/i }).first()), 900); await pic(5)
  await step('preset', () => go(p.getByRole('dialog').locator('button').last()), 500); await pic(6)
  await step('drag a drop', async () => { const s = p.getByRole('dialog').getByRole('slider', { name: /Color stop/ }).first(), r = await s.boundingBox(); const X = r.x + r.width / 2, Y = r.y + r.height / 2; await drag([[X, Y], [X + 40, Y], [X + 70, Y]]) }, 400); await step('esc', () => p.keyboard.press('Escape'), 700); await pic(7)
  await step('sum', async () => { const g = p.getByRole('group', { name: 'Calculator' }); for (const k of ['1', '2', '0', 'times', '3', 'equals']) await go(g.locator(`[data-glass-key="${k}"]`).or(g.getByRole('button', { name: new RegExp('^' + k + '$', 'i') })).first()) }, 400); await pic(8)
  await step('parts', () => go(b('Parts')), 900); await step('find', () => p.getByRole('textbox', { name: 'Find a part' }).fill('oak'), 400); await step('add one', () => go(p.getByRole('list', { name: 'Parts' }).getByRole('button').nth(1)), 500); await pic(9); await step('done', () => go(b('Done')), 800)
  await step('hull', async () => { await go(p.getByRole('textbox', { name: 'Hull number' })); await p.keyboard.press('Control+a'); await p.keyboard.type('fi123') }); await step('save', () => go(b('Save the job')), 900); await pic(10)
  await step('type on', async () => { await go(p.getByRole('textbox', { name: 'Hull number' })); await p.keyboard.press('End'); await p.keyboard.type('45z900') }); await step('save: other boat', () => go(b('Save the job')), 1100); await pic(11); await step('save ok', () => go(b('Save the job')), 1100); await pic(12)
  await p.done()
}
