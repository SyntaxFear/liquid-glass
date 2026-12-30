const { arm, cost } = require('./lib5.cjs')
module.exports = async ({ open, ok, browser, settle }) => {
  arm(browser); const p = await open('rig/Rig', {}); for (const n of process.env.ONLY.split(',')) { await p.evaluate((n) => { calls.length = 0; rig({ name: '', p: {} }); rig({ name: n, p: { defaultOpen: true } }) }, n); for (let i = 0; i < 8; i++) { await p.evaluate(() => { __who = {}; __trace = 1 }); const c = await cost(p, 2500); console.log(n, i, JSON.stringify(c), JSON.stringify(await p.evaluate(() => { __trace = 0; return Object.entries(__who).sort((a, b) => b[1] - a[1]).slice(0, 4) }))) } await p.keyboard.press('Escape'); await settle(p, 1500) } await p.done()
}
