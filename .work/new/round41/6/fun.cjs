const path = require('path'), S = (n) => path.join(__dirname, 'shot-' + n + '.png')
module.exports = async ({ open, ok }) => {
 for (const [w, theme] of [[1280, 'light'], [390, 'dark']]) { const p = await open('fun/Dash', { width: w, height: 1000, theme, wait: 2500 }); const f = await p.locator('[aria-label="From visit to paid"]').last().boundingBox(); await p.mouse.move(f.x + f.width / 2, f.y + 90); await p.waitForTimeout(900); await p.screenshot({ path: S('dash-' + w), fullPage: true })
  const s = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok('no wider ' + w, s <= 0, s); await p.done() }
 let p = await open('fun/Dash', { nogl: true, width: 1280, height: 1000 })
 const sl = p.getByRole('slider'); console.log('sliders', await sl.count())
 for (const i of [0, 1]) { await sl.nth(i).focus(); const v = []; for (const k of ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'Home', 'End', 'Escape', 'ArrowLeft']) { await p.keyboard.press(k); await p.waitForTimeout(60); v.push(k + '=' + await sl.nth(i).getAttribute('aria-valuetext')) } console.log(v.join('\n')) }
 console.log('act', await p.locator('[data-act]').innerText())
 const count = () => p.evaluate(() => document.querySelectorAll('*').length); const a = await count(); const b = await p.locator('[aria-label="Age and spending"]').last().boundingBox()
 for (let i = 0; i < 50; i++) { await p.mouse.move(b.x + 30 + (i * 37) % (b.width - 40), b.y + 30 + (i * 53) % 200); await p.waitForTimeout(12); if (i % 10 === 0) await p.getByRole('radio').nth((i / 10) % 2).click() }
 await p.getByRole('radio').nth(0).click(); await p.mouse.move(5, 5); await p.waitForTimeout(1500); ok('nothing left over', Math.abs(await count() - a) < 15, `${a} ${await count()}`)
 const run = await p.evaluate(() => new Promise((r) => { let n = 0; const o = new MutationObserver((m) => (n += m.length)); o.observe(document.body, { subtree: true, attributes: true, childList: true }); setTimeout(() => r(n), 800) })); ok('stands still', run === 0, run)
 for (const w of [700, 390, 900]) { await p.setViewportSize({ width: w, height: 1000 }); await p.waitForTimeout(400); const s = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok('fits ' + w, s <= 0, s) }
 await p.done()
 p = await open('fun/Dash', { nogl: true, width: 390, height: 800, touch: true }); const t = await sl0(p).boundingBox(); await p.touchscreen.tap(t.x + t.width / 2, t.y + 100); await p.waitForTimeout(500); ok('tap reads', (await p.locator('[data-act]').innerText()) === '1', await p.locator('[data-act]').innerText()); await p.done()
 for (const [n, w] of [['Many', 390], ['Odd', 768]]) { p = await open('fun/' + n, { width: w, height: 1400, wait: 2000 }); await p.screenshot({ path: S(n), fullPage: false }); await p.done() }
}
const sl0 = (p) => p.locator('[data-act]').locator('xpath=..').getByRole('slider')