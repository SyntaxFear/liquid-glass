module.exports = async ({ open, ok, settle }) => {
  for (const [width, theme] of [[1000, 'light'], [320, 'dark']]) {
    const p = await open('f/Many', { theme, width, height: 900, wait: 1500, nogl: true }); const h = await p.evaluate(() => document.body.scrollHeight)
    await p.setViewportSize({ width, height: h }); await settle(p, 1200); ok('no wider', (await p.evaluate(() => document.documentElement.scrollWidth)) <= width)
    for (let i = 0, y = 0; y < h; i++, y += 2000) await p.screenshot({ path: `.work/out/hunt/r22-3/f-${width}-${i}.png`, clip: { x: 0, y, width, height: Math.min(2000, h - y) } })
    await p.done()
  }
}
