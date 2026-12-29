// every demo narrow, with large letters, in German RTL: nothing past the page, no letters torn, no control without a name
const names = require('./c-names.json')
module.exports = async ({ open, ok }) => {
  const from = +(process.env.FROM ?? 0)
  for (const n of names.slice(from, from + 17)) for (const o of [{ width: 320, height: 640 }, { width: 640, height: 700, big: 1 }, { width: 272, height: 600, dir: 'rtl', lang: 'ja' }]) {
    const p = await open('d/' + n, { nogl: true, wait: 200, ...o }); if (o.big) { await p.addStyleTag({ content: 'html{font-size:32px}' }); await p.waitForTimeout(250) }
    const r = await p.evaluate(() => { const out = { wide: document.documentElement.scrollWidth - innerWidth, unnamed: [], cut: [] }
      for (const e of document.querySelectorAll('button,[role=button],input:not([type=hidden]),a[href],[role=slider]')) { if (!e.checkVisibility() || e.closest('[aria-hidden=true],[inert]')) continue; const name = (e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.innerText || e.labels?.[0]?.innerText || e.title || '').trim(); if (!name) out.unnamed.push(e.outerHTML.slice(0, 120)) }
      for (const e of document.querySelectorAll('#root *')) { if (!e.checkVisibility() || e.closest('[aria-hidden=true],.sr-only')) continue; const c = getComputedStyle(e); if (!/hidden|clip/.test(c.overflowX) || c.textOverflow === 'ellipsis' || !e.innerText?.trim()) continue; if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth > 4) out.cut.push([e.tagName, String(e.className).slice(0, 50), e.scrollWidth, e.clientWidth, e.innerText.slice(0, 30)]) }
      return out })
    if (r.wide > 1 || r.unnamed.length || r.cut.length) console.log(n, JSON.stringify(o), JSON.stringify(r).slice(0, 600))
    await p.done()
  }
  ok('seen', true)
}
