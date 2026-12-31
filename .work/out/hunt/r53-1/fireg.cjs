module.exports = async (x) => { const { open, settle } = x, theme = process.env.TH ?? 'dark', L = require('./lib.cjs')(x, 'fireg' + theme + (process.env.CA ?? '')), { step } = L
  const p = await open('fire/Fire', { theme, width: 900, height: 640, wait: 1200 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), go = (n) => p.getByRole('link', { name: n }).click()
  if (process.env.CA) { await b(/Smoke/).click(); await settle(p, 900); await b(/Where/).first().click(); await settle(p, 500); await p.getByRole('option', { name: 'Port' }).click(); await settle(p, 400); await p.getByRole('option', { name: 'Long Quay' }).click(); await step(p, 'cascader', 2000); L.sheet(1, 900); return p.done() }
  await go('Crew'); await settle(p, 700); await p.getByRole('treeitem', { name: /Yuki/ }).click(); await settle(p, 700); const l = b(/Hold to/); await l.scrollIntoViewIfNeeded(); const h = await l.boundingBox(); await p.mouse.move(h.x + 90, h.y + 12); await p.mouse.down(); await step(p, 'half', 500); await p.mouse.up()
  await go('Procedure'); await settle(p, 700); await step(p, 'flow', 1000); await go('Radios'); await step(p, 'radios', 1200)
  L.sheet(3, 640); await p.done() }
