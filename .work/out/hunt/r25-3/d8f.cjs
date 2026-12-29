const K = require('./kit.cjs')
const M = (p, n) => p.locator('[role=tablist]').nth(n).evaluate((e) => { const out = []; for (let c = e; c && c.tagName !== 'SECTION'; c = c.parentElement) { const s = getComputedStyle(c); if (s.maskImage !== 'none') out.push([c.className.slice(0, 80), c.getAttribute('style'), s.maskImage.slice(0, 200), c.scrollWidth, c.clientWidth, c.scrollLeft]) } return JSON.stringify(out) })
module.exports = async ({ open, browser }) => {
  for (const nogl of [true, false]) { const p = await open('glass-browser-tabs-files,glass-browser-tabs-basic', { nogl }); console.log('before', await M(p, 0)); await p.getByRole('tab', { name: 'Budget' }).focus(); await p.keyboard.press('Delete'); for (const t of [500, 2500]) { await p.waitForTimeout(t); console.log(t, await M(p, 0)); await K.shot(p, 'files ' + t, '[data-stage]') }
    const c = await p.getByRole('tab', { name: 'Map' }).boundingBox(); await p.mouse.click(c.x + c.width - 14, c.y + 15); await p.waitForTimeout(500); await p.mouse.move(5, 5); await p.waitForTimeout(2000); console.log('basic', await M(p, 1)); await K.shot(p, 'basic', '[data-stage] >> nth=1'); await p.context().close() }
  await K.sheet(browser, 'd8f.png', 3, 500)
}
