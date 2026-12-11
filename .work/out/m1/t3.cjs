module.exports = async ({ open, ok }) => {
  let p = await open('zz-m1&part=alert', {})
  await p.evaluate(() => glass()); await p.waitForTimeout(900)
  console.log(JSON.stringify(await p.evaluate(async () => { const out = []; go(); const t0 = performance.now(); for (let i = 0; i < 40 && performance.now() - t0 < 700; i++) { await new Promise(requestAnimationFrame); const a = document.querySelector('#alert'), u = document.querySelector('#under'); const d = (h) => { const c = h.querySelector('canvas'); if (!c) return null; const r = c.getBoundingClientRect(), b = h.getBoundingClientRect(); return [Math.round(r.height - b.height), Math.round(r.top - b.top)] }; out.push([Math.round(performance.now() - t0), a.offsetHeight, d(a), d(u)]) } return out })))
  await p.screenshot({ path: `${__dirname}/alert-glass.png` }); await p.context().close()
  p = await open('zz-m1&part=msg', { nogl: true })
  console.log(await p.evaluate(async () => { const out = []; set(['👍']); for (let i = 0; i < 6; i++) { await new Promise(requestAnimationFrame); const b = [...document.querySelectorAll('#msgs button')].find((b) => b.textContent.startsWith('👍')); out.push(b ? (+getComputedStyle(b).opacity).toFixed(2) : '-') } return out.join(' ') }))
  await p.waitForTimeout(500); await p.evaluate(() => set(['👍', '❤️'])); await p.waitForTimeout(500); await p.screenshot({ path: `${__dirname}/msg.png` })
  // gone and back at once, and all taken away with the row
  await p.evaluate(async () => { set([]); await new Promise((r) => setTimeout(r, 60)); set(['👍']) }); await p.waitForTimeout(700)
  ok('back in the middle', await p.evaluate(() => [...document.querySelectorAll('#msgs button')].filter((b) => /👍|❤️/.test(b.textContent)).length === 2 && !document.querySelector('#msgs [inert]')))
  await p.context().close()
  p = await open('glass-tour-basic', { nogl: true }); await p.locator('button[data-glass-host]').first().click(); await p.waitForTimeout(700)
  for (let i = 0; i < 6; i++) { const n = p.locator('[data-glass-tour-next]'); if (!(await n.count())) break; console.log(await n.ariaSnapshot(), await n.evaluate((e) => [e.offsetWidth, !!e.querySelector('[data-glass-letter]')])); await n.click(); await p.waitForTimeout(500) }
  await p.context().close()
  // a swipe right after the row was chosen: the row is cut again
  p = await open('zz-m1&part=items', { nogl: true, phone: true })
  await p.evaluate(() => go(1)); await p.waitForTimeout(60); const cut = () => p.evaluate(() => document.querySelector('#i1 [data-glass-item-cut]').style.overflow)
  const c = await p.context().newCDPSession(p), b = await p.locator('#i1').boundingBox(), y = b.y + 20
  const t = (type, x) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  const was = await cut(); await t('touchStart', b.x + 200); for (const x of [180, 150, 120, 100]) await t('touchMove', b.x + x); const now = await cut(); await t('touchEnd'); ok('cut while drawn aside', was === 'visible' && now === '', JSON.stringify([was, now])); await p.waitForTimeout(500); await p.screenshot({ path: `${__dirname}/swipe.png` })
}
