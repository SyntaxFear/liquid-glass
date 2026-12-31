const { pics, touch } = require('./lib.js')
const turn = (p) => p.evaluate(() => { const r = document.documentElement, was = r.dataset.theme; r.dataset.theme = was === 'dark' ? 'light' : 'dark'; setTimeout(() => (r.dataset.theme = was), 200) })
module.exports = async (x) => { const { settle } = x
  await pics(x, 'v/ListTransition', async (p) => { await settle(p, 1500); const b = await p.locator('[data-slot=scroll-area-viewport]').boundingBox(); await p.mouse.move(b.x + 90, b.y + 100); for (let i = 0; i < 12; i++) await p.mouse.wheel(0, 300); await turn(p); await settle(p, 900); await p.evaluate(() => window.addTop(3)); await settle(p, 500) })
  await pics(x, 'v/PriceLoads', async (p) => { await settle(p, 2500); for (const n of ['Yearly', 'Monthly', 'Yearly']) { await p.getByRole('tab', { name: n }).or(p.getByRole('radio', { name: n })).first().click(); await settle(p, 90) } await turn(p); await settle(p, 1000) })
}
