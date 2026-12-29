const D = __dirname
module.exports = async ({ open, ok }) => {
  const state = (p) => p.locator('button[aria-pressed]').evaluateAll((a) => a.map((b) => b.getAttribute('aria-pressed') + ':' + b.innerText.replace(/\s+/g, ' ')).join(' | '))
  for (const d of ['like-button-basic', 'like-button-comments', 'like-button-icons', 'follow-button-basic', 'follow-button-people', 'follow-button-words']) {
    let p = await open('glass-' + d, { phone: true, nogl: true }); const b = p.locator('button[aria-pressed]'), n = await b.count(); const was = await state(p); for (let i = 0; i < n; i++) await b.nth(i).tap(); await p.waitForTimeout(1500); const mid = await state(p); if (/people|comments/.test(d)) await p.screenshot({ path: `${D}/o-${d}.png` }); for (let i = 0; i < n; i++) await b.nth(i).tap(); await p.waitForTimeout(1500); console.log(d, '\n ', was, '\n ', mid, '\n ', await state(p)); await p.context().close()
    if (/people|comments/.test(d)) continue
    p = await open('glass-' + d, { theme: /basic/.test(d) ? 'dark' : 'light' }); await p.keyboard.press('Tab'); await p.keyboard.press('Space'); await p.waitForTimeout(700); await p.locator('button[aria-pressed]').nth(1).click(); await p.waitForTimeout(700); await p.screenshot({ path: `${D}/o-${d}.png` }); await p.context().close()
  }
  let p = await open('glass-hold-button-basic', {}); const h = p.getByRole('button'); for (let k = 0; k < 2; k++) { const r = await h.boundingBox(); await p.mouse.move(r.x + 50, r.y + 20); await p.mouse.down(); await p.waitForTimeout(500); await p.mouse.up(); await p.waitForTimeout(400); await p.mouse.down(); await p.waitForTimeout(800); if (!k) await p.screenshot({ path: D + '/o-h1.png' }); await p.waitForTimeout(900); await p.mouse.up(); if (!k) await p.screenshot({ path: D + '/o-h2.png' }); await p.waitForTimeout(1100); console.log(await h.getAttribute('data-state')); await p.waitForTimeout(2500); console.log(await h.getAttribute('data-state')) } await p.context().close()
}
