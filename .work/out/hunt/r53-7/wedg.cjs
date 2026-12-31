const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('wedding/App', { width: 1100, height: 1250, theme: 'dark', wait: 2500 })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, 'wg')
  const tab = (n) => p.getByRole('radio', { name: n, exact: true }).click()
  const s = p.getByRole('slider', { name: 'The plan' }); await s.focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown')
  await settle(p, 1500); await pic(1)
  await step('money', () => tab('Money'), 1500)
  const m = await p.getByRole('slider', { name: 'Where it goes' }).boundingBox(); await p.mouse.move(m.x + 500, m.y + 100); await settle(p, 1800); await pic(2)
  await step('light', () => b('Dark').click(), 1000)
  const k = p.getByRole('slider', { name: 'Who pays what' }); await k.focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await settle(p, 1800); await pic(3)
  await step('wishes', () => tab('Wishes'), 2000); await pic(4)
  await step('hide', () => b('Hide Grandmother').click(), 1200); await pic(5); await step('undo', () => b('Undo').click(), 1500); await pic(6)
  await p.done()
}
