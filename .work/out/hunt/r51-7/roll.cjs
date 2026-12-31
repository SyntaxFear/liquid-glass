const D = __dirname.replace(/\/t\/.*/, '')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('work/App', { nogl: true, width: 390, height: 760, touch: true })
  const c = await p.context().newCDPSession(p)
  const drag = async (x, y, x2, y2, n = 8, hold = 0) => { const s = (type, X, Y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: X, y: Y }] }); await s('touchStart', x, y); if (hold) await settle(p, hold); for (let i = 1; i <= n; i++) { await s('touchMove', x + (x2 - x) * i / n, y + (y2 - y) * i / n); await settle(p, 16) } await s('touchEnd') }
  const b = await p.getByRole('slider', { name: 'Where it goes' }).boundingBox()
  await p.touchscreen.tap(b.x + b.width / 3, b.y + b.height / 2); await settle(p, 700)
  await drag(b.x + b.width - 6, b.y + 60, b.x + 60, b.y + 90, 12, 500)
  for (const t of [100, 600, 600, 700, 1500]) { await settle(p, t); await p.screenshot({ path: `${D}/r${t}${Math.random().toString().slice(2, 4)}.png`, clip: { x: 0, y: 320, width: 390, height: 280 } }) }
  console.log(await p.evaluate(() => window.L.join('|')))
  await p.done()
}
