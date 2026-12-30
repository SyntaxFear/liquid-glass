module.exports = process.env.T === 'pg2' ? require('./pg2.cjs') : module.exports = async ({ open, ok, settle }) => {
  for (const touch of [true, false]) {
  const p = await open('pg/Spots', { nogl: true, timeout: 5000, width: 390, height: 844, touch })
  await p.evaluate(() => { window.w = []; const say = () => window.w.push([innerWidth, innerHeight, Math.round(scrollY), +visualViewport.scale.toFixed(2)].join()); addEventListener('scroll', say, true); addEventListener('resize', say) })
  for (const n of ['Sail', 'Weather', 'One', 'Two']) {
    const b = p.getByRole('button', { name: n, exact: true }); await p.evaluate(() => window.scrollTo(0, 9999)); await settle(p, 400); await p.evaluate(() => { window.w.length = 0 }); const s = await p.evaluate(() => scrollY), r = await b.boundingBox()
    if (touch) await p.touchscreen.tap(r.x + 16, r.y + 16); else await p.mouse.click(r.x + 16, r.y + 16); await settle(p, 700)
    const d = await p.locator('[role=dialog][data-open]').first().boundingBox().catch(() => null), now = await p.evaluate(() => scrollY)
    ok(`${touch ? 'touch' : 'mouse'} ${n}: the page stands`, s === now, `${s} -> ${now} | ${await p.evaluate(() => window.w.join(' '))}`); ok(`  its card is in the window`, d && d.y >= 0 && d.y + d.height <= 844, d && [d.x, d.y, d.x + d.width, d.y + d.height].map(Math.round).join())
    await p.screenshot({ path: `${__dirname}/pg-${touch ? 't' : 'm'}-${n}.png` }); await p.keyboard.press('Escape'); await settle(p, 500)
  }
  await p.done() }
}
