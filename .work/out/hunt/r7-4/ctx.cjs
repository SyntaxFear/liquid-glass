// The contexts are lost with everything on the page: what is seen, can it be used, does it come back?
const ids = ['glass-button-clear', 'glass-input-basic', 'glass-select-basic', 'glass-tabs-basic', 'glass-tab-bar-basic', 'glass-slide-to-confirm-mirror', 'glass-badge-basic', 'range-slider', 'switch', 'checkbox', 'progress', 'glass-carousel-basic', 'glass-dropdown-menu-basic', 'glass-popover-basic', 'glass-dialog-basic', 'glass-action-button-basic', 'glass-accordion-basic', 'glass-card-widgets', 'glass-menu-basic', 'glass-search-basic', 'glass-date-reel-basic']
module.exports = async ({ open, dir, tree }) => {
  const p = await open((process.env.D ?? ids.join()), { viewport: { width: 900, height: 900 }, theme: process.env.THEME ?? 'dark', before: () => { HTMLCanvasElement.prototype.__o = 1 } })
  await p.waitForTimeout(5000)
  const info = () => p.evaluate(() => ({ hosts: document.querySelectorAll('[data-glass-host]').length, ready: document.querySelectorAll('[data-glass-ready]').length, gls: gls.map((g) => g.deref()).filter(Boolean).map((g) => (g.isContextLost() ? 'L' : 'ok')).join() }))
  const shot = (n) => p.screenshot({ path: `${dir}/ctx-${tree}-${n}.png`, fullPage: true })
  console.log('before', JSON.stringify(await info())); await shot('0')
  await p.evaluate(() => { window.ext = gls.map((g) => g.deref()).filter(Boolean).map((g) => g.getExtension('WEBGL_lose_context')); ext.forEach((e) => e.loseContext()) })
  await p.waitForTimeout(2500); console.log('lost', JSON.stringify(await info())); await shot('1')
  await p.evaluate(() => ext.forEach((e) => { try { e.restoreContext() } catch (x) { console.log(x) } }))
  await p.waitForTimeout(4000); console.log('back', JSON.stringify(await info())); await shot('2')
}
