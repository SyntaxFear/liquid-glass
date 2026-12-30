module.exports = async ({ open, ok, settle }) => {
  const said = (p) => p.evaluate(() => { const s = (window.said ?? []).join(); window.said = []; return s })
  for (const touch of [false, true]) {
    const p = await open('fd/Slots', { nogl: true, width: 390, height: 1300, touch, ...(touch ? { hasTouch: true } : {}) })
    const hit = async (l, name) => { for (const [fx, fy] of [[.04, .5], [.96, .5], [.5, .06], [.5, .94]]) { const b = await l.boundingBox(); const x = b.x + b.width * fx, y = b.y + b.height * fy; await said(p); if (touch) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); await settle(p, 250); console.log(touch ? 'finger' : 'mouse', name, fx, fy, await said(p), await p.evaluate(() => location.hash + ' ' + document.querySelector('[aria-expanded]')?.ariaExpanded)) } }
    await hit(p.getByRole('button', { name: '3 others' }), 'others')
    await hit(p.getByRole('button', { name: 'Accept' }), 'accept')
    await hit(p.getByRole('switch'), 'switch')
    await hit(p.getByRole('link', { name: 'Harbour plan' }), 'link')
    await hit(p.getByRole('button', { name: 'Load more' }), 'more')
    ok('page is no wider', await p.evaluate(() => document.documentElement.scrollWidth) === 390, String(await p.evaluate(() => document.documentElement.scrollWidth)))
    ok('no errors', !(await p.evaluate(() => (window.errs ?? []).length)))
    await p.done()
  }
  for (const theme of ['light', 'dark']) { const p = await open('fd/Slots', { theme, width: 390, height: 900 }); await p.getByRole('button', { name: '3 others' }).click(); await settle(p, 500); await p.screenshot({ path: `${__dirname}/fd-${theme}.png` }); await p.done() }
  const p = await open('fd/Hold', { width: 390, height: 400 })
  await p.evaluate(() => (document.querySelector('#box').scrollTop = 120)); const top = () => p.evaluate(() => Math.round(document.querySelector('[data-glass-activity="4"]').getBoundingClientRect().top))
  const a = await top(); await p.locator('#add').click(); await p.locator('#add').click(); await settle(p, 400); const b = await top()
  ok('nothing moves', a === b, `${a} ${b}`); await p.screenshot({ path: __dirname + '/fd-hold.png' })
  const pill = p.getByRole('button', { name: '2 new' }); const r = await pill.boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height - 2); await settle(p, 500)
  ok('the pill brings', await p.getByText('New 1').isVisible() && !(await pill.count())); console.log(await p.evaluate(() => [document.querySelector('#box').scrollTop, document.activeElement.dataset.glassActivity].join())); await p.done()
}
