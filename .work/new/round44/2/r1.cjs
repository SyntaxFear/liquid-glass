const { slow, frames } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  // The theme turns in the middle of all movements; the end is as one that began in that theme, which made the same way.
  const go = async (p, turn, reduced) => { await slow(p, 4); await p.evaluate(() => window.turn()); await p.getByRole('button', { name: 'Trips' }).click(); await p.locator('[data-card=bo] > span').last().click({ force: true }); await settle(p, 90); if (turn) await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }); await settle(p, 60); await slow(p, 1); await p.getByRole('button', { name: 'Apps' }).click(); await p.mouse.move(790, 5); await settle(p, 2600); return p.screenshot() }
  const { ImageChops } = {}
  const fs = require('fs')
  const a = await open('r1/All', { width: 800, height: 900, theme: 'dark' }), x = await go(a); console.log(await frames(a)); await a.done()
  const b = await open('r1/All', { width: 800, height: 900 }); await b.emulateMedia({ colorScheme: 'light' }); const y = await go(b, true); console.log(await frames(b)); await b.done()
  const c = await open('r1/All', { width: 800, height: 900, theme: 'dark', reduced: true }), z = await go(c); ok('reduced: rests', (await frames(c)) === '0 0', await frames(c)); await c.done()
  fs.writeFileSync(__dirname + '/ra.png', x); fs.writeFileSync(__dirname + '/rb.png', y); fs.writeFileSync(__dirname + '/rc.png', z)
}
