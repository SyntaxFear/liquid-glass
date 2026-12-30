// real glass at rest: nothing drawn after it stands
const { arm, cost } = require('./lib5.cjs')
module.exports = async ({ open, ok, browser, settle }) => {
  arm(browser); const p = await open('rig/Rig', {}); const names = process.env.ONLY.split(',')
  for (const n of names) { await p.evaluate((n) => { const o = n.endsWith('!'); rig({ name: '', p: {} }); calls.length = 0; rig({ name: n.replace('!', ''), p: o ? { defaultOpen: true } : {} }) }, n); await settle(p, 5000); const c = await cost(p, 3000); ok(n + ' rests', !c.raf && !c.mut && !c.to, JSON.stringify(c)); if (n.endsWith('!')) await p.keyboard.press('Escape') }
  await p.done()
}
