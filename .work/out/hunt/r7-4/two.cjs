module.exports = async ({ open, dir, tree }) => {
  let p = await open('glass-dialog-basic', { viewport: { width: 500, height: 450 } }); await p.waitForTimeout(1500)
  await p.locator('[data-stage] button:visible').first().click(); await p.waitForTimeout(2500)
  for (const [i, th] of [[1, 'light'], [2, 'dark']]) { await p.evaluate((t) => (document.documentElement.dataset.theme = t), th); await p.waitForTimeout(6000); await p.screenshot({ path: `${dir}/two-${tree}-${i}.png` }) }
  await p.context().close()
  p = await open('glass-dialog-basic', { theme: 'light', viewport: { width: 500, height: 450 } }); await p.waitForTimeout(1500); await p.locator('[data-stage] button:visible').first().click(); await p.waitForTimeout(3000); await p.screenshot({ path: `${dir}/two-${tree}-0.png` }); await p.context().close()
  for (const d of ['glass-popover-basic', 'glass-menu-basic']) { p = await open(d, { viewport: { width: 700, height: 700 } }); await p.waitForTimeout(1500)
    await p.evaluate(() => { const R = window.requestAnimationFrame; window.__q = []; window.requestAnimationFrame = (f) => __q.push(f); window.wakeUp = () => { window.requestAnimationFrame = R; const l = __q; __q = []; l.forEach((f) => R.call(window, f)) } })
    const press = async () => { const r = await p.locator('[data-stage] button:visible').first().boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2) }
    await press(); await p.waitForTimeout(700); await p.keyboard.press('Escape'); await p.waitForTimeout(700); await p.evaluate(() => wakeUp())
    for (const w of [1500, 3000, 6000]) { await p.waitForTimeout(w); console.log(d, w, JSON.stringify(await p.evaluate(() => ({ exp: [...document.querySelectorAll('[aria-expanded=true]')].length, dlg: document.querySelectorAll('[role=dialog],[role=menu]').length, inert: [...document.querySelectorAll('[inert]')].map((e) => e.className.toString().slice(0, 50)), focus: document.activeElement.tagName })))) }
    await p.screenshot({ path: `${dir}/two-${d}.png` }); await press(); await p.waitForTimeout(2500); console.log(d, 'opens again', await p.evaluate(() => document.querySelectorAll('[aria-expanded=true]').length)); await p.context().close() }
}
