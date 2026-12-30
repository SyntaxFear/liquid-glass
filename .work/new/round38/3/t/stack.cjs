const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = same(ok); const p = await open('s/Stack', { nogl: false }); const O = process.env.ONLY
  await p.evaluate(() => (window.keep = true)); await put(p, { g: { value: 1 } }); await S(p, 'stack rest at 1', { keep: true })
  const next = p.getByRole('button', { name: 'Next card' })
  if (O !== '2') {
  await next.click(); await settle(p, 120); await next.click(); await settle(p, 80); await put(p, { list: ['z', 'a', 'b', 'c', 'd', 'e'] }); await calm(p, 1200); console.log(JSON.stringify(await p.evaluate(() => [window.P.g.value, document.querySelector('[aria-live]').textContent, window.told])))
  await S(p, 'stack two on, one more before', { keep: true })
  await put(p, { list: [] }); await settle(p, 80); await put(p, { list: ['q', 'r', 's'], g: { value: 0, loop: true } }); await S(p, 'stack emptied, filled, goes round')
  await put(p, { g: { value: 2, loop: true, variant: 'bare' } }); await settle(p, 80); await put(p, { g: { value: 0, loop: true, variant: 'glass' } }); await S(p, 'stack bare and back on the way') }
  else {
  await next.click(); await settle(p, 100); await html(p, { dir: 'rtl', theme: 'dark' }); await S(p, 'stack rtl dark mid way', { keep: true })
  await page(p, { hide: true }); await next.click({ timeout: 300 }).catch(() => {}); await put(p, { g: { value: 4 } }); await settle(p, 300); await page(p, { hide: false, width: 240 }); await S(p, 'stack hidden, stepped, narrower')
  const b = await p.locator('article').first().boundingBox(); await p.mouse.move(b.x + 100, b.y + 60); await p.mouse.down(); await p.mouse.move(b.x + 150, b.y + 60, { steps: 5 }); await put(p, { g: { value: 1 } }); await settle(p, 200); await p.mouse.move(b.x + 200, b.y + 60, { steps: 3 }); await p.mouse.up(); await calm(p, 1000); console.log(await p.evaluate(() => [window.P.g.value, document.querySelector('[aria-live]').textContent].join())); await S(p, 'stack value from outside under a hand') }
  await p.done()
}
