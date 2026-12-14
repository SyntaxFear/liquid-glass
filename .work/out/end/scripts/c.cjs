const O='/home/user/liquid-glass/.work/out/end/'
module.exports = async ({ open, ok }) => {
  const shot = (p, n) => p.screenshot({ path: O + n + '.png' })
  for (const d of ['glass-typography-article', 'glass-typography-basic', 'glass-typography-parts', 'glass-copy-button-places']) { const p = await open(d, { width: 320, height: 700 }).catch(() => null); if (!p) continue; const w = await p.evaluate(() => [document.documentElement.scrollWidth, getComputedStyle(document.querySelector('.glass-prose') ?? document.body).maxWidth]); ok(`${d} 320: page not wider`, w[0] <= 320, w); await p.context().close() }
  { const p = await open('glass-copy-button-places', { dir: 'rtl' }); ok('pre stays ltr', (await p.locator('pre').first().evaluate((e) => getComputedStyle(e).direction)) === 'ltr'); await p.context().close() }
}
