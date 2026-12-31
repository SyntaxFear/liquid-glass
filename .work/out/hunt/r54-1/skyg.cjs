module.exports = async (x) => { const { open, settle } = x, L = require('./lib.cjs')(x, 'skyg'), { step } = L
  const p = await open('sky/Sky', { width: 960, height: 760, wait: 3000, theme: 'light' }), b = (n) => p.getByRole('button', { name: n }), item = (n) => p.getByRole('list', { name: 'Open a station' }).getByText(n)
  await p.getByRole('button', { name: 'Cape Lamp' }).first().click(); await step(p, 'all', 2500); await item('Cape Lamp').click(); await settle(p, 1500); const m = await b('Look closer').boundingBox(); await p.mouse.move(m.x + 300, m.y + 200, { steps: 4 }); await step(p, 'lens', 1500); await p.mouse.move(m.x + m.width - 20, m.y + 20, { steps: 4 }); await step(p, 'corner', 2000)
  await p.getByRole('radio', { name: 'Warnings' }).click(); await settle(p, 2500); await p.getByRole('textbox', { name: /cape/ }).click(); await p.keyboard.type('x'); await step(p, 'rules', 1500)
  L.sheet(2, 960); await p.done() }
