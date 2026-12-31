module.exports = async (x) => { const { open, settle } = x, L = require('./lib.cjs')(x, 'holdg'), { step } = L
  const p = await open('fire/Fire', { theme: 'dark', width: 900, height: 700, wait: 1200 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), go = (n) => p.getByRole('link', { name: n }).click()
  await go('Crew'); await settle(p, 700); await p.getByRole('treeitem', { name: /Yuki/ }).click(); await settle(p, 900); const l = b(/Hold to/); await l.scrollIntoViewIfNeeded(); const h = await l.boundingBox(); console.log(JSON.stringify(h)); await p.mouse.move(h.x + 90, h.y + 12); await step(p, 'before', 500); await p.mouse.down(); for (let i = 0; i < 6; i++) await step(p, 's' + i, 150); await p.mouse.up(); await step(p, 'up', 1500)
  L.sheet(4, 500); await p.done() }
