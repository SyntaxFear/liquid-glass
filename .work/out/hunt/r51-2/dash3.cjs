const { pic } = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('dash/Dash', { width: 1000, height: 760, wait: 3500 }), b = (n) => p.getByRole('button', { name: n, exact: true })
  await b('Theme').click(); await settle(p, 1500); const f = await p.getByRole('slider', { name: 'From a visit to a booking' }).boundingBox(); await p.mouse.move(f.x + f.width / 2, f.y + 80, { steps: 5 }); await settle(p, 1800); await pic(p, 'r4'); await p.getByRole('button', { name: /^Houses/ }).click(); await settle(p, 2500); await p.getByRole('option', { name: 'Kazbegi' }).click(); await settle(p, 800); await pic(p, 'r5'); await p.done()
}
