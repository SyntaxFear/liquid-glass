const S = (n) => __dirname + '/u-' + n + '.png'
module.exports = async ({ open }) => {
  const jobs = [
    async () => { const p = await open('glass-sheet-basic', { theme: 'light', height: 500 }); await p.addStyleTag({ content: 'body,[data-stage]{background:#2a1650!important}' }); await p.locator('[data-stage] button').first().click(); await p.waitForTimeout(2500); console.log('sheet', await p.evaluate(() => JSON.stringify([...document.querySelectorAll('[role=dialog],[role=dialog] [data-glass-host]')].map((e) => e.dataset.glassTone)))); await p.screenshot({ path: S('sheet') }); await p.context().close() },
    async () => { const p = await open('glass-tabs-basic', { theme: 'light', height: 420 }); await p.addStyleTag({ content: '[data-stage]{background:#2a1650!important}' }); await p.evaluate(() => window.dispatchEvent(new Event('resize'))); await p.waitForTimeout(1500); await p.screenshot({ path: S('tabs-a') }); await p.addStyleTag({ content: '[data-glass-tone=dark] [data-slot=segmented-control-item]{color:#fff!important}' }); await p.waitForTimeout(800); await p.screenshot({ path: S('tabs-b') }); console.log('tabs tone on', await p.evaluate(() => [...document.querySelectorAll('[data-glass-tone]')].map((e) => e.dataset.slot + ' ' + e.className.slice(0, 60)).join('|'))); await p.context().close() },
    async () => { const p = await open('glass-stepper-basic', { theme: 'light', height: 420 }); await p.screenshot({ path: S('stepper') }); await p.context().close() },
    async () => { const p = await open('glass-toolbar-basic', { theme: 'dark', nogl: true }); console.log('reds', await p.evaluate(() => [...document.querySelectorAll('button')].filter((b) => /delete|remove/i.test(b.getAttribute('aria-label') || b.textContent)).map((b) => (b.ariaLabel||b.textContent) + ' ' + getComputedStyle(b).color).join('|'))); await p.context().close() },
  ]
  for (const j of jobs) try { await j() } catch (e) { console.log(e.message.slice(0, 200)) }
}
