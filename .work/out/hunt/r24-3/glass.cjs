const T = [['heatmap-basic', 0.5, 0.4], ['heatmap-days', 0.6, 0.5], ['heatmap-two-ways', 0.4, 0.6], ['radar-chart-basic', 0.6, 0.4], ['radar-chart-compare', 0.4, 0.6], ['funnel-chart-basic', 0.5, 0.3], ['funnel-chart-weeks', 0.5, 0.5], ['candlestick-chart-basic', 0.7, 0.4], ['candlestick-chart-range', 0.3, 0.5], ['scatter-plot-basic', 0.5, 0.5], ['scatter-plot-bubbles', 0.4, 0.5], ['sankey-chart-basic', 0.7, 0.4]]
module.exports = async ({ open, ok }) => {
  const [a, b] = process.env.R.split('-').map(Number)
  for (const [d, x, y] of T.slice(a, b)) for (const dark of [0, 1]) {
    const p = await open('glass-' + d, dark ? { theme: 'dark', phone: true } : { width: 860, height: 640 }); const s = p.locator('[role=slider]').first(); await s.scrollIntoViewIfNeeded(); const q = await s.boundingBox()
    let g = '-'; for (const [i, j] of [[x, y], [x + 0.06, y], [x, y + 0.08], [x - 0.1, y - 0.1], [x + 0.13, y + 0.1]]) { const at = [q.x + q.width * i, q.y + q.height * j]; dark ? await p.touchscreen.tap(...at) : await p.mouse.move(...at); await p.waitForTimeout(700); if (await p.locator('[data-glass-reading]').count()) { g = await s.getAttribute('aria-valuetext'); break } }
    await p.waitForTimeout(500); await p.screenshot({ path: `${__dirname}/g-${d}-${dark}.png` }); ok(d, g !== '-', g); await p.context().close()
  }
}
