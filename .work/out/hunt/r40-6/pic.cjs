module.exports = async ({ open, ok }) => {
  for (const [n, theme, c] of [['pad', 'light', 'p-6'], ['white', 'dark', 'rounded-xl p-4 text-lg']]) {
    const p = await open('pic/One', { width: 390, height: 900, theme, quiet: true })
    await p.evaluate((c) => window.put(c, ''), c); await p.waitForTimeout(1500)
    const shots = {}
    for (const k of ['wheel', 'wheels', 'radar', 'heat', 'heatd', 'flips', 'view', 'list', 'weather', 'json', 'land', 'userd', 'talk', 'scan']) { const e = await p.$(`[data-k=${k}]`); await e.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await e.screenshot({ path: `${__dirname}/s-${n}-${k}.png` }) }
    await p.done()
  }
  ok('pictures', true)
}
