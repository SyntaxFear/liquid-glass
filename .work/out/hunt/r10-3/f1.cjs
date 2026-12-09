const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { const t = process.env.PATCH ? 'patched' : 'main'; const h = await open('back', { gl: true, theme: 'light', height: 760 }), { click, b, p } = mk(h); p.setDefaultTimeout(20000)
  await click(b('Add')); await h.wait(3500)
  console.log(t, await p.evaluate(() => [...document.querySelectorAll('[data-slot$=dialog-content] button')].filter((e) => /^(Cancel|Add)/.test(e.innerText)).map((e) => { const r = e.getBoundingClientRect(); return e.innerText.slice(0, 6) + ` top ${r.top} height ${r.height}` }).join(' | ')))
  await p.screenshot({ path: `${__dirname}/f1-${t}.png`, timeout: 40000, clip: { x: 440, y: 620, width: 480, height: 140 } }); await h.close() }
