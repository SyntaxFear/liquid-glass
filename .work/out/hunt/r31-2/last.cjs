const O = __dirname
module.exports = async ({ open, ok, settle }) => {
  const out = (p) => p.locator('[data-out]').last().textContent()
  for (const n of ['Still', 'Poll']) for (const [far, ms] of [[150, 25], [220, 12], [270, 16]]) { const p = await open('last/' + n, { nogl: true, touch: true, width: 390 }); const c = await p.context().newCDPSession(p), T = (type, ...q) => c.send('Input.dispatchTouchEvent', { type, touchPoints: q.map(([x, y], id) => ({ x, y, id })) }); const b = await p.getByText('About 2').boundingBox(), x = 340; await T('touchStart', [x, b.y + 5]); for (let i = 1; i <= 20; i++) { await T('touchMove', [x - (i * far) / 20, b.y + 5]); await settle(p, ms) } await p.screenshot({ path: `${O}/sw-${n}-${far}.png` }); await T('touchEnd'); await settle(p, 900); console.log(n, far, await out(p)); await p.done() }
  const p = await open('last/Shop', { nogl: true }); await p.getByText('Count 0').click(); await settle(p, 700); ok('count', /Count\s*1/.test(await p.locator('body').innerText()), await p.locator('body').innerText()); await p.done()
}
