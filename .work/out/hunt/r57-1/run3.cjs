module.exports = async (x) => { const { open, settle } = x, L = require('./lib.cjs')(x, 'run3'), { step } = L
  const p = await open('run/Run', { width: 800, height: 800, wait: 3000, theme: 'light' }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), tab = (n) => p.getByRole('tab', { name: n }).click()
  await step(p, 'run'); await b('Sign up').click(); await step(p, 'sheet', 2500); await p.keyboard.press('Escape'); await settle(p, 1200); await tab('Way'); await settle(p, 1200); await b('Where is the soup?').click(); await step(p, 'way', 1800); await p.keyboard.press('Escape'); await settle(p, 700); await tab('The day'); await step(p, 'day', 1500)
  L.sheet(2, 800); await p.done() }
