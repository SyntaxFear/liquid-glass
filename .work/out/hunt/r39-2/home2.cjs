const L = require('./lib.cjs'), fs = require('fs')
module.exports = async ({ open, ok, settle }) => {
  const only = process.env.ONLY, theme = process.env.TH ?? 'light', touch = !!process.env.TOUCH, o = { theme, touch, width: touch ? 390 : 1100, height: touch ? 1200 : 900, wait: 1800, timeout: 30000 }
  const p = await open('home2/Home', o), T = (l) => (touch ? l.tap() : l.click()), B = (n) => p.getByRole('button', { name: n, exact: true }), add = p.getByRole('button', { name: 'Add' })
  await T(B('Choose')); await T(B('Invite')); await settle(p, 900); await T(B('Step')); await T(B('Again')); await settle(p, 700)
  await T(add); await settle(p, 900); await T(p.getByRole('menuitem', { name: 'Place' })); await settle(p, 700); await T(B('Remove')); await settle(p, 600); await T(p.getByRole('button', { name: /next/i })); await settle(p, 900); await T(p.getByRole('button', { name: /previous/i })); await settle(p, 900); await T(B('Ground')); await T(add); await settle(p, 1500); await L.shot(p, `v-${theme}-open`); if (touch) await p.touchscreen.tap(3, 3); else { await p.keyboard.press('Escape'); await p.mouse.move(2, 2) }
  await settle(p, 1200); await p.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0) }); await L.quiet(p, 9000); await L.rest(p, ok, 'home')
  const a = await p.screenshot(); fs.writeFileSync(`${__dirname}/v-${theme}-live.png`, a); const BA = await L.boxes(p); await p.done()
  const f = await open('home2/Home&s=' + encodeURIComponent(JSON.stringify({ done: [], more: true, cards: ['Photo 1', 'Note 2'], ground: 'b' })), o); if (!touch) await f.mouse.move(2, 2); await settle(f, 1500); await L.quiet(f, 8000); const b = await f.screenshot(); fs.writeFileSync(`${__dirname}/v-${theme}-fresh.png`, b)
  console.log('PIX', JSON.stringify(await L.pdiff(f, a, b, 2))); console.log('BOX', JSON.stringify(L.diff(BA, await L.boxes(f))))
}
