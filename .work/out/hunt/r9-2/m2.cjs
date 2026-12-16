module.exports = async ({ open }) => {
  let p; const w = (n) => p.waitForTimeout(n); const t = async (n, f) => { try { await f() } catch (e) { console.log('step', n, e.message.split('\n')[0]) } }
  p = await open('Moves', { theme: 'dark', width: 1100, height: 620, wait: 3000 }); p.setDefaultTimeout(20000)
  const j = (x) => p.evaluate((x) => JSON.stringify(window[x]), x), shot = (n) => p.screenshot({ path: `m2-${n}.png` }), b = (n) => p.getByRole('button', { name: n, exact: true })
  await shot('0')
  await t('tap', async () => { await b('Tap child').click(); await b('Motion made').click(); console.log('taps', await j('tap'), await j('tap2')) })
  await t('add', async () => { await b('Add').click(); await w(250); await shot('add'); await b('Add').click(); await w(2500); await shot('added'); await b('Remove').click(); await w(200); await shot('rem'); await w(2500); console.log('rows', await p.locator('[data-n]').count()) })
  await t('tab', async () => { await p.getByRole('radio', { name: 'Beta' }).click(); await w(3000); console.log('tab', await p.locator('[data-tab]').getAttribute('data-tab'), await p.getByLabel('in').inputValue()); await shot('tab') })
  await t('toggle', async () => { await b('Toggle card').click(); await w(1500); console.log('gone', await p.locator('[data-c]').count()); await b('Toggle card').click(); await w(2500); console.log('back', await p.locator('[data-c]').count()); await b('Widen').click(); await w(2500); await shot('wide') })
  await t('reorder', async () => { const a = await p.locator('[data-o=x]').boundingBox(); await p.mouse.move(a.x + 40, a.y + 25); await p.mouse.down(); await p.mouse.move(a.x + 40, a.y + 60, { steps: 5 }); await w(200); await p.mouse.move(a.x + 40, a.y + 120, { steps: 5 }); await w(500); await shot('held'); await p.mouse.up(); await w(1500); console.log('order', await j('order')); const c = await p.locator('[data-o=y] button').boundingBox(); await p.mouse.click(c.x + 10, c.y + 10); console.log('b', await j('oo')) })
  await t('dialog', async () => { await b('Open dialog').click(); await w(2500); await shot('dialog'); await b('Close').click(); await w(2000); console.log('dialogs', await p.locator('[role=dialog]').count(), 'inert', await p.evaluate(() => [...document.querySelectorAll('[inert]')].length + ' ' + getComputedStyle(document.documentElement).overflow)); await b('Add').click(); await w(500); console.log('rows', await p.locator('[data-n]').count()) })
  await w(2500); await shot('end')
}
