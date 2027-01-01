module.exports = async (x) => { const { open, settle } = x, L = require('./lib.cjs')(x, 'over'), { step } = L
  for (const [w, theme] of [[390, 'light'], [1280, 'dark']]) { const p = await open('over/Over', { width: w, height: 844, wait: 2500, theme, touch: w < 400 }), b = (n) => p.getByRole('button', { name: n }); await step(p, 'valid', 800); await b('Turn').click(); await b('Take Tue').hover(); await step(p, 'used', 1500); await b('Turn').click(); await step(p, 'again', 1500); await p.done() }
  L.sheet(6, 420) }
