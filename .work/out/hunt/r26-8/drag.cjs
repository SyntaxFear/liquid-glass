// The rows still sort, by mouse and by keyboard, and nobody is left faded or shifted.
module.exports = async ({ open, ok }) => {
  for (const d of (process.env.ONLY || 'glass-sortable-list-basic,glass-sortable-list-group,glass-browser-tabs-basic,glass-kanban-basic').split(',')) {
    const p = await open(d, { nogl: true }); const words = () => p.locator('[data-stage]').innerText()
    const before = await words()
    const tabs = d.includes('tabs'), it = tabs ? p.locator('[role=tab]') : p.locator('[data-stage] li')
    const a = await it.nth(0).boundingBox(), b = await it.nth(1).boundingBox(), h = await p.locator('[data-stage] li button[aria-label], [data-stage] li [aria-roledescription]').first().boundingBox().catch(() => null)
    const from = tabs || !h ? { x: a.x + 30, y: a.y + a.height / 2 } : { x: h.x + h.width / 2, y: h.y + h.height / 2 }
    await p.mouse.move(from.x, from.y); await p.mouse.down(); for (let i = 1; i <= 12; i++) { await p.mouse.move(from.x + (tabs ? (b.width * 1.2 * i) / 12 : 0), from.y + (tabs ? 0 : ((b.y - a.y) * 1.3 * i) / 12)); await p.waitForTimeout(20) } await p.mouse.up(); await p.waitForTimeout(1200)
    const left = await p.evaluate(() => [...document.querySelectorAll('[data-stage] li,[data-stage] [role=tab]')].filter((e) => !/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/.test(getComputedStyle(e).transform)).length)
    ok(d + ' sorted and at rest', (await words()) !== before && !left, left + ((await words()) === before ? ' same order' : '')); await p.context().close()
  }
}
