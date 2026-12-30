const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = same(ok); const p = await open('s/Reading', { nogl: false, height: 600 })
  const to = (y) => p.evaluate((y) => { scrollTo(0, y); document.querySelector('[data-box]').scrollTop = 200 }, y); const T = (name, y, o) => S(p, name, { ...o, after: async () => { await settle(p, 300); await to(y) } })
  const share = () => p.evaluate(() => [...document.querySelectorAll('[style*=scroll-progress]')].map((e) => e.style.getPropertyValue('--glass-scroll-progress')).join())
  await to(900); await T('read rest', 900, { keep: true }); console.log(await share())
  await put(p, { n: 30 }); await settle(p, 100); await put(p, { n: 20 }); await to(900); await T('read longer', 900); console.log(await share())
  await put(p, { g: { from: 'article', color: '#ff3b30' } }); await to(1200); await T('read from the article', 1200); console.log(await share())
  await html(p, { dir: 'rtl', theme: 'dark' }); await to(1200); await T('read rtl dark', 1200, { keep: true })
  await put(p, { n: 2 }); await to(100); await T('read short', 100); console.log(await share())
  await to(2600); await T('read the box in sight', 2600)
  await page(p, { hide: true }); await settle(p, 300); await page(p, { hide: false }); await put(p, { n: 14 }); await to(700); await T('read hidden and back', 700)
  await p.done()
}
