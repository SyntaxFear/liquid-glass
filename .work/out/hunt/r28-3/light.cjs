const D=__dirname
module.exports = async ({ open, settle }) => {
  let p = await open('light/Home', { width: 1280, height: 1000, wait: 3000 }); const j = await p.locator('main [role=slider]').first().boundingBox(); await p.mouse.move(j.x + 66, j.y + 66); await p.mouse.down(); await p.mouse.move(j.x + 110, j.y + 40, { steps: 4 }); await settle(p, 1500); await p.screenshot({ path: D + '/s1.png' }); await p.mouse.up(); await p.done()
  p = await open('light/Studio', { width: 1280, height: 1000, wait: 2500 }); await p.locator('main form button[aria-haspopup=dialog]').first().click(); await settle(p, 5000); await p.screenshot({ path: D + '/s2.png' }); await p.done()
  p = await open('light/Room', { width: 1280, height: 1000, wait: 2500 }); const d = await p.locator('[role=toolbar]').last().boundingBox(); for (let x = 60; x < 140; x += 8) await p.mouse.move(d.x + x, d.y + 33); await settle(p, 2500); await p.screenshot({ path: D + '/s3.png' }); const t = await p.locator('[data-tilt-card]').first().boundingBox(); await p.mouse.move(t.x + 20, t.y + 20); await settle(p, 1800); await p.screenshot({ path: D + '/s4.png' }); await p.done()
}
