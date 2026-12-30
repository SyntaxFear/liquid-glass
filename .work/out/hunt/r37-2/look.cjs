// pictures: PAGES=shop,cart THEME=light W=1100 GL=1
module.exports = async ({ open, ok, settle }) => {
  const W = +(process.env.W || 1100), P = (process.env.PAGES || 'shop,cart,order,story,studio,plan,till,login').split(',')
  const p = await open('app/App', { nogl: !process.env.GL, theme: process.env.THEME || 'light', width: W, height: W < 500 ? 844 : 820, touch: W < 500, wait: 1200 })
  await p.evaluate(() => { const s = JSON.parse(localStorage.tide ?? '{}'); localStorage.tide = JSON.stringify({ ...s, order: { number: 'TT-48213', total: 53, status: 'valid' }, coupon: 'HELLO20', user: 'Mara Lind', last: 'passkey' }) })
  await p.reload(); await settle(p, 1200)
  for (const n of P) { await p.evaluate((n) => { location.hash = '/' + n; scrollTo(0, 0) }, n); await settle(p, process.env.GL ? 1600 : 700)
    const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(n + ' not wider', wide <= 0, wide)
    const f = `${__dirname}/${n}-${W}-${process.env.THEME || 'light'}.png`
    if (process.env.GL) { await p.screenshot({ path: f }); const h = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight); if (h > 300) { await p.mouse.wheel(0, Math.min(h, 700)); await p.evaluate((y) => scrollTo(0, y), Math.min(h, 700)); await settle(p, 900); await p.screenshot({ path: f.replace('.png', '-b.png') }) } }
    else await p.screenshot({ path: f, fullPage: true }) }
  await p.done()
}
