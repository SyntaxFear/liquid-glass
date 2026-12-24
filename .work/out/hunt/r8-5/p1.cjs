module.exports = async ({ page, ok }) => { const p = await page({ phone: false }); const T = process.env.PATCH ? 'patched' : 'main'
  await p.evaluate(() => mount({ how: 'marked' })); await p.waitForTimeout(400); await p.evaluate(() => { A.send('And then?', [], { rate: 1000, burst: 60 }) }); await p.waitForTimeout(2200)
  const r = await p.evaluate(() => { const r = b().getBoundingClientRect(); return [r.x + 200, r.y + 200] }); await p.mouse.move(...r); for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, -100); await p.waitForTimeout(30) } await p.waitForTimeout(700)
  await p.screenshot({ path: `A1-${T}-1.png` }); await p.waitForTimeout(1000); await p.screenshot({ path: `A1-${T}-2.png` }); ok('taken ::', true, '') }
