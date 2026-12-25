// K=before|after: the pictures of round 13's repairs.
module.exports = async ({ open }) => { const k = process.env.K, w = (p, n) => p.waitForTimeout(n), D = '/tmp/p13/'
  let p = await open('Names', { width: 390, height: 210, shape: 2, wait: 4000 }); await p.screenshot({ path: `${D}tabs-${k}.png` })
  p = await open('LongFoot', { width: 320, height: 330, wait: 2500 }); await p.screenshot({ path: `${D}dialog-${k}.png` })
  p = await open('Pile', { width: 320, height: 230, wait: 1500 }); await p.getByText('long').click(); await p.waitForFunction(() => getComputedStyle(document.querySelector('[data-glass-toast]')).opacity === '1', null, { timeout: 60000 }); await w(p, 3000); await p.screenshot({ path: `${D}toast-${k}.png` })
  await p.getByText('say').click(); await w(p, 1500); await p.setViewportSize({ width: 390, height: 520 }); await p.locator('[data-glass-toast]').last().click({ position: { x: 40, y: 12 }, force: true }); await w(p, 2000); await p.screenshot({ path: `${D}pile-${k}.png` })
  p = await open('Left', { width: 390, height: 210, wait: 2500 }); await p.getByText('Open', { exact: true }).click(); await w(p, 1000); await p.getByText('leave').click(); await w(p, 1500); await p.screenshot({ path: `${D}skip-${k}.png` })
}
