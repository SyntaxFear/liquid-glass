const D = __dirname
module.exports = async ({ open, ok, settle }) => { const theme = process.env.THEME ?? 'light'
  const shot = (p, n) => p.screenshot({ path: `${D}/p-${n}-${theme}.png` })
  let p = await open('three/Grade', { theme, width: 480, height: 460 }); const b = await p.locator('[data-carousel-no-drag]').first().boundingBox(); await p.mouse.move(b.x + 60, b.y + 60); await p.mouse.down(); await p.mouse.move(b.x + 250, b.y + 90, { steps: 4 }); await settle(p, 500); await shot(p, 'grade'); await p.mouse.up(); await p.done()
  p = await open('three/Bank', { theme, width: 390, height: 640, touch: true }); await settle(p, 1500); await shot(p, 'bank'); await p.done()
  p = await open('three/Kettle', { theme, width: 390, height: 860 }); await settle(p, 300); await shot(p, 'kettle'); await p.done()
  p = await open('three/Door', { theme, width: 390, height: 520, touch: true }); await p.getByRole('button', { name: 'Sign in' }).tap(); await settle(p, 900); await p.getByRole('button', { name: /shop/ }).tap(); await settle(p, 250); await shot(p, 'door'); await p.done()
  p = await open('three/Flats', { theme, width: 390, height: 460, touch: true }); await settle(p, 300); await shot(p, 'flats'); await p.done()
  p = await open('three/Vocab', { theme, width: 390, height: 360 }); const c = await p.locator('[role=group][aria-label="1 of 4"]').boundingBox(); await p.mouse.move(c.x + 150, c.y + 80); await p.mouse.down(); await p.mouse.move(c.x + 50, c.y + 85, { steps: 5 }); await settle(p, 400); await shot(p, 'vocab'); await p.done() }
