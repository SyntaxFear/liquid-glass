const S = require('./lib.cjs')
module.exports = async (x) => { const { open, ok, settle } = x, tag = 'h3', L = S(x, tag), { step } = L
  const p = await open('ham/App', { nogl: true, width: 390, height: 844, touch: true , wait: 300 })
  await p.getByRole('toolbar').getByRole('button', { name: 'Tapes' }).tap(); await settle(p, 1500); await p.getByRole('button', { name: /JA1XYZ/ }).first().tap(); await settle(p, 500)
  const r = await p.getByRole('listitem').filter({ hasText: 'The Thursday net' }).first().boundingBox(); console.log(JSON.stringify(r)); await S.swipe(p, [r.x + r.width - 30, r.y + 20], [r.x + 100, r.y + 22], 12); await step(p, 'swiped', 700); await p.mouse.wheel(0, 200); await step(p, 'down', 500)
  console.log(JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('[aria-label=Delete]')].map((e) => { const q = e.getBoundingClientRect(), t = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2); return [q.x, q.y, q.width, q.height, getComputedStyle(e).opacity, t?.outerHTML.slice(0, 120)] }))))
  L.sheet(2, 400); await p.done() }
