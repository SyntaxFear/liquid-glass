module.exports = async ({ open, ok, settle }) => {
  for (const [theme, width] of [['light', 1000], ['dark', 390]]) {
    const p = await open('a2/All', { theme, width, height: 900, wait: 2500, nogl: true })
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)) } scrollTo(0, 0) }); await settle(p, 900)
    await p.setViewportSize({ width, height: await p.evaluate(() => document.body.scrollHeight) }); await settle(p, 900); await p.screenshot({ path: `.work/out/hunt/r22-3/all-${theme}.png` }); await p.done()
  }
}
