const J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  const o = { nogl: true, timeout: 5000 }
  let p = await open('two/Notebook', { ...o, width: 390, height: 780, touch: true }), s = p.getByRole('application'), r = await s.boundingBox()
  const cdp = await p.context().newCDPSession(p), touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y })) })
  const swipe = async (a, b, up = true) => { await touch('touchStart', [a]); for (let i = 1; i <= 8; i++) { await touch('touchMove', [[a[0] + (b[0] - a[0]) * i / 8, a[1] + (b[1] - a[1]) * i / 8]]); await settle(p, 16) } if (up) await touch('touchEnd', []) }
  await swipe([r.x + 40, r.y + 40], [r.x + 300, r.y + 240]); await settle(p, 200); ok('finger draws', (await p.evaluate(() => pages[0]?.strokes.length)) === 1)
  await p.setViewportSize({ width: 780, height: 390 }); await settle(p, 500); r = await s.boundingBox(); await s.scrollIntoViewIfNeeded(); r = await s.boundingBox(); await swipe([r.x + 500, r.y + 150], [r.x + 400, r.y + 200]); await settle(p, 200)
  await p.setViewportSize({ width: 390, height: 780 }); await settle(p, 500); const d = await p.evaluate(() => ({ w: pages[0].width, h: pages[0].height, n: pages[0].strokes.map((q) => [q.points[0], q.points.at(-1)].map((a) => a.map(Math.round))) })); console.log('turned', J(d)); await p.screenshot({ path: __dirname + '/turned.png' }); await p.done()
  // cart on a phone: a row drawn aside, minus at once, undo while it folds
  p = await open('two/Shop', { ...o, width: 390, height: 780, touch: true }); const cdp2 = await p.context().newCDPSession(p)
  for (const i of [0, 1, 2]) await p.getByRole('button', { name: /Add to cart/ }).nth(i).tap(); await settle(p, 900); await p.getByRole('button', { name: /^Cart/ }).tap(); await settle(p, 700); ok('page not wider', (await p.evaluate(() => document.documentElement.scrollWidth)) <= 390)
  const row = await p.getByRole('dialog').locator('li').nth(1).boundingBox(); const t = (type, pts) => cdp2.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y })) }), y = row.y + 12
  await t('touchStart', [[row.x + 280, y]]); for (let i = 1; i <= 10; i++) { await t('touchMove', [[row.x + 280 - i * 14, y]]); await settle(p, 20) } await t('touchEnd', []); await settle(p, 600); await p.screenshot({ path: __dirname + '/drawn.png' }); console.log(J(await p.evaluate(() => items.map((i) => i.id))), J(await p.getByRole('dialog').getByRole('button').evaluateAll((a) => a.map((e) => e.getAttribute('aria-label') ?? e.textContent.slice(0, 20)))))
  await p.done()
  p = await open('two/StepsPage', { ...o, width: 390, touch: true }); await p.getByRole('button', { name: 'Invite' }).tap(); await settle(p, 700); ok('all set', /All set/.test(await p.locator('main').last().innerText())); await p.getByRole('checkbox').first().tap(); await settle(p, 300); ok('not all set', /First steps/.test(await p.locator('main').last().innerText())); await p.done()
}
