module.exports = async ({ open, ok }) => {
  const p = await open('glass-filters-views', { phone: true }); await p.getByRole('tab', { name: 'Amara, short' }).or(p.getByRole('radio', { name: 'Amara, short' })).first().tap(); await p.waitForTimeout(700)
  const r = await p.getByRole('toolbar', { name: 'Filters' }).evaluate((e) => ({ gap: getComputedStyle(e).rowGap, tops: [...new Set([...e.children].map((c) => Math.round(c.getBoundingClientRect().top)))] }))
  ok('phone: wrapped rows 12 px apart', r.gap === '12px' && r.tops.length > 1, JSON.stringify(r))
  await p.locator('main > section').screenshot({ path: __dirname + '/d-wrap.png' }); ok('fits', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.context().close()
}
