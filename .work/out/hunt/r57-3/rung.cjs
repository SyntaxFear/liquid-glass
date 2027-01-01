module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'rung'), { step } = L
  const p = await open('run/App', { width: 1000, height: 860, wait: 2500 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), tab = (n) => p.getByRole('radio', { name: n }).first().click()
  await b(/gradient/).first().click(); await step(p, 'pane', 2500); await p.keyboard.press('Escape'); await settle(p, 1200)
  await tab('Sign up'); await settle(p, 1200); await b('Work out').click(); await settle(p, 1500); await p.keyboard.type('12*3'); await step(p, 'calc', 1000); await p.keyboard.press('Escape'); await settle(p, 1000)
  await tab('Figures'); await settle(p, 1500); const r = await p.getByRole('slider', { name: /From a visit/ }).boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height * .4); await step(p, 'funnel', 2000)
  await tab('Teams'); await settle(p, 800); await b('Join Night Nurses').click(); await step(p, 'teams', 1200)
  L.sheet(2, 1000); await p.done() }
