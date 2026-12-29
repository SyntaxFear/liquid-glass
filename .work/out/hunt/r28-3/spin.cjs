const D=__dirname
module.exports = async ({ open, ok, settle }) => {
  const p = await open('spin/Home', { width: 390, height: 780, touch: true, theme: 'dark', wait: 2500 }); const c = await p.context().newCDPSession(p), t = (type, ...pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) })
  await p.evaluate(() => { window.fr = 0; const f = () => { window.fr++; requestAnimationFrame(f) }; f() })
  await p.locator('text=New alarm').tap(); const t0 = Date.now(), w = p.locator('[role=dialog] [role=listbox]')
  const shot = async (n) => { const r = await w.first().boundingBox(); await p.screenshot({ path: `${D}/w${n}.png`, clip: { x: 0, y: r.y, width: 390, height: r.height } }); console.log(n, Date.now() - t0, 'frames', await p.evaluate(() => window.fr)) }
  await settle(p, 3000); await shot(1); await settle(p, 3000); await shot(2); await settle(p, 4000); await shot(3); await settle(p, 4000); await shot(4)
  const r = await w.first().boundingBox(); await t('touchStart', [r.x + 40, r.y + r.height / 2]); for (let i = 1; i < 8; i++) { await t('touchMove', [r.x + 40, r.y + r.height / 2 + i * 6]); await settle(p, 16) } await settle(p, 200); await t('touchEnd'); await settle(p, 5000); await shot(5); console.log(await w.evaluateAll((e) => e.map((x) => x.querySelector('[aria-selected=true]')?.textContent))); await p.done()
}
