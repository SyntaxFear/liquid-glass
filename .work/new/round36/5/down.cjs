// Pressed twice in a row the button starts one download and leaves it be.
module.exports = async ({ open, ok }) => {
  const W = (p, t = 500) => p.waitForTimeout(t), logs = (p) => p.evaluate(() => { const l = window.log ?? []; window.log = []; return JSON.stringify(l) })
  const p = await open('b4/Down', { nogl: true }); const d = p.locator('main button'), box = await d.boundingBox(), x = box.x + 30, y = box.y + 20
  for (const gap of [100, 250, 400]) { await p.mouse.move(x, y); for (const c of [1, 2]) { await p.mouse.down({ clickCount: c }); await p.mouse.up({ clickCount: c }); if (c === 1) await W(p, gap) } await W(p, 1800); const l = await logs(p); ok(`two presses ${gap} ms apart are one download`, l === '[["start"],["done"]]', l); if (await d.getAttribute('data-state') !== 'success') { await d.click(); await W(p, 1800); console.log('  once more', await logs(p)) } }
  await p.done()
}
