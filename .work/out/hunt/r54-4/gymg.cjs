const S = { gym: require('./gym.cjs'), claim: require('./claim.cjs'), gate: require('./gate.cjs') }
const L = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const W = process.env.APP, th = process.env.THEME ?? 'light', p = await open(`${W}g/App`, { width: 1100, height: 760, wait: 3000, theme: th }), w = (n) => settle(p, n), btn = (name, exact) => p.getByRole('button', { name, exact }).first(); let i = 0
  const shot = async (n) => { await w(n); await L.shot(p, `z${W}${th[0]}${++i}`) }
  if (W === 'gym') { await shot(500); await p.getByRole('tab', { name: 'Log' }).click(); await w(500); await btn('Log a set').click(); await shot(1800); await p.getByRole('menuitem', { name: 'Row' }).click(); await shot(2500); await p.keyboard.press('Escape'); await w(1200); await p.getByRole('tab', { name: 'Me' }).click(); await w(800); await btn('Stamina').click(); await shot(1800) }
  if (W === 'claim') { await btn('Apps').click(); await shot(2000); await p.keyboard.press('Escape'); await w(900); const b = await p.getByRole('slider', { name: 'From report to payment' }).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height * .4, { steps: 3 }); await shot(1800); await btn(/Bicycle/).click(); await shot(3500); await btn('Pay out').click(); await shot(2500) }
  if (W === 'gate') { await p.getByRole('radio', { name: 'Apron' }).or(p.getByRole('tab', { name: 'Apron' })).first().click(); await w(900); await btn('Put down').click(); await shot(2000); await p.keyboard.press('Escape'); await w(700); await p.getByRole('radio', { name: 'Boarding' }).or(p.getByRole('tab', { name: 'Boarding' })).first().click(); await shot(2200); await btn('Crew').click(); await w(1500); await p.getByRole('checkbox').first().click(); await shot(2000) }
  await p.done()
}
