// Words that begin elsewhere under a text-center parent than without one (A1, B1). Fails now, passes with PATCH=patches.cjs.
module.exports = async ({ open, ok, settle }) => {
  for (const o of [{}, { width: 390 }, { dir: 'rtl' }]) { const p = await open('lay/Lay', { nogl: true, ...o })
  for (const part of ['pricing', 'compare', 'ticket', 'stopwatch', 'storage', 'booking', 'transfer', 'product']) { const at = []
    for (const place of ['base', 'tc']) { await p.evaluate((s) => window.use(s), { part, place }); await settle(p, 300); at.push(await p.evaluate(() => { const o = [], w = document.createTreeWalker(document.querySelector('#x'), 4); while (w.nextNode()) { const r = document.createRange(); r.selectNodeContents(w.currentNode); const b = r.getBoundingClientRect(); if (b.width > 2) o.push([w.currentNode.data, Math.round(b.left)]) } return o })) }
    const off = at[0].filter(([t, x], i) => Math.abs(x - (at[1][i]?.[1] ?? -99)) > 1 && !/^\d\d:|^\.\d/.test(t)).map(([t, x]) => t)
    ok(`${part} ${JSON.stringify(o)}: every word begins where it does without text-center`, !off.length, off.slice(0, 8).join(' | ')) }
  await p.done() }
}
