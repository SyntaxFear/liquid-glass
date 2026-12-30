const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = same(ok); const O = process.env.ONLY; const p = await open('s/Tabs', { nogl: false, height: 400 })
  const seen = () => p.evaluate(() => { const t = document.querySelector('[role=tab][aria-selected=true]')?.getBoundingClientRect(), r = document.querySelector('[role=tablist]').getBoundingClientRect(); return t && t.left >= r.left - 1 && t.right <= r.right + 1 })
  if (O !== '2') {
  await S(p, 'tabs rest', { keep: true })
  await put(p, '{items: window.tabs(12), value: "t11"}'); await settle(p, 120); await put(p, '{items: window.tabs(2), value: "t0"}'); await settle(p, 100); await put(p, '{items: window.tabs(9), value: "t8"}'); await S(p, 'tabs twelve, two, nine', { keep: true })
  await html(p, { dir: 'rtl' }); await calm(p, 1000); ok('chosen in sight after the page turned', await seen()); await html(p, { theme: 'dark' }); await S(p, 'tabs turned, dark', { keep: true })
  await html(p, { dir: 'ltr' }); await calm(p, 800); ok('and back', await seen()) }
  else {
  await put(p, '{items: window.tabs(9), value: "t7", size: "lg"}'); await S(p, 'tabs lg'); await put(p, { size: 'sm', variant: 'plain' }); await S(p, 'tabs sm plain')
  await page(p, { hide: true }); await put(p, { value: 't8', size: 'md', variant: 'glass' }); await settle(p, 200); await page(p, { hide: false, width: 420 }); await calm(p, 900); ok('chosen in sight after it was hidden', await seen()); await S(p, 'tabs hidden, narrower')
  await put(p, '{items: window.tabs(4), value:"t3"}'); await page(p, { width: 640 }); await calm(p, 900); const b = await p.locator('[data-sortable-row=t1]').boundingBox(); await p.mouse.move(b.x + 30, b.y + 10); await p.mouse.down(); await p.mouse.move(b.x + 120, b.y + 10, { steps: 6 }); await settle(p, 200); await put(p, '{items: window.tabs(3)}'); await settle(p, 500); await p.mouse.up(); await calm(p, 900); console.log(JSON.stringify(await p.evaluate(() => [window.told.slice(-3), window.P.value]))); await S(p, 'tabs others come while one is held', { keep: true }) }
  await p.done()
}
