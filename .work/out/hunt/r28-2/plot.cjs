const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  for (const [theme, width, height] of [['dark', 390, 844], ['light', 1280, 900]]) {
    const p = await open('plot/Study', { theme, width, height, timeout: 60000 }); await settle(p, 800)
    const s = p.getByRole('slider'); await s.evaluate((e) => e.scrollIntoView({ block: 'center' })); await settle(p, 1200); const g = await s.boundingBox()
    await p.mouse.move(g.x + g.width / 2, g.y + g.height / 2, { steps: 3 }); await settle(p, 5000); console.log(theme, await s.getAttribute('aria-valuetext'), await p.evaluate(() => read)); await p.screenshot({ path: `${D}/plot-${theme}.png` })
    await p.getByText('To go', { exact: true }).click(); await settle(p, 1500); await p.mouse.move(g.x + g.width - 30, g.y + 60, { steps: 3 }); await settle(p, 4000); await p.screenshot({ path: `${D}/plot-${theme}-2.png` }); console.log(await s.getAttribute('aria-valuetext'), await p.evaluate(() => read)); await p.done()
  }
}
