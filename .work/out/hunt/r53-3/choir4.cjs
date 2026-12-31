const { shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('choir/Choir', { width: 1280, height: 860, wait: 5000 }), b = (n, e) => p.getByRole('button', { name: n, exact: e })
  await b(/^Follow Ana/).click(); await b(/^Follow Kofi/).click(); await settle(p, 1500); await shot(p, 'u1'); await p.getByRole('link', { name: 'Songs' }).click(); await settle(p, 1500); await p.mouse.move(640, 700);  await b('Light').click(); await settle(p, 2500); await p.getByRole('link', { name: 'Home' }).click(); await settle(p, 1200); await b('Pay the fee').click(); await settle(p, 900); await b('Pay $40').click(); await settle(p, 3000); await shot(p, 'u3'); await p.keyboard.press('Escape'); await settle(p, 1500); await p.mouse.move(640, 500); await p.mouse.wheel(0, 900); await settle(p, 2500); await shot(p, 'u4'); await p.done()
}
