module.exports = async (x) => { const { open, ok, settle } = x, tag = 'f6', M = require('./lib.cjs'), L = M(x, tag), { step } = L
  const p = await open('fest/App', { width: 390, height: 844, touch: true, theme: 'dark', wait: 1500 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await b(/^Account/).tap(); await settle(p, 900); await p.getByRole('menuitem', { name: 'Dark' }).tap(); await settle(p, 900)
  await b(/Ropes/).tap(); await step(p, 'white story, dark', 1800); await b('Add to plan').tap(); await step(p, 'in plan', 900); await p.keyboard.press('Escape'); await step(p, 'closed', 1500)
  L.sheet(3, 600); await p.done() }
