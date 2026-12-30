module.exports = async ({ open, settle }) => { const BASE = require('fs').readFileSync(__dirname + '/parts.tsx', 'utf8').match(/BASE = `([^`]*)`/)[1]
  const M = { a0: '', b18: 'html{font-size:18px}', c20: 'html{font-size:20px}', dbase: BASE }
  for (const k of process.env.K.split(' ')) for (const [n, c] of Object.entries(M)) {
    const p = await open(`parts/One&k=${k}`, { nogl: true, width: 520, height: k === 'thread' || k === 'playlist' ? 700 : 480, quiet: true, wait: 500 })
    if (c) await p.addStyleTag({ content: c })
    if (k === 'quick') await p.locator('button').nth(+(process.env.N ?? 1)).click(); else if (['apps', 'month'].includes(k)) await p.locator('#root button').first().click(); else if (k === 'thread') await p.getByRole('button', { name: /Reply/ }).first().click()
    await settle(p, 1000); await p.screenshot({ path: `${__dirname}/c-${k}-${n}.png` }); await p.done() } }
