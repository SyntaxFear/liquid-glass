const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const L = console.log
  const p = await open('choir/Choir', { nogl: true, width: 390, height: 780, touch: true, wait: 1200 }), b = (n, e) => p.getByRole('button', { name: n, exact: e })
  const wide = async (t) => ok('no wider: ' + t, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), String(await p.evaluate(() => document.documentElement.scrollWidth)))
  const cdp = await p.context().newCDPSession(p)
  const { swipe: sw } = require('./touch.cjs'), swipe = async (x, y, dy) => { for (let d = dy; d; ) { const s = Math.sign(d) * Math.min(300, Math.abs(d)); await sw(p, x, y, x, y + s); d -= s } }
  await shot(p, 'p1'); await wide('home'); await b('To the songs').tap(); await settle(p, 1100); await shot(p, 'p2'); await wide('songs')
  await b('Play').first().tap(); await settle(p, 1200); await swipe(190, 330, -120); await settle(p, 500); await shot(p, 'p3'); L('page', await p.evaluate(() => scrollY)); await settle(p, 5000); await shot(p, 'p4')
  await p.getByText('Nobody asks you').first().tap(); await settle(p, 600); L(await p.evaluate(() => document.querySelector('audio').currentTime)); 
  await p.getByRole('tab', { name: 'Sheets' }).or(p.getByRole('radio', { name: 'Sheets' })).first().tap(); await settle(p, 2500); await shot(p, 'p5'); await swipe(190, 400, -500); await settle(p, 900); L(await said(p), await p.evaluate(() => scrollY)); await shot(p, 'p6'); await wide('sheets')
  await b('I know it').tap(); await settle(p, 800); await b(/^Follow Kofi/).tap(); await b(/^Follow Sam/).tap(); await settle(p, 800); await shot(p, 'p7'); await b('Pay $40').tap(); await settle(p, 900); await shot(p, 'p8'); await wide('bill'); await b('Close').last().tap(); await settle(p, 700); L(await F(p))
  await swipe(190, 600, -1500); await settle(p, 900); await shot(p, 'p9'); await b('Back to top').tap(); await settle(p, 1500); L('top', await p.evaluate(() => scrollY)); await b('To the concert').tap(); await settle(p, 500); await p.getByLabel('For whom').fill('A Very Long Name Somebody-Really-Has-Von-Hohenberg'); await b('Get a ticket').tap(); await settle(p, 1300); await shot(p, 'p10'); await wide('ticket'); await b('Give it back').tap(); await settle(p, 700); await shot(p, 'p11'); await b('Undo').tap(); await settle(p, 700); await shot(p, 'p12')
  await p.done()
}
