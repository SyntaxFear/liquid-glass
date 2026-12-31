module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'pad'), { step } = L
  const p = await open('lab/Lab', { nogl: true, width: 700, height: 560, wait: 1000 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), tab = (n) => p.getByRole('radio', { name: n, exact: true }).or(p.getByRole('tab', { name: n, exact: true })).first().click()
  await b(/Card/).click(); await settle(p, 1800); await p.getByText('Dish 2', { exact: true }).last().click(); await settle(p, 900)
  await b('To the corner').click(); for (let i = 0; i < 4; i++) { await step(p, 'corner', 500); console.log(await p.getByRole('group', { name: 'Stage' }).innerText()) }
  L.sheet(4, 480); await p.done() }
