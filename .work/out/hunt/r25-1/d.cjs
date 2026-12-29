// demos of a slug with real glass, at rest, dark 900 and dark 390
const fs = require('fs'), { look } = require('./h.cjs'), S = process.env.K.split(',')
module.exports = async ({ open, ok }) => {
  for (const d of S) for (const o of [{ theme: 'dark' }, { theme: 'light' }, { theme: 'dark', phone: true }]) {
    const p = await open(d, o); await p.waitForTimeout(500); const f = await look(p); if (f.length) console.log(d, JSON.stringify(o), f.join(' | '))
    await p.locator('[data-stage]').screenshot({ path: `${__dirname}/s-${d}-${o.theme}${o.phone ? '-p' : ''}.png` }); await p.context().close()
  }
}
