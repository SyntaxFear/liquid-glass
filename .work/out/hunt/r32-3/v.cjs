
module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.S ?? 'V1').split(',')) for (const theme of (process.env.TH ?? 'light').split(',')) {
    const p = await open('v/' + s, { nogl: !process.env.GL, theme, width: 1100, height: +(process.env.H ?? 1000), wait: 1500 })
    ok(s + ' no wider', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await settle(p, process.env.GL ? 2500 : 700)
    await p.screenshot({ path: `/tmp/r32-3/${s}-${theme}.png` }); await p.done()
  }
}
