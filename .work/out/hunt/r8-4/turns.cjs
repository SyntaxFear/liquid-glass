// a sideways drag that then goes down keeps what it chose; dense events, small slant; what onChange/commit is told
module.exports = async ({ open, wait }) => {
  const h = await open('range-slider', { touch: true }), v = () => h.p.evaluate(() => [document.querySelector('[data-stage] input').value, Math.round(scrollY)].join(' y'))
  const box = async () => { await h.p.evaluate(() => { const b = document.querySelector('[data-stage] .cursor-grab').getBoundingClientRect(); scrollTo(0, scrollY + b.top - 500) }); await wait(300); return h.p.locator('[data-stage] .cursor-grab').first().boundingBox() }
  const go = async (n, f0, pts, dt = 8) => { const b = await box(), a = await v(), x = b.x + b.width * f0, y = b.y + b.height / 2; await h.T('touchStart', [{ x, y }]); for (const [dx, dy] of pts) { await h.T('touchMove', [{ x: x + dx, y: y + dy }]); await wait(dt) } const m = await v(); await h.T('touchEnd', []); await wait(700); console.log(n, '|', a, '> held', m, '> end', await v()) }
  const line = (dx, dy, n) => Array.from({ length: n }, (_, i) => [dx * (i + 1) / n, dy * (i + 1) / n])
  await go('warm', 0.1, line(0, -100, 20))
  for (const deg of [0, 5, 10, 15, 20, 30]) await go(`up, ${deg} deg off, 4 px a move`, 0.8, line(Math.tan(deg * Math.PI / 180) * -160, -160, 40))
  await go('sideways 80, then up 150', 0.4, [...line(80, 0, 20), ...line(0, -150, 30).map(([x, y]) => [80, y])])
  await go('sideways 80', 0.4, line(80, 0, 20)); await go('tap', 0.2, [])
  console.log(h.errs)
}
