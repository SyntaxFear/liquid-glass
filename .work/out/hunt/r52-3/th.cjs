module.exports = async ({ open, ok, settle }) => {
  for (const [what, away] of [['mouse stays', false], ['mouse goes', true]]) {
  const p = await open('desk/Desk', { width: 1100, height: 760, wait: 3000, timeout: 60000 }), L = console.log
  const d = p.getByRole('radio', { name: 'Dark' }); const clip = async (n) => { const b = await d.locator('xpath=ancestor::*[@role="radiogroup"]').boundingBox(); await p.screenshot({ path: `${__dirname}/pic/th${away ? 1 : 0}-${n}.png`, clip: { x: b.x - 10, y: b.y - 14, width: b.width + 20, height: b.height + 26 } }) }
  await d.click(); const t = Date.now(); if (away) await p.mouse.move(600, 500); for (let i = 0; i < 6; i++) { await settle(p, i < 2 ? 500 : 1500); await clip(i); L(what, i, Date.now() - t) }
  await p.done() }
}
