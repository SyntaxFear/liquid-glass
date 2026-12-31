const { slow } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  const s = await open('c2/Sign', { height: 560 }); const h = () => s.evaluate(() => [...document.querySelectorAll('#page button')].map((e) => [...e.querySelectorAll('canvas, [class*=glass]')].map((c) => Math.round(c.getBoundingClientRect().width)).slice(0, 3).join('/')).join(' '))
  const b = await s.getByRole('button', { name: 'Go with apple' }).boundingBox(); const c = (n) => s.screenshot({ path: `${__dirname}/sg${n}.png`, clip: { x: 0, y: 200, width: 400, height: 160 } })
  await s.mouse.move(b.x + 200, b.y + 20); await settle(s, 1500); console.log('hover', await h()); await c(1)
  await s.mouse.down(); await settle(s, 60); await s.mouse.up(); await settle(s, 1600); console.log('after', await h()); await s.mouse.move(390, 550); await settle(s, 1500); console.log('left', await h()); await c(2); await s.done()
  const t = await open('c2/TransferOwn', { theme: 'dark', width: 390, height: 760, touch: true }); await slow(t, 4); await t.getByRole('option', { name: 'Coffee' }).tap(); await t.getByRole('option', { name: 'Microphone' }).tap(); await t.getByRole('button', { name: 'Add' }).tap(); await settle(t, 1800); await t.screenshot({ path: __dirname + '/tr.png' }); await t.done()
}
