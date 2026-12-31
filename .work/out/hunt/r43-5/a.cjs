const J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  let p = await open('a/Usage', { nogl: true })
  const cv = () => p.evaluate(() => document.querySelectorAll('canvas[data-glass-confetti]').length)
  await p.getByText('save').click(); await settle(p, 150); ok('usage throws', await cv() === 1)
  await p.waitForFunction(() => !document.querySelector('canvas[data-glass-confetti]'), null, { timeout: 9000 })
  await p.getByText('reset').click(); await p.getByText('save').click(); await settle(p, 150); ok('again', await cv() === 1); await p.done()
  p = await open('a/Conf', { nogl: true })
  await p.evaluate(() => { window.cols = new Set(); const f = CanvasRenderingContext2D.prototype.fill; CanvasRenderingContext2D.prototype.fill = function (...a) { if (this.canvas.dataset.glassConfetti !== undefined) window.cols.add(this.fillStyle); return f.apply(this, a) } })
  ok('rest & ref', await p.evaluate(() => { const e = document.querySelector('#c'); return e === window.ref.current && e.title === 't' && e.dataset.x === '1' }))
  ok('mx-auto w-40', await p.evaluate(() => { const r = document.querySelector('#w').getBoundingClientRect(); return Math.round(r.left + r.width / 2) }) === 500)
  await p.click('#c'); ok('onClick', await p.evaluate(() => window.click.length === 1))
  for (const c of [['oklch(70% 0.2 30)'], ['tomato', '#0f08'], ['hsl(200 50% 50% / .5)']]) { await p.evaluate((c) => { window.end = []; window.cols.clear(); window.set({ active: false }); setTimeout(() => window.set({ active: true, colors: c, count: 3, spread: 180, text: c.length > 1 }), 30) }, c); await settle(p, 400); console.log(J(await p.evaluate(() => [...window.cols]))); await p.waitForFunction(() => window.end.length, null, { timeout: 9000 }); ok('ended', await p.evaluate(() => J = window.end.length === 1 && window.end[0].length === 0)) }
  await p.done()
  p = await open('a/P', { nogl: true })
  const txt = () => p.locator('#p').evaluate((e) => [...e.querySelectorAll('article,[role=article]')].map((a) => a.innerText.replace(/\s+/g, ' ')))
  const set = async (o) => { await p.evaluate((o) => window.set(o), o); await settle(p, 900) }
  console.log(J(await txt())); console.log(await p.locator('#p').ariaSnapshot())
  await p.getByRole('radio', { name: /Yearly/ }).or(p.getByRole('tab', { name: /Yearly/ })).first().click(); await settle(p, 900); console.log('year', J(await txt()), J(await p.evaluate(() => window.period)))
  await p.getByRole('button', { name: 'Choose Team' }).click(); await settle(p, 300); console.log(J(await p.evaluate(() => window.choose)), J(await txt())); await settle(p, 3000)
  for (const o of [{ period: 'month' }, { period: 'x' }, { currentPlan: 'team' }, { currentPlan: 'team', currentPeriod: 'year', period: 'month' }, { currentPlan: 'big' }, { currentPlan: 'off' }, { periods: periodsOne }, { periods: [] }, { plans: [] }, { currency: 'JPY' }, { currency: 'EUR', locale: 'de' }, { format: { minimumFractionDigits: 2 } }, { format: { currencyDisplay: 'code' } }, { locale: 'ar-EG' }, { labels: { choose: 'Nimm', current: 'Deiner', notIncluded: 'Nicht dabei', originalPrice: 'War', empty: 'Leer' }, currentPlan: 'solo' }, { onChoose: null }]) { await set(o); console.log(J(o).slice(0, 90), '\n   ', J(await txt()), await p.evaluate(() => document.querySelector('#p').textContent.includes('Not included'))) }
  await p.done()
  for (const [w, th] of [[1280, 'light'], [390, 'dark']]) { p = await open('a/PTwo', { width: w, height: 900, theme: th, wait: 2500 }); await p.screenshot({ path: `${__dirname}/pic-${w}.png`, fullPage: true }); ok('width ' + w, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.done() }
}
const periodsOne = [{ value: 'year', label: 'Yearly', unit: 'yearly' }]
