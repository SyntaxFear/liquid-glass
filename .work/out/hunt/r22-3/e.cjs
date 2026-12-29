module.exports = async ({ open, ok, settle }) => {
  const dark = process.env.T === 'dark'
  const p = await open('e/All', dark ? { theme: 'dark', dir: 'rtl', width: 390, height: 420, wait: 1500 } : { width: 700, height: 420, wait: 1500 })
  const list = await p.evaluate(() => [...document.querySelectorAll('[data-n]')].map((e) => e.dataset.n)); let first = true
  for (const n of list) {
    await p.evaluate((n) => { const e = document.querySelector(`[data-n="${n}"]`); scrollTo(0, e.getBoundingClientRect().top + scrollY - 20) }, n); await settle(p, 500)
    const s = p.locator(`[data-n="${n}"] :is([role=slider],[data-card],[data-poll-answer])`), c = await s.count()
    if (c) { const b = await s.nth(Math.min(c - 1, 1)).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height * 0.5); if (['Org', 'Poll'].includes(n)) await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2) }
    await settle(p, first ? 15000 : 2500); first = false
    await p.screenshot({ path: `.work/out/hunt/r22-3/g-${dark ? 'd' : 'l'}-${n}.png` })
  }
  ok('done', true); await p.done()
}
