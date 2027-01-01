const D = '/home/user/liquid-glass/.work/out/hunt/r56-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = process.env.TOUCH !== '0', N = T ? 'dt' : 'dm'
  const p = await open('desk/App', { nogl: true, width: T ? 390 : 1100, height: T ? 844 : 860, touch: T, wait: 1200 })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click(), c = await p.context().newCDPSession(p)
  const drag = async (l, dx, dy) => { const r = await l.boundingBox(), X = r.x + r.width / 2, Y = r.y + r.height / 2; if (T) { const t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await t('touchStart', X, Y); for (let i = 1; i <= 8; i++) { await t('touchMove', X + dx * i / 8, Y + dy * i / 8); await settle(p, 16) } await t('touchEnd') } else { await p.mouse.move(X, Y); await p.mouse.down(); await p.mouse.move(X + dx, Y + dy, { steps: 8 }); await p.mouse.up() } }
  const tab = (n) => go(p.getByRole('tab', { name: n })), d = p.getByRole('dialog')
  await step('job', () => go(p.getByText('Subtitles, part two')), 900); await pic(1)
  await step('sign', () => go(d.getByRole('button', { name: /Sign of the job/ })), 900); await pic(2); await step('rocket', () => go(p.getByRole('gridcell', { name: 'rocket' }).or(p.getByRole('button', { name: 'rocket' })).first()), 900)
  await step('font', () => go(p.getByRole('combobox', { name: 'Font of the text' })), 1000); await pic(3); await step('lora', () => go(p.getByRole('option', { name: 'Lora' }).first()), 800); await pic(4)
  await step('time', () => drag(d.getByRole('listbox', { name: /hour/ }), 0, -60), 1500); await pic(5)
  await step('delete', () => go(b('Delete')), 1100); await pic(6); await step('undo', () => go(b('Undo').first()), 800); await step('open again', () => go(p.getByRole('button', { name: 'Subtitles, part two' })), 900); await pic(7); await step('drag shut', () => drag(d.getByText('Subtitles, part two').first(), 0, 500), 1000)
  await step('news', () => go(b(/^News/)), 900); await pic(8); await step('read one', () => go(p.getByText('Two words of yours')), 600); await step('swipe away', () => T ? drag(p.getByText('Invoice 12 is late'), -260, 0) : go(b(/Clear Money/)), 900); await pic(9); await step('clear', () => go(d.getByRole('button', { name: /^Clear$|Clear all|Clear everything/ }).first()), 900); await pic(10); await step('esc', () => p.keyboard.press('Escape'), 900); await pic(11)
  await p.done()
}
