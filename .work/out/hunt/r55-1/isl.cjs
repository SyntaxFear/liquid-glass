module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'isl'), { step } = L
  const p = await open('yard/Yard', { width: 1000, height: 760, wait: 1500, theme: 'dark', nogl: !!process.env.N }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await b('Try the pump').click(); await settle(p, 500); await b('Start it').click(); await settle(p, 1500); console.log(JSON.stringify(await b('Bilge pump').first().boundingBox())); await b('Bilge pump').first().click(); for (const t of [500, 1500, 4000]) { await settle(p, t); console.log(t, JSON.stringify(await p.getByRole('dialog').boundingBox())) } await step(p, 'rest')
  L.sheet(1, 1000); await p.done() }
