const lib = require('../../../tools/lib.cjs')
const D = __dirname
module.exports = async ({ open, ok }) => {
  const files = []
  const shot = async (p, n) => { await p.screenshot({ path: `${D}/d-${n}.png` }); files.push([n, `${D}/d-${n}.png`]) }
  for (const theme of ['dark']) {
    let p = await open('glass-result-page-basic', { theme, height: 640 }); await p.waitForTimeout(2600); await shot(p, 'result-' + theme); await p.close()
    p = await open('glass-result-page-panel', { theme, height: 640 }); await p.getByRole('button', { name: 'Use another card' }).click(); await p.waitForTimeout(600); await shot(p, 'resultp-' + theme); await p.close()
    p = await open('glass-icon-picker-basic', { theme, height: 640 }); await p.getByRole('button', { name: /Icon of/ }).click(); await p.waitForTimeout(1500); await shot(p, 'icon-' + theme); await p.close()
    p = await open('glass-flip-clock-wall', { theme, height: 640 }); await p.getByText('Tokyo').first().click(); await p.waitForTimeout(1300); await shot(p, 'flip-' + theme); await p.close()
    p = await open('glass-ticket-glass', { theme, height: 640 }); await shot(p, 'ticket-' + theme); await p.close()
    p = await open('glass-duration-picker-basic', { theme, height: 640 }); await p.getByRole('button', { name: 'Roast' }).click(); await p.waitForTimeout(900); await shot(p, 'dur-' + theme); await p.close()
  }

}
