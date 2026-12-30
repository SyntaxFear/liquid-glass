const { arm, cost } = require('./lib5.cjs')
module.exports = async ({ open, browser, settle }) => {
  arm(browser); const p = await open('rig/Rig', { nogl: !process.env.GL })
  const t = async (n, o, pre, wait = 1500) => { await p.evaluate(({ n, o }) => { rig({ name: '', tick: 0, top: 0, p: {} }); calls.length = 0; rig({ name: n, ...o }) }, { n, o }); if (pre) await pre(); const out = []; for (let i = 0; i < 4; i++) { await settle(p, wait); await p.evaluate(() => { __who = {}; __trace = 1 }); const c = await cost(p, 1000); out.push(JSON.stringify(c) + ' ' + JSON.stringify(await p.evaluate(() => { __trace = 0; return Object.entries(__who).sort((a, b) => b[1] - a[1]).slice(0, 5) }))) } console.log(n, JSON.stringify(o), '\n  ' + out.join('\n  ')); await p.keyboard.press('Escape') }
  await t('wheel-picker', {}); await t('wheel-two', {})
  await t('workspace-switcher', { p: { defaultOpen: true } }); 
  await t('card-input', { tick: 100 }); await t('product-card', { tick: 100 }); await t('gradient-panel', { tick: 100 })
  await p.done()
}
