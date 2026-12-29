const K = require('./kit.cjs'), fs = require('fs')
module.exports = async ({ open, ok, browser }) => { const S = (process.env.S || '').split(',')
  for (const f of fs.readdirSync('/home/user/liquid-glass/src/docs/demos').map((x) => x.slice(0, -4)).filter((x) => S.some((s) => new RegExp(`^glass-${s}-`).test(x)))) { const p = await open(f, { nogl: true, width: 390, height: 800, phone: true, theme: 'dark' }); await p.waitForTimeout(500); const r = await K.audit(p); ok(f, !r.length, r.join('|')); await K.shot(p, f.slice(6)); await (p.done?.() ?? p.context().close()) }
  await K.sheet(browser, 'demos.png', 10, 230) }
