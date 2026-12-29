const fs = require('fs')
module.exports = async ({ open, ok, settle }) => {
  const only = (process.env.ONLY || 'B,C,M,F,V,L,E,Q,K').split(','), theme = process.env.THEME || 'light'
  for (const n of only) { try {
    const p = await open('six/' + n, { theme, width: 760, height: 560 })
    if (n === 'C' || n === 'M') { await p.locator('#root button').first().click(); await settle(p, 700); if (n === 'C') { await p.keyboard.press('ArrowRight'); await settle(p, 500) } }
    await settle(p, +process.env.REST || 600)
    await p.screenshot({ path: `${__dirname}/g-${n}-${theme}.png`, timeout: 15000 }); ok(n + ' ' + theme, true); await p.done()
  } catch (e) { ok(n + ' ran', false, e.message.slice(0, 200)) } }
}
