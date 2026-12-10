const { page } = require('./util.cjs')
module.exports = async ({ browser, url }) => { const gl = !!process.env.GL
 for (const mode of (process.env.MODE || 'touch,mouse').split(',')) for (const o of (process.env.T || 'pic,DLG,CMD,MENU,POP,CONF2,row').split(',')) {
  const p = await page(browser, url, 'touch', { gl, ...(mode === 'touch' ? { hasTouch: true, isMobile: true } : {}), viewport: { width: 390, height: 780 } })
  await p.evaluate(() => { window.log = []; addEventListener('click', (e) => window.log.push('click@' + (e.target.closest?.('[data-t],[data-row],[data-pics],[role=dialog]')?.dataset.t ?? e.target.tagName)), true) })
  const sel = (t) => t === 'pic' ? '[data-pics] button' : t === 'row' ? '[data-row]' : `[data-t=${t}] button, button[data-t=${t}]`
  const at = async (s) => { const b = await p.locator(s).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2] }, press = (q) => mode === 'touch' ? p.touchscreen.tap(...q) : p.mouse.click(...q)
  const own = await at(sel(o)), l = []
  for (const g of (process.env.GAP || '330,450,600,900,1500').split(',')) { await press(own); await p.waitForTimeout(+g); await press(own); await p.waitForTimeout(gl ? 3500 : 1300); l.push(`own+${g}: ${await p.says()}`); for (let i = 0; i < 3; i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(gl ? 1500 : 350) } await p.evaluate(() => document.activeElement.blur()); await p.st() }
  console.log(`${mode} ${o}\n   ${l.join('\n   ')}`); await p.context().close() } }
