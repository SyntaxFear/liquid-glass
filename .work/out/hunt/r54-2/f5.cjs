module.exports = async (x) => { const { open, ok, settle } = x, T = !!process.env.T, tag = 'f5' + (T ? 't' : ''), M = require('./lib.cjs'), L = M(x, tag), { step } = L
  const p = await open('fest/App', { nogl: false, ...(T ? { width: 390, height: 844, touch: true } : { width: 1280, height: 800 }), wait: 1500 })
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), act = (l) => T ? l.tap() : l.click(), tab = (n) => act(p.getByRole('radio', { name: n, exact: true }).first()), menu = async (n) => { await act(b(/^Account/)); await settle(p, 600); await act(p.getByRole('menuitem', { name: n })) }
  await menu('Get a pass'); await step(p, 'passes', 800); await act(b('Read more')); await step(p, 'more', 700); await act(b('Take').nth(1)); await step(p, 'sheet', 1000); await act(b('Pay')); await step(p, 'till fails', 1300); await act(b('Pay')); await step(p, 'mine', 2200)
  await menu('Dark'); await step(p,'dark',1500); await tab('Wall'); await step(p,'wall',1200); await tab('Programme'); await step(p,'prog',1200); await act(b(/Nadia/)); await step(p,'story',1500)
  L.sheet(3, 800); await p.done() }
