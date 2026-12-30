const { same, put, page, html } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = same(ok); const only = process.env.ONLY
  if (!only || only === 's1') {
  let p = await open('s/Scatter', { nogl: false })
  await put(p, { active: 5 }); await S(p, 'scatter active given', { keep: true })
  await put(p, '{data: [...window.P.data].reverse()}'); await S(p, 'scatter active, reversed')
  await html(p, { theme: 'dark', dir: 'rtl' }); await S(p, 'scatter active, dark rtl', { keep: true })
  await page(p, { above: 120 }); await S(p, 'scatter active, pushed down')
  await put(p, { active: 23 }); await settle(p, 100); await put(p, '{data: window.P.data.slice(0,4)}'); await S(p, 'scatter active gone')
  await p.done()
  }
}
