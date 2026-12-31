const J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  let p = await open('j/Ends', { nogl: true })
  const g = (f, a) => p.evaluate(f, a), set = async (o) => { await g((o) => window.set(o), o); await settle(p, 1200) }
  const s = p.getByRole('slider'), text = () => s.getAttribute('aria-valuetext'), tab = () => p.locator('table').evaluate((t) => [...t.rows].map((r) => [...r.cells].map((c) => c.textContent).join('|')))
  const axis = () => p.evaluate(() => [...document.querySelectorAll('[aria-hidden] , .isolate')].map((e) => e.innerText?.replace(/\n/g, ' ')).filter(Boolean).slice(0, 2))
  console.log(J(await tab())); console.log(J(await axis()))
  await s.focus(); for (const k of ['Home', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'End', 'PageUp']) { await p.keyboard.press(k); await settle(p, 250); console.log(k, await text()) }
  await p.keyboard.press('Escape'); await settle(p, 300); console.log(J(await g(() => window.act)))
  await set({ k: 1, upTone: 'red', downTone: 'green', openLabel: 'Auf', highLabel: 'Hoch', lowLabel: 'Tief', closeLabel: 'Zu', changeLabel: 'Weg', xLabel: 'Tag', locale: 'de', min: 0, max: 2000, height: 320, defaultActive: 1, className: 'max-w-sm' })
  console.log(J(await tab()), await text(), J(await axis())); console.log(await p.locator('svg:has([data-mark])').evaluate((e) => [e.getAttribute('width'), e.getAttribute('height'), getComputedStyle(e.querySelector('[data-mark="bodies up"]')).stroke, getComputedStyle(e.querySelector('[data-mark="bodies down"]')).fill]))
  await set({ k: 2, active: 4 }); console.log('held', await text()); await s.focus(); await p.keyboard.press('Home'); await settle(p, 300); console.log(await text()); await set({ k: 2, active: null }); console.log('null', await text())
  await set({ k: 3, data: [], empty: 'None' }); console.log(await p.locator('#root').innerText().catch(() => p.locator('body').innerText()), await p.locator('table').count())
  await set({ k: 4, data: [{ x: 1, open: 5, high: 5, low: 5, close: 5 }], x: 'x' }); console.log(J(await tab()), J(await axis()))
  await set({ k: 5, data: Array.from({ length: 90 }, (_, i) => ({ t: new Date(Date.UTC(2026, 0, 1 + i)).toISOString(), open: -5 + i, high: i, low: i - 9, close: i - 6 + (i % 3) })), x: 't', w: 360 }); console.log(J(await axis())); await p.mouse.move(200, 100); await settle(p, 500); console.log(await text())
  await p.done()
  p = await open('j/Demos', { width: 1280, height: 900, theme: 'dark', wait: 3500, timeout: 40000 }); await p.locator('[role=slider]').first().focus(); await p.keyboard.press('End'); await p.keyboard.press('PageUp'); await settle(p, 2000); await p.screenshot({ path: __dirname + '/pic-1280.png' }); await p.done()
  p = await open('j/Demos', { width: 390, height: 900, theme: 'light', touch: true, wait: 3000, timeout: 40000 }); await p.getByText('By week').click(); await settle(p, 1500); const b = await p.locator('[role=slider]').last().boundingBox(); await p.touchscreen.tap(b.x + 120, b.y + 60); await settle(p, 2000); ok('no overflow', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.screenshot({ path: __dirname + '/pic-390.png' }); await p.done()
}
