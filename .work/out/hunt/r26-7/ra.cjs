const O = '/home/user/liquid-glass/.work/out/hunt/r26-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('ra/Team', { height: 800 }); const s = p.locator('[role=slider]').first(); const b = await s.boundingBox()
  await p.mouse.move(b.x + b.width / 2 + 60, b.y + 100); await settle(p, 900); await p.screenshot({ path: O + 'b1.png' })
  await p.getByRole('button', { name: 'Ana', exact: true }).click(); await settle(p, 1200); await p.getByRole('button', { name: 'Nino', exact: true }).click(); await s.focus(); for (let i = 0; i < 5; i++) { await p.keyboard.press('ArrowRight'); await settle(p, 100); console.log(await s.getAttribute('aria-valuetext'), await p.textContent('#at')) } await settle(p, 900); await p.screenshot({ path: O + 'b2.png' })
  await p.getByRole('button', { name: 'Ana', exact: true }).click(); await p.getByRole('button', { name: 'Luka', exact: true }).click(); await settle(p, 900); await p.screenshot({ path: O + 'b3.png' }); await p.getByRole('button', { name: 'Luka', exact: true }).click(); await settle(p, 1500); await p.screenshot({ path: O + 'b4.png' }); await p.done()
  p = await open('ra/Team', { width: 390, height: 800, touch: true, theme: 'dark' }); const c = await p.locator('[role=slider]').first().boundingBox(); await p.touchscreen.tap(c.x + c.width / 2 - 50, c.y + 170); await settle(p, 1200); await p.screenshot({ path: O + 'b5.png' }); await p.done()
  p = await open('ra/Usage', { width: 390, height: 2000, touch: true, nogl: true }); await p.screenshot({ path: O + 'b6.png' }); await p.done()
}
