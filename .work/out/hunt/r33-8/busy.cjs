// MODE=busy: a parent that draws it anew every 100 ms. MODE=open: what it opens, left open. MODE=away: scrolled out of sight. GL=1
const path = require('path'), J = JSON.stringify
module.exports = async ({ open, ok, settle }) => { const mode = process.env.MODE || 'busy'
  const p = await open('busy/Any', { nogl: !process.env.GL, height: 900 }); await p.addInitScript({ path: path.join(__dirname, 'meter.js') }); await p.reload(); await settle(p, 1200)
  const names = await p.evaluate((re) => window.names.filter((n) => new RegExp(re).test(n)), process.env.ONLY || '.'); const out = []
  await p.evaluate(() => { document.body.style.minHeight = '4000px' })
  for (const n of names) { await p.evaluate((n) => window.demo(n), n); await settle(p, 900)
    if (mode === 'open') { const t = p.locator('main > div [aria-haspopup]').first(); if (await t.count()) await t.click({ timeout: 1500 }).catch(() => {}); else { const b = p.locator('main > div button').first(); if (await b.count()) await b.click({ timeout: 1500 }).catch(() => {}) } }
    if (mode === 'away') await p.evaluate(() => scrollTo(0, 2500)); if (mode === 'busy') await p.evaluate(() => { window.iv = setInterval(() => window.again(), 100) })
    await settle(p, +process.env.WARM || (mode === 'busy' ? 1200 : 2800)); await p.evaluate(() => { M.raf = M.mut = M.started = 0; M.stacks = {}; window.TRACE = 1 }); await settle(p, 1500); const m = await p.evaluate(() => { window.TRACE = 0; clearInterval(window.iv); return { raf: M.raf, mut: M.mut, started: M.started, top: Object.entries(M.stacks).sort((a, b) => b[1] - a[1]).slice(0, 2), open: document.querySelectorAll('[role=dialog],[role=menu],[role=listbox]').length } })
    if (m.raf > 6 || m.mut > 8 || m.started > 18) out.push([n, 'raf', m.raf, 'mut', m.mut, 'timers', m.started, 'open', m.open, J(m.top)].join(' ')); await p.evaluate(() => { window.demo(null); scrollTo(0, 0) }); await p.keyboard.press('Escape'); await settle(p, 400) }
  console.log(`${mode} ${names.length}\n` + out.join('\n')); await p.done()
}
