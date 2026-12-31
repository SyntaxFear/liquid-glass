const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('wedding/App', { nogl: true, width: 390, height: 780, touch: true })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, 'pm')
  const c = await p.context().newCDPSession(p), T = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  const au = () => p.evaluate(() => { const a = document.querySelector('audio'); return a ? `${a.paused ? 'still' : 'plays'} ${a.currentTime.toFixed(1)}` : 'none' })
  let last = 0; const swipe = async (name) => { const g = await b(name).boundingBox(), y = last = g.y + 20; await T('touchStart', 280, y); for (let i = 1; i <= 8; i++) { await T('touchMove', 280 - 22 * i, y); await settle(p, 25) } await settle(p, 80); await T('touchEnd'); await settle(p, 600) }
  const red = () => p.touchscreen.tap(315, last)
  await step('party', () => p.getByRole('radio', { name: 'Party', exact: true }).tap()); await step('shuffle, repeat', async () => { await b(/Repeat/).tap() })
  await step('play last', () => b('Late Bus Home').tap(), 700)
  await step('swipe aunt', () => swipe("Aunt Ketevan's Favourite")); await pic(1)
  await step('remove', () => red(), 900); await pic(2); console.log(await au())
  await step('end, goes round', () => settle(p, 4600)); console.log(await au()); await pic(3)
  await step('swipe playing, remove', async () => { await swipe('The First Dance'); await red() }, 900); await pic(4); console.log(await au())
  await step('undo', () => b('Undo').first().tap(), 900); await pic(5)
  await step('next', () => b(/Next/).tap(), 700); console.log(await au()); await pic(6)
  await step('away', () => p.getByRole('radio', { name: 'Money', exact: true }).tap()); console.log(await au())
  await p.done()
}
