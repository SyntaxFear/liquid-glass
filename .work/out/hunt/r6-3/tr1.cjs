module.exports = async ({ open }) => {
  const S = __dirname + '/', shot = async (p, n, full) => p.screenshot({ path: S + 't-' + n + '.png', fullPage: !!full })
  const p = await open('travel', { theme: 'dark' }); await shot(p, 'd-list')
  await p.click('[data-trip="trip-0"] button:has-text("See it")'); await p.waitForTimeout(1200); await shot(p, 'd-detail')
  await p.click('text=Book this trip'); await p.waitForTimeout(1200); await shot(p, 'd-book', true)
  const q = await open('travel', { lang: 'tr', width: 360, height: 760, touch: true }); await shot(q, 'l-list-360', false)
  await q.locator('[data-trip="trip-0"]').getByRole('button', { name: 'İncele' }).tap(); await q.waitForTimeout(1200); await shot(q, 'l-detail-360', true)
  await q.locator('text=Bu geziyi ayırt').tap(); await q.waitForTimeout(1200); await shot(q, 'l-book-360', true)
}
