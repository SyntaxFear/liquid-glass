module.exports = async ({ open, ok, settle }) => {
  const shots = process.env.SHOTS
  if (shots) for (const [s, theme, width] of [['Travel', 'light', 1200], ['Travel', 'dark', 390], ['Team', 'light', 1200], ['Team', 'dark', 390]].filter((x) => shots === x[0] + x[2])) {
    const p = await open('apps/' + s, { theme, width, height: width < 500 ? 844 : 900, touch: width < 500, wait: 2500 })
    const h = await p.evaluate(() => [document.documentElement.scrollHeight, document.documentElement.scrollWidth - innerWidth]); console.log(s, theme, width, h); ok('no wider', h[1] <= 0)
    await p.setViewportSize({ width, height: Math.min(h[0], 3600) }); await settle(p, 1500); await p.screenshot({ path: `${__dirname}/${s}-${theme}.png` }); await p.done()
  }
}
