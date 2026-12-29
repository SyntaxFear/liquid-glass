const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const p = await open('glow/Files', { theme: 'dark', width: 390, height: 844, timeout: 60000 }); await settle(p, 500); await p.getByRole('button', { name: /Harbour map/ }).first().click(); await settle(p, 2000)
  await p.getByRole('button', { name: /next/i }).click(); await settle(p, 6000); await p.screenshot({ path: `${D}/glow-1.png` })
  const b = await p.getByRole('button', { name: 'Magnify' }).boundingBox(); await p.mouse.move(b.x + 60, b.y + 30); await p.mouse.move(b.x + 150, b.y + 55, { steps: 4 }); await settle(p, 3000); await p.screenshot({ path: `${D}/glow-2.png` }); await p.done()
}
