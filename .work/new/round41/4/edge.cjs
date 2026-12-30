// Fails in main, passes with PATCH=…/patches.cjs. (docs3: the last block passes, it is new with round 40.)
module.exports = async ({ open, ok }) => {
  const read = (p) => p.evaluate(() => { const b = document.querySelector('[data-c]').getBoundingClientRect(); return { l: Math.round(b.left), r: Math.round(innerWidth - b.right), w: Math.round(b.width), wide: document.documentElement.scrollWidth - innerWidth } })
  const put = async (p, ...a) => { await p.evaluate((a) => window.put(...a), a); await p.waitForTimeout(150); return read(p) }
  const fill = ['product', 'productglass', 'magnifier', 'centerbare', 'lyrics', 'pricing', 'org', 'radar']
  let p = await open('edge/Page', { nogl: true, width: 390, height: 800, quiet: true })
  for (const k of fill) {
    let r = await put(p, 'max-md:mx-4', k); ok(`390 ${k} max-md:mx-4: as far from both edges, no wider page`, r.l === r.r && r.wide <= 0, JSON.stringify(r))
    r = await put(p, '-mx-4 md:mx-0', k); ok(`390 ${k} -mx-4: to both edges of the window`, r.l === 0 && r.r === 0, JSON.stringify(r))
    r = await put(p, 'max-md:fixed max-md:inset-x-4 max-md:bottom-4', k); ok(`390 ${k} max-md:fixed inset-x-4: 16 and 16`, r.l === 16 && r.r === 16, JSON.stringify(r))
  }
  await p.done(); p = await open('edge/Page', { nogl: true, width: 1000, height: 800, quiet: true })
  for (const k of fill) { const r = await put(p, 'sm:mx-6', k); ok(`1000 ${k} sm:mx-6: no wider page`, r.wide <= 0 && r.l === r.r, JSON.stringify(r)) }
  for (const k of ['keyboard', 'radar', 'lyrics', 'product', 'calculator']) for (const box of ['', 'flex flex-col items-center', 'flex']) { const r = await put(p, 'fixed inset-x-4 bottom-4 md:static', k, box); ok(`1000 ${k} fixed … md:static in "${box}": it has a width`, r.w > 280, JSON.stringify(r)) }
  await p.done()
}
