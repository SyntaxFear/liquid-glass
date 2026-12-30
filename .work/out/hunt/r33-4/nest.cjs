module.exports = async ({ open, ok }) => {
  const at = (p) => p.evaluate(() => ({ dialogs: [...document.querySelectorAll('[role=dialog],dialog')].map((d) => d.textContent.slice(0, 20)), active: document.activeElement.getAttribute('role') || document.activeElement.textContent.slice(0, 20) || document.activeElement.tagName, inert: document.querySelectorAll('[inert]').length, over: getComputedStyle(document.documentElement).overflowY + getComputedStyle(document.body).overflowY }))
  const p = await open('nest/Idle', { nogl: true })
  await p.locator('button').first().click(); await p.waitForTimeout(700); await p.getByText('Start').click(); console.log('looked at', JSON.stringify(await at(p)))
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(400); console.log('next', JSON.stringify(await p.evaluate(() => calls.slice())))
  await p.evaluate(() => lock(true)); await p.waitForTimeout(700); console.log('locked', JSON.stringify(await at(p))); await p.keyboard.press('Escape'); await p.waitForTimeout(400); const e = await at(p); ok('Escape opens nothing', e.dialogs.length === 2, JSON.stringify(e))
  await p.locator('[data-glass-lock] [role=slider],[data-glass-lock] input[type=range]').first().focus(); await p.keyboard.press('End'); await p.waitForTimeout(2600); const u = await at(p); ok('unlocked: still looked at, with the focus', u.dialogs.length === 1 && !/BODY/.test(u.active), JSON.stringify(u))
  await p.keyboard.press('Escape'); await p.waitForTimeout(600); const c = await at(p); ok('closed', !c.dialogs.length && !c.inert, JSON.stringify(c)); await p.done()
  // both open, and the route goes
  const q = await open('nest/Idle', { nogl: true }); await q.locator('button').first().click(); await q.waitForTimeout(500); await q.evaluate(() => lock(true)); await q.waitForTimeout(200); await q.evaluate(() => there(false)); await q.waitForTimeout(900)
  await q.locator('#new').click({ timeout: 2000 }).then(() => ok('another route can be pressed', true), () => ok('another route can be pressed', false)); console.log(JSON.stringify(await at(q))); await q.done()
  // unlocked while the page is hidden away, five times fast
  const r = await open('nest/Idle', { nogl: true }); for (let i = 0; i < 9; i++) { await r.evaluate((i) => lock(i % 2 === 0), i); await r.waitForTimeout(50) } await r.waitForTimeout(500); ok('locked and opened fast: locked', (await at(r)).dialogs.length === 1); await r.evaluate(() => lock(false)); await r.waitForTimeout(700); const z = await at(r); ok('and open', !z.dialogs.length && !z.inert, JSON.stringify(z)); await r.mouse.wheel(0, 300); await r.waitForTimeout(300); ok('scrolls', (await r.evaluate(() => scrollY)) > 100); await r.done()
}
