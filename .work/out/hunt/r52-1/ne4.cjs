module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'ne4'), { step } = L
  const p = await open('news/News', { theme: 'dark', width: 900, height: 760, wait: 1800 })
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await b('Like the story').click(); await step(p, 'liked', 1200); await b('Magnify').evaluate((e) => e.scrollIntoView({ block: 'center' })); await settle(p, 800); const r = await b('Magnify').boundingBox(); await p.mouse.move(r.x + 200, r.y + 250); await p.mouse.move(r.x + 260, r.y + 290, { steps: 4 }); await step(p, 'lens', 1200); await p.getByRole('radio', { name: /In summer/ }).click(); await step(p, 'voted', 1200); await b('The story', { exact: true }).click(); await step(p, 'ring', 1200)
  L.sheet(2, 900); await p.done() }
