module.exports = async ({ open, ok }) => {
  for (const d of ['glass-input-basic','glass-input-group-basic','glass-input-group-menu','glass-input-group-textarea','glass-tabs-icons','glass-tabs-vertical']) {
    const p = await open(d, { theme: 'dark', phone: true, deviceScaleFactor: 1, height: 700 }); await p.screenshot({ path: `${__dirname}/dark-${d}.png` }); await p.context().close()
  }
  // a drag along the tab bar
  const p = await open('glass-tab-bar-basic', { width: 700, height: 500 })
  const t = await p.locator('[role=tab]').evaluateAll((l) => l.map((e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }))
  const sel = () => p.locator('[role=tab][aria-selected=true]').textContent()
  await p.mouse.move(...t[0]); await p.mouse.down(); await p.waitForTimeout(500); await p.mouse.move(...t[2], { steps: 10 }); await p.waitForTimeout(700); console.log('before letting go', await sel()); await p.screenshot({ path: `${__dirname}/drag-tab-bar.png` }); await p.mouse.up(); await p.waitForTimeout(1200); console.log('after', await sel())
  await p.context().close()
  const q = await open('glass-tabs-basic', { width: 700, height: 500 }); const u = await q.locator('[role=radio]').evaluateAll((l) => l.map((e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }))
  await q.mouse.move(...u[1]); await q.mouse.down(); await q.mouse.move(...u[3], { steps: 10 }); await q.waitForTimeout(500); await q.screenshot({ path: `${__dirname}/drag-tabs.png` }); await q.mouse.up(); await q.waitForTimeout(1200); console.log('tabs', await q.locator('[role=radio][aria-checked=true]').textContent())
}
