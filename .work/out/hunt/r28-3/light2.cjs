const D=__dirname
module.exports = async ({ open, settle }) => {
  const p = await open('light2/Room', { width: 1280, height: 860, wait: 2500 }); const d = await p.locator('[role=toolbar]').last().boundingBox(); for (let x = 60; x < 140; x += 8) await p.mouse.move(d.x + x, d.y + 33); await settle(p, 2500); await p.screenshot({ path: D + '/m1.png' }); const t = await p.locator('[data-tilt-card]').first().boundingBox(); await p.mouse.move(t.x + 20, t.y + 20); await settle(p, 1800); await p.screenshot({ path: D + '/m2.png' }); await p.done()
}
