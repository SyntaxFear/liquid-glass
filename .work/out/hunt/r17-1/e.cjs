const { finger } = require('./touch.cjs')
module.exports = async ({ open, ok }) => {
  let p = await open('Chat', { nogl: true, touch: true, width: 390, height: 844, wait: 1200 }), f = await finger(p)
  await f.tap(p.locator('textarea').first()); await p.keyboard.type('Where?'); await f.tap(p.getByRole('button', { name: 'Send' })); await p.waitForTimeout(3000)
  const end = () => p.evaluate(() => { const b = document.querySelector('[data-slot=scroll-area-viewport]'); return Math.round(b.scrollHeight - b.clientHeight - b.scrollTop) })
  await f.drag(200, 250, 0, 200); await p.waitForTimeout(1200); console.log('up', await end()); const names = await p.locator('button:visible').evaluateAll((l) => l.map((e) => (e.getAttribute('aria-label') ?? '') + '/' + e.textContent)); console.log(names.join(' | '))
  const [x, y] = await f.mid(p.locator('button:visible').filter({ hasNotText: /sleep|cost/ }).first()); await f.tapAt(x, y); await p.waitForTimeout(1500); let v = await end(); ok('down again while it is written', v < 60, v); await p.waitForTimeout(1500); v = await end(); ok('and follows', v < 60, v); await p.context().close()
}
