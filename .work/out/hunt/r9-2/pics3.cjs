module.exports = async ({ open }) => { const k = process.env.K
  let p = await open('Scrim', { width: 300, height: 230, shape: 2, wait: 4000 }); await p.screenshot({ path: `/tmp/p/scrim-${k}.png` })
  p = await open('Must', { width: 620, height: 200, wait: 1500 }); await p.getByText('say').click(); await p.waitForTimeout(2500); const t = p.locator('[data-glass-toast]').first(); await t.hover().catch(() => {}); await p.waitForTimeout(700); await p.screenshot({ path: `/tmp/p/toast-${k}.png` })
  p = await open('Live', { width: 940, height: 540, wait: 2500 }); const b = p.locator('[data-glass-video] button[aria-label^=Options]:visible').first(); await b.click(); await p.waitForTimeout(2000); await p.screenshot({ path: `/tmp/p/live-${k}.png` })
}
