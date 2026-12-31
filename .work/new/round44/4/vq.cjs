const { pics } = require('./lib.js')
module.exports = async (x) => { const { settle } = x
  await pics(x, 'v/FeedTransition', async (p) => { await settle(p, 1500); await p.evaluate(() => window.add(4)); await settle(p, 900) })
  await pics(x, 'v/Said', async (p) => { await settle(p, 2500); for (let i = 0; i < 3; i++) { await p.getByRole('button', { name: /Read more|Show less/ }).click(); await settle(p, 80) } await settle(p, 800) })
  await pics(x, 'v/Bat', async (p) => { await p.evaluate(() => { bat(80, false); setTimeout(() => bat(12, false), 120); setTimeout(() => bat(64, true), 300) }); await settle(p, 1500) })
  await pics(x, 'v/Conf', async (p) => { await p.getByRole('button', { name: 'Finish' }).click(); await settle(p, 100) })
}
