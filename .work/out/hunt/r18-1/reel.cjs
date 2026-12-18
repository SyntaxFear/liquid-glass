const { finger } = require('./touch.cjs')
module.exports = async ({ open, ok }) => {
  let p, f; const S = (n, r) => p.locator('[data-reel=' + r + ']').nth(n)
  const box = async (l) => { const b = await l.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2] }
  const last = (k) => p.evaluate((k) => (window[k] ?? []).slice(-1)[0]?.[1], k)
  const late = async (name, k, act) => { await p.evaluate((k) => { window[k] = [] }, k); await act(); const t = await p.evaluate(() => performance.now()); await p.waitForTimeout(2500); console.log(name, JSON.stringify(await p.evaluate(([k, t]) => window[k].map(([a, v]) => [Math.round(a - t), v]), [k, t]))) }
  p = await open('Reels', { nogl: true, height: 1000, wait: 3000 })
  const hour = await box(S(0, 'hour')), min = await box(S(0, 'minute')), mon = await box(S(0, 'month')), day = await box(S(0, 'day'))
  const drag = async ([x, y], dy, n = 5, hold = 0) => { await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= n; i++) { await p.mouse.move(x, y + dy * i / n); await p.waitForTimeout(8) } if (hold) await p.waitForTimeout(hold); await p.mouse.up() }
  await late('tap hour', 't', () => p.mouse.click(hour[0], hour[1] + 36)); await late('tap 3 on', 't', () => p.mouse.click(hour[0], hour[1] + 90))
  await late('slow drag', 't', () => drag(min, -84, 10, 120)); await late('wheel', 't', async () => { await p.mouse.move(...min); await p.mouse.wheel(0, 120) }); await late('flick', 't', () => drag(min, -70)); await late('key', 't', () => p.keyboard.press('ArrowUp'))
  await late('ampm tap', 't', async () => { const a = await box(S(0, 'dayPeriod')); await p.mouse.click(a[0], a[1] + 36); }).catch((e) => console.log('ampm', e.message.slice(0, 80)))
  await late('31 jan, month', 'd', () => p.mouse.click(mon[0], mon[1] + 36))
  await late('month out of max', 'd', async () => { const y = await box(S(0, 'year')); await p.mouse.click(y[0], y[1] + 36); await p.waitForTimeout(900); await drag(mon, -160, 10, 120) }); console.log('shown', await p.evaluate(() => [...document.querySelectorAll('[data-reel]')].map((e) => e.dataset.reel + ':' + e.querySelector('input').value).join(' '))); await p.screenshot({ path: __dirname + '/max.png' })
  for (const [n, act] of [['tap', () => p.mouse.click(hour[0], hour[1] + 36)], ['drag', () => drag(hour, -42, 10, 120)], ['wheel', async () => { await p.mouse.move(...hour); await p.mouse.wheel(0, 60) }]]) for (const gap of [300, 500, 700]) { await p.getByText('Reset').click(); await p.waitForTimeout(1500); await act(); await p.waitForTimeout(gap); await p.getByText('Save').click(); console.log(n, gap, await p.evaluate(() => window.sent)) }
  await p.getByText('Reset').click(); await p.waitForTimeout(1200)
  await drag(mon, -42 * 2, 6); await p.waitForTimeout(150); await drag(day, 42 * 4, 6); await p.waitForTimeout(3500); console.log('31 + month + day', await p.evaluate(() => JSON.stringify(window.d)))
  // flick then reset at once
  await drag(hour, -70); await p.waitForTimeout(200); await p.getByText('Reset').click(); await p.waitForTimeout(2500); await p.getByText('Save').click(); console.log('reset in glide', await p.evaluate(() => window.sent), await S(0, 'hour').locator('input').inputValue()); await p.screenshot({ path: __dirname + '/reset.png' })
  // slow parent
  const cm = await box(S(1, 'month')), cd = await box(S(1, 'day')); await drag(cm, -70); await p.waitForTimeout(700); await drag(cd, -70); await p.waitForTimeout(4000); console.log('slow parent', await p.evaluate(() => JSON.stringify(window.c))); await p.context().close()
}
