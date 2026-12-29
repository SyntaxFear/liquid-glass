// On a phone the table of `compare` scrolls: no word in it needs to be torn, and one without an end still wraps.
module.exports = async ({ open, ok }) => {
  for (const s of ['English', 'German', 'Endless']) for (const width of [390, 1000]) {
    const p = await open('pricing-words/' + s, { nogl: true, width, height: 1100 })
    const r = await p.evaluate(() => { const out = []; for (const c of document.querySelectorAll('table th, table td')) { const w = document.createTreeWalker(c, 4); let n; while ((n = w.nextNode())) for (const m of n.data.matchAll(/\S+/g)) { const g = document.createRange(); g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); if (new Set([...g.getClientRects()].map((b) => Math.round(b.top))).size > 1) out.push(m[0]) } } return { torn: out, widest: Math.max(...[...document.querySelectorAll('table th, table td')].map((c) => c.offsetWidth)), page: document.documentElement.scrollWidth <= innerWidth } })
    if (s === 'Endless') ok(`an endless word stays within its column (${width})`, r.widest <= 420, String(r.widest)); else ok(`no word is torn (${s}, ${width})`, !r.torn.length, r.torn.join(', ')); ok('page not wider', r.page)
    if (process.env.PIC) { await p.locator('table').scrollIntoViewIfNeeded(); await p.screenshot({ path: `${__dirname}/x-${s}-${width}-${process.env.PATCH ? 'new' : 'old'}.png`, fullPage: true }) } await p.done()
  }
}
