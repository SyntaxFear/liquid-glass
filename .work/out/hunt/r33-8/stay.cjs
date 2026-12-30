const path = require('path'), J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  const p = await open('stay/Any', { height: 900, nogl: !!process.env.NOGL }); await p.addInitScript({ path: path.join(__dirname, 'meter.js') }); await p.reload(); await settle(p, 1200)
  for (const n of (process.env.ONLY || 'glass-select-basic').split(',')) { await p.evaluate((n) => window.demo(n), n); await settle(p, 1500); const t = p.locator('main > div [aria-haspopup]').first(); await t.click(); const l = []; for (let i = 0; i < 8; i++) { await p.evaluate(() => { M.raf = M.mut = M.started = 0; M.stacks = {}; window.TRACE = 1 }); await settle(p, 2000); l.push(await p.evaluate(() => [M.raf, M.mut, M.started])); if (i === 7) console.log(await p.evaluate(() => JSON.stringify(Object.entries(M.stacks).sort((a, b) => b[1] - a[1]).slice(0, 4)))) }
    console.log(n, J(l), 'open', await p.evaluate(() => document.querySelectorAll('[role=dialog],[role=menu],[role=listbox]').length)); await p.keyboard.press('Escape'); await settle(p, 600); await p.evaluate(() => window.demo(null)); await settle(p, 200) }
  await p.done()
}
