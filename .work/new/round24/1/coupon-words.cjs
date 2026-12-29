// No word of an offer is torn: each word of it stands on one line.
module.exports = async ({ open, ok }) => {
  for (const [s, o] of [['Words', { width: 960, height: 1000 }], ['Phone', { width: 390, height: 900 }]]) {
    const p = await open('coupon-words/' + s, { nogl: true, ...o })
    if (process.env.PIC) await p.screenshot({ path: `${__dirname}/x-${s}-${process.env.PATCH ? 'new' : 'old'}.png` })
    const torn = await p.evaluate(() => [...document.querySelectorAll('[id$="-offer"]')].flatMap((el) => { const n = el.firstChild, out = []; for (const m of n.data.matchAll(/[^\s\u3040-\u9fff]+/g)) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); if (r.getClientRects().length > 1) out.push(m[0]) } return out }))
    ok(`no word is torn (${s})`, !torn.length, torn.join(', ')); await p.done()
  }
}
