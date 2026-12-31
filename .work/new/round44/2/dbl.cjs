const { slow, told } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const rate of [4]) { const p = await open('dbl/Apps', { nogl: true }); await slow(p, rate); const b = await p.getByRole('button', { name: 'Apps' }).boundingBox(), x = b.x + 20, y = b.y + 20
    for (const gap of [100, 200, 300]) { for (const n of [1, 2]) { await p.mouse.move(x, y); await p.mouse.down({ clickCount: n }); await settle(p, 20); await p.mouse.up({ clickCount: n }); if (n < 2) await settle(p, gap - 20) }
      await settle(p, 800); console.log(rate, gap, await told(p), await p.locator('[data-glass-app]').count(), await p.evaluate((q) => document.elementFromPoint(q[0], q[1]).closest('button,a,[role=dialog]')?.textContent.slice(0, 20), [x, y])); await p.keyboard.press('Escape'); await settle(p, 600) } await p.done() }
}
