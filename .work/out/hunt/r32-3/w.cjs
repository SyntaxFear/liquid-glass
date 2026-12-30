module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.S ?? 'W1,W2,W3,W4').split(',')) { const wide = s.startsWith('Big'); const p = await open('w/' + s, { nogl: !process.env.GL, theme: process.env.TH, width: wide ? 1632 : 1500, height: 1200, wait: 1500 })
    await p.screenshot({ path: `/tmp/r32-3/${s}${process.env.TH ?? ''}.png`, fullPage: true }); console.log(s, await p.evaluate(() => document.documentElement.scrollWidth)); await p.done() }
}
