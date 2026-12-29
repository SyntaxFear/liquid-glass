const D = __dirname
module.exports = async ({ open }) => {
  const T = process.env.T
  const go = async (id, n, f) => { const p = await open(id, { theme: T, height: 640 }); if (f) await f(p); await p.waitForTimeout(1200); await p.screenshot({ path: `${D}/e-${n}-${T}.png` }); await p.close() }
  await go('glass-gantt-chart-basic', 'gantt', async (p) => { await p.waitForTimeout(800); const b = await p.locator('[data-mark=bar]').nth(1).boundingBox(); await p.mouse.move(b.x + 30, b.y + 9) })
  await go('glass-org-chart-basic', 'org')
  await go('glass-cookie-consent-basic', 'cookie', async (p) => { await p.getByRole('button', { name: 'Visit' }).click() })
  await go('glass-radial-menu-corner', 'radial', async (p) => { await p.getByRole('button', { name: /Tools/ }).click() })
  await go('glass-app-switcher-navbar', 'apps', async (p) => { await p.getByRole('button', { name: 'Apps' }).click() })
  await go('glass-story-viewer-basic', 'story', async (p) => { await p.getByRole('button', { name: /Nino/ }).click() })
  await go('glass-poll-multiple', 'poll')
}
