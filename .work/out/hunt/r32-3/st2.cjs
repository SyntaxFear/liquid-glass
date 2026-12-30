// how long the stain stays, and what takes it away
module.exports = async ({ open, ok, settle }) => {
  const p = await open('st2/First', { theme: 'light', width: 600, height: 420, wait: 0 })
  await p.waitForSelector('[data-glass-confetti]', { state: 'attached' }); await p.waitForSelector('[data-glass-confetti]', { state: 'detached', timeout: 45000 })
  const shot = (n) => p.screenshot({ path: `/tmp/r32-3/z-${n}.png`, clip: { x: 0, y: 0, width: 400, height: 260 } })
  await settle(p, 12000); await shot('1-12s')
  await p.getByRole('button', { name: 'Goal' }).hover(); await settle(p, 1500); await p.mouse.move(590, 400); await settle(p, 1500); await shot('2-hover')
  await p.getByRole('button', { name: 'Goal' }).click(); await p.mouse.move(590, 400); await settle(p, 2500); await shot('3-click')
  await p.done()
}
