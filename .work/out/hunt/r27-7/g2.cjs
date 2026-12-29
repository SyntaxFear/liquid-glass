const O = '/home/user/liquid-glass/.work/out/hunt/r27-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('g2/Pocket', { nogl: true, width: 390, height: 780, touch: true, wait: 1500 }); const s = await p.context().newCDPSession(p)
  const names = () => p.evaluate(() => [...document.querySelectorAll('[data-mark]')].map((e) => { const b = e.getBoundingClientRect(), m = document.querySelector('[data-glass-map]').getBoundingClientRect(); return `${e.getAttribute('aria-label')}@${Math.round(b.x + 22 - m.x)},${Math.round(b.y + 22 - m.y)}` }).join(' '))
  const touch = async (paths) => { const n = paths[0].length; for (let i = 0; i < n; i++) { await s.send('Input.dispatchTouchEvent', { type: i ? 'touchMove' : 'touchStart', touchPoints: paths.map((q, id) => ({ x: q[i][0], y: q[i][1], id })) }); await settle(p, 16) } await s.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
  const line = (x, y, X, Y, n = 14) => Array.from({ length: n }, (_, i) => [x + ((X - x) * i) / (n - 1), y + ((Y - y) * i) / (n - 1)])
  console.log('start', await names()); await touch([line(200, 420, 200, 260)]); await settle(p, 900); console.log('page scrolled', await p.evaluate(() => scrollY), await names()); await p.evaluate(() => scrollTo(0, 0)); await settle(p, 200)
  await touch([line(200, 300, 280, 305)]); await settle(p, 1000); console.log('sideways', await p.evaluate(() => scrollY), await names())

  await p.locator('[data-mark=sab]').tap(); await settle(p, 1200); console.log('tapped', await p.evaluate(() => s), await names()); await p.screenshot({ path: O + 't6.png' }); await p.locator('[role=application]').tap({ position: { x: 30, y: 30 } }); await settle(p, 500); console.log('ground', await p.evaluate(() => s)); await p.done()
  for (const theme of ['light', 'dark']) { p = await open('g2/Shops', { theme, height: 520, width: 900, wait: 3000 }); await p.evaluate(() => document.querySelector('[data-shop=vake]').click()); await settle(p, 4500); await p.screenshot({ path: O + `u-${theme}.png`, timeout: 40000 }); await p.done() }
}
