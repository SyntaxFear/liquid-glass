const D = __dirname.replace(/\/t\/.*/, '')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('work/App', { nogl: true, width: 390, height: 760, touch: true })
  const c = await p.context().newCDPSession(p)
  const drag = async (x, y, x2, y2, n = 8, hold = 0) => { const s = (type, X, Y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: X, y: Y }] }); await s('touchStart', x, y); if (hold) await settle(p, hold); for (let i = 1; i <= n; i++) { await s('touchMove', x + (x2 - x) * i / n, y + (y2 - y) * i / n); await settle(p, 16) } await s('touchEnd') }
  const b = await p.getByRole('slider', { name: 'Where it goes' }).boundingBox()
  for (let i = 0; i < 6; i++) {
  await p.touchscreen.tap(b.x + b.width / 3, b.y + b.height / 2); await settle(p, 800); await p.screenshot({ path: `${D}/q${i}a.png`, clip: { x: 100, y: 400, width: 200, height: 120 } })
  await drag(b.x + b.width - 6, b.y + 60, b.x + 60, b.y + 90, 12, i % 2 ? 300 : 500); await settle(p, 750)
  await p.screenshot({ path: `${D}/q${i}b.png`, clip: { x: 100, y: 320, width: 200, height: 160 } }); await settle(p, 2500); await p.screenshot({ path: `${D}/q${i}c.png`, clip: { x: 100, y: 320, width: 200, height: 160 } }) }
  await p.done()
}
