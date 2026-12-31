// SHOTS=Scene:width:theme:rate:kind,…  pictures in real glass after the actions in A[Scene]
const A = {
  Booking: async (p, touch) => { const f = p.locator('[role=option]:not(:disabled)'); await f.nth(1).click(); await p.locator('[data-slot=calendar-day][data-value="2026-10-21"]').click(); await f.nth(3).click() },
  Coupon: async (p) => { const b = p.getByRole('button', { name: /Apply|Checking|Applied/ }); await b.nth(0).click(); await b.nth(1).click(); await p.waitForTimeout(1500) },
  Playlist: async (p) => { for (const n of [1, 3, 2]) await p.locator('[data-glass-item-row]').nth(n).click({ position: { x: 120, y: 20 } }); await p.getByRole('button', { name: /shuffle/i }).click() },
  Masonry: async (p) => { await p.evaluate(() => window.n(15)); const v = p.viewportSize(); await p.setViewportSize({ width: v.width > 400 ? 620 : 340, height: v.height }); await p.waitForTimeout(150); await p.setViewportSize(v) },
  Eq: async (p) => { const b = await p.locator('[data-carousel-no-drag]').first().boundingBox(); await p.mouse.move(b.x + b.width * .25, b.y + 80); await p.mouse.down(); await p.mouse.move(b.x + b.width * .25, b.y + 40, { steps: 5 }); await p.mouse.up(); await p.mouse.click(b.x + b.width * .75, b.y + 130) },
  Header: async (p) => { for (const y of [400, 0, 300, 60, 500]) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(80) } },
  World: async (p) => { await p.evaluate(() => window.cities((a) => [a[2], a[0], a[1], a[3]])); await p.waitForTimeout(100); await p.evaluate(() => window.set({ seconds: false })) },
  Address: async (p) => { await p.locator('[data-address=line1] input').fill('rust'); await p.waitForTimeout(1300) },
  Comments: async (p) => { await p.getByRole('button', { name: /^Reply/ }).nth(1).click(); await p.keyboard.type('Later'); await p.getByRole('button', { name: /3 replies|2 replies/ }).click(); await p.waitForTimeout(80); await p.getByRole('button', { name: /3 replies|2 replies/ }).click() },
  Keys: async (p) => { await p.locator('textarea').click(); for (const k of ['h', 'e', 'y']) await p.locator(`[data-glass-key="${k}"]`).click(); await p.locator('[data-glass-key="Shift"]').click() },
  Pad: async (p) => { for (const k of ['1', '2', '3']) await p.locator(`[data-glass-key="${k}"]`).click() },
  Heat: async (p, touch) => { const b = await p.locator('[aria-label="Guests"]').first().boundingBox(); for (const x of [.2, .7, .4]) { touch ? await p.touchscreen.tap(b.x + b.width * x, b.y + 60) : await p.mouse.move(b.x + b.width * x, b.y + 60); await p.waitForTimeout(90) } },
  Gauge: async (p) => { for (const v of [90, 20, 71]) { await p.evaluate((v) => window.put(v), v); await p.waitForTimeout(90) } },
}
module.exports = async ({ go, settle, ok, slow }) => {
  for (const s of process.env.SHOTS.split(',')) for (const [width, theme] of [[1000, 'light'], [390, 'dark']]) {
    const touch = width === 390, p = await go(s, { nogl: false, width, height: 700, theme, touch, rate: 4, wait: 1500 }); await A[s](p, touch); if (!touch) await p.mouse.move(990, 690); await slow(p, 1); await settle(p, 1500); await p.screenshot({ path: `${__dirname}/../p-${s}-${width}.png` }); await p.done()
  }
  ok('pictures', true)
}
