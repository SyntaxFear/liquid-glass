const L = `app-switcher-navbar back-to-top-progress browser-tabs-files control-center-popover dock-apps download-button-files download-button-unknown dynamic-island-call follow-button-people follow-button-words hold-button-panel hold-button-tones like-button-comments like-button-icons notification-center-toasts radial-menu-corner theme-switcher-settings user-menu-accounts user-menu-navbar workspace-switcher-sidebar`.split(' ').slice(...process.env.S.split(',').map(Number))
module.exports = async ({ open, ok }) => {
  for (const id of L) { const p = await open('glass-' + id, { phone: true, theme: 'dark', nogl: true }); const w = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    const all = await p.locator('button:visible').elementHandles(); let n = 0
    for (const b of all.slice(0, 9)) { if (!(await b.isVisible().catch(() => false))) continue; await b.tap({ timeout: 1500, force: true }).catch(() => {}); n++; await p.waitForTimeout(350); const x = await w(); if (x > 0) ok(id + ' no wider after press ' + n, false, x); await p.keyboard.press('Escape'); await p.waitForTimeout(250) }
    ok(id + ': ' + n + ' pressed', (await w()) <= 0); await p.close?.() }
}
