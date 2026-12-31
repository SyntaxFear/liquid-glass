module.exports = async ({ open, ok, settle }) => {
  const c = (p, n, r = 'button') => p.getByRole(r, { name: n })
  for (const [name, f] of [
    ['draw only', async (p) => {}],
    ['a key before', async (p) => { await p.keyboard.press('Tab') }],
    ['pay dialog and escape before', async (p) => { await c(p, 'Put it in the cart').click(); await settle(p, 900); await c(p, 'Check out').click(); await settle(p, 900); await p.keyboard.press('Escape'); await settle(p, 700) }],
    ['pay dialog, long wait', async (p) => { await c(p, 'Put it in the cart').click(); await settle(p, 900); await c(p, 'Check out').click(); await settle(p, 900); await p.keyboard.press('Escape'); await settle(p, 2500) }],
    ['cart and escape before', async (p) => { await c(p, 'Put it in the cart').click(); await settle(p, 1200); await p.keyboard.press('Escape'); await settle(p, 1200) }],
  ]) {
    const p = await open('esc/Wed', { width: 1280, height: 860, nogl: true, timeout: 8000, quiet: true }); await f(p)
    console.log(name, '| dialogs before', await p.locator('[role=dialog]').evaluateAll((e) => e.map((x) => x.id + ' ' + x.hasAttribute('data-open') + ' ' + x.matches(':popover-open'))))
    await c(p, 'Draw a monogram').click(); await settle(p, 1200)
    console.log('  tooltips', await p.locator('[role=tooltip]').allInnerTexts(), 'focus', await p.evaluate(() => document.activeElement.ariaLabel + document.activeElement.matches(':focus-visible')))
    const left = []; for (let n = 0; n < 3; n++) { await p.keyboard.press('Escape'); await settle(p, 800); left.push(await p.locator('[role=dialog][data-open]').count()) }
    ok(name, left[0] === 0, 'open after 1, 2, 3 escapes: ' + left); await p.done()
  }
}
