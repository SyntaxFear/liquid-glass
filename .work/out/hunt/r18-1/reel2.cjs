module.exports = async ({ open }) => {
  const p = await open('Reels', { nogl: true, height: 1000, wait: 3000 }), S = (n, r) => p.locator('[data-reel=' + r + ']').nth(n), box = async (l) => { const b = await l.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2] }
  const hour = await box(S(0, 'hour')), mon = await box(S(0, 'month')), day = await box(S(0, 'day')), ap = await box(S(0, 'dayPeriod'))
  const drag = async ([x, y], dy, n = 5, hold = 0) => { await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= n; i++) { await p.mouse.move(x, y + dy * i / n); await p.waitForTimeout(8) } if (hold) await p.waitForTimeout(hold); await p.mouse.up() }
  const save = async () => { await p.getByText('Save').click(); return p.evaluate(() => window.sent) }, reset = async () => { await p.getByText('Reset').click(); await p.waitForTimeout(1500) }
  for (const gap of [150, 250, 350, 450]) { await p.waitForTimeout(900); await reset(); await p.mouse.click(hour[0], hour[1] + 36); await p.waitForTimeout(gap); console.log('tap', gap, await save()) }
  for (const gap of [250, 400]) { await p.waitForTimeout(900); await reset(); await p.mouse.click(ap[0], ap[1] + 36); await p.waitForTimeout(gap); console.log('pm', gap, await save()) }
  for (const gap of [100, 300, 700]) for (const how of ['held', 'flick']) { await p.waitForTimeout(900); await reset(); await p.evaluate(() => { window.d = [] }); await drag(mon, -42 * 3, 10, 120); await p.waitForTimeout(gap); if (how === 'held') await drag(day, 100, 10, 120); else await drag(day, 60); await p.waitForTimeout(3500); console.log('31 Jan, 3 months on, then the day', gap, how, await p.evaluate(() => window.d.map((x) => x[1]).join())) }
  for (const gap of [100, 400]) { await reset(); await p.evaluate(() => { window.d = [] }); await drag(day, 60); await p.waitForTimeout(gap); await drag(mon, -42 * 3, 10, 120); await p.waitForTimeout(3500); console.log('the day flicked first, then the month', gap, await p.evaluate(() => window.d.map((x) => x[1]).join())) }
  await reset(); await p.evaluate(() => { window.d = [] }); await drag(mon, -30); await drag(day, 60); await p.waitForTimeout(4000); console.log('both flicked', await p.evaluate(() => window.d.map((x) => x[1]).join()))
  await p.context().close()
}
