const marks = (p) => p.locator('[data-sheet] canvas').count()
module.exports = async ({ open, ok }) => {
  for (const [i, o] of [{ theme: 'light', width: 390 }, { theme: 'dark', width: 320, dir: 'rtl' }, { theme: 'dark', in: 'Dialog', width: 900 }].entries()) {
    const p = await open('pdf2/Basic', { ...o, wait: 2200 }); ok('there', (await marks(p)) > 0); ok('fits', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.screenshot({ path: `/home/user/liquid-glass/.work/out/hunt/r22-7/pdf-${i}.png` }); await p.done()
  }
  for (const where of ['Flex', 'Sheet', 'Grid', 'Accordion']) { const p = await open('pdf2/Basic', { nogl: true, in: where, width: 390, height: 844, touch: true, wait: 1200 }); const b = await p.locator('[data-glass-pdf]').first().boundingBox(); ok(where + ' has a size', b && b.width > 150 && b.height > 100, JSON.stringify(b)); await p.done() }
}
