const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('roast/App', { nogl: true, width: 390, height: 844, touch: true, theme: 'dark' })
  const c = await p.context().newCDPSession(p), T = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  const drag = async (x, y, x2, y2, n = 10) => { await T('touchStart', x, y); for (let i = 1; i <= n; i++) { await T('touchMove', x + ((x2 - x) * i) / n, y + ((y2 - y) * i) / n); await settle(p, 16) } }
  const tab = async (n) => { await p.getByRole('tab', { name: n }).tap(); await settle(p, 700) }
  const ch = p.getByRole('slider', { name: 'Santos, price' }), b = await ch.boundingBox(); await drag(b.x + 60, b.y + 100, b.x + 250, b.y + 100); await settle(p, 300); await pic(p, 'f1'); console.log(await ch.getAttribute('aria-valuetext')); await T('touchEnd'); await settle(p, 500); await pic(p, 'f2'); console.log(await p.locator('[data-limit]').textContent())
  await tab('Blends'); await p.getByRole('button', { name: 'Taste of Dawn' }).tap(); await settle(p, 900); const q = await p.getByRole('group', { name: 'Taste of Dawn' }).last().boundingBox(); await drag(q.x + 100, q.y + 80, q.x + 200, q.y + 180); await pic(p, 'f3'); await T('touchEnd'); await settle(p, 400); console.log('scroll', await p.evaluate(() => scrollY)); await p.getByRole('button', { name: 'Taste of Dawn' }).tap(); await settle(p, 900); await pic(p, 'f4')
  for (let i = 0; i < 3; i++) { await p.getByRole('button', { name: /^Like Dawn/ }).tap(); await settle(p, 90) } await settle(p, 1200); console.log('three presses', await p.getByRole('button', { name: /^Like Dawn/ }).getAttribute('aria-pressed'), (await p.getByRole('button', { name: /^Like Dawn/ }).innerText()).split('\n').at(-1))
  const fl = p.getByRole('slider', { name: 'From sack to cup' }); await fl.scrollIntoViewIfNeeded(); const fb = await fl.boundingBox(); console.log(JSON.stringify(fb)); await drag(fb.x + 250, fb.y + 40, fb.x + 40, fb.y + 40, 6); await T('touchEnd'); await settle(p, 900); await pic(p, 'f5'); await p.getByText('Pack', { exact: true }).first().tap({ force: true }); await settle(p, 700); await pic(p, 'f6')
  await tab('Tasting'); await p.getByRole('option', { name: /15:00/ }).tap(); await settle(p, 300); await pic(p, 'f7'); await p.getByRole('button', { name: 'Book' }).tap(); await settle(p, 1400); await pic(p, 'f8'); ok('no wider', (await wide(p)) <= 0)
  await p.done()
}
