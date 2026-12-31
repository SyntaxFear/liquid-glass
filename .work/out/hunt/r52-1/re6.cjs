module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 're6'), { step } = L
  const p = await open('repair/Repair', { theme: 'dark', width: 1280, height: 860, wait: 1500, shape: 1 })
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await b(/Nino/).click(); await step(p, 'job', 1200); await b('Read the label').hover(); await step(p, 'lens', 1000)
  await b('Take one in').click(); await step(p, 'sheet', 1500); await p.keyboard.type('Vera'); await p.getByRole('textbox', { name: 'Phone' }).click(); await p.keyboard.type('555'); await b('Take in', { exact: true }).click(); await step(p, 'errors', 1500)
  L.sheet(2, 1000); await p.done() }
