const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('wedding/App', { nogl: true, width: 390, height: 780, touch: true })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, 'wm')
  const tab = (n) => p.getByRole('radio', { name: n, exact: true }).tap()
  await pic(1); const c = await p.context().newCDPSession(p)
  const T = (type, pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y })) })
  const g = await p.getByRole('slider', { name: 'The plan' }).boundingBox(); console.log(JSON.stringify(g))
  await step('gantt tap', () => p.touchscreen.tap(g.x + 140, g.y + g.height * .5)); await pic(2)
  await step('money', () => tab('Money'), 1200); await pic(3)
  await step('tick', () => p.getByRole('checkbox', { name: /Wine/ }).tap()); await pic(4)
  await step('change', () => b('Change').tap(), 800); await pic(5); await step('cancel', () => b('Cancel').tap())
  const t = p.getByRole('slider', { name: 'Where it goes' }); await t.scrollIntoViewIfNeeded(); await settle(p, 400); const tb = await t.boundingBox()
  await step('tile', () => p.touchscreen.tap(tb.x + 60, tb.y + 100)); await pic(6)
  const k = p.getByRole('slider', { name: 'Who pays what' }); await k.evaluate((e) => e.scrollIntoView({ block: 'center' })); await settle(p, 500); const kb = await k.boundingBox()
  await step('flow', () => p.touchscreen.tap(kb.x + kb.width / 2, kb.y + 60)); await pic(7)
  await step('footer', () => p.getByRole('contentinfo').getByRole('button', { name: 'The day' }).tap(), 700); await pic(8)
  await step('footer 2', () => p.getByRole('contentinfo').getByRole('button', { name: 'For guests' }).tap(), 700); await pic(9)
  await step('wishes', () => p.getByRole('contentinfo').getByRole('button', { name: 'Wishes' }).tap(), 900); await pic(10)
  await step('party', () => tab('Party')); await step('song', () => p.getByRole('button', { name: 'Late Bus Home', exact: true }).tap(), 900); await pic(11)
  await step('dark', () => b('Dark').tap(), 900); await pic(12)
  await p.done()
}
