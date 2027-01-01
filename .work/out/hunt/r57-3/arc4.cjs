module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'arc4'), { step } = L
  const p = await open('archive/App', { width: 1100, height: 800, theme: 'dark', wait: 2500 }), k = async (...a) => { for (const c of a) { await p.keyboard.press(c); await settle(p, 120) } }
  await step(p, 'glass', 500)
  await p.getByRole('button', { name: /A mill wheel 2/ }).first().focus(); await k('Enter'); await settle(p, 2500); await k('Tab', 'ArrowUp', 'ArrowUp', 'ArrowRight', 'Shift+ArrowDown', 'ArrowRight', 'ArrowRight', 'End'); await step(p, 'eq keys', 1200)
  await k('Tab', 'ArrowRight', 'Shift+ArrowUp', 'PageUp'); await step(p, 'pad keys', 1200)
  const e = await p.getByRole('group', { name: 'Equalizer' }).boundingBox(); await p.mouse.move(e.x + e.width * .59, e.y + e.height * .1); await p.mouse.down(); await p.mouse.move(e.x + e.width * .59, e.y + e.height * .4, { steps: 5 }); await step(p, 'held glass', 1200); await p.mouse.up()
  await k('Escape'); await step(p, 'escaped unsaved', 2000)
  L.sheet(2, 1000); await p.done() }
