const { act, finger } = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('trailgl/App', { theme: 'dark', width: 390, height: 844, touch: true, wait: 3000 })
  const b = (n) => p.getByRole('button', { name: n, exact: true })
  await p.getByRole('combobox', { name: 'Where' }).tap(); await settle(p, 1200); await p.getByRole('option', { name: 'Bergen' }).tap(); await settle(p, 2500)
  await p.screenshot({ path: __dirname + '/g1.png' })
  await b('Time a run').tap(); await settle(p, 1500); await b('Start').tap(); await settle(p, 900); await p.screenshot({ path: __dirname + '/g2.png' }); await p.keyboard.press('Escape'); await settle(p, 1500); await p.screenshot({ path: __dirname + '/g3.png' })
  await p.getByRole('button', { name: 'Menu' }).tap(); await settle(p, 1200); await p.getByRole('link', { name: 'People' }).tap(); await settle(p, 1800); await p.screenshot({ path: __dirname + '/g4.png' })
  // flick the top one, by its words
  const f = await finger(p, p.getByRole('heading', { name: 'Nino Kapanadze' })); await f.down(); for (let i = 1; i < 8; i++) { await f.move(-i * 22, i); await settle(p, 16) } await p.screenshot({ path: __dirname + '/g5.png' }); await f.up(); await settle(p, 1500)
  console.log('count', await p.getByText(/of 3/).first().innerText()); await p.screenshot({ path: __dirname + '/g6.png' })
  await p.getByRole('button', { name: 'Follow Tomás Rivera' }).first().tap(); await settle(p, 1200); await b('Switch to light').tap(); await settle(p, 1500); await p.screenshot({ path: __dirname + '/g7.png' })
  await b('Previous card').tap(); await settle(p, 1200); await p.screenshot({ path: __dirname + '/g8.png' })
  await p.done()
}
