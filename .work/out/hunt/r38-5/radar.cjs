// B: another height where the width holds the size: the shape stands on its rings
module.exports = async ({ open, ok, settle }) => { const p = await open('radar/Lab', { nogl: true, width: 390 }); await settle(p, 1200)
  const mid = () => p.evaluate(() => { const m = (s) => { const b = document.querySelector(s).getBBox(); return b.y + b.height }; return Math.round(m('[data-lab] svg[width] g path') - m('[data-mark="line 0"]')) }); const a = await mid()
  for (const h of [2, 0]) { await p.evaluate((h) => L({ p: { height: h } }), h); await settle(p, 1500); const b = await mid(); ok('shape on its rings, height ' + h, a === b, `${a} ${b}`) } await p.done() }
