// After choosing in the sidebar demo's drawer: does a small glass bead stay where the menu closed?
const path = require('path')
module.exports = async ({ open, ok }) => {
  const p = await open('glass-workspace-switcher-sidebar', { theme: process.env.THEME || 'dark', width: 390, height: 780 }); p.setDefaultTimeout(30000)
  await p.getByRole('button', { name: /sidebar/i }).first().click(); await p.waitForTimeout(1500)
  await p.getByRole('button', { name: /Workspace/ }).last().click(); await p.waitForTimeout(1500)
  await p.getByRole('menuitemradio').last().click(); const t = Date.now()
  for (const at of [800, 1600, 3000, 6000, 10000]) {
    await p.waitForTimeout(Math.max(0, at - (Date.now() - t)))
    const left = await p.evaluate(() => ({ menus: document.querySelectorAll('[role=menu]').length, surfaces: [...document.querySelectorAll('[data-glass-surface],[data-glass-morph],[popover]')].map((e) => { const r = e.getBoundingClientRect(); return [e.tagName, Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)].join(' ') }).slice(0, 8) }))
    await p.screenshot({ path: path.join(__dirname, 'gl', `bead-${at}.png`), clip: { x: 0, y: 0, width: 390, height: 120 }, timeout: 60000 }); console.log(at, Date.now() - t, JSON.stringify(left))
  }
  ok('done', true)
}
