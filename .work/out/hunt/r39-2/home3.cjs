const L = require('./lib.cjs'), fs = require('fs')
// the end of the home screen against one freshly loaded, in real glass; the lean of the card with its button and finger
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.TH ?? 'light', o = { theme, width: 1100, height: 900, wait: 1500, timeout: 30000 }, B = (p, n) => p.getByRole('button', { name: n, exact: true })
  const p = await open('home3/Home', o); await B(p, 'Choose').click(); await settle(p, 600); await B(p, 'Keep it').click(); await p.getByRole('button', { name: /next/i }).click(); await settle(p, 900); await p.getByRole('button', { name: /previous/i }).click(); await B(p, 'Ground').click()
  await p.getByRole('button', { name: 'Add' }).click(); await settle(p, 900); await p.getByRole('menuitem', { name: 'Song' }).click(); await settle(p, 800)
  const k = await B(p, 'Keep it').boundingBox(); await p.mouse.move(k.x + 230, k.y - 100); await settle(p, 900); await L.shot(p, `w-${theme}-lean`); await p.mouse.move(2, 2); await p.evaluate(() => document.activeElement?.blur()); await settle(p, 900); await L.quiet(p, 7000); await L.rest(p, ok, 'home')
  const a = await p.screenshot(); fs.writeFileSync(`${__dirname}/w-${theme}-live.png`, a); const BA = await L.boxes(p); await p.done()
  const f = await open('home3/Home&s=' + encodeURIComponent(JSON.stringify({ done: ['account', 'home'], cards: ['Photo 1', 'Note 2', 'Ticket 3', 'Song 4'], ground: 'b' })), o); await f.mouse.move(2, 2); await settle(f, 1200); await L.quiet(f, 7000); const b = await f.screenshot(); fs.writeFileSync(`${__dirname}/w-${theme}-fresh.png`, b)
  console.log('PIX', JSON.stringify(await L.pdiff(f, a, b, 2))); console.log('BOX', JSON.stringify(L.diff(BA, await L.boxes(f))))
}
